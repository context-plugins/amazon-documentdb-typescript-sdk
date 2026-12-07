import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterSchema, type DbCluster } from "./db-cluster.js";

export type DbClusterMessage = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** A list of clusters. */
  dbClusters?: DbCluster[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterMessageSchema: Schema<DbClusterMessage> = s.object<DbClusterMessage>(
  {
    marker: s.optional(s.string()),
    dbClusters: s.optional(s.array(s.lazy(() => dbClusterSchema))),
    _keysMap: {
      marker: "Marker",
      dbClusters: "DBClusters",
    },
  },
  { additionalProperties: s.json() },
);
