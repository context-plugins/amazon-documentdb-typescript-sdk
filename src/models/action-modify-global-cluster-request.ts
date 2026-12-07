import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyGlobalClusterRequest = {
  /** @default "ModifyGlobalCluster" */
  action?: "ModifyGlobalCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier for the global cluster being modified. This parameter isn't case-sensitive.
   * Constraints: Must match the identifier of an existing global cluster.
   */
  globalClusterIdentifier: string;
  /**
   * The new identifier for a global cluster when you modify a global cluster. This value is stored
   * as a lowercase string. Must contain from 1 to 63 letters, numbers, or hyphens The first
   * character must be a letter Can't end with a hyphen or contain two consecutive hyphens Example:
   * my-cluster2
   */
  newGlobalClusterIdentifier?: string;
  /**
   * Indicates if the global cluster has deletion protection enabled. The global cluster can't be
   * deleted when deletion protection is enabled.
   */
  deletionProtection?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyGlobalClusterRequestSchema: Schema<ActionModifyGlobalClusterRequest> =
  s.object<ActionModifyGlobalClusterRequest>(
    {
      action: s.defaulted(s.literal("ModifyGlobalCluster"), "ModifyGlobalCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      globalClusterIdentifier: s.string(),
      newGlobalClusterIdentifier: s.optional(s.string()),
      deletionProtection: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        globalClusterIdentifier: "GlobalClusterIdentifier",
        newGlobalClusterIdentifier: "NewGlobalClusterIdentifier",
        deletionProtection: "DeletionProtection",
      },
    },
    { additionalProperties: s.json() },
  );
