// Home Assistant provides the components the card and the panel render with.
// Most of them are part of its core bundle; the rest arrive with the lazy chunk
// of the built-in to-do card, which Home Assistant loads when asked to create
// one through its public card helpers.

declare global {
  interface Window {
    loadCardHelpers?: () => Promise<{
      createCardElement: (config: Record<string, unknown>) => HTMLElement;
    }>;
    customCards?: { type: string; name: string; description: string }[];
  }
}

const waitFor = <T>(
  probe: () => T | undefined,
  timeoutMs: number
): Promise<T> =>
  new Promise((resolve, reject) => {
    const started = Date.now();
    const check = () => {
      const value = probe();
      if (value !== undefined) resolve(value);
      else if (Date.now() - started > timeoutMs)
        reject(new Error("swipe-todo-card: Home Assistant card helpers did not load"));
      else setTimeout(check, 50);
    };
    check();
  });

export const builtInTodoCardReady: Promise<void> = (async () => {
  if (customElements.get("hui-todo-list-card")) return;
  const loadCardHelpers = await waitFor(() => window.loadCardHelpers, 15000);
  const helpers = await loadCardHelpers();
  helpers.createCardElement({ type: "todo-list", entity: "todo.swipe_todo_card" });
  await customElements.whenDefined("hui-todo-list-card");
})();

builtInTodoCardReady.catch((err) => console.error(err));

// Home Assistant's dialogs are lazy chunks without public loaders. The built-in
// to-do card loads them when asked; a probe instance of it (unconfigured, so it
// renders nothing and subscribes to nothing) is attached below <home-assistant>
// so its contexts resolve, `trigger` makes it ask for the dialog, and the
// show-dialog event it fires carries Home Assistant's own import function.
const dialogLoads = new Map<string, Promise<void>>();

export const loadBuiltInDialog = (
  dialogTag: string,
  trigger: (probe: any) => void
): Promise<void> => {
  if (customElements.get(dialogTag)) return Promise.resolve();
  let loading = dialogLoads.get(dialogTag);
  if (!loading) {
    loading = (async () => {
      await builtInTodoCardReady;
      const probe = document.createElement("hui-todo-list-card") as any;
      probe.style.display = "none";
      const imported = new Promise<void>((resolve, reject) => {
        probe.addEventListener("show-dialog", (ev: Event) => {
          const detail = (ev as CustomEvent).detail;
          if (detail?.dialogTag !== dialogTag) return;
          ev.stopPropagation();
          Promise.resolve(detail.dialogImport?.()).then(() => resolve(), reject);
        });
        (document.querySelector("home-assistant") ?? document.body).appendChild(
          probe
        );
        try {
          trigger(probe);
        } catch (err) {
          reject(err);
        } finally {
          probe.remove();
        }
      });
      await imported;
      await customElements.whenDefined(dialogTag);
    })();
    loading.catch(() => dialogLoads.delete(dialogTag));
    dialogLoads.set(dialogTag, loading);
  }
  return loading;
};
