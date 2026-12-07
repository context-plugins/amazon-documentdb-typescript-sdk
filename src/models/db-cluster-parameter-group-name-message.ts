import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterParameterGroupNameMessage = {
  /**
   * The name of a cluster parameter group. Constraints: Must be from 1 to 255 letters or numbers.
   * The first character must be a letter. Cannot end with a hyphen or contain two consecutive
   * hyphens. This value is stored as a lowercase string.
   */
  dbClusterParameterGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterParameterGroupNameMessageSchema: Schema<DbClusterParameterGroupNameMessage> =
  s.object<DbClusterParameterGroupNameMessage>(
    {
      dbClusterParameterGroupName: s.optional(s.string()),
      _keysMap: {
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
