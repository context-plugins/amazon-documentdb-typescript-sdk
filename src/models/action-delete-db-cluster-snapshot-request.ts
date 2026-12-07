import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteDbClusterSnapshotRequest = {
  /** @default "DeleteDBClusterSnapshot" */
  action?: "DeleteDBClusterSnapshot";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier of the cluster snapshot to delete. Constraints: Must be the name of an existing
   * cluster snapshot in the available state.
   */
  dbClusterSnapshotIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteDbClusterSnapshotRequestSchema: Schema<ActionDeleteDbClusterSnapshotRequest> =
  s.object<ActionDeleteDbClusterSnapshotRequest>(
    {
      action: s.defaulted(s.literal("DeleteDBClusterSnapshot"), "DeleteDBClusterSnapshot"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterSnapshotIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
