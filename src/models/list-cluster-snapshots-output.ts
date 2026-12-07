import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSnapshotInListSchema, type ClusterSnapshotInList } from "./cluster-snapshot-in-list.js";

export type ListClusterSnapshotsOutput = {
  /** A list of snapshots for a specified elastic cluster. */
  snapshots?: ClusterSnapshotInList[];
  /**
   * A pagination token provided by a previous request. If this parameter is specified, the response
   * includes only records beyond this token, up to the value specified by max-results. If there is
   * no more data in the responce, the nextToken will not be returned.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClusterSnapshotsOutputSchema: Schema<ListClusterSnapshotsOutput> =
  s.object<ListClusterSnapshotsOutput>(
    {
      snapshots: s.optional(s.array(s.lazy(() => clusterSnapshotInListSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
