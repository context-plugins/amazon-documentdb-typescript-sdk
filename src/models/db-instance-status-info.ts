import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbInstanceStatusInfo = {
  /** This value is currently "read replication." */
  statusType?: string;
  /**
   * A Boolean value that is true if the instance is operating normally, or false if the instance is
   * in an error state.
   */
  normal?: boolean;
  /**
   * Status of the instance. For a StatusType of read replica, the values can be replicating, error,
   * stopped, or terminated.
   */
  status?: string;
  /**
   * Details of the error if there is an error for the instance. If the instance is not in an error
   * state, this value is blank.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbInstanceStatusInfoSchema: Schema<DbInstanceStatusInfo> = s.object<DbInstanceStatusInfo>(
  {
    statusType: s.optional(s.string()),
    normal: s.optional(s.boolean()),
    status: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      statusType: "StatusType",
      normal: "Normal",
      status: "Status",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
