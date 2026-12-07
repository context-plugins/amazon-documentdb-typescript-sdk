import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failoverStateSchema, type FailoverState } from "./failover-state.js";
import { globalClusterMemberSchema, type GlobalClusterMember } from "./global-cluster-member.js";
import { tagSchema, type Tag } from "./tag.js";

export type GlobalCluster = {
  /**
   * Contains a user-supplied global cluster identifier. This identifier is the unique key that
   * identifies a global cluster.
   */
  globalClusterIdentifier?: string;
  /**
   * The Amazon Web Services RegionRegion-unique, immutable identifier for the global database
   * cluster. This identifier is found in CloudTrail log entries whenever the KMS customer master
   * key (CMK) for the cluster is accessed.
   */
  globalClusterResourceId?: string;
  /** The Amazon Resource Name (ARN) for the global cluster. */
  globalClusterArn?: string;
  /** Specifies the current state of this global cluster. */
  status?: string;
  /** The Amazon DocumentDB database engine used by the global cluster. */
  engine?: string;
  /** Indicates the database engine version. */
  engineVersion?: string;
  /** The default database name within the new global cluster. */
  databaseName?: string;
  /** The storage encryption setting for the global cluster. */
  storageEncrypted?: boolean;
  /** The deletion protection setting for the new global cluster. */
  deletionProtection?: boolean;
  /**
   * The list of cluster IDs for secondary clusters within the global cluster. Currently limited to
   * one item.
   */
  globalClusterMembers?: GlobalClusterMember[];
  failoverState?: FailoverState;
  /** A list of global cluster tags. */
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalClusterSchema: Schema<GlobalCluster> = s.object<GlobalCluster>(
  {
    globalClusterIdentifier: s.optional(s.string()),
    globalClusterResourceId: s.optional(s.string()),
    globalClusterArn: s.optional(s.string()),
    status: s.optional(s.string()),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    databaseName: s.optional(s.string()),
    storageEncrypted: s.optional(s.boolean()),
    deletionProtection: s.optional(s.boolean()),
    globalClusterMembers: s.optional(s.array(s.lazy(() => globalClusterMemberSchema))),
    failoverState: s.optional(s.lazy(() => failoverStateSchema)),
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      globalClusterIdentifier: "GlobalClusterIdentifier",
      globalClusterResourceId: "GlobalClusterResourceId",
      globalClusterArn: "GlobalClusterArn",
      status: "Status",
      engine: "Engine",
      engineVersion: "EngineVersion",
      databaseName: "DatabaseName",
      storageEncrypted: "StorageEncrypted",
      deletionProtection: "DeletionProtection",
      globalClusterMembers: "GlobalClusterMembers",
      failoverState: "FailoverState",
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);
