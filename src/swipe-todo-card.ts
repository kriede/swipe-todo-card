// Swipe To-do List Card: the Home Assistant to-do list card and to-do panel
// with swipe actions, built from the patched frontend sources (see
// scripts/build.ts). This file only registers them under their own names and
// fills the gaps a stock Home Assistant leaves for a custom module.
import type { PropertyValues } from "lit";
import { builtInTodoCardReady } from "./ha-runtime";
import { HuiTodoListCard } from "@ha/panels/lovelace/cards/hui-todo-list-card";
import { HuiTodoListEditor } from "@ha/panels/lovelace/editor/config-elements/hui-todo-list-editor";
import type { TodoListCardConfig } from "@ha/panels/lovelace/cards/types";
import type {
  HomeAssistant,
  HomeAssistantInternationalization,
} from "@ha/types";
import "@ha/panels/todo/ha-panel-todo";

declare const __SWIPE_TODO_VERSION__: string;

const CARD_TAG = "swipe-todo-card";
const EDITOR_TAG = "swipe-todo-card-editor";

const DEFAULTS: Partial<TodoListCardConfig> = {
  swipe_actions: true,
};
const PANEL_TAG = "swipe-todo-panel";

// Translations the patch adds to Home Assistant (frontend/src/translations/
// en.json); a stock installation does not have them yet, so the card and its
// editor fall back to these.
type PatchString = string | ((args: Record<string, any>) => string);
const PATCH_STRINGS: Record<string, Record<string, PatchString>> = {
  "ui.panel.lovelace.cards.todo-list.swipe_complete": {
    en: "Complete",
    de: "Erledigt",
  },
  "ui.panel.lovelace.cards.todo-list.swipe_reactivate": {
    en: "Reactivate",
    de: "Wieder aktiv",
  },
  "ui.panel.lovelace.cards.todo-list.delete_duplicates": {
    en: "Delete duplicate items",
    de: "Doppelte Einträge löschen",
  },
  "ui.panel.lovelace.cards.todo-list.action_error": {
    en: "Unable to update the to-do list",
    de: "Die To-do-Liste konnte nicht aktualisiert werden",
  },
  "ui.panel.lovelace.cards.todo-list.delete_duplicates_confirm_title": {
    en: "Delete duplicate items?",
    de: "Doppelte Einträge löschen?",
  },
  "ui.panel.lovelace.cards.todo-list.delete_duplicates_confirm_text": {
    en: ({ number }) =>
      `${number} duplicate ${number === 1 ? "item" : "items"} will be permanently deleted from the to-do list. Active items are kept.`,
    de: ({ number }) =>
      `${number} ${number === 1 ? "doppelter Eintrag wird" : "doppelte Einträge werden"} endgültig aus der To-do-Liste gelöscht. Aktive Einträge bleiben erhalten.`,
  },
  "ui.panel.lovelace.editor.card.todo-list.swipe_actions": {
    en: "Swipe actions",
    de: "Wischaktionen",
  },
  "ui.panel.lovelace.editor.card.todo-list.swipe_actions_helper": {
    en: "Swipe to complete, reactivate, or delete items. Also adds duplicate deletion to the menu. In manually ordered lists, hold an active item for a second to drag it; completed items move to the top of the completed items and reactivated items to the bottom of the active items.",
    de: "Wische, um Einträge zu erledigen, zu reaktivieren oder zu löschen. Fügt auch das Löschen doppelter Einträge zum Menü hinzu. Bei manueller Sortierung: Halte einen aktiven Eintrag eine Sekunde gedrückt, um ihn zu ziehen. Erledigte Einträge wandern an den Anfang der erledigten, reaktivierte an das Ende der aktiven Einträge.",
  },
};

const WITH_FALLBACKS = Symbol("swipe-todo-fallbacks");

type Localize = HomeAssistantInternationalization["localize"];

const withFallbacks = (localize: Localize, language?: string): Localize => {
  const lang = language?.split("-")[0] ?? "en";
  return ((key: string, ...args: any[]) => {
    const translated = (localize as any)(key, ...args);
    if (translated) return translated;
    const fallback = PATCH_STRINGS[key]?.[lang] ?? PATCH_STRINGS[key]?.en;
    if (typeof fallback === "function") return fallback(args[0] ?? {});
    return fallback ?? "";
  }) as Localize;
};

const withPatchStrings = <T extends { localize: Localize; language?: string }>(
  target: T
): T =>
  (target as any)[WITH_FALLBACKS]
    ? target
    : ({
        ...target,
        localize: withFallbacks(target.localize, target.language),
        [WITH_FALLBACKS]: true,
      } as T);

class SwipeTodoCard extends HuiTodoListCard {
  // The interaction bundle is on by default here, opt-in in the built-in card.
  public setConfig(config: TodoListCardConfig): void {
    super.setConfig({ ...DEFAULTS, ...config });
  }

  protected willUpdate(changedProps: PropertyValues): void {
    super.willUpdate(changedProps);
    if (changedProps.has("_i18n") && this._i18n)
      this._i18n = withPatchStrings(this._i18n);
  }

  public static getStubConfig(
    hass: HomeAssistant,
    entities: string[],
    entitiesFallback: string[]
  ): TodoListCardConfig {
    return {
      ...HuiTodoListCard.getStubConfig(hass, entities, entitiesFallback),
      type: `custom:${CARD_TAG}`,
    };
  }

  // The patched editor; Home Assistant's own one is loaded first because it
  // brings the form components both of them render with
  public static async getConfigElement() {
    await builtInTodoCardReady;
    const builtIn = customElements.get("hui-todo-list-card") as
      | (typeof HuiTodoListCard & { getConfigElement?: () => Promise<any> })
      | undefined;
    await builtIn!.getConfigElement!();
    return document.createElement(EDITOR_TAG);
  }
}

// Shows the card's defaults and the patch's labels
class SwipeTodoCardEditor extends HuiTodoListEditor {
  public setConfig(config: TodoListCardConfig): void {
    super.setConfig({ ...DEFAULTS, ...config });
  }

  protected willUpdate(changedProps: PropertyValues): void {
    if (changedProps.has("hass") && this.hass)
      this.hass = withPatchStrings(this.hass);
    super.willUpdate(changedProps);
  }
}

// Home Assistant only loads the "todo" translation fragment for its own panel
const PanelBase = customElements.get(`${PANEL_TAG}-base`) as new () => HTMLElement & {
  hass?: HomeAssistant;
  willUpdate?: (changedProps: PropertyValues) => void;
};

class SwipeTodoPanel extends PanelBase {
  private _fragmentRequested = false;

  protected willUpdate(changedProps: PropertyValues): void {
    super.willUpdate?.(changedProps);
    if (!this._fragmentRequested && this.hass) {
      this._fragmentRequested = true;
      this.hass.loadFragmentTranslation("todo");
    }
  }
}

if (!customElements.get(CARD_TAG)) {
  customElements.define("swipe-todo-card", SwipeTodoCard);
  customElements.define("swipe-todo-card-editor", SwipeTodoCardEditor);
  customElements.define("swipe-todo-panel", SwipeTodoPanel);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: CARD_TAG,
    name: "Swipe To-do List Card",
    description:
      "The Home Assistant to-do list card with swipe actions and hold-to-reorder.",
  });
  console.info(
    `%c SWIPE-TODO-CARD %c v${__SWIPE_TODO_VERSION__} `,
    "color: white; background: #03a9f4; font-weight: bold",
    "color: #03a9f4; background: white; font-weight: bold"
  );
}
