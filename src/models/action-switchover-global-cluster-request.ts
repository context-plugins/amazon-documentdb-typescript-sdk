import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSwitchoverGlobalClusterRequest = {
  /** @default "SwitchoverGlobalCluster" */
  action?: "SwitchoverGlobalCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier of the Amazon DocumentDB global database cluster to switch over. The identifier
   * is the unique key assigned by the user when the cluster is created. In other words, it's the
   * name of the global cluster. This parameter isn’t case-sensitive. Constraints: Must match the
   * identifier of an existing global cluster (Amazon DocumentDB global database). Minimum length of
   * 1. Maximum length of 255. Pattern: [A-Za-z][0-9A-Za-z-:._]*
   */
  globalClusterIdentifier: string;
  /**
   * The identifier of the secondary Amazon DocumentDB cluster to promote to the new primary for the
   * global database cluster. Use the Amazon Resource Name (ARN) for the identifier so that Amazon
   * DocumentDB can locate the cluster in its Amazon Web Services region. Constraints: Must match
   * the identifier of an existing secondary cluster. Minimum length of 1. Maximum length of 255.
   * Pattern: [A-Za-z][0-9A-Za-z-:._]*
   */
  targetDbClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSwitchoverGlobalClusterRequestSchema: Schema<ActionSwitchoverGlobalClusterRequest> =
  s.object<ActionSwitchoverGlobalClusterRequest>(
    {
      action: s.defaulted(s.literal("SwitchoverGlobalCluster"), "SwitchoverGlobalCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      globalClusterIdentifier: s.string(),
      targetDbClusterIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        globalClusterIdentifier: "GlobalClusterIdentifier",
        targetDbClusterIdentifier: "TargetDbClusterIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
