import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PendingMaintenanceActionDetails = {
  /** Displays the specific action of a pending maintenance action. */
  action: string;
  /**
   * Displays the date of the maintenance window when the action is applied. The maintenance action
   * is applied to the resource during its first maintenance window after this date. If this date is
   * specified, any NEXT_MAINTENANCE optInType requests are ignored.
   */
  autoAppliedAfterDate?: string;
  /**
   * Displays the date when the maintenance action is automatically applied. The maintenance action
   * is applied to the resource on this date regardless of the maintenance window for the resource.
   * If this date is specified, any IMMEDIATE optInType requests are ignored.
   */
  forcedApplyDate?: string;
  /** Displays the type of optInType request that has been received for the resource. */
  optInStatus?: string;
  /** Displays the effective date when the pending maintenance action is applied to the resource. */
  currentApplyDate?: string;
  /** Displays a description providing more detail about the maintenance action. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingMaintenanceActionDetailsSchema: Schema<PendingMaintenanceActionDetails> =
  s.object<PendingMaintenanceActionDetails>(
    {
      action: s.string(),
      autoAppliedAfterDate: s.optional(s.string()),
      forcedApplyDate: s.optional(s.string()),
      optInStatus: s.optional(s.string()),
      currentApplyDate: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
