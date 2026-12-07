import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourcePendingMaintenanceActionsSchema,
  type ResourcePendingMaintenanceActions,
} from "./resource-pending-maintenance-actions.js";

export type ApplyPendingMaintenanceActionResult = {
  resourcePendingMaintenanceActions?: ResourcePendingMaintenanceActions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applyPendingMaintenanceActionResultSchema: Schema<ApplyPendingMaintenanceActionResult> =
  s.object<ApplyPendingMaintenanceActionResult>(
    {
      resourcePendingMaintenanceActions: s.optional(s.lazy(() => resourcePendingMaintenanceActionsSchema)),
      _keysMap: {
        resourcePendingMaintenanceActions: "ResourcePendingMaintenanceActions",
      },
    },
    { additionalProperties: s.json() },
  );
