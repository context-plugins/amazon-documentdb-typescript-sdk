import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourcePendingMaintenanceActionsSchema,
  type ResourcePendingMaintenanceActions,
} from "./resource-pending-maintenance-actions.js";

export type PendingMaintenanceActionsMessage = {
  /** The maintenance actions to be applied. */
  pendingMaintenanceActions?: ResourcePendingMaintenanceActions[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingMaintenanceActionsMessageSchema: Schema<PendingMaintenanceActionsMessage> =
  s.object<PendingMaintenanceActionsMessage>(
    {
      pendingMaintenanceActions: s.optional(s.array(s.lazy(() => resourcePendingMaintenanceActionsSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        pendingMaintenanceActions: "PendingMaintenanceActions",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
