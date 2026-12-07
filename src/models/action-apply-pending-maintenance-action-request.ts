import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionApplyPendingMaintenanceActionRequest = {
  /** @default "ApplyPendingMaintenanceAction" */
  action?: "ApplyPendingMaintenanceAction";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to.
   */
  resourceIdentifier: string;
  /**
   * The pending maintenance action to apply to this resource. Valid values: system-update,
   * db-upgrade
   */
  applyAction: string;
  /**
   * A value that specifies the type of opt-in request or undoes an opt-in request. An opt-in
   * request of type immediate can't be undone. Valid values: immediate - Apply the maintenance
   * action immediately. next-maintenance - Apply the maintenance action during the next maintenance
   * window for the resource. undo-opt-in - Cancel any existing next-maintenance opt-in requests.
   */
  optInType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionApplyPendingMaintenanceActionRequestSchema: Schema<ActionApplyPendingMaintenanceActionRequest> =
  s.object<ActionApplyPendingMaintenanceActionRequest>(
    {
      action: s.defaulted(s.literal("ApplyPendingMaintenanceAction"), "ApplyPendingMaintenanceAction"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      resourceIdentifier: s.string(),
      applyAction: s.string(),
      optInType: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceIdentifier: "ResourceIdentifier",
        applyAction: "ApplyAction",
        optInType: "OptInType",
      },
    },
    { additionalProperties: s.json() },
  );
