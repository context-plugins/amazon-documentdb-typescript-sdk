import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterSnapshotSchema, type DbClusterSnapshot } from "./db-cluster-snapshot.js";

export type DbClusterSnapshotMessage = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Provides a list of cluster snapshots. */
  dbClusterSnapshots?: DbClusterSnapshot[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSnapshotMessageSchema: Schema<DbClusterSnapshotMessage> =
  s.object<DbClusterSnapshotMessage>(
    {
      marker: s.optional(s.string()),
      dbClusterSnapshots: s.optional(s.array(s.lazy(() => dbClusterSnapshotSchema))),
      _keysMap: {
        marker: "Marker",
        dbClusterSnapshots: "DBClusterSnapshots",
      },
    },
    { additionalProperties: s.json() },
  );
