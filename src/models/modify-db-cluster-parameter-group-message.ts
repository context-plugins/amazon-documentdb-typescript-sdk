import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type ModifyDbClusterParameterGroupMessage = {
  /** The name of the cluster parameter group to modify. */
  dbClusterParameterGroupName: string;
  /** A list of parameters in the cluster parameter group to modify. */
  parameters: Parameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDbClusterParameterGroupMessageSchema: Schema<ModifyDbClusterParameterGroupMessage> =
  s.object<ModifyDbClusterParameterGroupMessage>(
    {
      dbClusterParameterGroupName: s.string(),
      parameters: s.array(s.lazy(() => parameterSchema)),
      _keysMap: {
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
