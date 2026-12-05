// Replaces frontend/src/panels/todo/show-dialog-todo-item-editor.ts.
// Home Assistant's item editor is loaded through the built-in card, which
// opens it when an item is tapped (see loadBuiltInDialog).
import type { TodoItemEditDialogParams } from "@ha/panels/todo/show-dialog-todo-item-editor";
import { fireEvent } from "@ha/common/dom/fire_event";
import { loadBuiltInDialog } from "../ha-runtime";

export type { TodoItemEditDialogParams } from "@ha/panels/todo/show-dialog-todo-item-editor";

const DIALOG_TAG = "dialog-todo-item-editor";

export const loadTodoItemEditDialog = () =>
  loadBuiltInDialog(DIALOG_TAG, (probe) => {
    // Private, but stable for years: opens the (unknown) item in the editor
    const tap = new Event("click");
    Object.defineProperty(tap, "currentTarget", { value: { value: "" } });
    Object.defineProperty(tap, "composedPath", { value: () => [] });
    probe._openItem(tap);
  });

export const showTodoItemEditDialog = (
  element: HTMLElement,
  detailParams: TodoItemEditDialogParams
): void => {
  fireEvent(element, "show-dialog", {
    dialogTag: DIALOG_TAG,
    dialogImport: loadTodoItemEditDialog,
    dialogParams: detailParams,
  });
};
