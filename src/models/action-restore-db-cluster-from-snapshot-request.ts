import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverlessV2ScalingConfigurationSchema,
  type ServerlessV2ScalingConfiguration,
} from "./serverless-v2-scaling-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionRestoreDbClusterFromSnapshotRequest = {
  /** @default "RestoreDBClusterFromSnapshot" */
  action?: "RestoreDBClusterFromSnapshot";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * Provides the list of Amazon EC2 Availability Zones that instances in the restored DB cluster
   * can be created in.
   */
  availabilityZones?: string[];
  /**
   * The name of the cluster to create from the snapshot or cluster snapshot. This parameter isn't
   * case sensitive. Constraints: Must contain from 1 to 63 letters, numbers, or hyphens. The first
   * character must be a letter. Cannot end with a hyphen or contain two consecutive hyphens.
   * Example: my-snapshot-id
   */
  dbClusterIdentifier: string;
  /**
   * The identifier for the snapshot or cluster snapshot to restore from. You can use either the
   * name or the Amazon Resource Name (ARN) to specify a cluster snapshot. However, you can use only
   * the ARN to specify a snapshot. Constraints: Must match the identifier of an existing snapshot.
   */
  snapshotIdentifier: string;
  /**
   * The database engine to use for the new cluster. Default: The same as source. Constraint: Must
   * be compatible with the engine of the source.
   */
  engine: string;
  /** The version of the database engine to use for the new cluster. */
  engineVersion?: string;
  /**
   * The port number on which the new cluster accepts connections. Constraints: Must be a value from
   * 1150 to 65535. Default: The same port as the original cluster.
   */
  port?: number;
  /**
   * The name of the subnet group to use for the new cluster. Constraints: If provided, must match
   * the name of an existing DBSubnetGroup. Example: mySubnetgroup
   */
  dbSubnetGroupName?: string;
  /** A list of virtual private cloud (VPC) security groups that the new cluster will belong to. */
  vpcSecurityGroupIds?: string[];
  /** The tags to be assigned to the restored cluster. */
  tags?: Tag[];
  /**
   * The KMS key identifier to use when restoring an encrypted cluster from a DB snapshot or cluster
   * snapshot. The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key.
   * If you are restoring a cluster with the same Amazon Web Services account that owns the KMS
   * encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of
   * the ARN for the KMS encryption key. If you do not specify a value for the KmsKeyId parameter,
   * then the following occurs: If the snapshot or cluster snapshot in SnapshotIdentifier is
   * encrypted, then the restored cluster is en
   */
  kmsKeyId?: string;
  /** A list of log types that must be enabled for exporting to Amazon CloudWatch Logs. */
  enableCloudwatchLogsExports?: string[];
  /**
   * Specifies whether this cluster can be deleted. If DeletionProtection is enabled, the cluster
   * cannot be deleted unless it is modified and DeletionProtection is disabled. DeletionProtection
   * protects clusters from being accidentally deleted.
   */
  deletionProtection?: boolean;
  /**
   * The name of the DB cluster parameter group to associate with this DB cluster. Type: String.
   * Required: No. If this argument is omitted, the default DB cluster parameter group is used. If
   * supplied, must match the name of an existing default DB cluster parameter group. The string
   * must consist of from 1 to 255 letters, numbers or hyphens. Its first character must be a
   * letter, and it cannot end with a hyphen or contain two consecutive hyphens.
   */
  dbClusterParameterGroupName?: string;
  serverlessV2ScalingConfiguration?: ServerlessV2ScalingConfiguration;
  /**
   * The storage type to associate with the DB cluster. For information on storage types for Amazon
   * DocumentDB clusters, see Cluster storage configurations in the Amazon DocumentDB Developer
   * Guide. Valid values for storage type - standard | iopt1 Default value is standard
   */
  storageType?: string;
  /**
   * The network type of the cluster. The network type is determined by the DBSubnetGroup specified
   * for the cluster. A DBSubnetGroup can support only the IPv4 protocol or the IPv4 and the IPv6
   * protocols (DUAL). For more information, see DocumentDB clusters in a VPC in the Amazon
   * DocumentDB Developer Guide. Valid Values: IPV4 | DUAL
   */
  networkType?: string;
  /**
   * Specifies whether to copy all tags from the restored DB cluster to snapshots of the restored DB
   * cluster. The default is not to copy them.
   */
  copyTagsToSnapshot?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRestoreDbClusterFromSnapshotRequestSchema: Schema<ActionRestoreDbClusterFromSnapshotRequest> =
  s.object<ActionRestoreDbClusterFromSnapshotRequest>(
    {
      action: s.defaulted(s.literal("RestoreDBClusterFromSnapshot"), "RestoreDBClusterFromSnapshot"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      availabilityZones: s.optional(s.array(s.string())),
      dbClusterIdentifier: s.string(),
      snapshotIdentifier: s.string(),
      engine: s.string(),
      engineVersion: s.optional(s.string()),
      port: s.optional(s.int()),
      dbSubnetGroupName: s.optional(s.string()),
      vpcSecurityGroupIds: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      kmsKeyId: s.optional(s.string()),
      enableCloudwatchLogsExports: s.optional(s.array(s.string())),
      deletionProtection: s.optional(s.boolean()),
      dbClusterParameterGroupName: s.optional(s.string()),
      serverlessV2ScalingConfiguration: s.optional(s.lazy(() => serverlessV2ScalingConfigurationSchema)),
      storageType: s.optional(s.string()),
      networkType: s.optional(s.string()),
      copyTagsToSnapshot: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        availabilityZones: "AvailabilityZones",
        dbClusterIdentifier: "DBClusterIdentifier",
        snapshotIdentifier: "SnapshotIdentifier",
        engine: "Engine",
        engineVersion: "EngineVersion",
        port: "Port",
        dbSubnetGroupName: "DBSubnetGroupName",
        vpcSecurityGroupIds: "VpcSecurityGroupIds",
        tags: "Tags",
        kmsKeyId: "KmsKeyId",
        enableCloudwatchLogsExports: "EnableCloudwatchLogsExports",
        deletionProtection: "DeletionProtection",
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        serverlessV2ScalingConfiguration: "ServerlessV2ScalingConfiguration",
        storageType: "StorageType",
        networkType: "NetworkType",
        copyTagsToSnapshot: "CopyTagsToSnapshot",
      },
    },
    { additionalProperties: s.json() },
  );
