import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourcePendingMaintenanceActionSchema,
  type ResourcePendingMaintenanceAction,
} from "./resource-pending-maintenance-action.js";

export type GetPendingMaintenanceActionOutput = {
  resourcePendingMaintenanceAction: ResourcePendingMaintenanceAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPendingMaintenanceActionOutputSchema: Schema<GetPendingMaintenanceActionOutput> =
  s.object<GetPendingMaintenanceActionOutput>(
    {
      resourcePendingMaintenanceAction: resourcePendingMaintenanceActionSchema,
    },
    { additionalProperties: s.json() },
  );
