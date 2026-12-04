# Swipe To-do List Card

A custom Lovelace card for Home Assistant to-do lists, with swipe actions and
long-press reordering.

## Features

- Add items from the card.
- Choose any available to-do list from the card's list selector.
- Swipe an active item left or right to complete it.
- Swipe a completed item left to delete it, or right to reactivate it.
- Keep swipe gestures away from the screen edge so they do not compete with
  Home Assistant's navigation gestures.
- Show themed swipe pills with localized labels, ellipsis, and a color change
  when the swipe reaches its action threshold.
- Hold an active item for one second, then drag it to reorder. This works with
  touch and mouse when the to-do entity supports moving items.
- Delete duplicate items. Comparison ignores case and repeated or surrounding
  whitespace, and keeps an active item when possible.
- Remove all completed items after confirmation.
- Localized labels for English and German.

The card is independent of Home Assistant's built-in to-do card. It does not
replace or modify the built-in card.

## Install with HACS

1. In HACS, open the menu and choose **Custom repositories**.
2. Add `https://github.com/kriede/swipe-todo-card` with category **Dashboard**.
3. Find **Swipe To-do List Card** in HACS and download it.
4. Reload the Home Assistant page.

HACS installs the JavaScript file and registers it as a dashboard resource when
resources are managed through the Home Assistant UI. If your dashboard resources
are managed in YAML, add the module resource manually as described below.

## Manual installation

1. Copy `swipe-todo-card.js` to `/config/www/`.
2. In **Settings → Dashboards → Resources**, add `/local/swipe-todo-card.js`
   as a JavaScript module.
3. Reload the Home Assistant page.

For YAML-managed resources, add this under the `lovelace:` configuration:

```yaml
lovelace:
  resources:
    - url: /local/swipe-todo-card.js
      type: module
```

## Add the card

```yaml
type: custom:swipe-todo-card
entity: todo.shopping_list
```

Optional configuration:

```yaml
type: custom:swipe-todo-card
entity: todo.shopping_list
title: Shopping list
show_completed: true
threshold: 0.3
language: de
```

- `title`: Overrides the selected list's name.
- `show_completed`: Shows completed items; defaults to `true`.
- `threshold`: Fraction of the card width required to trigger a swipe; defaults
  to `0.3` with a 70-pixel minimum.
- `language`: Forces `en` or `de`. By default, the card follows the Home
  Assistant user's language, then the browser language.

## Notes

- Reordering is available only when the entity advertises the
  `MOVE_TODO_ITEM` feature. Completed items cannot be reordered.
- Deleting items is permanent. The card asks for confirmation before removing
  duplicates or completed items.
- This is a community custom card, not part of Home Assistant Core.
