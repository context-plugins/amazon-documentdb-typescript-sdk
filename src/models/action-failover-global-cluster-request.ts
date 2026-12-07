import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionFailoverGlobalClusterRequest = {
  /** @default "FailoverGlobalCluster" */
  action?: "FailoverGlobalCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier of the Amazon DocumentDB global cluster to apply this operation. The identifier
   * is the unique key assigned by the user when the cluster is created. In other words, it's the
   * name of the global cluster. Constraints: Must match the identifier of an existing global
   * cluster. Minimum length of 1. Maximum length of 255. Pattern: [A-Za-z][0-9A-Za-z-:._]*
   */
  globalClusterIdentifier: string;
  /**
   * The identifier of the secondary Amazon DocumentDB cluster that you want to promote to the
   * primary for the global cluster. Use the Amazon Resource Name (ARN) for the identifier so that
   * Amazon DocumentDB can locate the cluster in its Amazon Web Services region. Constraints: Must
   * match the identifier of an existing secondary cluster. Minimum length of 1. Maximum length of
   * 255. Pattern: [A-Za-z][0-9A-Za-z-:._]*
   */
  targetDbClusterIdentifier: string;
  /**
   * Specifies whether to allow data loss for this global cluster operation. Allowing data loss
   * triggers a global failover operation. If you don't specify AllowDataLoss, the global cluster
   * operation defaults to a switchover. Constraints: Can't be specified together with the
   * Switchover parameter.
   */
  allowDataLoss?: boolean;
  /**
   * Specifies whether to switch over this global database cluster. Constraints: Can't be specified
   * together with the AllowDataLoss parameter.
   */
  switchover?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionFailoverGlobalClusterRequestSchema: Schema<ActionFailoverGlobalClusterRequest> =
  s.object<ActionFailoverGlobalClusterRequest>(
    {
      action: s.defaulted(s.literal("FailoverGlobalCluster"), "FailoverGlobalCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      globalClusterIdentifier: s.string(),
      targetDbClusterIdentifier: s.string(),
      allowDataLoss: s.optional(s.boolean()),
      switchover: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        globalClusterIdentifier: "GlobalClusterIdentifier",
        targetDbClusterIdentifier: "TargetDbClusterIdentifier",
        allowDataLoss: "AllowDataLoss",
        switchover: "Switchover",
      },
    },
    { additionalProperties: s.json() },
  );
