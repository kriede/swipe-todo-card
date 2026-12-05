// Replaces frontend/src/dialogs/voice-command-dialog/show-ha-voice-command-dialog.ts.
// Home Assistant opens Assist for the "a" shortcut and for the companion apps
// through the hass-quick-bar-trigger event on the main window.
import { mainWindow } from "@ha/common/dom/get_main_window";

export const showVoiceCommandDialog = (): void => {
  mainWindow.dispatchEvent(
    new CustomEvent("hass-quick-bar-trigger", {
      detail: new KeyboardEvent("keydown", { key: "a" }),
    })
  );
};
