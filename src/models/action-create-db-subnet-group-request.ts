import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateDbSubnetGroupRequest = {
  /** @default "CreateDBSubnetGroup" */
  action?: "CreateDBSubnetGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The name for the subnet group. This value is stored as a lowercase string. Constraints: Must
   * contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens. Must not
   * be default. Example: mySubnetgroup
   */
  dbSubnetGroupName: string;
  /** The description for the subnet group. */
  dbSubnetGroupDescription: string;
  /** The Amazon EC2 subnet IDs for the subnet group. */
  subnetIds: string[];
  /** The tags to be assigned to the subnet group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateDbSubnetGroupRequestSchema: Schema<ActionCreateDbSubnetGroupRequest> =
  s.object<ActionCreateDbSubnetGroupRequest>(
    {
      action: s.defaulted(s.literal("CreateDBSubnetGroup"), "CreateDBSubnetGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbSubnetGroupName: s.string(),
      dbSubnetGroupDescription: s.string(),
      subnetIds: s.array(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbSubnetGroupName: "DBSubnetGroupName",
        dbSubnetGroupDescription: "DBSubnetGroupDescription",
        subnetIds: "SubnetIds",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
