import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyDbSubnetGroupMessage = {
  /**
   * The name for the subnet group. This value is stored as a lowercase string. You can't modify the
   * default subnet group. Constraints: Must match the name of an existing DBSubnetGroup. Must not
   * be default. Example: mySubnetgroup
   */
  dbSubnetGroupName: string;
  /** The description for the subnet group. */
  dbSubnetGroupDescription?: string;
  /** The Amazon EC2 subnet IDs for the subnet group. */
  subnetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDbSubnetGroupMessageSchema: Schema<ModifyDbSubnetGroupMessage> =
  s.object<ModifyDbSubnetGroupMessage>(
    {
      dbSubnetGroupName: s.string(),
      dbSubnetGroupDescription: s.optional(s.string()),
      subnetIds: s.array(s.string()),
      _keysMap: {
        dbSubnetGroupName: "DBSubnetGroupName",
        dbSubnetGroupDescription: "DBSubnetGroupDescription",
        subnetIds: "SubnetIds",
      },
    },
    { additionalProperties: s.json() },
  );
