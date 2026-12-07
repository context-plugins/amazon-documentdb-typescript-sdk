import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionStopDbClusterRequest = {
  /** @default "StopDBCluster" */
  action?: "StopDBCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The identifier of the cluster to stop. Example: docdb-2019-05-28-15-24-52 */
  dbClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionStopDbClusterRequestSchema: Schema<ActionStopDbClusterRequest> =
  s.object<ActionStopDbClusterRequest>(
    {
      action: s.defaulted(s.literal("StopDBCluster"), "StopDBCluster"),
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
