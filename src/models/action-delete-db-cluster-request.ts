import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteDbClusterRequest = {
  /** @default "DeleteDBCluster" */
  action?: "DeleteDBCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The cluster identifier for the cluster to be deleted. This parameter isn't case sensitive.
   * Constraints: Must match an existing DBClusterIdentifier.
   */
  dbClusterIdentifier: string;
  /**
   * Determines whether a final cluster snapshot is created before the cluster is deleted. If true
   * is specified, no cluster snapshot is created. If false is specified, a cluster snapshot is
   * created before the DB cluster is deleted. If SkipFinalSnapshot is false, you must specify a
   * FinalDBSnapshotIdentifier parameter. Default: false
   */
  skipFinalSnapshot?: boolean;
  /**
   * The cluster snapshot identifier of the new cluster snapshot created when SkipFinalSnapshot is
   * set to false. Specifying this parameter and also setting the SkipFinalShapshot parameter to
   * true results in an error. Constraints: Must be from 1 to 255 letters, numbers, or hyphens. The
   * first character must be a letter. Cannot end with a hyphen or contain two consecutive hyphens.
   */
  finalDbSnapshotIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteDbClusterRequestSchema: Schema<ActionDeleteDbClusterRequest> =
  s.object<ActionDeleteDbClusterRequest>(
    {
      action: s.defaulted(s.literal("DeleteDBCluster"), "DeleteDBCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterIdentifier: s.string(),
      skipFinalSnapshot: s.optional(s.boolean()),
      finalDbSnapshotIdentifier: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterIdentifier: "DBClusterIdentifier",
        skipFinalSnapshot: "SkipFinalSnapshot",
        finalDbSnapshotIdentifier: "FinalDBSnapshotIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
