import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterSnapshotSchema, type DbClusterSnapshot } from "./db-cluster-snapshot.js";

export type CopyDbClusterSnapshotResult = {
  dbClusterSnapshot?: DbClusterSnapshot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyDbClusterSnapshotResultSchema: Schema<CopyDbClusterSnapshotResult> =
  s.object<CopyDbClusterSnapshotResult>(
    {
      dbClusterSnapshot: s.optional(s.lazy(() => dbClusterSnapshotSchema)),
      _keysMap: {
        dbClusterSnapshot: "DBClusterSnapshot",
      },
    },
    { additionalProperties: s.json() },
  );
