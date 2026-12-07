import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDbSubnetGroupMessage = {
  /**
   * The name of the database subnet group to delete. You can't delete the default subnet group.
   * Constraints: Must match the name of an existing DBSubnetGroup. Must not be default. Example:
   * mySubnetgroup
   */
  dbSubnetGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbSubnetGroupMessageSchema: Schema<DeleteDbSubnetGroupMessage> =
  s.object<DeleteDbSubnetGroupMessage>(
    {
      dbSubnetGroupName: s.string(),
      _keysMap: {
        dbSubnetGroupName: "DBSubnetGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
