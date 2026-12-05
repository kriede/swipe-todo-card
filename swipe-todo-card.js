/*
 * swipe-todo-card – to-do list card with swipe gestures for Home Assistant
 * Version 1.8.8 (2026-12-05)
 *
 * 1.8.8: The swiped item moves on a curve: it leaves vertically and arrives horizontally.
 * 1.8.7: A swiped item glides diagonally from where it was released to its new place
 *        instead of snapping back first.
 * 1.8.6: Tap an item to edit it (name, description, due date, delete) in the item
 *        dialog, which also offers description and due date when adding.
 * 1.8.5: List menu (card head / panel header) with "More info" (admins edit name and
 *        icon in the entity settings there) and "Delete list" for local lists (admins).
 * 1.8.4: List icons follow Home Assistant (entity registry icon, integration icon
 *        translation, then the domain default), e.g. the Shopping List's cart.
 * 1.8.3: Match the native Home Assistant to-do card: same texts, add row, section
 *        headers with per-section menus, checkbox colors, spacing and dividers;
 *        the swipe legend and item counts are gone.
 * 1.8.2: Fix dropping a reordered item at the end of the active list (it ended up below
 *        the completed items); the brighter armed state now switches without animation.
 * 1.8.1: Swipe pills keep a constant height (opacity fade only) and get brighter,
 *        not darker, once the action threshold is reached.
 * 1.8.0: Add a standalone panel, responsive list controls, and an add-item button.
 * 1.7.0: Add a selector for switching between to-do lists.
 * 1.6.0: Add one-second hold-to-reorder and menu actions for duplicate and completed items.
 * 1.5.8: Fade in standard button fills and use their hover colors at the action threshold.
 * 1.5.7: Keep swipe action labels white before and after the action threshold.
 * 1.5.6: Truncate long swipe action labels with an ellipsis.
 * 1.5.5: Swipe pill height follows the theme like ha-button (--ha-button-height).
 * 1.5.4: Swipe pills match the other HA pills (40 px, centered 16 px text, 24 px icon)
 *        and grow no wider than icon + label.
 * 1.5.3: Swipe pills are created on first use, which makes re-rendering much faster.
 * 1.5.2: Swipe actions update the list immediately (optimistic), no more waiting for
 *        Home Assistant; the acted-on item moves above the others; move animation
 *        measures after ha-card rendered (1.5.1).
 * 1.5.0: Items glide to their new position (250 ms) when others appear, disappear or move.
 * 1.4.1: Pill label is always shown (clipped while narrow), no pop when armed.
 *
 * 1.4.0: Signal/Threema-style pill indicator; touch swipes starting within 24 px
 *        of the screen edge are ignored so they don't clash with the menu swipe-in.
 *
 * Active items:     swipe left OR right   -> completed
 * Completed items:  swipe left            -> delete permanently
 *                   swipe right           -> reactivate
 * Actions menu:     remove duplicate items or all completed items
 *
 * Language: follows the Home Assistant user language (German or English, fallback English).
 *
 * Configuration:
 *   type: custom:swipe-todo-card
 *   entity: todo.shopping_list
 *   title: Shopping list        # optional
 *   show_completed: true        # optional
 *   threshold: 0.3              # optional, share of the width that triggers (min. 70 px)
 *   language: de                # optional, overrides the user language (de | en)
 */
const STC_VERSION = "1.8.8";
const STC_MOVE_MS = 250;
const STC_REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)");
// Touch swipes starting this close to the screen edge belong to the menu swipe-in.
const STC_EDGE_ZONE = 24;
const STC_RELEASE_MS = 150;
const STC_REORDER_HOLD_MS = 1000;
const STC_REORDER_ANIMATION_MS = 150;
const STC_MOVE_TODO_ITEM = 8;
const STC_DELETE_TODO_ITEM = 2;
const STC_UPDATE_TODO_ITEM = 4;
const STC_SET_DUE_DATE = 16;
const STC_SET_DUE_DATETIME = 32;
const STC_SET_DESCRIPTION = 64;

const STC_STRINGS = {
  en: {
    entity_required: "Please specify a todo.* entity (entity: todo.xyz)",
    todo_lists: "To-do lists",
    select_list: "Select to-do list",
    add_item: "Add item",
    task_name: "Task name",
    edit_item: "Edit item",
    description: "Description",
    due_date: "Due date",
    save_item: "Save item",
    delete_item: "Delete item",
    confirm_delete_item: "Do you want to delete this item?",
    cancel: "Cancel",
    error: "Error: {msg}",
    confirm_duplicates: "Delete {count} duplicate {count, item, items}?",
    duplicates_deleted: "{count} duplicate {count, item, items} deleted",
    swipe_complete: "Complete",
    swipe_reopen: "Reactivate",
    swipe_delete: "Delete",
    mark_complete: "Mark as completed",
    mark_active: "Reactivate",
    toggle: "Toggle",
    add_placeholder: "Add item",
    active: "Active",
    completed: "Completed",
    nothing_active: "You have no to-do items!",
    menu: "Menu",
    list_info: "More info",
    delete_list: "Delete list",
    confirm_delete_list_title: "Remove {name}?",
    confirm_delete_list_text:
      "Are you sure you want to remove this list and all of its items?",
    restart_required:
      "Restart Home Assistant to finish removing this to-do list",
    duplicates: "Delete duplicate items",
    remove_completed: "Remove all completed items",
    confirm_completed: "Remove all completed items ({count})?",
  },
  de: {
    entity_required: "Bitte eine todo.* Entität angeben (entity: todo.xyz)",
    todo_lists: "To-do-Listen",
    select_list: "To-do-Liste auswählen",
    add_item: "Eintrag hinzufügen",
    task_name: "Name der Aufgabe",
    edit_item: "Eintrag bearbeiten",
    description: "Beschreibung",
    due_date: "Fälligkeitsdatum",
    save_item: "Eintrag speichern",
    delete_item: "Eintrag löschen",
    confirm_delete_item: "Möchtest du diesen Eintrag löschen?",
    cancel: "Abbrechen",
    error: "Fehler: {msg}",
    confirm_duplicates:
      "{count} {count, doppelten Eintrag, doppelte Einträge} löschen?",
    duplicates_deleted: "{count} {count, Duplikat, Duplikate} gelöscht",
    swipe_complete: "Erledigt",
    swipe_reopen: "unerledigt",
    swipe_delete: "Löschen",
    mark_complete: "Als erledigt markieren",
    mark_active: "Wieder aktivieren",
    toggle: "Umschalten",
    duplicates: "Doppelte Einträge löschen",
    menu: "Menü",
    list_info: "Detailansicht",
    delete_list: "Liste löschen",
    confirm_delete_list_title: "{name} entfernen?",
    confirm_delete_list_text:
      "Möchtest du diese Liste und alle darin enthaltenen Einträge wirklich entfernen?",
    restart_required:
      "Starte Home Assistant neu, um das Entfernen dieser To-do-Liste abzuschließen.",
    remove_completed: "Erledigte Einträge entfernen",
    confirm_completed: "Erledigte Einträge ({count}) entfernen?",
    add_placeholder: "Eintrag hinzufügen",
    active: "Aktiv",
    completed: "Erledigt",
    nothing_active: "Du hast keine Aufgaben!",
  },
};

// Picks "de" or "en" from a language tag like "de-AT"; falls back to English.
const stcLang = (tag) =>
  String(tag || "")
    .toLowerCase()
    .startsWith("de")
    ? "de"
    : "en";

// Formats a string: {name} placeholders and simple plurals {count, one, other}.
const stcFormat = (template, vars = {}) =>
  template
    .replace(/\{(\w+), ([^,}]+), ([^}]+)\}/g, (_, k, one, other) =>
      Number(vars[k]) === 1 ? one : other,
    )
    .replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));

const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const norm = (s, lang) =>
  String(s ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase(lang);

const isTodoEntity = (entity) =>
  typeof entity === "string" && entity.startsWith("todo.") && entity.length > 5;

const entityRequired = (config) =>
  STC_STRINGS[stcLang(config?.language || navigator.language)].entity_required;

const STC_DEFAULT_ICON = "mdi:clipboard-list";
// Integration icon translations (frontend/get_icons), cached per platform and shared by all cards.
const STC_PLATFORM_ICONS = new Map();

class SwipeTodoCard extends HTMLElement {
  constructor() {
    super();
    this._items = [];
    this._dragging = false;
    this._pendingRender = false;
    this._reorder = null;
    this._subscriptionVersion = 0;
    this.attachShadow({ mode: "open" });
  }

  static getStubConfig(hass) {
    const e = Object.keys(hass?.states || {}).find((k) =>
      k.startsWith("todo."),
    );
    return { entity: e || "todo.einkaufsliste" };
  }

  setConfig(config) {
    if (!isTodoEntity(config?.entity)) throw new Error(entityRequired(config));
    const old = this._config?.entity;
    this._config = { show_completed: true, threshold: 0.3, ...config };
    this._initialEntity = config.entity;
    if (old && old !== this._config.entity) this._subscribe();
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    const oldLang = this._lang();
    const oldEntities = JSON.stringify(this._todoEntities());
    const entity = this._config?.entity;
    const oldFeatures =
      this._hass?.states?.[entity]?.attributes?.supported_features;
    this._hass = hass;
    if (first && this.isConnected) this._subscribe();
    if (
      first ||
      oldFeatures !== hass?.states?.[entity]?.attributes?.supported_features ||
      this._lang() !== oldLang ||
      oldEntities !== JSON.stringify(this._todoEntities())
    ) {
      this._requestRender();
    }
  }

  _todoEntities() {
    const states = this._hass?.states || {};
    const entities = Object.entries(states)
      .filter(([entity]) => entity.startsWith("todo."))
      .map(([entity, state]) => ({
        entity,
        name: String(state.attributes?.friendly_name || entity),
        icon: this._entityIcon(entity),
      }));
    const selected = this._config?.entity;
    if (selected && !entities.some((item) => item.entity === selected)) {
      entities.push({
        entity: selected,
        name: String(states[selected]?.attributes?.friendly_name || selected),
        icon: this._entityIcon(selected),
      });
    }
    const language = this._hass?.locale?.language || this._lang();
    return entities.sort(
      (a, b) =>
        a.name.localeCompare(b.name, language) ||
        a.entity.localeCompare(b.entity),
    );
  }

  // Same precedence as the Home Assistant frontend: state attribute, entity
  // registry icon, the integration's icon translation, then the domain default.
  _entityIcon(entity) {
    const state = this._hass?.states?.[entity];
    const registry = this._hass?.entities?.[entity];
    if (state?.attributes?.icon) return state.attributes.icon;
    if (registry?.icon) return registry.icon;
    if (registry?.platform && registry.translation_key) {
      const icons = this._platformIcons(registry.platform);
      const icon = icons?.todo?.[registry.translation_key]?.default;
      if (icon) return icon;
    }
    return STC_DEFAULT_ICON;
  }

  // Returns the cached icon translations of an integration, or null while they load.
  _platformIcons(platform) {
    const cached = STC_PLATFORM_ICONS.get(platform);
    if (cached !== undefined) return cached instanceof Promise ? null : cached;
    const loading = this._hass
      .callWS({ type: "frontend/get_icons", category: "entity", integration: platform })
      .then(
        (result) => result?.resources?.[platform] || {},
        () => ({}),
      )
      .then((icons) => {
        STC_PLATFORM_ICONS.set(platform, icons);
        this._requestRender();
        return icons;
      });
    STC_PLATFORM_ICONS.set(platform, loading);
    return null;
  }

  // Language: card option > Home Assistant user language > browser language.
  _lang() {
    return stcLang(
      this._config?.language ||
        this._hass?.locale?.language ||
        this._hass?.language ||
        navigator.language,
    );
  }

  _t(key, vars) {
    const table = STC_STRINGS[this._lang()];
    return stcFormat(table[key] ?? STC_STRINGS.en[key] ?? key, vars);
  }

  connectedCallback() {
    if (!this._config) return;
    this._loadComponents();
    if (this._hass && !this._unsub) this._subscribe();
  }

  async _loadComponents() {
    if (customElements.get("ha-card")) return;
    try {
      const helpers = await window.loadCardHelpers();
      helpers.createCardElement({
        type: "todo-list",
        entity: this._config.entity,
      });
    } catch (e) {
      this._error = e?.message || String(e);
      this._requestRender();
    }
  }

  disconnectedCallback() {
    this._cancelReorder();
    this._unsubscribe();
  }

  getCardSize() {
    return 3 + Math.ceil(this._items.length / 2);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  async _subscribe() {
    this._unsubscribe();
    if (!this._hass || !this._config) return;
    const version = this._subscriptionVersion;
    const entity = this._config.entity;
    this._error = null;
    try {
      const unsubscribe = await this._hass.connection.subscribeMessage(
        (msg) => {
          if (version !== this._subscriptionVersion) return;
          const items = msg.items || [];
          // The confirmation of an optimistic change must not restart the animation
          if (JSON.stringify(items) === JSON.stringify(this._items)) return;
          this._items = items;
          this._requestRender();
        },
        { type: "todo/item/subscribe", entity_id: entity },
      );
      if (version !== this._subscriptionVersion) unsubscribe();
      else this._unsub = unsubscribe;
    } catch (e) {
      if (version !== this._subscriptionVersion) return;
      this._error = e?.message || String(e);
      this._render();
    }
  }

  _unsubscribe() {
    this._subscriptionVersion++;
    if (this._unsub) {
      try {
        this._unsub();
      } catch (e) {
        /* ignore */
      }
    }
    this._unsub = null;
  }

  _requestRender() {
    if (this._dragging) this._pendingRender = true;
    else this._render();
  }

  _selectList(entity) {
    if (
      !entity ||
      entity === this._config.entity ||
      !this._todoEntities().some((item) => item.entity === entity)
    )
      return;
    this._cancelReorder();
    this._config = { ...this._config, entity };
    this._items = [];
    this._error = null;
    this._unsubscribe();
    const input = this.shadowRoot.querySelector(".add input");
    if (input) input.value = "";
    if (this._customPanel) this.shadowRoot.querySelector(".main").scrollTop = 0;
    this._render();
    this._subscribe();
  }

  // Opens the add dialog, or the edit dialog when an item is given.
  _showItemDialog(item) {
    const entity = this._config.entity;
    this.dispatchEvent(
      new CustomEvent("show-dialog", {
        detail: {
          dialogTag: "swipe-todo-add-dialog",
          dialogImport: () => Promise.resolve(),
          dialogParams: { card: this, entity, item },
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  _showAddItem() {
    this._showItemDialog();
  }

  _supports(feature) {
    const supported = Number(
      this._hass?.states?.[this._config?.entity]?.attributes
        ?.supported_features,
    );
    return (supported & feature) !== 0;
  }

  // Home Assistant's more-info dialog; admins reach the entity settings (name, icon) there.
  _showListInfo() {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId: this._config.entity },
        bubbles: true,
        composed: true,
      }),
    );
  }

  // Deletes a local to-do list by removing its config entry, like the to-do panel.
  async _deleteList() {
    const entity = this._config.entity;
    const name =
      this._hass?.states?.[entity]?.attributes?.friendly_name || entity;
    if (
      !confirm(
        `${this._t("confirm_delete_list_title", { name })}\n\n${this._t("confirm_delete_list_text")}`,
      )
    )
      return;
    try {
      const entry = await this._hass.callWS({
        type: "config/entity_registry/get",
        entity_id: entity,
      });
      if (entry.platform !== "local_todo" || !entry.config_entry_id) return;
      const result = await this._hass.callApi(
        "DELETE",
        `config/config_entries/entry/${entry.config_entry_id}`,
      );
      const next = this._todoEntities().find((item) => item.entity !== entity);
      if (next) this._selectList(next.entity);
      if (result?.require_restart) this._toast(this._t("restart_required"));
    } catch (e) {
      this._toast(this._t("error", { msg: e?.message || e }));
    }
  }

  _call(service, data) {
    return this._hass
      .callService("todo", service, data, { entity_id: this._config.entity })
      .catch((e) => {
        this._toast(this._t("error", { msg: e?.message || e }));
        this._subscribe(); // undo optimistic changes
        return false;
      });
  }

  _toast(message) {
    this.dispatchEvent(
      new CustomEvent("hass-notification", {
        detail: { message },
        bubbles: true,
        composed: true,
      }),
    );
  }

  _duplicateItems() {
    const groups = new Map();
    for (const it of this._items) {
      const k = norm(it.summary, this._hass?.locale?.language || this._lang());
      if (!k) continue;
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(it);
    }
    const remove = [];
    for (const list of groups.values()) {
      if (list.length < 2) continue;
      const keep = list.find((i) => i.status === "needs_action") || list[0];
      list.forEach((i) => {
        if (i !== keep) remove.push(i);
      });
    }
    return remove;
  }

  async _removeDuplicates() {
    const remove = this._duplicateItems();
    if (!remove.length) return;
    const names = [...new Set(remove.map((i) => i.summary))]
      .slice(0, 10)
      .join(", ");
    if (
      !confirm(
        `${this._t("confirm_duplicates", { count: remove.length })}\n\n${names}${remove.length > 10 ? " …" : ""}`,
      )
    )
      return;
    const success = await this._call("remove_item", {
      item: remove.map((i) => i.uid),
    });
    if (success !== false)
      this._toast(this._t("duplicates_deleted", { count: remove.length }));
  }

  async _removeCompleted() {
    const completed = this._items.filter((it) => it.status === "completed");
    if (!completed.length) return;
    if (!confirm(this._t("confirm_completed", { count: completed.length })))
      return;
    this._items = this._items.filter((it) => it.status !== "completed");
    this._requestRender();
    await this._call("remove_item", { item: completed.map((it) => it.uid) });
  }

  _canReorder() {
    const supported =
      Number(
        this._hass?.states?.[this._config?.entity]?.attributes
          ?.supported_features,
      ) || 0;
    return (supported & STC_MOVE_TODO_ITEM) !== 0;
  }

  _cancelReorder() {
    const reorder = this._reorder;
    if (!reorder) return;
    window.removeEventListener("pointerup", reorder.finish);
    window.removeEventListener("pointercancel", reorder.finish);
    reorder.fg.classList.remove("reorder-chosen");
    const rows = new Map(
      [...this.shadowRoot.querySelectorAll(".row.open")].map((row) => [
        row.dataset.uid,
        row,
      ]),
    );
    const anchor = this.shadowRoot.querySelector('[data-flip="sec-done"]');
    for (const uid of reorder.originalOrder) {
      const row = rows.get(uid);
      if (row) row.parentNode.insertBefore(row, anchor);
    }
    this._reorder = null;
    this._dragging = false;
    this._pendingRender = false;
  }

  _render() {
    if (!this._config) return;
    const c = this._config;
    const customPanel = this._customPanel;
    const open = this._items.filter((i) => i.status !== "completed");
    const done = this._items.filter((i) => i.status === "completed");
    const duplicates = this._duplicateItems();
    const prevInput = this.shadowRoot.querySelector(".add input");
    const keepVal = prevInput ? prevInput.value : "";
    const keepFocus = prevInput && this.shadowRoot.activeElement === prevInput;
    const focused = this.shadowRoot.activeElement;
    const focusList = focused?.matches(".lists, .lists ha-button, .list-row");
    const mainScroll =
      customPanel && this.shadowRoot.querySelector(".main")?.scrollTop;
    const paneScroll =
      customPanel && this.shadowRoot.querySelector(".list-pane")?.scrollTop;
    const title =
      (c.entity === this._initialEntity ? c.title : undefined) ??
      this._hass?.states?.[c.entity]?.attributes?.friendly_name ??
      c.entity;
    const entities = this._todoEntities();
    const before = this._flipSnapshot();
    const listSelector = `
      <ha-dropdown class="lists">
        <ha-button slot="trigger" aria-label="${esc(this._t("select_list"))}">
          <div>${esc(title)}</div><ha-icon slot="end" icon="mdi:chevron-down"></ha-icon>
        </ha-button>
        ${entities
          .map(
            (item) =>
              `<ha-dropdown-item value="${esc(item.entity)}" ${item.entity === c.entity ? "selected" : ""}>
                <ha-icon slot="icon" icon="${esc(item.icon)}"></ha-icon>${esc(item.name)}
              </ha-dropdown-item>`,
          )
          .join("")}
      </ha-dropdown>`;

    // One overflow menu per section, like the Home Assistant to-do card.
    const sectionMenu = (action, label, icon, enabled) => `
      <ha-dropdown class="sec-menu" placement="bottom-end">
        <ha-icon-button slot="trigger" label="${esc(this._t("menu"))}"><ha-icon icon="mdi:dots-vertical"></ha-icon></ha-icon-button>
        <ha-dropdown-item value="${action}" variant="danger" ${enabled ? "" : "disabled"}>
          <ha-icon slot="icon" icon="${icon}"></ha-icon>${esc(label)}
        </ha-dropdown-item>
      </ha-dropdown>`;

    // List menu like the Home Assistant to-do panel: more-info (admins can edit
    // name and icon there) and, for admins, deleting a local to-do list.
    const canDeleteList =
      this._hass?.user?.is_admin &&
      this._hass?.entities?.[c.entity]?.platform === "local_todo";
    const listMenu = `
      <ha-dropdown class="list-menu" placement="bottom-end">
        <ha-icon-button slot="trigger" label="${esc(this._t("menu"))}"><ha-icon icon="mdi:dots-vertical"></ha-icon></ha-icon-button>
        <ha-dropdown-item value="info">
          <ha-icon slot="icon" icon="mdi:information-outline"></ha-icon>${esc(this._t("list_info"))}
        </ha-dropdown-item>
        ${
          canDeleteList
            ? `<wa-divider></wa-divider>
        <ha-dropdown-item value="delete" variant="danger">
          <ha-icon slot="icon" icon="mdi:delete"></ha-icon>${esc(this._t("delete_list"))}
        </ha-dropdown-item>`
            : ""
        }
      </ha-dropdown>`;

    const row = (it) => {
      const isDone = it.status === "completed";
      return `
      <div class="row ${isDone ? "done" : "open"}" data-uid="${esc(it.uid)}" data-flip="row-${esc(it.uid)}">
        <div class="bg bg-right ${isDone ? "uncomplete" : "complete"}"></div>
        <div class="bg bg-left ${isDone ? "delete" : "complete"}"></div>
        <div class="fg">
          <button class="chk" title="${esc(this._t(isDone ? "mark_active" : "mark_complete"))}" aria-label="${esc(this._t("toggle"))}">
            <ha-icon icon="${isDone ? "mdi:checkbox-marked" : "mdi:checkbox-blank-outline"}"></ha-icon>
          </button>
          <span class="txt">${esc(it.summary)}${it.description ? `<small>${esc(it.description)}</small>` : ""}</span>
        </div>
      </div>`;
    };

    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; }
        .layout { min-width:0; container-type:inline-size; }
        .workspace { display:flex; }
        .list-pane { display:none; }
        .main { flex:1; min-width:0; }
        :host([panel]) .main { padding:var(--ha-space-2, 8px); padding-bottom:96px; }
        :host([panel]) ha-card { max-width:500px; margin-inline:auto; }
        :host([panel]) .list-pane { flex:0 0 250px; border-inline-end:1px solid var(--divider-color);
          box-sizing:border-box; padding:var(--ha-space-2, 8px) 0; }
        .list-row { display:block; width:100%; padding:0; border:0; background:transparent;
          color:var(--primary-text-color); font:inherit; text-align:start; cursor:pointer; }
        .list-row span { display:flex; align-items:center; gap:var(--ha-space-4, 16px); min-height:48px;
          padding-inline:var(--ha-space-4, 16px); }
        .list-row:hover { background:var(--secondary-background-color); }
        .list-row[aria-current="true"] { color:var(--primary-color);
          background:var(--ha-color-fill-primary-quiet-resting, var(--secondary-background-color)); }
        .list-row:focus-visible { outline:2px solid var(--primary-color); outline-offset:-2px; }
        .list-row ha-icon { flex:none; }
        @container (min-width:751px) {
          :host([panel]) .list-pane { display:block; }
          :host([panel]) .lists { display:none; }
          :host([panel]) .wide-title { display:block; }
          .panel-header .panel-title { display:block; }
        }
        .wide-title { display:none; flex:1; min-width:0; margin:0;
          font-size:var(--ha-card-header-font-size, 20px); font-weight:400; color:var(--primary-text-color); }
        .fab { position:fixed; z-index:4;
          inset-inline-end:calc(16px + var(--safe-area-inset-right, 0px));
          bottom:calc(16px + var(--safe-area-inset-bottom, 0px));
          --ha-button-box-shadow:var(--ha-box-shadow-l); }
        .lists { flex:1; min-width:0; max-width:100%; }
        .lists ha-button { max-width:100%; --ha-font-size-m:var(--ha-font-size-l, 16px); }
        .lists ha-button div { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .lists ha-dropdown-item { max-width:80vw; }
        ha-card { padding: 0 0 8px; overflow:hidden; }
        .head { display:flex; align-items:center; gap:8px; padding: 12px 16px 0; }
        :host(swipe-todo-panel) {
          --panel-safe-height:calc(var(--safe-area-inset-top, 0px) + var(--safe-area-inset-bottom, 0px));
          height:calc(100vh - var(--panel-safe-height));
          height:calc(100dvh - var(--panel-safe-height));
          overflow:hidden;
        }
        :host(swipe-todo-panel) .layout { display:flex; flex-direction:column; height:100%; }
        :host(swipe-todo-panel) .workspace { flex:1; min-height:0; }
        :host(swipe-todo-panel) .main, :host(swipe-todo-panel) .list-pane {
          overflow:auto; overscroll-behavior:contain;
        }
        .panel-header {
          display:flex; align-items:center; justify-content:space-between; gap:var(--ha-space-2, 8px);
          box-sizing:border-box; flex:none; height:var(--header-height, 56px);
          padding-inline:var(--ha-space-3, 12px); position:relative; z-index:2;
          color:var(--app-header-text-color, var(--primary-text-color));
          background:var(--app-header-background-color, var(--primary-background-color));
          border-bottom:var(--app-header-border-bottom);
        }
        .panel-navigation { display:flex; align-items:center; min-width:0; }
        .panel-navigation ha-menu-button { flex:none; }
        .panel-navigation .lists ha-button, .panel-title { margin-inline-start:var(--ha-space-6, 24px); }
        :host([narrow]) .panel-navigation .lists ha-button, :host([narrow]) .panel-title {
          margin-inline-start:var(--ha-space-2, 8px);
        }
        .panel-title { display:none; margin-block:0; margin-inline-end:0;
          font-size:var(--ha-font-size-xl, 20px); font-weight:400; }
        .sec-menu ha-icon-button { color: var(--primary-text-color); }
        .list-menu { flex:none; }
        .list-menu ha-icon-button { color: inherit; }
        /* Add row: same look as ha-input (material appearance) with the plus button at the end */
        .add { padding: 16px; }
        .add-box { position:relative; display:flex; align-items:center; gap:8px; height:56px; box-sizing:border-box;
          padding: 0 16px; background: var(--ha-color-form-background, var(--secondary-background-color));
          border-radius: var(--ha-border-radius-sm, 4px) var(--ha-border-radius-sm, 4px) 0 0;
          transition: background-color var(--ha-animation-duration-fast, 150ms) ease-in-out; }
        .add-box:hover { background: var(--ha-color-form-background-hover, var(--secondary-background-color)); }
        .add-box::after { content:""; position:absolute; left:0; right:0; bottom:0; height:1px;
          background: var(--ha-color-border-neutral-loud, var(--secondary-text-color));
          transition: height var(--ha-animation-duration-fast, 150ms) ease-in-out,
            background-color var(--ha-animation-duration-fast, 150ms) ease-in-out; }
        .add-box:focus-within::after { height:2px; background: var(--primary-color); }
        .add input { flex:1; min-width:0; height:100%; padding:0; border:0; outline:none; background:transparent;
          font: inherit; font-size: var(--ha-font-size-l, 16px); color: var(--primary-text-color); }
        .add input::placeholder { color: var(--ha-color-neutral-60, var(--secondary-text-color)); }
        .add-btn { flex:none; width:32px; height:32px; padding:4px; border:0; border-radius:50%; display:flex;
          background:transparent; color: var(--primary-text-color); cursor:pointer; }
        .add-btn:hover { background: var(--ha-color-fill-neutral-quiet-hover, rgba(127,127,127,.12)); }
        .add-btn ha-icon { --mdc-icon-size: 24px; }
        .sec { display:flex; align-items:center; justify-content:space-between; min-height:48px;
          padding: 0 16px; margin-top: 8px; }
        .sec h2 { margin:0; color: var(--primary-text-color); font-size: inherit;
          font-weight: var(--ha-font-weight-medium, 500); }
        .divider { height:1px; margin: 10px 0; background: var(--divider-color); }
        .row { position:relative; overflow:hidden; user-select:none; -webkit-user-select:none; }
        /* Same look as the swipe actions in the Home Assistant to-do card (frontend PR):
           a pill fills the revealed gap and fades in with progress at a constant height. */
        .bg { position:absolute; inset:0; display:flex; align-items:center; padding: 0 var(--ha-space-2, 8px);
          box-sizing:border-box; pointer-events:none; visibility:hidden; }
        .bg.shown { visibility:visible; }
        .bg-right { justify-content:flex-start; }
        .bg-left  { justify-content:flex-end; }
        .pill { --pill-size: var(--ha-button-height, var(--button-height, 40px)); display:flex; align-items:center; gap: var(--ha-space-1, 4px);
          box-sizing:border-box; height: var(--pill-size); min-width: var(--pill-size);
          width: calc(var(--swipe-reveal, 0px) - 2 * var(--ha-space-2, 8px)); max-width: max-content;
          padding: 0 var(--ha-space-4, 16px) 0 var(--ha-space-2, 8px);
          overflow:hidden; white-space:nowrap; border-radius: var(--ha-border-radius-pill, 9999px);
          font-size: var(--ha-font-size-l, 16px); font-weight: var(--ha-font-weight-medium, 500); line-height: 1;
          color: var(--ha-color-white, #fff);
          background-color: var(--pill-color);
          opacity: var(--swipe-progress, 0);
          /* Dimmed until the action threshold, then abruptly brighter so the switch is clearly felt. */
          filter: brightness(0.7); }
        .bg.armed .pill { filter: brightness(1.1); }
        .pill ha-icon { --mdc-icon-size: 24px; flex: none; display:flex; }
        .pill span { min-width:0; overflow:hidden; text-overflow:ellipsis; }
        .bg.releasing .pill {
          transition: width var(--ha-animation-duration-fast, 150ms) ease-out,
            opacity var(--ha-animation-duration-fast, 150ms) ease-out; }
        .bg.complete { --pill-color: var(--ha-color-fill-success-loud-resting, var(--success-color, #43a047)); }
        .bg.uncomplete { --pill-color: var(--ha-color-fill-primary-loud-resting, var(--primary-color, #03a9f4)); }
        .bg.delete { --pill-color: var(--ha-color-fill-danger-loud-resting, var(--error-color, #db4437)); }
        .fg { position:relative; display:flex; align-items:center; gap:0; padding: 0 16px 0 21px; min-height: 40px;
          background: var(--card-background-color, var(--ha-card-background, #fff)); touch-action: pan-y; cursor: grab;
          transition: transform .2s ease; }
        .fg.dragging { transition: none; cursor: grabbing; }
        .fg.reorder-chosen { z-index:1; cursor:grabbing; border-radius:var(--ha-border-radius-sm, 8px);
          box-shadow:inset 0 0 0 2px var(--primary-color); }
        /* Checkbox like ha-checkbox: 18 px box at 26 px, text at 49 px; grey outline, primary color when checked */
        .chk { flex:none; width:28px; height:40px; padding:2px; box-sizing:border-box; background:none; border:0;
          border-radius:0; color: var(--secondary-text-color); cursor:pointer; display:flex; align-items:center; }
        .chk ha-icon { --mdc-icon-size: 24px; }
        .txt { flex:1; min-width:0; padding: 8px 0; color: var(--primary-text-color); word-break: break-word; }
        .txt small { display:block; color: var(--secondary-text-color); }
        .done .txt { text-decoration: line-through; }
        .done .chk { color: var(--primary-color); }
        .empty { display:inline-block; margin:0; padding: 16px 32px; color: var(--primary-text-color); }
        .err { padding: 12px 16px; color: var(--error-color); }
      </style>
      <div class="layout">
      ${
        customPanel
          ? `<header class="panel-header">
              <div class="panel-navigation">
                <ha-menu-button></ha-menu-button>
                ${listSelector}
                <h1 class="panel-title">${esc(customPanel.title || this._t("todo_lists"))}</h1>
              </div>
              ${listMenu}
            </header>`
          : ""
      }
      <div class="workspace">
      <nav class="list-pane" aria-label="${esc(this._t("select_list"))}">
        ${entities
          .map(
            (
              item,
            ) => `<button class="list-row" data-entity="${esc(item.entity)}" aria-current="${item.entity === c.entity}">
          <span><ha-icon icon="${esc(item.icon)}"></ha-icon>${esc(item.name)}</span>
        </button>`,
          )
          .join("")}
      </nav>
      <div class="main"${customPanel ? ' role="main"' : ""}>
      <ha-card>
        ${customPanel ? "" : `<div class="head">${listSelector}<h2 class="wide-title">${esc(title)}</h2>${listMenu}</div>`}
        <div class="add">
          <div class="add-box">
            <input type="text" placeholder="${esc(this._t("add_placeholder"))}" aria-label="${esc(this._t("add_item"))}" enterkeyhint="done">
            <button class="add-btn" aria-label="${esc(this._t("add_item"))}"><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>
        </div>
        ${this._error ? `<div class="err">${esc(this._error)}</div>` : ""}
        ${
          open.length
            ? `<div class="sec" data-flip="sec-open"><h2>${esc(this._t("active"))}</h2>${sectionMenu("dedupe", this._t("duplicates"), "mdi:content-duplicate", duplicates.length > 0)}</div>${open.map(row).join("")}`
            : `<p class="empty" data-flip="empty">${esc(this._t("nothing_active"))}</p>`
        }
        ${
          c.show_completed && done.length
            ? `<div class="sec-wrap" data-flip="sec-done"><div class="divider" role="separator"></div><div class="sec"><h2>${esc(this._t("completed"))}</h2>${sectionMenu("clear", this._t("remove_completed"), "mdi:delete-sweep", true)}</div></div>${done.map(row).join("")}`
            : ""
        }
      </ha-card>
      </div>
      </div>
      </div>
      ${(Number(this._hass?.states?.[c.entity]?.attributes?.supported_features) & 1) !== 0 ? `<ha-button class="fab" size="l"><ha-icon slot="start" icon="mdi:plus"></ha-icon>${esc(this._t("add_item"))}</ha-button>` : ""}`;

    this.toggleAttribute("panel", c.layout === "panel");
    if (mainScroll)
      this.shadowRoot.querySelector(".main").scrollTop = mainScroll;
    if (paneScroll)
      this.shadowRoot.querySelector(".list-pane").scrollTop = paneScroll;
    if (focusList) {
      const target = focused.matches(".list-row")
        ? this.shadowRoot.querySelector('.list-row[aria-current="true"]')
        : this.shadowRoot.querySelector(".lists ha-button");
      target?.focus({ preventScroll: true });
    }
    this.shadowRoot
      .querySelector(".lists")
      .addEventListener("wa-select", (ev) => {
        this._selectList(ev.detail.item.value);
      });
    this.shadowRoot
      .querySelectorAll(".list-row")
      .forEach((row) =>
        row.addEventListener("click", () =>
          this._selectList(row.dataset.entity),
        ),
      );
    this.shadowRoot
      .querySelector(".fab")
      ?.addEventListener("click", () => this._showAddItem());

    const input = this.shadowRoot.querySelector(".add input");
    input.value = keepVal;
    if (keepFocus) input.focus();
    const submitAdd = () => {
      const v = input.value.trim();
      if (!v) return;
      input.value = "";
      this._call("add_item", { item: v });
    };
    input.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") submitAdd();
    });
    this.shadowRoot.querySelector(".add-btn").addEventListener("click", () => {
      submitAdd();
      input.focus();
    });
    this.shadowRoot.querySelectorAll(".sec-menu").forEach((menu) =>
      menu.addEventListener("wa-select", (ev) => {
        const action = ev.detail?.item?.value;
        if (action === "dedupe") this._removeDuplicates();
        else if (action === "clear") this._removeCompleted();
      }),
    );
    this.shadowRoot
      .querySelector(".list-menu")
      ?.addEventListener("wa-select", (ev) => {
        const action = ev.detail?.item?.value;
        if (action === "info") this._showListInfo();
        else if (action === "delete") this._deleteList();
      });
    this.shadowRoot.querySelectorAll(".row").forEach((r) => this._bindRow(r));
    // ha-card renders its content asynchronously; measure only after it did.
    Promise.resolve(
      this.shadowRoot.querySelector("ha-card")?.updateComplete,
    ).then(() => this._flipPlay(before));
  }

  // FLIP: remember where elements were before re-rendering ...
  _flipSnapshot() {
    const pos = new Map();
    this.shadowRoot
      .querySelectorAll("[data-flip]")
      .forEach((el) =>
        pos.set(el.dataset.flip, el.getBoundingClientRect().top),
      );
    return pos;
  }

  // ... then let them glide from there to their new position; new elements fade in.
  _flipPlay(before) {
    if (!before.size || STC_REDUCED_MOTION.matches) return;
    const opts = { duration: STC_MOVE_MS, easing: "ease-in-out" };
    const moved =
      this._moved && Date.now() - this._moved.at < STC_MOVE_MS
        ? `row-${this._moved.uid}`
        : null;
    const movedX = this._moved?.dx || 0;
    this.shadowRoot.querySelectorAll("[data-flip]").forEach((el) => {
      const old = before.get(el.dataset.flip);
      if (old === undefined) {
        el.animate([{ opacity: 0 }, { opacity: 1 }], opts);
        return;
      }
      const dy = old - el.getBoundingClientRect().top;
      const isMoved = moved && el.dataset.flip === moved;
      if (Math.abs(dy) < 1 && !(isMoved && Math.abs(movedX) >= 1)) return;
      if (isMoved) {
        // The item the user acted on travels from where it was released, above
        // the others and slightly lifted, on a curve: the vertical part eases
        // out and the horizontal part eases in, so it leaves vertically and
        // arrives horizontally.
        el.style.zIndex = "1";
        const shadow = "0 4px 12px rgba(0,0,0,.25)";
        el.animate(
          [
            { transform: `translateY(${dy}px)`, boxShadow: shadow },
            { boxShadow: shadow, offset: 0.8 },
            { transform: "none", boxShadow: "none" },
          ],
          { duration: STC_MOVE_MS, easing: "cubic-bezier(0, 0, 0.2, 1)" },
        ).finished.then(
          () => {
            el.style.zIndex = "";
          },
          () => {},
        );
        if (Math.abs(movedX) >= 1)
          el.animate(
            [{ transform: `translateX(${movedX}px)` }, { transform: "none" }],
            {
              duration: STC_MOVE_MS,
              easing: "cubic-bezier(0.4, 0, 1, 1)",
              composite: "add",
            },
          );
        return;
      }
      el.animate(
        [{ transform: `translateY(${dy}px)` }, { transform: "none" }],
        opts,
      );
    });
  }

  _itemByUid(uid) {
    return this._items.find((i) => i.uid === uid);
  }

  // dx: horizontal offset at which the swipe was released, used by the move animation
  _act(it, action, dx = 0) {
    if (!it) return;
    // Optimistic change, so the list rearranges without waiting for Home Assistant
    this._items =
      action === "delete"
        ? this._items.filter((i) => i.uid !== it.uid)
        : this._items.map((i) =>
            i.uid === it.uid
              ? {
                  ...i,
                  status: action === "complete" ? "completed" : "needs_action",
                }
              : i,
          );
    this._moved = { uid: it.uid, at: Date.now(), dx };
    this._requestRender();
    if (action === "complete")
      return this._call("update_item", { item: it.uid, status: "completed" });
    if (action === "reopen")
      return this._call("update_item", {
        item: it.uid,
        status: "needs_action",
      });
    if (action === "delete") return this._call("remove_item", { item: it.uid });
  }

  _beginReorder(row, fg, pointerId, pointerType) {
    if (this._reorder || !this._canReorder()) return;
    this._reorder = {
      uid: row.dataset.uid,
      row,
      fg,
      pointerId,
      pointerType,
      originalOrder: [...this.shadowRoot.querySelectorAll(".row.open")].map(
        (item) => item.dataset.uid,
      ),
    };
    const finish = (ev) => {
      if (ev.pointerId === pointerId) this._finishReorder();
    };
    this._reorder.finish = finish;
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
    this._dragging = true;
    fg.classList.add("reorder-chosen");
    try {
      fg.setPointerCapture(pointerId);
    } catch (e) {
      /* pointer may have ended */
    }
  }

  _moveReorder(pointerY) {
    const reorder = this._reorder;
    if (!reorder) return;
    const rows = [...this.shadowRoot.querySelectorAll(".row.open")];
    const anchor = rows.find(
      (row) =>
        row !== reorder.row &&
        pointerY <
          row.getBoundingClientRect().top +
            row.getBoundingClientRect().height / 2,
    );
    // null appends after the last active row when there is no completed section
    const insertion =
      anchor || this.shadowRoot.querySelector('[data-flip="sec-done"]');
    if (reorder.row.nextElementSibling === insertion) return;

    const before = new Map(
      rows.map((row) => [row, row.getBoundingClientRect().top]),
    );
    reorder.row.parentNode.insertBefore(reorder.row, insertion);
    const order = [...this.shadowRoot.querySelectorAll(".row.open")].map(
      (row) => row.dataset.uid,
    );
    if (order.every((uid, index) => uid === reorder.currentOrder?.[index]))
      return;
    reorder.currentOrder = order;
    if (STC_REDUCED_MOTION.matches) return;

    for (const row of rows) {
      const fg = row.querySelector(".fg");
      const deltaY = before.get(row) - row.getBoundingClientRect().top;
      if (Math.abs(deltaY) < 1) continue;
      this._reorderAnimations ||= new WeakMap();
      this._reorderAnimations.get(fg)?.cancel();
      const animation = fg.animate(
        [
          { transform: `translateY(${deltaY}px)` },
          { transform: "translateY(0)" },
        ],
        { duration: STC_REORDER_ANIMATION_MS, easing: "ease-out" },
      );
      this._reorderAnimations.set(fg, animation);
    }
  }

  _finishReorder() {
    const reorder = this._reorder;
    if (!reorder) return;
    window.removeEventListener("pointerup", reorder.finish);
    window.removeEventListener("pointercancel", reorder.finish);
    this._reorder = null;
    reorder.fg.classList.remove("reorder-chosen");
    this._dragging = false;

    const order = [...this.shadowRoot.querySelectorAll(".row.open")].map(
      (row) => row.dataset.uid,
    );
    const changed = order.some(
      (uid, index) => uid !== reorder.originalOrder[index],
    );
    const pendingRender = this._pendingRender;
    this._pendingRender = false;
    if (!changed) {
      if (pendingRender) this._render();
      return;
    }

    const byUid = new Map(this._items.map((item) => [item.uid, item]));
    this._items = [
      ...order.map((uid) => byUid.get(uid)).filter(Boolean),
      ...this._items.filter((item) => item.status === "completed"),
    ];
    this._render();

    const newIndex = order.indexOf(reorder.uid);
    const previous_uid = newIndex > 0 ? order[newIndex - 1] : undefined;
    this._hass
      .callWS({
        type: "todo/item/move",
        entity_id: this._config.entity,
        uid: reorder.uid,
        previous_uid,
      })
      .catch((e) => {
        this._toast(this._t("error", { msg: e?.message || e }));
        this._subscribe();
      });
  }

  _bindRow(row) {
    const fg = row.querySelector(".fg");
    const bgL = row.querySelector(".bg-left");
    const bgR = row.querySelector(".bg-right");
    const uid = row.dataset.uid;
    let x0 = 0,
      y0 = 0,
      dx = 0,
      active = false,
      horiz = false,
      pid = null,
      releaseTimer = null,
      reorderTimer = null;

    row.querySelector(".chk").addEventListener("click", (ev) => {
      ev.stopPropagation();
      const it = this._itemByUid(uid);
      this._act(it, it?.status === "completed" ? "reopen" : "complete");
    });

    const limitFor = () =>
      Math.max(70, (row.clientWidth || 300) * this._config.threshold);
    const setProgress = (offset) => {
      row.style.setProperty("--swipe-reveal", `${Math.abs(offset)}px`);
      row.style.setProperty(
        "--swipe-progress",
        String(Math.min(1, Math.abs(offset) / limitFor())),
      );
    };

    const reset = () => {
      clearTimeout(reorderTimer);
      fg.classList.remove("dragging");
      fg.style.transform = "";
      setProgress(0);
      for (const bg of [bgL, bgR]) {
        bg.classList.remove("armed");
        if (bg.classList.contains("shown")) bg.classList.add("releasing");
      }
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => {
        bgL.classList.remove("shown", "releasing");
        bgR.classList.remove("shown", "releasing");
      }, STC_RELEASE_MS);
      active = horiz = false;
      this._dragging = false;
      if (this._pendingRender) {
        this._pendingRender = false;
        setTimeout(() => this._render(), 220);
      }
    };

    fg.addEventListener("pointerdown", (ev) => {
      if (ev.button !== undefined && ev.button !== 0) return;
      if (ev.target.closest(".chk")) return;
      if (
        ev.pointerType === "touch" &&
        (ev.clientX < STC_EDGE_ZONE ||
          ev.clientX > window.innerWidth - STC_EDGE_ZONE)
      )
        return;
      x0 = ev.clientX;
      y0 = ev.clientY;
      dx = 0;
      active = true;
      horiz = false;
      pid = ev.pointerId;
      if (row.classList.contains("open") && this._canReorder()) {
        reorderTimer = setTimeout(() => {
          if (active && !horiz)
            this._beginReorder(row, fg, pid, ev.pointerType);
        }, STC_REORDER_HOLD_MS);
      }
    });

    fg.addEventListener("pointermove", (ev) => {
      if (this._reorder?.pointerId === ev.pointerId) {
        ev.preventDefault();
        this._moveReorder(ev.clientY);
        return;
      }
      if (!active || ev.pointerId !== pid) return;
      const mx = ev.clientX - x0,
        my = ev.clientY - y0;
      if (Math.abs(mx) >= 10 || Math.abs(my) >= 10) clearTimeout(reorderTimer);
      if (!horiz) {
        if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) {
          active = false;
          return;
        } // vertical scroll
        if (Math.abs(mx) < 10) return;
        horiz = true;
        this._dragging = true;
        // Pills are created on first use only: hundreds of ha-icons slow down every render
        if (!bgR.firstChild) {
          const isDone = row.classList.contains("done");
          const pill = (icon, key) =>
            `<div class="pill"><ha-icon icon="${icon}"></ha-icon><span>${esc(this._t(key))}</span></div>`;
          bgR.innerHTML = pill(
            isDone ? "mdi:checkbox-blank-outline" : "mdi:check",
            isDone ? "swipe_reopen" : "swipe_complete",
          );
          bgL.innerHTML = pill(
            isDone ? "mdi:delete" : "mdi:check",
            isDone ? "swipe_delete" : "swipe_complete",
          );
        }
        fg.classList.add("dragging");
        try {
          fg.setPointerCapture(pid);
        } catch (e) {
          /* ignore */
        }
      }
      ev.preventDefault();
      dx = mx;
      fg.style.transform = `translateX(${dx}px)`;
      setProgress(dx);
      const armed = Math.abs(dx) >= limitFor();
      const shown = dx > 0 ? bgR : bgL;
      const hidden = dx > 0 ? bgL : bgR;
      clearTimeout(releaseTimer);
      shown.classList.remove("releasing");
      shown.classList.add("shown");
      shown.classList.toggle("armed", armed);
      hidden.classList.remove("shown", "armed", "releasing");
    });

    const end = (ev) => {
      clearTimeout(reorderTimer);
      if (this._reorder?.pointerId === ev.pointerId) {
        active = false;
        this._finishReorder();
        return;
      }
      if (!active || (ev && ev.pointerId !== pid)) return;
      if (!horiz) {
        active = false;
        // A plain tap (no swipe, no hold) opens the item for editing
        if (ev && this._supports(STC_UPDATE_TODO_ITEM)) {
          const it = this._itemByUid(uid);
          if (it) this._showItemDialog(it);
        }
        return;
      }
      if (Math.abs(dx) >= limitFor()) {
        const it = this._itemByUid(uid);
        const dir = dx < 0 ? "left" : "right";
        const action =
          it?.status === "completed"
            ? dir === "left"
              ? "delete"
              : "reopen"
            : "complete";
        const releasedAt = dx;
        reset();
        this._act(it, action, releasedAt);
      } else {
        reset();
      }
    };
    fg.addEventListener("pointerup", end);
    fg.addEventListener("pointercancel", (ev) => {
      if (this._reorder?.pointerId === ev.pointerId) this._finishReorder();
      else reset();
    });
    fg.addEventListener(
      "touchmove",
      (ev) => {
        if (this._reorder?.pointerType === "touch") ev.preventDefault();
      },
      { passive: false },
    );
  }
}

class SwipeTodoPanel extends SwipeTodoCard {
  set narrow(narrow) {
    this.toggleAttribute("narrow", narrow);
  }

  set panel(panel) {
    this._customPanel = panel;
    if (!isTodoEntity(panel?.config?.entity)) {
      this.shadowRoot.textContent = entityRequired(panel?.config);
      return;
    }
    this.setConfig({ ...panel.config, layout: "panel" });
  }
}

class SwipeTodoAddDialog extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async showDialog({ card, entity, item }) {
    this._closed = false;
    this._card = card;
    this._entity = entity;
    this._item = item || null;
    const t = (key) => card._t(key);
    const editing = Boolean(item);
    const canDescribe = card._supports(STC_SET_DESCRIPTION);
    const canDue = card._supports(STC_SET_DUE_DATE | STC_SET_DUE_DATETIME);
    const due = item?.due || "";
    // Keep an existing time of day; new due dates are plain dates like in Home Assistant
    const dueType =
      due.includes("T") && card._supports(STC_SET_DUE_DATETIME)
        ? "datetime-local"
        : "date";
    const dueValue = dueType === "date" ? due.slice(0, 10) : due.slice(0, 16);
    this.shadowRoot.innerHTML = `
      <style>
        form { padding:var(--ha-space-4, 16px) var(--ha-space-6, 24px); display:flex; flex-direction:column;
          gap:var(--ha-space-4, 16px); }
        label { display:block; color:var(--secondary-text-color); margin-bottom:var(--ha-space-2, 8px); }
        input, textarea { box-sizing:border-box; width:100%; min-height:48px; padding:var(--ha-space-3, 12px);
          border:1px solid var(--divider-color); border-radius:var(--ha-border-radius-sm, 8px);
          font:inherit; background:var(--card-background-color); color:var(--primary-text-color); }
        textarea { resize:vertical; min-height:72px; }
        input:focus-visible, textarea:focus-visible { outline:2px solid var(--primary-color); }
        .error { color:var(--error-color); margin:0; }
        .delete { margin-inline-end:auto; }
      </style>
      <ha-dialog open width="medium" header-title="${esc(t(editing ? "edit_item" : "add_item"))}"
        header-subtitle="${esc(card._hass.states[entity]?.attributes?.friendly_name || entity)}">
        <form>
          <div><label for="summary">${esc(t("task_name"))}</label>
            <input id="summary" name="summary" required autofocus autocomplete="off" value="${esc(item?.summary || "")}"></div>
          ${canDescribe ? `<div><label for="description">${esc(t("description"))}</label><textarea id="description" name="description">${esc(item?.description || "")}</textarea></div>` : ""}
          ${canDue ? `<div><label for="due">${esc(t("due_date"))}</label><input id="due" name="due" type="${dueType}" value="${esc(dueValue)}"></div>` : ""}
          <p class="error" role="alert" hidden></p>
        </form>
        <ha-dialog-footer slot="footer">
          ${editing && card._supports(STC_DELETE_TODO_ITEM) ? `<ha-button class="delete" slot="secondaryAction" appearance="plain" variant="danger">${esc(t("delete_item"))}</ha-button>` : ""}
          <ha-button class="cancel" slot="secondaryAction" appearance="plain">${esc(t("cancel"))}</ha-button>
          <ha-button class="submit" slot="primaryAction" ${editing ? "" : "disabled"}>${esc(t(editing ? "save_item" : "add_item"))}</ha-button>
        </ha-dialog-footer>
      </ha-dialog>`;
    const root = this.shadowRoot;
    const input = root.querySelector("#summary");
    const submit = root.querySelector(".submit");
    const form = root.querySelector("form");
    input.addEventListener("input", () => {
      submit.disabled = !input.value.trim();
    });
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      this._submit();
    });
    form.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" && ev.target.localName !== "textarea") {
        ev.preventDefault();
        this._submit();
      }
    });
    submit.addEventListener("click", () => this._submit());
    root
      .querySelector(".cancel")
      .addEventListener("click", () => this.closeDialog());
    root
      .querySelector(".delete")
      ?.addEventListener("click", () => this._delete());
    const dialog = root.querySelector("ha-dialog");
    dialog.addEventListener("closed", () => this.closeDialog());
    await dialog.updateComplete;
    input.focus();
    if (editing) input.select();
  }

  // Service data for todo.add_item / todo.update_item; for updates only changed fields.
  _collect() {
    const root = this.shadowRoot;
    const item = this._item;
    const summary = root.querySelector("#summary").value.trim();
    const data = item ? { item: item.uid } : { item: summary };
    if (item && summary !== item.summary) data.rename = summary;
    const description = root.querySelector("#description");
    if (description) {
      const value = description.value.trim();
      if (!item ? value : value !== (item.description || ""))
        data.description = value || null;
    }
    const due = root.querySelector("#due");
    if (due) {
      const value = due.value;
      const was = item?.due || "";
      const key = due.type === "date" ? "due_date" : "due_datetime";
      if (!item ? value : value !== (due.type === "date" ? was.slice(0, 10) : was.slice(0, 16)))
        data[key] = value || null;
    }
    return data;
  }

  async _run(button, service, data) {
    if (this._saving) return;
    this._saving = true;
    button.loading = true;
    button.disabled = true;
    try {
      await this._card._hass.callService("todo", service, data, {
        entity_id: this._entity,
      });
      this.closeDialog();
    } catch (e) {
      const error = this.shadowRoot.querySelector(".error");
      error.textContent = this._card._t("error", {
        msg: e?.message || String(e),
      });
      error.hidden = false;
    } finally {
      this._saving = false;
      button.loading = false;
      button.disabled = false;
    }
  }

  async _submit() {
    const input = this.shadowRoot.querySelector("#summary");
    if (!input.value.trim()) {
      input.reportValidity();
      return;
    }
    const data = this._collect();
    if (this._item && Object.keys(data).length === 1) {
      this.closeDialog();
      return;
    }
    await this._run(
      this.shadowRoot.querySelector(".submit"),
      this._item ? "update_item" : "add_item",
      data,
    );
  }

  async _delete() {
    if (!confirm(this._card._t("confirm_delete_item"))) return;
    await this._run(this.shadowRoot.querySelector(".delete"), "remove_item", {
      item: this._item.uid,
    });
  }

  closeDialog() {
    const dialog = this.shadowRoot.querySelector("ha-dialog");
    if (dialog) dialog.open = false;
    if (!this._closed) {
      this._closed = true;
      this.dispatchEvent(
        new CustomEvent("dialog-closed", {
          detail: { dialog: this.localName },
          bubbles: true,
          composed: true,
        }),
      );
    }
    return true;
  }
}

if (!customElements.get("swipe-todo-add-dialog"))
  customElements.define("swipe-todo-add-dialog", SwipeTodoAddDialog);
if (!customElements.get("swipe-todo-card"))
  customElements.define("swipe-todo-card", SwipeTodoCard);
if (!customElements.get("swipe-todo-panel"))
  customElements.define("swipe-todo-panel", SwipeTodoPanel);
window.customCards = window.customCards || [];
if (!window.customCards.find((c) => c.type === "swipe-todo-card")) {
  window.customCards.push({
    type: "swipe-todo-card",
    name: "Swipe To-do Card",
    description:
      stcLang(navigator.language) === "de"
        ? "To-do-Liste mit Wisch-Gesten (erledigen, löschen, reaktivieren) und Duplikat-Entfernung"
        : "To-do list with swipe gestures (complete, delete, reactivate) and duplicate removal",
  });
}
console.info(
  `%c SWIPE-TODO-CARD %c v${STC_VERSION} `,
  "background:#43a047;color:#fff",
  "",
);
