import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionStartDbClusterRequest = {
  /** @default "StartDBCluster" */
  action?: "StartDBCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The identifier of the cluster to restart. Example: docdb-2019-05-28-15-24-52 */
  dbClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionStartDbClusterRequestSchema: Schema<ActionStartDbClusterRequest> =
  s.object<ActionStartDbClusterRequest>(
    {
      action: s.defaulted(s.literal("StartDBCluster"), "StartDBCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterIdentifier: "DBClusterIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
