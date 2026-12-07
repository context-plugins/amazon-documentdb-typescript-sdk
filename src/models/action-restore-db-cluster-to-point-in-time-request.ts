import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverlessV2ScalingConfigurationSchema,
  type ServerlessV2ScalingConfiguration,
} from "./serverless-v2-scaling-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionRestoreDbClusterToPointInTimeRequest = {
  /** @default "RestoreDBClusterToPointInTime" */
  action?: "RestoreDBClusterToPointInTime";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The name of the new cluster to be created. Constraints: Must contain from 1 to 63 letters,
   * numbers, or hyphens. The first character must be a letter. Cannot end with a hyphen or contain
   * two consecutive hyphens.
   */
  dbClusterIdentifier: string;
  /**
   * The type of restore to be performed. You can specify one of the following values: full-copy -
   * The new DB cluster is restored as a full copy of the source DB cluster. copy-on-write - The new
   * DB cluster is restored as a clone of the source DB cluster. Constraints: You can't specify
   * copy-on-write if the engine version of the source DB cluster is earlier than 1.11. If you don't
   * specify a RestoreType value, then the new DB cluster is restored as a full copy of the source
   * DB cluster.
   */
  restoreType?: string;
  /**
   * The identifier of the source cluster from which to restore. Constraints: Must match the
   * identifier of an existing DBCluster.
   */
  sourceDbClusterIdentifier: string;
  /**
   * The date and time to restore the cluster to. Valid values: A time in Universal Coordinated Time
   * (UTC) format. Constraints: Must be before the latest restorable time for the instance. Must be
   * specified if the UseLatestRestorableTime parameter is not provided. Cannot be specified if the
   * UseLatestRestorableTime parameter is true. Cannot be specified if the RestoreType parameter is
   * copy-on-write. Example: 2015-03-07T23:45:00Z
   */
  restoreToTime?: Date;
  /**
   * A value that is set to true to restore the cluster to the latest restorable backup time, and
   * false otherwise. Default: false Constraints: Cannot be specified if the RestoreToTime parameter
   * is provided.
   */
  useLatestRestorableTime?: boolean;
  /**
   * The port number on which the new cluster accepts connections. Constraints: Must be a value from
   * 1150 to 65535. Default: The default port for the engine.
   */
  port?: number;
  /**
   * The subnet group name to use for the new cluster. Constraints: If provided, must match the name
   * of an existing DBSubnetGroup. Example: mySubnetgroup
   */
  dbSubnetGroupName?: string;
  /** A list of VPC security groups that the new cluster belongs to. */
  vpcSecurityGroupIds?: string[];
  /** The tags to be assigned to the restored cluster. */
  tags?: Tag[];
  /**
   * The KMS key identifier to use when restoring an encrypted cluster from an encrypted cluster.
   * The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are
   * restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key
   * used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the
   * KMS encryption key. You can restore to a new cluster and encrypt the new cluster with an KMS
   * key that is different from the KMS key used to encrypt the source cluster. The new DB cluster
   * is encrypted with the KMS key iden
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

export const actionRestoreDbClusterToPointInTimeRequestSchema: Schema<ActionRestoreDbClusterToPointInTimeRequest> =
  s.object<ActionRestoreDbClusterToPointInTimeRequest>(
    {
      action: s.defaulted(s.literal("RestoreDBClusterToPointInTime"), "RestoreDBClusterToPointInTime"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterIdentifier: s.string(),
      restoreType: s.optional(s.string()),
      sourceDbClusterIdentifier: s.string(),
      restoreToTime: s.optional(s.dateTime()),
      useLatestRestorableTime: s.optional(s.boolean()),
      port: s.optional(s.int()),
      dbSubnetGroupName: s.optional(s.string()),
      vpcSecurityGroupIds: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      kmsKeyId: s.optional(s.string()),
      enableCloudwatchLogsExports: s.optional(s.array(s.string())),
      deletionProtection: s.optional(s.boolean()),
      serverlessV2ScalingConfiguration: s.optional(s.lazy(() => serverlessV2ScalingConfigurationSchema)),
      storageType: s.optional(s.string()),
      networkType: s.optional(s.string()),
      copyTagsToSnapshot: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterIdentifier: "DBClusterIdentifier",
        restoreType: "RestoreType",
        sourceDbClusterIdentifier: "SourceDBClusterIdentifier",
        restoreToTime: "RestoreToTime",
        useLatestRestorableTime: "UseLatestRestorableTime",
        port: "Port",
        dbSubnetGroupName: "DBSubnetGroupName",
        vpcSecurityGroupIds: "VpcSecurityGroupIds",
        tags: "Tags",
        kmsKeyId: "KmsKeyId",
        enableCloudwatchLogsExports: "EnableCloudwatchLogsExports",
        deletionProtection: "DeletionProtection",
        serverlessV2ScalingConfiguration: "ServerlessV2ScalingConfiguration",
        storageType: "StorageType",
        networkType: "NetworkType",
        copyTagsToSnapshot: "CopyTagsToSnapshot",
      },
    },
    { additionalProperties: s.json() },
  );
