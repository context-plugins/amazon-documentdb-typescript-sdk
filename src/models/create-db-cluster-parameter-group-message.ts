import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDbClusterParameterGroupMessage = {
  /**
   * The name of the cluster parameter group. Constraints: Must not match the name of an existing
   * DBClusterParameterGroup. This value is stored as a lowercase string.
   */
  dbClusterParameterGroupName: string;
  /** The cluster parameter group family name. */
  dbParameterGroupFamily: string;
  /** The description for the cluster parameter group. */
  description: string;
  /** The tags to be assigned to the cluster parameter group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterParameterGroupMessageSchema: Schema<CreateDbClusterParameterGroupMessage> =
  s.object<CreateDbClusterParameterGroupMessage>(
    {
      dbClusterParameterGroupName: s.string(),
      dbParameterGroupFamily: s.string(),
      description: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        dbParameterGroupFamily: "DBParameterGroupFamily",
        description: "Description",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
