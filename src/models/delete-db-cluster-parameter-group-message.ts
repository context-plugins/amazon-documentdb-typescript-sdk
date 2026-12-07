import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDbClusterParameterGroupMessage = {
  /**
   * The name of the cluster parameter group. Constraints: Must be the name of an existing cluster
   * parameter group. You can't delete a default cluster parameter group. Cannot be associated with
   * any clusters.
   */
  dbClusterParameterGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbClusterParameterGroupMessageSchema: Schema<DeleteDbClusterParameterGroupMessage> =
  s.object<DeleteDbClusterParameterGroupMessage>(
    {
      dbClusterParameterGroupName: s.string(),
      _keysMap: {
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
