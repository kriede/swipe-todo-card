# Changelog

## Unreleased

- Let the "Completed" and "No status" section headers glide along when items
  are checked or unchecked.
- Keep the held row's colors and blue outline unchanged while dragging to
  reorder.
- Give the longer click-toggle animation 340 ms, keeping swipe and
  neighboring-item movements at 250 ms.
- Prevent iOS Safari from selecting item text while holding and dragging to
  reorder.
- Keep the blue reorder outline visible on all sides.
- Toggled items follow a continuous cubic curve instead of jumping sideways:
  horizontal departure and arrival, with a rightward excursion of half the
  item width, capped at the same 200 pixels as the swipe threshold.
- One `swipe_actions` switch now enables swiping, duplicate deletion,
  hold-to-reorder, and status-change positioning. Remove the former
  `delete_duplicates`, `hold_to_reorder`, and `move_on_status_change` keys
  from existing card configurations.
- Use reactive reduced-motion preferences and the sortable wrapper's explicit
  events. Changing swipe mode immediately refreshes the sortable options.
- Await status updates before moving items, keep intermediate updates hidden,
  and show action errors instead of leaving rejected promises unhandled.

## 2.0.5

- New card option `move_on_status_change` (switch **Move completed items to
  the top** in the card editor): completed items move to the top of the
  completed items, reactivated items to the bottom of the active items. Only
  for manually ordered lists. Opt-in in the patched built-in card, on in the
  to-do panel and on by default here.

## 2.0.4

- New card option `hold_to_reorder` (switch **Hold to reorder** in the card
  editor): hold an item, then drag it. When off, the card keeps the original
  reorder mode from the menu with drag handles. Opt-in in the patched built-in
  card, on in the to-do panel and on by default here.

## 2.0.3

- New card option `delete_duplicates` (switch **Delete duplicate items** in
  the card editor) controls the "Delete duplicate items" menu. It is opt-in in
  the patched built-in card, on in the to-do panel and on by default here.

## 2.0.2

- The card editor is now the patched one from the fork, with the
  **Swipe actions** switch.
- English and German fallbacks for every string the patch adds: delete
  duplicates (menu, confirmation with plural) and the editor switch.

## 2.0.1

- Cap the swipe action threshold at 200 CSS pixels on wide lists, preserving
  the existing 30% threshold and 72-pixel minimum on narrower lists.

## 2.0.0

- Rebuilt from the Home Assistant frontend sources: the card is now the
  original `hui-todo-list-card` and the panel the original `ha-panel-todo`
  from the fork `kriede/frontend` (branch `todo-list-swipe-actions`), bundled
  by `scripts/build.ts`. The fork's diff against upstream is the complete
  patch and the basis for an upstream pull request.
- Everything the built-in card and panel offer now works identically here:
  item editor, due dates, descriptions, card editor, list pane, list menu,
  create and delete lists, Assist.
- Swipe pills are dimmed until the action threshold and brighter from then
  on; the swiped item follows a quadratic Bézier curve from the release point;
  reorder by holding an item for one second.
- Removed the hand-written card, panel, dialogs and list selector of 1.x.

## 1.8.9

- The swiped item now follows a real quadratic Bézier curve from the release
  point to its new place (control point below the start, so it leaves
  vertically and arrives horizontally), sampled into keyframes.
- Fix: on large lists the curved move was skipped when re-rendering took longer
  than the animation duration, which made the item jump left and then move
  straight down.

## 1.8.8

- The swiped item now moves on a curve to its new place: it starts vertically
  (the vertical movement eases out) and arrives horizontally (the horizontal
  movement eases in).

## 1.8.7

- After a swipe action, the item glides diagonally from the position where it
  was released to its new place in the list, instead of snapping back to the
  left first and then moving down.

## 1.8.6

- Tap or click an item to edit it: name, description and due date (when the
  list supports them) and a delete button, like the native to-do card. A swipe
  or a one-second hold still triggers the swipe action or reordering.
- The add-item dialog also offers description and due date when supported.

## 1.8.5

- Add a list menu next to the list selector (card) and in the panel header
  with "More info", which opens Home Assistant's more-info dialog; admins can
  change the list's name and icon in the entity settings there.
- Admins can delete a local to-do list from the same menu, as in the native
  to-do panel. Non-admins see only "More info".

## 1.8.4

- List icons in the selector and the list pane follow Home Assistant's icon
  resolution: state attribute, entity registry icon (set per entity in its
  settings), the integration's icon translation (for example `mdi:cart` for
  the Shopping List), then the domain default. Integration icons are fetched
  once per platform and cached.

## 1.8.3

- Match the look of the native Home Assistant to-do card: same texts
  ("Active", "Completed", "Add item", "You have no to-do items!"), add row in
  the `ha-input` style with a plus button, section headers with their own
  overflow menus (delete duplicates / remove all completed items), grey
  unchecked and primary-colored checked checkboxes, 40-pixel rows without
  dividers, and a separator line before the completed section.
- Remove the swipe legend, the hold-to-reorder hint, the item counts in the
  section headers and the overflow menu in the card head and panel header.

## 1.8.2

- Fix hold-to-reorder: dropping an item at the end of the active list no longer
  places it below the completed items.
- The brighter "armed" state of swipe action pills now switches instantly
  instead of fading, so the threshold is easier to feel.

## 1.8.1

- Swipe action pills keep a constant height and only fade in via opacity
  (no more scale-in).
- Swipe action pills stay slightly dimmed until the action threshold and then
  become noticeably brighter instead of darker, in light and dark themes alike.

## 1.8.0

- Add a standalone custom panel with its own header, a compact list dropdown,
  and a wide-screen list pane, without the dashboard toolbar.
- Replace the native select with Home Assistant's dropdown and button components.
- Add a floating add-item button and a dialog for creating an item.
- Add a responsive panel layout with a list pane above 750 pixels and centered
  list content capped at 500 pixels.
- Ignore stale subscriptions when switching lists quickly.

## 1.7.0

- Add a selector for switching between available to-do lists.

## 1.6.0

- Add one-second hold-to-reorder for entities that support moving items.
- Animate neighboring rows as items change position.
- Add menu actions to remove duplicates and all completed items.
- Disable those actions when there is nothing to remove.

## 1.5.8

- Fade themed swipe colors in with gesture progress and use button hover colors
  when the swipe reaches its action threshold.
- Keep swipe labels white and truncate long labels with an ellipsis.
- Match pill sizing to Home Assistant theme variables.
