import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionFailoverDbClusterRequest = {
  /** @default "FailoverDBCluster" */
  action?: "FailoverDBCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * A cluster identifier to force a failover for. This parameter is not case sensitive.
   * Constraints: Must match the identifier of an existing DBCluster.
   */
  dbClusterIdentifier?: string;
  /**
   * The name of the instance to promote to the primary instance. You must specify the instance
   * identifier for an Amazon DocumentDB replica in the cluster. For example, mydbcluster-replica1.
   */
  targetDbInstanceIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionFailoverDbClusterRequestSchema: Schema<ActionFailoverDbClusterRequest> =
  s.object<ActionFailoverDbClusterRequest>(
    {
      action: s.defaulted(s.literal("FailoverDBCluster"), "FailoverDBCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterIdentifier: s.optional(s.string()),
      targetDbInstanceIdentifier: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterIdentifier: "DBClusterIdentifier",
        targetDbInstanceIdentifier: "TargetDBInstanceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
