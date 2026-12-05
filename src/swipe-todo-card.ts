// Swipe To-do List Card: the Home Assistant to-do list card and to-do panel
// with swipe actions, built from the patched frontend sources (see
// scripts/build.ts). This file only registers them under their own names and
// fills the gaps a stock Home Assistant leaves for a custom module.
import type { PropertyValues } from "lit";
import { builtInTodoCardReady } from "./ha-runtime";
import { HuiTodoListCard } from "@ha/panels/lovelace/cards/hui-todo-list-card";
import type { TodoListCardConfig } from "@ha/panels/lovelace/cards/types";
import type {
  HomeAssistant,
  HomeAssistantInternationalization,
} from "@ha/types";
import "@ha/panels/todo/ha-panel-todo";

declare const __SWIPE_TODO_VERSION__: string;

const CARD_TAG = "swipe-todo-card";
const PANEL_TAG = "swipe-todo-panel";

// Translations the patch adds to Home Assistant; a stock installation does
// not have them yet, so the card falls back to these.
const PATCH_STRINGS: Record<string, Record<string, string>> = {
  "ui.panel.lovelace.cards.todo-list.swipe_complete": {
    en: "Complete",
    de: "Erledigt",
  },
  "ui.panel.lovelace.cards.todo-list.swipe_reactivate": {
    en: "Reactivate",
    de: "Wieder aktiv",
  },
};

const WITH_FALLBACKS = Symbol("swipe-todo-fallbacks");

const withPatchStrings = (
  i18n: HomeAssistantInternationalization
): HomeAssistantInternationalization => {
  if (i18n[WITH_FALLBACKS]) return i18n;
  const language = i18n.language?.split("-")[0] ?? "en";
  const localize = ((key: string, ...args: unknown[]) =>
    (i18n.localize as any)(key, ...args) ||
    PATCH_STRINGS[key]?.[language] ||
    PATCH_STRINGS[key]?.en ||
    "") as HomeAssistantInternationalization["localize"];
  return { ...i18n, localize, [WITH_FALLBACKS]: true } as any;
};

class SwipeTodoCard extends HuiTodoListCard {
  // Swiping is what this card is for; the built-in card keeps it opt-in
  public setConfig(config: TodoListCardConfig): void {
    super.setConfig({ swipe_actions: true, ...config });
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

  // The built-in editor fits; Home Assistant loads it together with its card
  public static async getConfigElement() {
    await builtInTodoCardReady;
    const builtIn = customElements.get("hui-todo-list-card") as
      | (typeof HuiTodoListCard & { getConfigElement?: () => Promise<any> })
      | undefined;
    return builtIn!.getConfigElement!();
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
