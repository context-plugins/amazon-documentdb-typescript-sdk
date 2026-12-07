import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeDbClusterSnapshotAttributesRequest = {
  /** @default "DescribeDBClusterSnapshotAttributes" */
  action?: "DescribeDBClusterSnapshotAttributes";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The identifier for the cluster snapshot to describe the attributes for. */
  dbClusterSnapshotIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeDbClusterSnapshotAttributesRequestSchema: Schema<ActionDescribeDbClusterSnapshotAttributesRequest> =
  s.object<ActionDescribeDbClusterSnapshotAttributesRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeDBClusterSnapshotAttributes"),
        "DescribeDBClusterSnapshotAttributes",
      ),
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
