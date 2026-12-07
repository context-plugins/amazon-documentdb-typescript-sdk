import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSnapshotSchema, type ClusterSnapshot } from "./cluster-snapshot.js";

export type CreateClusterSnapshotOutput = {
  snapshot: ClusterSnapshot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createClusterSnapshotOutputSchema: Schema<CreateClusterSnapshotOutput> =
  s.object<CreateClusterSnapshotOutput>(
    {
      snapshot: clusterSnapshotSchema,
    },
    { additionalProperties: s.json() },
  );
