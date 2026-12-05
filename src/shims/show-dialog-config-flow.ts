// Replaces frontend/src/dialogs/config-flow/show-dialog-config-flow.ts.
// Creating a list starts the Local To-do config flow; Home Assistant's
// integrations page can start a flow for a domain from its URL.
import { navigate } from "@ha/common/navigate";

export const showConfigFlowDialog = (
  _element: HTMLElement,
  dialogParams: { startFlowHandler?: string }
): void => {
  const domain = dialogParams.startFlowHandler;
  navigate(
    domain
      ? `/config/integrations/dashboard/add?domain=${encodeURIComponent(domain)}`
      : "/config/integrations/dashboard/add"
  );
};
