import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDbClusterSnapshotAttributesMessage = {
  /** The identifier for the cluster snapshot to describe the attributes for. */
  dbClusterSnapshotIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClusterSnapshotAttributesMessageSchema: Schema<DescribeDbClusterSnapshotAttributesMessage> =
  s.object<DescribeDbClusterSnapshotAttributesMessage>(
    {
      dbClusterSnapshotIdentifier: s.string(),
      _keysMap: {
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
