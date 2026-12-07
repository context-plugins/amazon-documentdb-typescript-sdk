import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterSnapshotRequest = {
  /** The ARN identifier of the elastic cluster of which you want to create a snapshot. */
  clusterArn: string;
  /** The name of the new elastic cluster snapshot. */
  snapshotName: string;
  /** The tags to be assigned to the new elastic cluster snapshot. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSnapshotRequestSchema: Schema<ClusterSnapshotRequest> = s.object<ClusterSnapshotRequest>(
  {
    clusterArn: s.string(),
    snapshotName: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
