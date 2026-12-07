import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateDbClusterSnapshotRequest = {
  /** @default "CreateDBClusterSnapshot" */
  action?: "CreateDBClusterSnapshot";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier of the cluster snapshot. This parameter is stored as a lowercase string.
   * Constraints: Must contain from 1 to 63 letters, numbers, or hyphens. The first character must
   * be a letter. Cannot end with a hyphen or contain two consecutive hyphens. Example:
   * my-cluster-snapshot1
   */
  dbClusterSnapshotIdentifier: string;
  /**
   * The identifier of the cluster to create a snapshot for. This parameter is not case sensitive.
   * Constraints: Must match the identifier of an existing DBCluster. Example: my-cluster
   */
  dbClusterIdentifier: string;
  /** The tags to be assigned to the cluster snapshot. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateDbClusterSnapshotRequestSchema: Schema<ActionCreateDbClusterSnapshotRequest> =
  s.object<ActionCreateDbClusterSnapshotRequest>(
    {
      action: s.defaulted(s.literal("CreateDBClusterSnapshot"), "CreateDBClusterSnapshot"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterSnapshotIdentifier: s.string(),
      dbClusterIdentifier: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
        dbClusterIdentifier: "DBClusterIdentifier",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
