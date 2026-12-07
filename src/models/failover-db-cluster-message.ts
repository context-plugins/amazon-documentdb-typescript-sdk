import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailoverDbClusterMessage = {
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

export const failoverDbClusterMessageSchema: Schema<FailoverDbClusterMessage> =
  s.object<FailoverDbClusterMessage>(
    {
      dbClusterIdentifier: s.optional(s.string()),
      targetDbInstanceIdentifier: s.optional(s.string()),
      _keysMap: {
        dbClusterIdentifier: "DBClusterIdentifier",
        targetDbInstanceIdentifier: "TargetDBInstanceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
