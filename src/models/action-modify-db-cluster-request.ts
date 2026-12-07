import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudwatchLogsExportConfigurationSchema,
  type CloudwatchLogsExportConfiguration,
} from "./cloudwatch-logs-export-configuration.js";
import {
  serverlessV2ScalingConfigurationSchema,
  type ServerlessV2ScalingConfiguration,
} from "./serverless-v2-scaling-configuration.js";

export type ActionModifyDbClusterRequest = {
  /** @default "ModifyDBCluster" */
  action?: "ModifyDBCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The cluster identifier for the cluster that is being modified. This parameter is not case
   * sensitive. Constraints: Must match the identifier of an existing DBCluster.
   */
  dbClusterIdentifier: string;
  /**
   * The new cluster identifier for the cluster when renaming a cluster. This value is stored as a
   * lowercase string. Constraints: Must contain from 1 to 63 letters, numbers, or hyphens. The
   * first character must be a letter. Cannot end with a hyphen or contain two consecutive hyphens.
   * Example: my-cluster2
   */
  newDbClusterIdentifier?: string;
  /**
   * A value that specifies whether the changes in this request and any pending changes are
   * asynchronously applied as soon as possible, regardless of the PreferredMaintenanceWindow
   * setting for the cluster. If this parameter is set to false, changes to the cluster are applied
   * during the next maintenance window. The ApplyImmediately parameter affects only the
   * NewDBClusterIdentifier and MasterUserPassword values. If you set this parameter value to false,
   * the changes to the NewDBClusterIdentifier and MasterUserPassword values are applied during the
   * next maintenance window. All other changes are applied
   */
  applyImmediately?: boolean;
  /**
   * The number of days for which automated backups are retained. You must specify a minimum value
   * of 1. Default: 1 Constraints: Must be a value from 1 to 35.
   */
  backupRetentionPeriod?: number;
  /** The name of the cluster parameter group to use for the cluster. */
  dbClusterParameterGroupName?: string;
  /** A list of virtual private cloud (VPC) security groups that the cluster will belong to. */
  vpcSecurityGroupIds?: string[];
  /**
   * The port number on which the cluster accepts connections. Constraints: Must be a value from
   * 1150 to 65535. Default: The same port as the original cluster.
   */
  port?: number;
  /**
   * The password for the master database user. This password can contain any printable ASCII
   * character except forward slash (/), double quote ("), or the "at" symbol (@). Constraints: Must
   * contain from 8 to 100 characters.
   */
  masterUserPassword?: string;
  /**
   * The daily time range during which automated backups are created if automated backups are
   * enabled, using the BackupRetentionPeriod parameter. The default is a 30-minute window selected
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
  cloudwatchLogsExportConfiguration?: CloudwatchLogsExportConfiguration;
  /**
   * The version number of the database engine to which you want to upgrade. Changing this parameter
   * results in an outage. The change is applied during the next maintenance window unless
   * ApplyImmediately is enabled. To list all of the available engine versions for Amazon DocumentDB
   * use the following command: aws docdb describe-db-engine-versions --engine docdb --query
   * "DBEngineVersions[].EngineVersion"
   */
  engineVersion?: string;
  /**
   * A value that indicates whether major version upgrades are allowed. Constraints: You must allow
   * major version upgrades when specifying a value for the EngineVersion parameter that is a
   * different major version than the cluster's current version. Since some parameters are version
   * specific, changing them requires executing a new ModifyDBCluster API call after the in-place
   * MVU completes. Performing an MVU directly impacts the following parameters: MasterUserPassword
   * NewDBClusterIdentifier VpcSecurityGroupIds Port
   */
  allowMajorVersionUpgrade?: boolean;
  /**
   * Specifies whether this cluster can be deleted. If DeletionProtection is enabled, the cluster
   * cannot be deleted unless it is modified and DeletionProtection is disabled. DeletionProtection
   * protects clusters from being accidentally deleted.
   */
  deletionProtection?: boolean;
  /**
   * The storage type to associate with the DB cluster. For information on storage types for Amazon
   * DocumentDB clusters, see Cluster storage configurations in the Amazon DocumentDB Developer
   * Guide. Valid values for storage type - standard | iopt1 Default value is standard
   */
  storageType?: string;
  serverlessV2ScalingConfiguration?: ServerlessV2ScalingConfiguration;
  /**
   * Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.
   * If the cluster doesn't manage the master user password with Amazon Web Services Secrets
   * Manager, you can turn on this management. In this case, you can't specify MasterUserPassword.
   * If the cluster already manages the master user password with Amazon Web Services Secrets
   * Manager, and you specify that the master user password is not managed with Amazon Web Services
   * Secrets Manager, then you must specify MasterUserPassword. In this case, Amazon DocumentDB
   * deletes the secret and uses the new password for
   */
  manageMasterUserPassword?: boolean;
  /**
   * The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated
   * and managed in Amazon Web Services Secrets Manager. This setting is valid only if both of the
   * following conditions are met: The cluster doesn't manage the master user password in Amazon Web
   * Services Secrets Manager. If the cluster already manages the master user password in Amazon Web
   * Services Secrets Manager, you can't change the KMS key that is used to encrypt the secret. You
   * are enabling ManageMasterUserPassword to manage the master user password in Amazon Web Services
   * Secrets Manager. If you are
   */
  masterUserSecretKmsKeyId?: string;
  /**
   * Specifies whether to rotate the secret managed by Amazon Web Services Secrets Manager for the
   * master user password. This setting is valid only if the master user password is managed by
   * Amazon DocumentDB in Amazon Web Services Secrets Manager for the cluster. The secret value
   * contains the updated password. Constraint: You must apply the change immediately when rotating
   * the master user password.
   */
  rotateMasterUserPassword?: boolean;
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

export const actionModifyDbClusterRequestSchema: Schema<ActionModifyDbClusterRequest> =
  s.object<ActionModifyDbClusterRequest>(
    {
      action: s.defaulted(s.literal("ModifyDBCluster"), "ModifyDBCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterIdentifier: s.string(),
      newDbClusterIdentifier: s.optional(s.string()),
      applyImmediately: s.optional(s.boolean()),
      backupRetentionPeriod: s.optional(s.int()),
      dbClusterParameterGroupName: s.optional(s.string()),
      vpcSecurityGroupIds: s.optional(s.array(s.string())),
      port: s.optional(s.int()),
      masterUserPassword: s.optional(s.string()),
      preferredBackupWindow: s.optional(s.string()),
      preferredMaintenanceWindow: s.optional(s.string()),
      cloudwatchLogsExportConfiguration: s.optional(s.lazy(() => cloudwatchLogsExportConfigurationSchema)),
      engineVersion: s.optional(s.string()),
      allowMajorVersionUpgrade: s.optional(s.boolean()),
      deletionProtection: s.optional(s.boolean()),
      storageType: s.optional(s.string()),
      serverlessV2ScalingConfiguration: s.optional(s.lazy(() => serverlessV2ScalingConfigurationSchema)),
      manageMasterUserPassword: s.optional(s.boolean()),
      masterUserSecretKmsKeyId: s.optional(s.string()),
      rotateMasterUserPassword: s.optional(s.boolean()),
      networkType: s.optional(s.string()),
      copyTagsToSnapshot: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterIdentifier: "DBClusterIdentifier",
        newDbClusterIdentifier: "NewDBClusterIdentifier",
        applyImmediately: "ApplyImmediately",
        backupRetentionPeriod: "BackupRetentionPeriod",
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        vpcSecurityGroupIds: "VpcSecurityGroupIds",
        port: "Port",
        masterUserPassword: "MasterUserPassword",
        preferredBackupWindow: "PreferredBackupWindow",
        preferredMaintenanceWindow: "PreferredMaintenanceWindow",
        cloudwatchLogsExportConfiguration: "CloudwatchLogsExportConfiguration",
        engineVersion: "EngineVersion",
        allowMajorVersionUpgrade: "AllowMajorVersionUpgrade",
        deletionProtection: "DeletionProtection",
        storageType: "StorageType",
        serverlessV2ScalingConfiguration: "ServerlessV2ScalingConfiguration",
        manageMasterUserPassword: "ManageMasterUserPassword",
        masterUserSecretKmsKeyId: "MasterUserSecretKmsKeyId",
        rotateMasterUserPassword: "RotateMasterUserPassword",
        networkType: "NetworkType",
        copyTagsToSnapshot: "CopyTagsToSnapshot",
      },
    },
    { additionalProperties: s.json() },
  );
