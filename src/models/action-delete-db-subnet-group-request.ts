import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteDbSubnetGroupRequest = {
  /** @default "DeleteDBSubnetGroup" */
  action?: "DeleteDBSubnetGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The name of the database subnet group to delete. You can't delete the default subnet group.
   * Constraints: Must match the name of an existing DBSubnetGroup. Must not be default. Example:
   * mySubnetgroup
   */
  dbSubnetGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteDbSubnetGroupRequestSchema: Schema<ActionDeleteDbSubnetGroupRequest> =
  s.object<ActionDeleteDbSubnetGroupRequest>(
    {
      action: s.defaulted(s.literal("DeleteDBSubnetGroup"), "DeleteDBSubnetGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbSubnetGroupName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbSubnetGroupName: "DBSubnetGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
