# Swipe To-do List Card

The Home Assistant to-do list card and to-do panel with **swipe actions**,
**hold-to-reorder** and a curved move animation – installable with HACS, so you
can try the feature without patching your Home Assistant frontend.

The card and the panel are **not a re-implementation**. They are the original
Home Assistant implementations, built from a patched checkout of the
[Home Assistant frontend](https://github.com/home-assistant/frontend). The
patch lives in the fork
[kriede/frontend, branch `todo-list-swipe-actions`](https://github.com/kriede/frontend/tree/todo-list-swipe-actions)
and is meant to become an upstream pull request. This repository only adds a
build that turns that code into a standalone module (see
[How it is built](#how-it-is-built)).

## Features

Everything the built-in card and panel do, plus:

- Swipe an active item left or right to complete it; swipe a completed item
  right to reactivate it or left to delete it.
- A themed pill follows the finger, dimmed until releasing would trigger the
  action and clearly brighter from then on. Swipes starting at the screen edge
  are left to Home Assistant's own gestures.
- The action threshold is 30% of the item width, with a minimum of 72 CSS
  pixels and a maximum of 200 CSS pixels (about half an iPhone 18 display
  width), so wide lists need no longer swipe as far.
- The swiped item travels from where it was released along a curve to its new
  section; the other items glide to their new positions.
- Toggling an item follows a continuous rightward curve with horizontal
  departure and arrival, extending half the item width, capped at 200 pixels.
  The full arc takes 340 ms when toggled by click; the remaining motion after
  releasing a swipe takes 250 ms.
- Hold an active item for one second, then drag it to reorder (lists that
  support moving items). No separate reorder mode while swipe actions are on.
- Completed items move to the top of the completed items, reactivated items to
  the bottom of the active items (manually ordered lists).
- Delete duplicate items from the list menu, keeping active items.
- The list rearranges immediately, before the backend confirms.

## Install with HACS

1. In HACS, open the menu and choose **Custom repositories**.
2. Add `https://github.com/kriede/swipe-todo-card` with the category
   **Dashboard**.
3. Find **Swipe To-do List Card** in HACS and download it.

HACS installs `swipe-todo-card.js` and registers it as a dashboard resource.

### Manual installation

Copy `swipe-todo-card.js` from the
[latest release](https://github.com/kriede/swipe-todo-card/releases) to
`/config/www/` and add a dashboard resource:

```yaml
lovelace:
  resources:
    - url: /local/swipe-todo-card.js
      type: module
```

## Use the card

```yaml
type: custom:swipe-todo-card
entity: todo.shopping_list
```

The card accepts every option of the built-in `todo-list` card (`title`,
`hide_completed`, `hide_create`, `hide_section_headers`, `display_order`,
`item_tap_action`, `due_date_period`, …) and uses the patched card editor,
which adds one **Swipe actions** switch. `swipe_actions` enables the complete
interaction bundle: swiping, duplicate deletion, hold-to-reorder, and moving
items on status changes. It defaults to `true` here and is opt-in in the patched
built-in card. Set `swipe_actions: false` to turn off the bundle and restore the
original menu reorder mode and status-change positioning.

The former `delete_duplicates`, `hold_to_reorder`, and `move_on_status_change`
options have been removed. Delete these keys from existing card configurations.

## Use the panel

The panel is the Home Assistant to-do panel (list pane, list menu, add-item
button) showing the swipe card. Add it as a
[custom panel](https://www.home-assistant.io/integrations/panel_custom/) in
`configuration.yaml`, then check the configuration and restart:

```yaml
panel_custom:
  - name: swipe-todo-panel
    url_path: swipe-todo
    sidebar_title: To-do lists
    sidebar_icon: mdi:format-list-checkbox
    module_url: /local/swipe-todo-card.js
```

With HACS the module lives at
`/hacsfiles/swipe-todo-card/swipe-todo-card.js`; use that as `module_url`.
Append `?v=<version>` when updating so browsers do not keep the old file. The
panel opens from the sidebar or at `/swipe-todo`; the built-in `/todo` panel is
unchanged.

## How it is built

`scripts/build.ts` bundles `src/swipe-todo-card.ts` with
[esbuild](https://esbuild.github.io/). The frontend sources come from the
`frontend` git submodule (the fork at the patched commit):

- `hui-todo-list-card.ts` is bundled as is, minus its `@customElement` line,
  and registered as `swipe-todo-card` with `swipe_actions` on by default.
- `hui-todo-list-editor.ts` (the card editor with the swipe actions switch) is
  bundled the same way and registered as `swipe-todo-card-editor`.
- `ha-panel-todo.ts` is bundled as is, registered as `swipe-todo-panel`, with
  its card type changed from `todo-list` to `custom:swipe-todo-card`.
- Most Home Assistant components and runtime dialogs are **not** bundled – the running
  Home Assistant already provides them, and defining them twice would break it.
  Components that are not on every page, and the fork's sortable wrapper, are
  bundled under a `swipe-todo-` prefix. Dialogs are reached through small shims in
  `src/shims/` that let Home Assistant load its own dialogs.

Every edit to an original file is a textual transform in `scripts/build.ts`
that fails the build when its pattern no longer matches, so the build shows
where the fork drifted from upstream. The `git diff` of the fork against
upstream is the complete patch.

### Building

```sh
git clone --recurse-submodules https://github.com/kriede/swipe-todo-card
cd swipe-todo-card
npm install
npm run build        # writes swipe-todo-card.js
```

The frontend's own dependencies (`lit`, `@lit-labs/motion`, …) are needed to
bundle. The build uses `frontend/node_modules` when you ran `yarn install` in
the submodule, else a sibling checkout at `../frontend/node_modules`, else the
directory in `HA_FRONTEND_NODE_MODULES`. `HA_FRONTEND_DIR` points the build to
another frontend checkout, for example while working on the patch.

## Notes

- Translations the patch adds (pill labels, delete duplicates, the editor
  switch) fall back to built-in English and German strings until they ship
  with Home Assistant.
- The module is built against the frontend version of the submodule. After
  a Home Assistant update, rebuild from a rebased fork if something looks off.
- This is a community project, not part of Home Assistant Core.
