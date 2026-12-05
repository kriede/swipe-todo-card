const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");
const { join } = require("node:path");

const source = readFileSync(
  join(__dirname, "..", "swipe-todo-card.js"),
  "utf8",
);

function setup() {
  const elements = new Map();
  runInNewContext(source, {
    HTMLElement: class {
      attachShadow() {}
    },
    customElements: {
      get: (name) => elements.get(name),
      define: (name, value) => elements.set(name, value),
    },
    window: {},
    navigator: { language: "en" },
    matchMedia: () => ({ matches: false }),
    console: { info() {} },
  });
  const card = new (elements.get("swipe-todo-card"))();
  const pending = [];
  card._config = { entity: "todo.first" };
  card._requestRender = () => {};
  card._render = () => {};
  card._hass = {
    connection: {
      subscribeMessage: (callback, message) =>
        new Promise((resolve, reject) => {
          pending.push({ callback, message, resolve, reject });
        }),
    },
  };
  return { card, pending };
}

test("switching lists ignores late messages and releases a stale subscription", async () => {
  const { card, pending } = setup();
  const first = card._subscribe();
  card._config.entity = "todo.second";
  const second = card._subscribe();
  const current = [{ uid: "second", summary: "Current list" }];
  pending[1].callback({ items: current });
  pending[0].callback({ items: [{ uid: "first", summary: "Old list" }] });
  assert.equal(card._items, current);
  assert.equal(pending[1].message.entity_id, "todo.second");
  let staleReleased = false;
  pending[0].resolve(() => {
    staleReleased = true;
  });
  const unsubscribe = () => {};
  pending[1].resolve(unsubscribe);
  await Promise.all([first, second]);
  assert.equal(staleReleased, true);
  assert.equal(card._unsub, unsubscribe);
});

test("a stale subscription failure does not replace the current list with an error", async () => {
  const { card, pending } = setup();
  const first = card._subscribe();
  card._config.entity = "todo.second";
  const second = card._subscribe();
  pending[0].reject(new Error("Old list failed"));
  pending[1].resolve(() => {});
  await Promise.all([first, second]);
  assert.equal(card._error, null);
});

test("unsubscribing while setup is pending releases the late subscription", async () => {
  const { card, pending } = setup();
  const subscription = card._subscribe();
  card._unsubscribe();
  let released = false;
  pending[0].resolve(() => {
    released = true;
  });
  await subscription;
  assert.equal(released, true);
  assert.equal(card._unsub, null);
});
