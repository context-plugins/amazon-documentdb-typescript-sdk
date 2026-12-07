import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDbClusterSnapshotMessage = {
  /**
   * The identifier of the cluster snapshot to delete. Constraints: Must be the name of an existing
   * cluster snapshot in the available state.
   */
  dbClusterSnapshotIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbClusterSnapshotMessageSchema: Schema<DeleteDbClusterSnapshotMessage> =
  s.object<DeleteDbClusterSnapshotMessage>(
    {
      dbClusterSnapshotIdentifier: s.string(),
      _keysMap: {
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
