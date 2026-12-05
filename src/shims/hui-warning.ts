// Replaces frontend/src/panels/lovelace/components/hui-warning.ts.
// Home Assistant defines <hui-warning> itself; only the helper is needed.
import type { HassConfig } from "home-assistant-js-websocket";
import { STATE_NOT_RUNNING } from "home-assistant-js-websocket";
import type { LocalizeFunc } from "@ha/common/translations/localize";

export const createEntityNotFoundWarning = (
  localize: LocalizeFunc,
  config: HassConfig
) =>
  config.state !== STATE_NOT_RUNNING
    ? localize("ui.card.common.entity_not_found")
    : localize("ui.panel.lovelace.warning.starting");
