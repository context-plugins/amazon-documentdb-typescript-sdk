import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRebootDbInstanceRequest = {
  /** @default "RebootDBInstance" */
  action?: "RebootDBInstance";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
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

export const actionRebootDbInstanceRequestSchema: Schema<ActionRebootDbInstanceRequest> =
  s.object<ActionRebootDbInstanceRequest>(
    {
      action: s.defaulted(s.literal("RebootDBInstance"), "RebootDBInstance"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbInstanceIdentifier: s.string(),
      forceFailover: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbInstanceIdentifier: "DBInstanceIdentifier",
        forceFailover: "ForceFailover",
      },
    },
    { additionalProperties: s.json() },
  );
