import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type ActionModifyDbClusterParameterGroupRequest = {
  /** @default "ModifyDBClusterParameterGroup" */
  action?: "ModifyDBClusterParameterGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The name of the cluster parameter group to modify. */
  dbClusterParameterGroupName: string;
  /** A list of parameters in the cluster parameter group to modify. */
  parameters: Parameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyDbClusterParameterGroupRequestSchema: Schema<ActionModifyDbClusterParameterGroupRequest> =
  s.object<ActionModifyDbClusterParameterGroupRequest>(
    {
      action: s.defaulted(s.literal("ModifyDBClusterParameterGroup"), "ModifyDBClusterParameterGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterParameterGroupName: s.string(),
      parameters: s.array(s.lazy(() => parameterSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
