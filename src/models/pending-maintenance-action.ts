import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PendingMaintenanceAction = {
  /** The type of pending maintenance action that is available for the resource. */
  action?: string;
  /**
   * The date of the maintenance window when the action is applied. The maintenance action is
   * applied to the resource during its first maintenance window after this date. If this date is
   * specified, any next-maintenance opt-in requests are ignored.
   */
  autoAppliedAfterDate?: Date;
  /**
   * The date when the maintenance action is automatically applied. The maintenance action is
   * applied to the resource on this date regardless of the maintenance window for the resource. If
   * this date is specified, any immediate opt-in requests are ignored.
   */
  forcedApplyDate?: Date;
  /** Indicates the type of opt-in request that has been received for the resource. */
  optInStatus?: string;
  /** The effective date when the pending maintenance action is applied to the resource. */
  currentApplyDate?: Date;
  /** A description providing more detail about the maintenance action. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingMaintenanceActionSchema: Schema<PendingMaintenanceAction> =
  s.object<PendingMaintenanceAction>(
    {
      action: s.optional(s.string()),
      autoAppliedAfterDate: s.optional(s.dateTime()),
      forcedApplyDate: s.optional(s.dateTime()),
      optInStatus: s.optional(s.string()),
      currentApplyDate: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        autoAppliedAfterDate: "AutoAppliedAfterDate",
        forcedApplyDate: "ForcedApplyDate",
        optInStatus: "OptInStatus",
        currentApplyDate: "CurrentApplyDate",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
