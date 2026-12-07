import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pendingMaintenanceActionDetailsSchema,
  type PendingMaintenanceActionDetails,
} from "./pending-maintenance-action-details.js";

export type ResourcePendingMaintenanceAction = {
  /**
   * The Amazon DocumentDB Amazon Resource Name (ARN) of the resource to which the pending
   * maintenance action applies.
   */
  resourceArn?: string;
  /** Provides information about a pending maintenance action for a resource. */
  pendingMaintenanceActionDetails?: PendingMaintenanceActionDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourcePendingMaintenanceActionSchema: Schema<ResourcePendingMaintenanceAction> =
  s.object<ResourcePendingMaintenanceAction>(
    {
      resourceArn: s.optional(s.string()),
      pendingMaintenanceActionDetails: s.optional(
        s.array(s.lazy(() => pendingMaintenanceActionDetailsSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
