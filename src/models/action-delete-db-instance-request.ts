import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteDbInstanceRequest = {
  /** @default "DeleteDBInstance" */
  action?: "DeleteDBInstance";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The instance identifier for the instance to be deleted. This parameter isn't case sensitive.
   * Constraints: Must match the name of an existing instance.
   */
  dbInstanceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteDbInstanceRequestSchema: Schema<ActionDeleteDbInstanceRequest> =
  s.object<ActionDeleteDbInstanceRequest>(
    {
      action: s.defaulted(s.literal("DeleteDBInstance"), "DeleteDBInstance"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbInstanceIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbInstanceIdentifier: "DBInstanceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
