import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourcePendingMaintenanceActionSchema,
  type ResourcePendingMaintenanceAction,
} from "./resource-pending-maintenance-action.js";

export type ListPendingMaintenanceActionsOutput = {
  /** Provides information about a pending maintenance action for a resource. */
  resourcePendingMaintenanceActions: ResourcePendingMaintenanceAction[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is displayed,
   * the responses will include only records beyond the marker, up to the value specified by
   * maxResults.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPendingMaintenanceActionsOutputSchema: Schema<ListPendingMaintenanceActionsOutput> =
  s.object<ListPendingMaintenanceActionsOutput>(
    {
      resourcePendingMaintenanceActions: s.array(s.lazy(() => resourcePendingMaintenanceActionSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
