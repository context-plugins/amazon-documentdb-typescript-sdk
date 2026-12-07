import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterParameterGroupSchema, type DbClusterParameterGroup } from "./db-cluster-parameter-group.js";

export type DbClusterParameterGroupsMessage = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** A list of cluster parameter groups. */
  dbClusterParameterGroups?: DbClusterParameterGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterParameterGroupsMessageSchema: Schema<DbClusterParameterGroupsMessage> =
  s.object<DbClusterParameterGroupsMessage>(
    {
      marker: s.optional(s.string()),
      dbClusterParameterGroups: s.optional(s.array(s.lazy(() => dbClusterParameterGroupSchema))),
      _keysMap: {
        marker: "Marker",
        dbClusterParameterGroups: "DBClusterParameterGroups",
      },
    },
    { additionalProperties: s.json() },
  );
