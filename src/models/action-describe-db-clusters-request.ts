import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeDbClustersRequest = {
  /** @default "DescribeDBClusters" */
  action?: "DescribeDBClusters";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The user-provided cluster identifier. If this parameter is specified, information from only the
   * specific cluster is returned. This parameter isn't case sensitive. Constraints: If provided,
   * must match an existing DBClusterIdentifier.
   */
  dbClusterIdentifier?: string;
  /**
   * A filter that specifies one or more clusters to describe. Supported filters: db-cluster-id -
   * Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list only
   * includes information about the clusters identified by these ARNs.
   */
  filters?: Filter[];
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token (marker) is included in the response so that the
   * remaining results can be retrieved. Default: 100 Constraints: Minimum 20, maximum 100.
   */
  maxRecords?: number;
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeDbClustersRequestSchema: Schema<ActionDescribeDbClustersRequest> =
  s.object<ActionDescribeDbClustersRequest>(
    {
      action: s.defaulted(s.literal("DescribeDBClusters"), "DescribeDBClusters"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterIdentifier: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterIdentifier: "DBClusterIdentifier",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
