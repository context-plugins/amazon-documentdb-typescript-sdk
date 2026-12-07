import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSnapshotSchema, type ClusterSnapshot } from "./cluster-snapshot.js";

export type GetClusterSnapshotOutput = {
  snapshot: ClusterSnapshot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClusterSnapshotOutputSchema: Schema<GetClusterSnapshotOutput> =
  s.object<GetClusterSnapshotOutput>(
    {
      snapshot: clusterSnapshotSchema,
    },
    { additionalProperties: s.json() },
  );
