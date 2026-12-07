import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dbClusterSnapshotAttributeSchema,
  type DbClusterSnapshotAttribute,
} from "./db-cluster-snapshot-attribute.js";

export type DbClusterSnapshotAttributesResult = {
  /** The identifier of the cluster snapshot that the attributes apply to. */
  dbClusterSnapshotIdentifier?: string;
  /** The list of attributes and values for the cluster snapshot. */
  dbClusterSnapshotAttributes?: DbClusterSnapshotAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSnapshotAttributesResultSchema: Schema<DbClusterSnapshotAttributesResult> =
  s.object<DbClusterSnapshotAttributesResult>(
    {
      dbClusterSnapshotIdentifier: s.optional(s.string()),
      dbClusterSnapshotAttributes: s.optional(s.array(s.lazy(() => dbClusterSnapshotAttributeSchema))),
      _keysMap: {
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
        dbClusterSnapshotAttributes: "DBClusterSnapshotAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
