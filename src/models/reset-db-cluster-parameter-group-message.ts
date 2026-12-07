import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type ResetDbClusterParameterGroupMessage = {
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

export const resetDbClusterParameterGroupMessageSchema: Schema<ResetDbClusterParameterGroupMessage> =
  s.object<ResetDbClusterParameterGroupMessage>(
    {
      dbClusterParameterGroupName: s.string(),
      resetAllParameters: s.optional(s.boolean()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      _keysMap: {
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        resetAllParameters: "ResetAllParameters",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
