import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type DbClusterParameterGroupDetails = {
  /** Provides a list of parameters for the cluster parameter group. */
  parameters?: Parameter[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterParameterGroupDetailsSchema: Schema<DbClusterParameterGroupDetails> =
  s.object<DbClusterParameterGroupDetails>(
    {
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        parameters: "Parameters",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
