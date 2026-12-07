import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverlessV2ScalingConfigurationSchema,
  type ServerlessV2ScalingConfiguration,
} from "./serverless-v2-scaling-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateDbClusterRequest = {
  /** @default "CreateDBCluster" */
  action?: "CreateDBCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** A list of Amazon EC2 Availability Zones that instances in the cluster can be created in. */
  availabilityZones?: string[];
  /**
   * The number of days for which automated backups are retained. You must specify a minimum value
   * of 1. Default: 1 Constraints: Must be a value from 1 to 35.
   */
  backupRetentionPeriod?: number;
  /**
   * The cluster identifier. This parameter is stored as a lowercase string. Constraints: Must
   * contain from 1 to 63 letters, numbers, or hyphens. The first character must be a letter. Cannot
   * end with a hyphen or contain two consecutive hyphens. Example: my-cluster
   */
  dbClusterIdentifier: string;
  /** The name of the cluster parameter group to associate with this cluster. */
  dbClusterParameterGroupName?: string;
  /** A list of EC2 VPC security groups to associate with this cluster. */
  vpcSecurityGroupIds?: string[];
  /**
   * A subnet group to associate with this cluster. Constraints: Must match the name of an existing
   * DBSubnetGroup. Must not be default. Example: mySubnetgroup
   */
  dbSubnetGroupName?: string;
  /** The name of the database engine to be used for this cluster. Valid values: docdb */
  engine: string;
  /**
   * The version number of the database engine to use. The --engine-version will default to the
   * latest major engine version. For production workloads, we recommend explicitly declaring this
   * parameter with the intended major engine version.
   */
  engineVersion?: string;
  /** The port number on which the instances in the cluster accept connections. */
  port?: number;
  /**
   * The name of the master user for the cluster. Constraints: Must be from 1 to 63 letters or
   * numbers. The first character must be a letter. Cannot be a reserved word for the chosen
   * database engine.
   */
  masterUsername?: string;
  /**
   * The password for the master database user. This password can contain any printable ASCII
   * character except forward slash (/), double quote ("), or the "at" symbol (@). Constraints: Must
   * contain from 8 to 100 characters.
   */
  masterUserPassword?: string;
  /**
   * The daily time range during which automated backups are created if automated backups are
   * enabled using the BackupRetentionPeriod parameter. The default is a 30-minute window selected
   * at random from an 8-hour block of time for each Amazon Web Services Region. Constraints: Must
   * be in the format hh24:mi-hh24:mi. Must be in Universal Coordinated Time (UTC). Must not
   * conflict with the preferred maintenance window. Must be at least 30 minutes.
   */
  preferredBackupWindow?: string;
  /**
   * The weekly time range during which system maintenance can occur, in Universal Coordinated Time
   * (UTC). Format: ddd:hh24:mi-ddd:hh24:mi The default is a 30-minute window selected at random
   * from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of
   * the week. Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun Constraints: Minimum 30-minute window.
   */
  preferredMaintenanceWindow?: string;
  /** The tags to be assigned to the cluster. */
  tags?: Tag[];
  /** Specifies whether the cluster is encrypted. */
  storageEncrypted?: boolean;
  /**
   * The KMS key identifier for an encrypted cluster. The KMS key identifier is the Amazon Resource
   * Name (ARN) for the KMS encryption key. If you are creating a cluster using the same Amazon Web
   * Services account that owns the KMS encryption key that is used to encrypt the new cluster, you
   * can use the KMS key alias instead of the ARN for the KMS encryption key. If an encryption key
   * is not specified in KmsKeyId: If the StorageEncrypted parameter is true, Amazon DocumentDB uses
   * your default encryption key. KMS creates the default encryption key for your Amazon Web
   * Services account. Your Amazon Web Ser
   */
  kmsKeyId?: string;
  /** Not currently supported. */
  preSignedUrl?: string;
  /**
   * A list of log types that need to be enabled for exporting to Amazon CloudWatch Logs. You can
   * enable audit logs or profiler logs. For more information, see Auditing Amazon DocumentDB Events
   * and Profiling Amazon DocumentDB Operations.
   */
  enableCloudwatchLogsExports?: string[];
  /**
   * Specifies whether this cluster can be deleted. If DeletionProtection is enabled, the cluster
   * cannot be deleted unless it is modified and DeletionProtection is disabled. DeletionProtection
   * protects clusters from being accidentally deleted.
   */
  deletionProtection?: boolean;
  /** The cluster identifier of the new global cluster. */
  globalClusterIdentifier?: string;
  /**
   * The storage type to associate with the DB cluster. For information on storage types for Amazon
   * DocumentDB clusters, see Cluster storage configurations in the Amazon DocumentDB Developer
   * Guide. Valid values for storage type - standard | iopt1 Default value is standard When you
   * create an Amazon DocumentDB cluster with the storage type set to iopt1, the storage type is
   * returned in the response. The storage type isn't returned when you set it to standard.
   */
  storageType?: string;
  serverlessV2ScalingConfiguration?: ServerlessV2ScalingConfiguration;
  /**
   * Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.
   * Constraint: You can't manage the master user password with Amazon Web Services Secrets Manager
   * if MasterUserPassword is specified.
   */
  manageMasterUserPassword?: boolean;
  /**
   * The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated
   * and managed in Amazon Web Services Secrets Manager. This setting is valid only if the master
   * user password is managed by Amazon DocumentDB in Amazon Web Services Secrets Manager for the DB
   * cluster. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias
   * name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the
   * key ARN or alias ARN. If you don't specify MasterUserSecretKmsKeyId, then the
   * aws/secretsmanager KMS key is used to encrypt t
   */
  masterUserSecretKmsKeyId?: string;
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

export const actionCreateDbClusterRequestSchema: Schema<ActionCreateDbClusterRequest> =
  s.object<ActionCreateDbClusterRequest>(
    {
      action: s.defaulted(s.literal("CreateDBCluster"), "CreateDBCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      availabilityZones: s.optional(s.array(s.string())),
      backupRetentionPeriod: s.optional(s.int()),
      dbClusterIdentifier: s.string(),
      dbClusterParameterGroupName: s.optional(s.string()),
      vpcSecurityGroupIds: s.optional(s.array(s.string())),
      dbSubnetGroupName: s.optional(s.string()),
      engine: s.string(),
      engineVersion: s.optional(s.string()),
      port: s.optional(s.int()),
      masterUsername: s.optional(s.string()),
      masterUserPassword: s.optional(s.string()),
      preferredBackupWindow: s.optional(s.string()),
      preferredMaintenanceWindow: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      storageEncrypted: s.optional(s.boolean()),
      kmsKeyId: s.optional(s.string()),
      preSignedUrl: s.optional(s.string()),
      enableCloudwatchLogsExports: s.optional(s.array(s.string())),
      deletionProtection: s.optional(s.boolean()),
      globalClusterIdentifier: s.optional(s.string()),
      storageType: s.optional(s.string()),
      serverlessV2ScalingConfiguration: s.optional(s.lazy(() => serverlessV2ScalingConfigurationSchema)),
      manageMasterUserPassword: s.optional(s.boolean()),
      masterUserSecretKmsKeyId: s.optional(s.string()),
      networkType: s.optional(s.string()),
      copyTagsToSnapshot: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        availabilityZones: "AvailabilityZones",
        backupRetentionPeriod: "BackupRetentionPeriod",
        dbClusterIdentifier: "DBClusterIdentifier",
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        vpcSecurityGroupIds: "VpcSecurityGroupIds",
        dbSubnetGroupName: "DBSubnetGroupName",
        engine: "Engine",
        engineVersion: "EngineVersion",
        port: "Port",
        masterUsername: "MasterUsername",
        masterUserPassword: "MasterUserPassword",
        preferredBackupWindow: "PreferredBackupWindow",
        preferredMaintenanceWindow: "PreferredMaintenanceWindow",
        tags: "Tags",
        storageEncrypted: "StorageEncrypted",
        kmsKeyId: "KmsKeyId",
        preSignedUrl: "PreSignedUrl",
        enableCloudwatchLogsExports: "EnableCloudwatchLogsExports",
        deletionProtection: "DeletionProtection",
        globalClusterIdentifier: "GlobalClusterIdentifier",
        storageType: "StorageType",
        serverlessV2ScalingConfiguration: "ServerlessV2ScalingConfiguration",
        manageMasterUserPassword: "ManageMasterUserPassword",
        masterUserSecretKmsKeyId: "MasterUserSecretKmsKeyId",
        networkType: "NetworkType",
        copyTagsToSnapshot: "CopyTagsToSnapshot",
      },
    },
    { additionalProperties: s.json() },
  );
