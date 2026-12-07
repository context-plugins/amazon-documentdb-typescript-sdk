import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dbClusterSnapshotAttributesResultSchema,
  type DbClusterSnapshotAttributesResult,
} from "./db-cluster-snapshot-attributes-result.js";

export type DescribeDbClusterSnapshotAttributesResult = {
  dbClusterSnapshotAttributesResult?: DbClusterSnapshotAttributesResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClusterSnapshotAttributesResultSchema: Schema<DescribeDbClusterSnapshotAttributesResult> =
  s.object<DescribeDbClusterSnapshotAttributesResult>(
    {
      dbClusterSnapshotAttributesResult: s.optional(s.lazy(() => dbClusterSnapshotAttributesResultSchema)),
      _keysMap: {
        dbClusterSnapshotAttributesResult: "DBClusterSnapshotAttributesResult",
      },
    },
    { additionalProperties: s.json() },
  );
