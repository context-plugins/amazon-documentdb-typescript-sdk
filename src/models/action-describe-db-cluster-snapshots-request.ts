import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeDbClusterSnapshotsRequest = {
  /** @default "DescribeDBClusterSnapshots" */
  action?: "DescribeDBClusterSnapshots";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The ID of the cluster to retrieve the list of cluster snapshots for. This parameter can't be
   * used with the DBClusterSnapshotIdentifier parameter. This parameter is not case sensitive.
   * Constraints: If provided, must match the identifier of an existing DBCluster.
   */
  dbClusterIdentifier?: string;
  /**
   * A specific cluster snapshot identifier to describe. This parameter can't be used with the
   * DBClusterIdentifier parameter. This value is stored as a lowercase string. Constraints: If
   * provided, must match the identifier of an existing DBClusterSnapshot. If this identifier is for
   * an automated snapshot, the SnapshotType parameter must also be specified.
   */
  dbClusterSnapshotIdentifier?: string;
  /**
   * The type of cluster snapshots to be returned. You can specify one of the following values:
   * automated - Return all cluster snapshots that Amazon DocumentDB has automatically created for
   * your Amazon Web Services account. manual - Return all cluster snapshots that you have manually
   * created for your Amazon Web Services account. shared - Return all manual cluster snapshots that
   * have been shared to your Amazon Web Services account. public - Return all cluster snapshots
   * that have been marked as public. If you don't specify a SnapshotType value, then both automated
   * and manual cluster snapshots are ret
   */
  snapshotType?: string;
  /** This parameter is not currently supported. */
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
  /**
   * Set to true to include shared manual cluster snapshots from other Amazon Web Services accounts
   * that this Amazon Web Services account has been given permission to copy or restore, and
   * otherwise false. The default is false.
   */
  includeShared?: boolean;
  /**
   * Set to true to include manual cluster snapshots that are public and can be copied or restored
   * by any Amazon Web Services account, and otherwise false. The default is false.
   */
  includePublic?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeDbClusterSnapshotsRequestSchema: Schema<ActionDescribeDbClusterSnapshotsRequest> =
  s.object<ActionDescribeDbClusterSnapshotsRequest>(
    {
      action: s.defaulted(s.literal("DescribeDBClusterSnapshots"), "DescribeDBClusterSnapshots"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterIdentifier: s.optional(s.string()),
      dbClusterSnapshotIdentifier: s.optional(s.string()),
      snapshotType: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      includeShared: s.optional(s.boolean()),
      includePublic: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterIdentifier: "DBClusterIdentifier",
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
        snapshotType: "SnapshotType",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
        includeShared: "IncludeShared",
        includePublic: "IncludePublic",
      },
    },
    { additionalProperties: s.json() },
  );
