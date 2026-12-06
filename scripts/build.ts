// Builds swipe-todo-card.js from the patched Home Assistant frontend sources.
//
// The card and the panel are the original Home Assistant implementations from
// the frontend checkout (see HA_FRONTEND_DIR). Home Assistant components and
// dialogs are not bundled: the running Home Assistant already provides them,
// and defining them a second time would break it. The few modules that do not
// exist on every page are bundled under a "swipe-todo-" prefix; dialogs are
// replaced by small shims in src/shims that route to Home Assistant's own.
//
// Every edit to an original source file is a textual transform listed in
// TRANSFORMS below and fails the build when its pattern no longer matches, so
// drift from upstream shows up here instead of at runtime.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(rootDir, "src");
const outfile = path.join(rootDir, "swipe-todo-card.js");
const watch = process.argv.includes("--watch");

const frontendDir = path.resolve(
  rootDir,
  process.env.HA_FRONTEND_DIR ??
    (existsSync(path.join(rootDir, "frontend", "package.json"))
      ? "frontend"
      : "../frontend")
);
const frontendSrc = path.join(frontendDir, "src");
if (!existsSync(path.join(frontendSrc, "panels", "todo", "ha-panel-todo.ts"))) {
  throw new Error(
    `Home Assistant frontend sources not found in ${frontendDir}. ` +
      "Initialize the submodule (git submodule update --init) or set HA_FRONTEND_DIR."
  );
}
// The frontend's dependencies (lit, @lit-labs/motion, …): an installed
// submodule, else a sibling checkout of the frontend, else HA_FRONTEND_NODE_MODULES
const nodeModulesDir = [
  process.env.HA_FRONTEND_NODE_MODULES,
  path.join(frontendDir, "node_modules"),
  path.resolve(rootDir, "../frontend/node_modules"),
]
  .filter((dir): dir is string => Boolean(dir))
  .map((dir) => path.resolve(rootDir, dir))
  .find((dir) => existsSync(path.join(dir, "lit", "package.json")));
if (!nodeModulesDir) {
  throw new Error(
    `No node_modules with the frontend's dependencies found. ` +
      `Run "yarn install" in ${frontendDir} or set HA_FRONTEND_NODE_MODULES.`
  );
}
const version = JSON.parse(
  readFileSync(path.join(rootDir, "package.json"), "utf8")
).version as string;

const toPosix = (p: string) => p.split(path.sep).join("/");

// The frontend's tsconfig maps extension-less specifiers such as "lit/decorators"
// to files; esbuild only honors them from a tsconfig it discovers itself.
const tsconfigPaths: [prefix: string, suffix: string | undefined, target: string][] = (() => {
  const text = readFileSync(path.join(frontendDir, "tsconfig.json"), "utf8")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/(["\]}\d]|true|false)\s*\/\/.*$/gm, "$1")
    .replace(/,(\s*[}\]])/g, "$1");
  const paths: Record<string, string[]> =
    JSON.parse(text).compilerOptions?.paths ?? {};
  return Object.entries(paths).map(([key, [target]]) => {
    const [prefix, suffix] = key.split("*");
    return [
      prefix,
      suffix,
      path.resolve(nodeModulesDir, "..", target.replace(/^\.\//, "")),
    ];
  });
})();
const resolveTsconfigPath = (specifier: string): string | undefined => {
  for (const [prefix, suffix, target] of tsconfigPaths) {
    if (suffix === undefined) {
      if (specifier === prefix) return target;
      continue;
    }
    if (
      specifier.startsWith(prefix) &&
      specifier.endsWith(suffix) &&
      specifier.length >= prefix.length + suffix.length
    ) {
      const star = specifier.slice(prefix.length, specifier.length - suffix.length);
      return target.replace("*", star);
    }
  }
  return undefined;
};

// Custom elements this bundle is allowed to define
const PREFIX = "swipe-todo-";
const RENAMED_TAGS: Record<string, string> = {
  "ha-two-pane-top-app-bar-fixed": `${PREFIX}two-pane-top-app-bar-fixed`,
  "ha-sortable": `${PREFIX}sortable`,
};
const OWN_TAGS = new Set([
  `${PREFIX}card`,
  `${PREFIX}card-editor`,
  `${PREFIX}panel-base`,
  `${PREFIX}panel`,
  ...Object.values(RENAMED_TAGS),
]);

// Original modules that are bundled although they live in components/ or dialogs/
const BUNDLED = new Set([
  "components/ha-two-pane-top-app-bar-fixed",
  "components/ha-top-app-bar-fixed",
  // The card uses the fork's explicit choose/unchoose event contract.
  "components/ha-sortable",
  // Pure helpers used by navigate(); the bundled copy only knows its own dialogs
  "dialogs/make-dialog-manager",
]);

// Original modules replaced by shims (paths relative to frontend/src, no extension)
const SHIMS: Record<string, string> = {
  "dialogs/generic/show-dialog-box": "show-dialog-box.ts",
  "dialogs/config-flow/show-dialog-config-flow": "show-dialog-config-flow.ts",
  "dialogs/voice-command-dialog/show-ha-voice-command-dialog":
    "show-ha-voice-command-dialog.ts",
  "panels/todo/show-dialog-todo-item-editor": "show-dialog-todo-item-editor.ts",
  "panels/lovelace/components/hui-warning": "hui-warning.ts",
};

// Original modules that only register elements Home Assistant already provides
const EMPTY = new Set(["panels/lovelace/cards/hui-card"]);

type Transform = [pattern: string, replacement: string];
const TRANSFORMS: Record<string, Transform[]> = {
  // The card class is subclassed as swipe-todo-card; it must not take the
  // built-in tag away from Home Assistant.
  "panels/lovelace/cards/hui-todo-list-card": [
    ['@customElement("hui-todo-list-card")\n', ""],
  ],
  // The patched editor (with the swipe actions switch) is subclassed as
  // swipe-todo-card-editor next to Home Assistant's own.
  "panels/lovelace/editor/config-elements/hui-todo-list-editor": [
    ['@customElement("hui-todo-list-card-editor")\n', ""],
  ],
  // The panel is registered under its own tag and shows the swipe card.
  "panels/todo/ha-panel-todo": [
    [
      '@customElement("ha-panel-todo")',
      `@customElement("${PREFIX}panel-base")`,
    ],
    ['type: "todo-list",', `type: "custom:${PREFIX}card",`],
  ],
  // Only its class is needed as the base of the two-pane app bar.
  "components/ha-top-app-bar-fixed": [
    ['@customElement("ha-top-app-bar-fixed")\n', ""],
  ],
};

const classify = (rel: string): "bundle" | "empty" | string => {
  if (rel in SHIMS) return path.join(srcDir, "shims", SHIMS[rel]);
  if (EMPTY.has(rel)) return "empty";
  if (rel.startsWith("components/") || rel.startsWith("dialogs/"))
    return BUNDLED.has(rel) ? "bundle" : "empty";
  return "bundle";
};

const haPlugin: esbuild.Plugin = {
  name: "ha-frontend",
  setup(build) {
    build.onResolve({ filter: /.*/ }, (args) => {
      if (args.kind === "entry-point") return undefined;
      // Web Awesome components are registered by Home Assistant itself
      if (args.path.startsWith("@home-assistant/webawesome/dist/components/"))
        return { path: args.path, namespace: "stc-empty" };
      if (!args.path.startsWith(".") && !args.path.startsWith("@ha/")) {
        const mapped = resolveTsconfigPath(args.path);
        return mapped ? { path: mapped } : undefined;
      }
      let abs: string | undefined;
      if (args.path.startsWith("@ha/"))
        abs = path.join(frontendSrc, args.path.slice(4));
      else if (args.path.startsWith("."))
        abs = path.resolve(args.resolveDir, args.path);
      if (!abs || !abs.startsWith(frontendSrc)) return undefined;
      const rel = toPosix(path.relative(frontendSrc, abs)).replace(/\.ts$/, "");
      const rule = classify(rel);
      if (rule === "empty") return { path: rel, namespace: "stc-empty" };
      if (rule !== "bundle") return { path: rule };
      return args.path.startsWith("@ha/") ? { path: `${abs}.ts` } : undefined;
    });

    build.onLoad({ filter: /.*/, namespace: "stc-empty" }, () => ({
      contents: "export {};",
      loader: "js",
    }));

    const srcFilter = new RegExp(
      `^${frontendSrc.replace(/[\\/.]/g, (c) => `\\${c}`)}[\\\\/].*\\.ts$`
    );
    build.onLoad({ filter: srcFilter }, (args) => {
      const rel = toPosix(path.relative(frontendSrc, args.path)).replace(
        /\.ts$/,
        ""
      );
      let contents = readFileSync(args.path, "utf8");
      for (const [pattern, replacement] of TRANSFORMS[rel] ?? []) {
        if (!contents.includes(pattern))
          throw new Error(
            `Transform pattern not found in ${rel}: ${JSON.stringify(pattern)}`
          );
        contents = contents.replace(pattern, replacement);
      }
      return { contents, loader: "ts", resolveDir: path.dirname(args.path) };
    });

    build.onEnd((result) => {
      if (result.errors.length) return;
      let output = readFileSync(outfile, "utf8");
      for (const [from, to] of Object.entries(RENAMED_TAGS))
        output = output.split(from).join(to);
      // Lit's @customElement is pre-minified; find its local name via esbuild's
      // module path comment, then every tag it is applied to. Modules in an
      // import cycle are wrapped lazily, so the variable may be declared alone.
      const decorator = output.match(
        /\/\/ .*[\\/]decorators[\\/]custom-element\.js\r?\nvar (\w+)\s*[=;]/
      )?.[1];
      if (!decorator)
        throw new Error("Lit customElement decorator not found in bundle");
      const defined = [
        ...output.matchAll(new RegExp(`\\b${decorator}\\("([^"]+)"\\)`, "g")),
        ...output.matchAll(/customElements\.define\(\s*"([^"]+)"/g),
      ].map((m) => m[1]);
      const foreign = defined.filter((tag) => !OWN_TAGS.has(tag));
      if (foreign.length)
        throw new Error(
          `Bundle would define Home Assistant elements: ${[...new Set(foreign)].join(", ")}`
        );
      if (!OWN_TAGS.isSubsetOf(new Set(defined)))
        throw new Error(`Bundle defines only ${defined.join(", ")}`);
      writeFileSync(outfile, output);
      console.log(
        `swipe-todo-card.js v${version}: ${(output.length / 1024).toFixed(0)} KB, defines ${defined.join(", ")}`
      );
    });
  },
};

const options: esbuild.BuildOptions = {
  entryPoints: [path.join(srcDir, "swipe-todo-card.ts")],
  outfile,
  bundle: true,
  format: "esm",
  target: "es2021",
  platform: "browser",
  conditions: ["ha-source"],
  nodePaths: [nodeModulesDir],
  alias: { "@ha": frontendSrc },
  tsconfigRaw: {
    compilerOptions: {
      experimentalDecorators: true,
      useDefineForClassFields: false,
      target: "ES2021",
    },
  },
  define: {
    __DEV__: "false",
    __DEMO__: "false",
    __SUPERVISOR__: "false",
    __BACKWARDS_COMPAT__: "false",
    __BUILD__: '"latest"',
    __VERSION__: JSON.stringify(version),
    __STATIC_PATH__: '"/static/"',
    __HASS_URL__: '""',
    __SWIPE_TODO_VERSION__: JSON.stringify(version),
  },
  legalComments: "none",
  logLevel: "info",
  plugins: [haPlugin],
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  console.log("Watching for changes …");
} else {
  await esbuild.build(options);
}
