import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type ActionResetDbClusterParameterGroupRequest = {
  /** @default "ResetDBClusterParameterGroup" */
  action?: "ResetDBClusterParameterGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The name of the cluster parameter group to reset. */
  dbClusterParameterGroupName: string;
  /**
   * A value that is set to true to reset all parameters in the cluster parameter group to their
   * default values, and false otherwise. You can't use this parameter if there is a list of
   * parameter names specified for the Parameters parameter.
   */
  resetAllParameters?: boolean;
  /**
   * A list of parameter names in the cluster parameter group to reset to the default values. You
   * can't use this parameter if the ResetAllParameters parameter is set to true.
   */
  parameters?: Parameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionResetDbClusterParameterGroupRequestSchema: Schema<ActionResetDbClusterParameterGroupRequest> =
  s.object<ActionResetDbClusterParameterGroupRequest>(
    {
      action: s.defaulted(s.literal("ResetDBClusterParameterGroup"), "ResetDBClusterParameterGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterParameterGroupName: s.string(),
      resetAllParameters: s.optional(s.boolean()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        resetAllParameters: "ResetAllParameters",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
