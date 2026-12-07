import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RebootDbInstanceMessage = {
  /**
   * The instance identifier. This parameter is stored as a lowercase string. Constraints: Must
   * match the identifier of an existing DBInstance.
   */
  dbInstanceIdentifier: string;
  /**
   * When true, the reboot is conducted through a Multi-AZ failover. Constraint: You can't specify
   * true if the instance is not configured for Multi-AZ.
   */
  forceFailover?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rebootDbInstanceMessageSchema: Schema<RebootDbInstanceMessage> =
  s.object<RebootDbInstanceMessage>(
    {
      dbInstanceIdentifier: s.string(),
      forceFailover: s.optional(s.boolean()),
      _keysMap: {
        dbInstanceIdentifier: "DBInstanceIdentifier",
        forceFailover: "ForceFailover",
      },
    },
    { additionalProperties: s.json() },
  );
