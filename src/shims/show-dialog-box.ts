// Replaces frontend/src/dialogs/generic/show-dialog-box.ts.
// Home Assistant's generic dialog is loaded through the built-in card, which
// asks for a confirmation before clearing completed items (see
// loadBuiltInDialog). Should that fail, the browser's own dialogs stand in.
import type {
  AlertDialogParams,
  ConfirmationDialogParams,
  DialogBoxParams,
} from "@ha/dialogs/generic/show-dialog-box";
import { fireEvent } from "@ha/common/dom/fire_event";
import { loadBuiltInDialog } from "../ha-runtime";

export type {
  AlertDialogParams,
  ConfirmationDialogParams,
  DialogBoxParams,
} from "@ha/dialogs/generic/show-dialog-box";

const DIALOG_TAG = "dialog-box";

export const loadGenericDialog = () =>
  // Private, but stable for years; with no items it only shows the dialog
  loadBuiltInDialog(DIALOG_TAG, (probe) => probe._clearCompletedItems());

const plainText = (params: DialogBoxParams) =>
  [params.title, typeof params.text === "string" ? params.text : ""]
    .filter(Boolean)
    .join("\n\n");

const showDialogHelper = async (
  element: HTMLElement,
  dialogParams: DialogBoxParams,
  extra?: { confirmation?: boolean }
): Promise<boolean> => {
  try {
    await loadGenericDialog();
  } catch (err) {
    console.warn("swipe-todo-card: falling back to browser dialogs", err);
    const result = extra?.confirmation
      ? window.confirm(plainText(dialogParams))
      : (window.alert(plainText(dialogParams)), true);
    (result ? dialogParams.confirm : dialogParams.cancel)?.();
    return result;
  }
  return new Promise<boolean>((resolve) => {
    const origCancel = dialogParams.cancel;
    const origConfirm = dialogParams.confirm;
    fireEvent(element, "show-dialog", {
      dialogTag: DIALOG_TAG,
      dialogImport: loadGenericDialog,
      addHistory: dialogParams.addHistory,
      dialogParams: {
        ...dialogParams,
        ...extra,
        cancel: () => {
          resolve(false);
          origCancel?.();
        },
        confirm: (out) => {
          resolve(true);
          origConfirm?.(out);
        },
      },
    });
  });
};

export const showAlertDialog = (
  element: HTMLElement,
  dialogParams: AlertDialogParams
) => showDialogHelper(element, dialogParams);

export const showConfirmationDialog = (
  element: HTMLElement,
  dialogParams: ConfirmationDialogParams
) => showDialogHelper(element, dialogParams, { confirmation: true });
