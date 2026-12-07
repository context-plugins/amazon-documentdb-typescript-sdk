import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterMasterUserSecretSchema, type ClusterMasterUserSecret } from "./cluster-master-user-secret.js";
import { dbClusterMemberSchema, type DbClusterMember } from "./db-cluster-member.js";
import { dbClusterRoleSchema, type DbClusterRole } from "./db-cluster-role.js";
import {
  serverlessV2ScalingConfigurationInfoSchema,
  type ServerlessV2ScalingConfigurationInfo,
} from "./serverless-v2-scaling-configuration-info.js";
import {
  vpcSecurityGroupMembershipSchema,
  type VpcSecurityGroupMembership,
} from "./vpc-security-group-membership.js";

export type DbCluster = {
  /**
   * Provides the list of Amazon EC2 Availability Zones that instances in the cluster can be created
   * in.
   */
  availabilityZones?: string[];
  /** Specifies the number of days for which automatic snapshots are retained. */
  backupRetentionPeriod?: number;
  /**
   * Contains a user-supplied cluster identifier. This identifier is the unique key that identifies
   * a cluster.
   */
  dbClusterIdentifier?: string;
  /** Specifies the name of the cluster parameter group for the cluster. */
  dbClusterParameterGroup?: string;
  /**
   * Specifies information on the subnet group that is associated with the cluster, including the
   * name, description, and subnets in the subnet group.
   */
  dbSubnetGroup?: string;
  /** Specifies the current state of this cluster. */
  status?: string;
  /** Specifies the progress of the operation as a percentage. */
  percentProgress?: string;
  /** The earliest time to which a database can be restored with point-in-time restore. */
  earliestRestorableTime?: Date;
  /** Specifies the connection endpoint for the primary instance of the cluster. */
  endpoint?: string;
  /**
   * The reader endpoint for the cluster. The reader endpoint for a cluster load balances
   * connections across the Amazon DocumentDB replicas that are available in a cluster. As clients
   * request new connections to the reader endpoint, Amazon DocumentDB distributes the connection
   * requests among the Amazon DocumentDB replicas in the cluster. This functionality can help
   * balance your read workload across multiple Amazon DocumentDB replicas in your cluster. If a
   * failover occurs, and the Amazon DocumentDB replica that you are connected to is promoted to be
   * the primary instance, your connection is dropped. T
   */
  readerEndpoint?: string;
  /** Specifies whether the cluster has instances in multiple Availability Zones. */
  multiAz?: boolean;
  /** Provides the name of the database engine to be used for this cluster. */
  engine?: string;
  /** Indicates the database engine version. */
  engineVersion?: string;
  /** Specifies the latest time to which a database can be restored with point-in-time restore. */
  latestRestorableTime?: Date;
  /** Specifies the port that the database engine is listening on. */
  port?: number;
  /** Contains the master user name for the cluster. */
  masterUsername?: string;
  /**
   * Specifies the daily time range during which automated backups are created if automated backups
   * are enabled, as determined by the BackupRetentionPeriod.
   */
  preferredBackupWindow?: string;
  /**
   * Specifies the weekly time range during which system maintenance can occur, in Universal
   * Coordinated Time (UTC).
   */
  preferredMaintenanceWindow?: string;
  /** Contains the identifier of the source cluster if this cluster is a secondary cluster. */
  replicationSourceIdentifier?: string;
  /**
   * Contains one or more identifiers of the secondary clusters that are associated with this
   * cluster.
   */
  readReplicaIdentifiers?: string[];
  /** Provides the list of instances that make up the cluster. */
  dbClusterMembers?: DbClusterMember[];
  /** Provides a list of virtual private cloud (VPC) security groups that the cluster belongs to. */
  vpcSecurityGroups?: VpcSecurityGroupMembership[];
  /** Specifies the ID that Amazon Route 53 assigns when you create a hosted zone. */
  hostedZoneId?: string;
  /** Specifies whether the cluster is encrypted. */
  storageEncrypted?: boolean;
  /** If StorageEncrypted is true, the KMS key identifier for the encrypted cluster. */
  kmsKeyId?: string;
  /**
   * The Amazon Web Services Region-unique, immutable identifier for the cluster. This identifier is
   * found in CloudTrail log entries whenever the KMS key for the cluster is accessed.
   */
  dbClusterResourceId?: string;
  /** The Amazon Resource Name (ARN) for the cluster. */
  dbClusterArn?: string;
  /**
   * Provides a list of the Identity and Access Management (IAM) roles that are associated with the
   * cluster. (IAM) roles that are associated with a cluster grant permission for the cluster to
   * access other Amazon Web Services services on your behalf.
   */
  associatedRoles?: DbClusterRole[];
  /** Identifies the clone group to which the DB cluster is associated. */
  cloneGroupId?: string;
  /** Specifies the time when the cluster was created, in Universal Coordinated Time (UTC). */
  clusterCreateTime?: Date;
  /** A list of log types that this cluster is configured to export to Amazon CloudWatch Logs. */
  enabledCloudwatchLogsExports?: string[];
  /**
   * Specifies whether this cluster can be deleted. If DeletionProtection is enabled, the cluster
   * cannot be deleted unless it is modified and DeletionProtection is disabled. DeletionProtection
   * protects clusters from being accidentally deleted.
   */
  deletionProtection?: boolean;
  /** The next time you can modify the Amazon DocumentDB cluster to use the iopt1 storage type. */
  ioOptimizedNextAllowedModificationTime?: Date;
  /**
   * Storage type associated with your cluster For information on storage types for Amazon
   * DocumentDB clusters, see Cluster storage configurations in the Amazon DocumentDB Developer
   * Guide. Valid values for storage type - standard | iopt1 Default value is standard
   */
  storageType?: string;
  serverlessV2ScalingConfiguration?: ServerlessV2ScalingConfigurationInfo;
  /** The version of the Amazon DocumentDB Serverless platform used by the cluster. */
  serverlessV2PlatformVersion?: string;
  masterUserSecret?: ClusterMasterUserSecret;
  /**
   * The network type of the cluster. The network type is determined by the DBSubnetGroup specified
   * for the cluster. A DBSubnetGroup can support only the IPv4 protocol or the IPv4 and the IPv6
   * protocols (DUAL). For more information, see DocumentDB clusters in a VPC in the Amazon
   * DocumentDB Developer Guide. Valid Values: IPV4 | DUAL
   */
  networkType?: string;
  /**
   * Specifies whether to copy all tags from the DB cluster to snapshots of the DB cluster. The
   * default is not to copy them.
   */
  copyTagsToSnapshot?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSchema: Schema<DbCluster> = s.object<DbCluster>(
  {
    availabilityZones: s.optional(s.array(s.string())),
    backupRetentionPeriod: s.optional(s.int()),
    dbClusterIdentifier: s.optional(s.string()),
    dbClusterParameterGroup: s.optional(s.string()),
    dbSubnetGroup: s.optional(s.string()),
    status: s.optional(s.string()),
    percentProgress: s.optional(s.string()),
    earliestRestorableTime: s.optional(s.dateTime()),
    endpoint: s.optional(s.string()),
    readerEndpoint: s.optional(s.string()),
    multiAz: s.optional(s.boolean()),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    latestRestorableTime: s.optional(s.dateTime()),
    port: s.optional(s.int()),
    masterUsername: s.optional(s.string()),
    preferredBackupWindow: s.optional(s.string()),
    preferredMaintenanceWindow: s.optional(s.string()),
    replicationSourceIdentifier: s.optional(s.string()),
    readReplicaIdentifiers: s.optional(s.array(s.string())),
    dbClusterMembers: s.optional(s.array(s.lazy(() => dbClusterMemberSchema))),
    vpcSecurityGroups: s.optional(s.array(s.lazy(() => vpcSecurityGroupMembershipSchema))),
    hostedZoneId: s.optional(s.string()),
    storageEncrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    dbClusterResourceId: s.optional(s.string()),
    dbClusterArn: s.optional(s.string()),
    associatedRoles: s.optional(s.array(s.lazy(() => dbClusterRoleSchema))),
    cloneGroupId: s.optional(s.string()),
    clusterCreateTime: s.optional(s.dateTime()),
    enabledCloudwatchLogsExports: s.optional(s.array(s.string())),
    deletionProtection: s.optional(s.boolean()),
    ioOptimizedNextAllowedModificationTime: s.optional(s.dateTime()),
    storageType: s.optional(s.string()),
    serverlessV2ScalingConfiguration: s.optional(s.lazy(() => serverlessV2ScalingConfigurationInfoSchema)),
    serverlessV2PlatformVersion: s.optional(s.string()),
    masterUserSecret: s.optional(s.lazy(() => clusterMasterUserSecretSchema)),
    networkType: s.optional(s.string()),
    copyTagsToSnapshot: s.optional(s.boolean()),
    _keysMap: {
      availabilityZones: "AvailabilityZones",
      backupRetentionPeriod: "BackupRetentionPeriod",
      dbClusterIdentifier: "DBClusterIdentifier",
      dbClusterParameterGroup: "DBClusterParameterGroup",
      dbSubnetGroup: "DBSubnetGroup",
      status: "Status",
      percentProgress: "PercentProgress",
      earliestRestorableTime: "EarliestRestorableTime",
      endpoint: "Endpoint",
      readerEndpoint: "ReaderEndpoint",
      multiAz: "MultiAZ",
      engine: "Engine",
      engineVersion: "EngineVersion",
      latestRestorableTime: "LatestRestorableTime",
      port: "Port",
      masterUsername: "MasterUsername",
      preferredBackupWindow: "PreferredBackupWindow",
      preferredMaintenanceWindow: "PreferredMaintenanceWindow",
      replicationSourceIdentifier: "ReplicationSourceIdentifier",
      readReplicaIdentifiers: "ReadReplicaIdentifiers",
      dbClusterMembers: "DBClusterMembers",
      vpcSecurityGroups: "VpcSecurityGroups",
      hostedZoneId: "HostedZoneId",
      storageEncrypted: "StorageEncrypted",
      kmsKeyId: "KmsKeyId",
      dbClusterResourceId: "DbClusterResourceId",
      dbClusterArn: "DBClusterArn",
      associatedRoles: "AssociatedRoles",
      cloneGroupId: "CloneGroupId",
      clusterCreateTime: "ClusterCreateTime",
      enabledCloudwatchLogsExports: "EnabledCloudwatchLogsExports",
      deletionProtection: "DeletionProtection",
      ioOptimizedNextAllowedModificationTime: "IOOptimizedNextAllowedModificationTime",
      storageType: "StorageType",
      serverlessV2ScalingConfiguration: "ServerlessV2ScalingConfiguration",
      serverlessV2PlatformVersion: "ServerlessV2PlatformVersion",
      masterUserSecret: "MasterUserSecret",
      networkType: "NetworkType",
      copyTagsToSnapshot: "CopyTagsToSnapshot",
    },
  },
  { additionalProperties: s.json() },
);
