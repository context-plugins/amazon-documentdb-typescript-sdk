import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PendingActionRequest = {
  /**
   * The Amazon DocumentDB Amazon Resource Name (ARN) of the resource to which the pending
   * maintenance action applies.
   */
  resourceArn: string;
  /**
   * The pending maintenance action to apply to the resource. Valid actions are: ENGINE_UPDATE
   * ENGINE_UPGRADE SECURITY_UPDATE OS_UPDATE MASTER_USER_PASSWORD_UPDATE
   */
  applyAction: string;
  /**
   * A value that specifies the type of opt-in request, or undoes an opt-in request. An opt-in
   * request of type IMMEDIATE can't be undone.
   */
  optInType: string;
  /**
   * A specific date to apply the pending maintenance action. Required if opt-in-type is APPLY_ON.
   * Format: yyyy/MM/dd HH:mm-yyyy/MM/dd HH:mm
   */
  applyOn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingActionRequestSchema: Schema<PendingActionRequest> = s.object<PendingActionRequest>(
  {
    resourceArn: s.string(),
    applyAction: s.string(),
    optInType: s.string(),
    applyOn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
