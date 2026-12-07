import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterSnapshotInList = {
  /** The name of the elastic cluster snapshot. */
  snapshotName: string;
  /** The ARN identifier of the elastic cluster snapshot. */
  snapshotArn: string;
  /** The ARN identifier of the elastic cluster. */
  clusterArn: string;
  /** The status of the elastic cluster snapshot. */
  status: string;
  /** The time when the elastic cluster snapshot was created in Universal Coordinated Time (UTC). */
  snapshotCreationTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSnapshotInListSchema: Schema<ClusterSnapshotInList> = s.object<ClusterSnapshotInList>(
  {
    snapshotName: s.string(),
    snapshotArn: s.string(),
    clusterArn: s.string(),
    status: s.string(),
    snapshotCreationTime: s.string(),
  },
  { additionalProperties: s.json() },
);
