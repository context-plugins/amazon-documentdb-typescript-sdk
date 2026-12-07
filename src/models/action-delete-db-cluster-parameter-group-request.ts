import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteDbClusterParameterGroupRequest = {
  /** @default "DeleteDBClusterParameterGroup" */
  action?: "DeleteDBClusterParameterGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The name of the cluster parameter group. Constraints: Must be the name of an existing cluster
   * parameter group. You can't delete a default cluster parameter group. Cannot be associated with
   * any clusters.
   */
  dbClusterParameterGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteDbClusterParameterGroupRequestSchema: Schema<ActionDeleteDbClusterParameterGroupRequest> =
  s.object<ActionDeleteDbClusterParameterGroupRequest>(
    {
      action: s.defaulted(s.literal("DeleteDBClusterParameterGroup"), "DeleteDBClusterParameterGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterParameterGroupName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
