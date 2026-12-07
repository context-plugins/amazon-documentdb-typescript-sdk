import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pendingMaintenanceActionSchema,
  type PendingMaintenanceAction,
} from "./pending-maintenance-action.js";

export type ResourcePendingMaintenanceActions = {
  /** The Amazon Resource Name (ARN) of the resource that has pending maintenance actions. */
  resourceIdentifier?: string;
  /** A list that provides details about the pending maintenance actions for the resource. */
  pendingMaintenanceActionDetails?: PendingMaintenanceAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourcePendingMaintenanceActionsSchema: Schema<ResourcePendingMaintenanceActions> =
  s.object<ResourcePendingMaintenanceActions>(
    {
      resourceIdentifier: s.optional(s.string()),
      pendingMaintenanceActionDetails: s.optional(s.array(s.lazy(() => pendingMaintenanceActionSchema))),
      _keysMap: {
        resourceIdentifier: "ResourceIdentifier",
        pendingMaintenanceActionDetails: "PendingMaintenanceActionDetails",
      },
    },
    { additionalProperties: s.json() },
  );
