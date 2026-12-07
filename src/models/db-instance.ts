import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateDetailsSchema, type CertificateDetails } from "./certificate-details.js";
import { dbInstanceStatusInfoSchema, type DbInstanceStatusInfo } from "./db-instance-status-info.js";
import { dbSubnetGroupSchema, type DbSubnetGroup } from "./db-subnet-group.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";
import { pendingModifiedValuesSchema, type PendingModifiedValues } from "./pending-modified-values.js";
import {
  vpcSecurityGroupMembershipSchema,
  type VpcSecurityGroupMembership,
} from "./vpc-security-group-membership.js";

export type DbInstance = {
  /**
   * Contains a user-provided database identifier. This identifier is the unique key that identifies
   * an instance.
   */
  dbInstanceIdentifier?: string;
  /** Contains the name of the compute and memory capacity class of the instance. */
  dbInstanceClass?: string;
  /** Provides the name of the database engine to be used for this instance. */
  engine?: string;
  /** Specifies the current state of this database. */
  dbInstanceStatus?: string;
  endpoint?: Endpoint;
  /** Provides the date and time that the instance was created. */
  instanceCreateTime?: Date;
  /**
   * Specifies the daily time range during which automated backups are created if automated backups
   * are enabled, as determined by the BackupRetentionPeriod.
   */
  preferredBackupWindow?: string;
  /** Specifies the number of days for which automatic snapshots are retained. */
  backupRetentionPeriod?: number;
  /** Provides a list of VPC security group elements that the instance belongs to. */
  vpcSecurityGroups?: VpcSecurityGroupMembership[];
  /** Specifies the name of the Availability Zone that the instance is located in. */
  availabilityZone?: string;
  dbSubnetGroup?: DbSubnetGroup;
  /**
   * Specifies the weekly time range during which system maintenance can occur, in Universal
   * Coordinated Time (UTC).
   */
  preferredMaintenanceWindow?: string;
  pendingModifiedValues?: PendingModifiedValues;
  /** Specifies the latest time to which a database can be restored with point-in-time restore. */
  latestRestorableTime?: Date;
  /** Indicates the database engine version. */
  engineVersion?: string;
  /**
   * Does not apply. This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not
   * perform minor version upgrades regardless of the value set.
   */
  autoMinorVersionUpgrade?: boolean;
  /**
   * Not supported. Amazon DocumentDB does not currently support public endpoints. The value of
   * PubliclyAccessible is always false.
   */
  publiclyAccessible?: boolean;
  /** The status of a read replica. If the instance is not a read replica, this is blank. */
  statusInfos?: DbInstanceStatusInfo[];
  /**
   * Contains the name of the cluster that the instance is a member of if the instance is a member
   * of a cluster.
   */
  dbClusterIdentifier?: string;
  /** Specifies whether or not the instance is encrypted. */
  storageEncrypted?: boolean;
  /** If StorageEncrypted is true, the KMS key identifier for the encrypted instance. */
  kmsKeyId?: string;
  /**
   * The Amazon Web Services Region-unique, immutable identifier for the instance. This identifier
   * is found in CloudTrail log entries whenever the KMS key for the instance is accessed.
   */
  dbiResourceId?: string;
  /** The identifier of the CA certificate for this DB instance. */
  caCertificateIdentifier?: string;
  /**
   * A value that indicates whether to copy tags from the DB instance to snapshots of the DB
   * instance. By default, tags are not copied.
   */
  copyTagsToSnapshot?: boolean;
  /**
   * A value that specifies the order in which an Amazon DocumentDB replica is promoted to the
   * primary instance after a failure of the existing primary instance.
   */
  promotionTier?: number;
  /** The Amazon Resource Name (ARN) for the instance. */
  dbInstanceArn?: string;
  /** A list of log types that this instance is configured to export to CloudWatch Logs. */
  enabledCloudwatchLogsExports?: string[];
  certificateDetails?: CertificateDetails;
  /**
   * Set to true if Amazon RDS Performance Insights is enabled for the DB instance, and otherwise
   * false.
   */
  performanceInsightsEnabled?: boolean;
  /**
   * The KMS key identifier for encryption of Performance Insights data. The KMS key ID is the
   * Amazon Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption
   * key.
   */
  performanceInsightsKmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbInstanceSchema: Schema<DbInstance> = s.object<DbInstance>(
  {
    dbInstanceIdentifier: s.optional(s.string()),
    dbInstanceClass: s.optional(s.string()),
    engine: s.optional(s.string()),
    dbInstanceStatus: s.optional(s.string()),
    endpoint: s.optional(s.lazy(() => endpointSchema)),
    instanceCreateTime: s.optional(s.dateTime()),
    preferredBackupWindow: s.optional(s.string()),
    backupRetentionPeriod: s.optional(s.int()),
    vpcSecurityGroups: s.optional(s.array(s.lazy(() => vpcSecurityGroupMembershipSchema))),
    availabilityZone: s.optional(s.string()),
    dbSubnetGroup: s.optional(s.lazy(() => dbSubnetGroupSchema)),
    preferredMaintenanceWindow: s.optional(s.string()),
    pendingModifiedValues: s.optional(s.lazy(() => pendingModifiedValuesSchema)),
    latestRestorableTime: s.optional(s.dateTime()),
    engineVersion: s.optional(s.string()),
    autoMinorVersionUpgrade: s.optional(s.boolean()),
    publiclyAccessible: s.optional(s.boolean()),
    statusInfos: s.optional(s.array(s.lazy(() => dbInstanceStatusInfoSchema))),
    dbClusterIdentifier: s.optional(s.string()),
    storageEncrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    dbiResourceId: s.optional(s.string()),
    caCertificateIdentifier: s.optional(s.string()),
    copyTagsToSnapshot: s.optional(s.boolean()),
    promotionTier: s.optional(s.int()),
    dbInstanceArn: s.optional(s.string()),
    enabledCloudwatchLogsExports: s.optional(s.array(s.string())),
    certificateDetails: s.optional(s.lazy(() => certificateDetailsSchema)),
    performanceInsightsEnabled: s.optional(s.boolean()),
    performanceInsightsKmsKeyId: s.optional(s.string()),
    _keysMap: {
      dbInstanceIdentifier: "DBInstanceIdentifier",
      dbInstanceClass: "DBInstanceClass",
      engine: "Engine",
      dbInstanceStatus: "DBInstanceStatus",
      endpoint: "Endpoint",
      instanceCreateTime: "InstanceCreateTime",
      preferredBackupWindow: "PreferredBackupWindow",
      backupRetentionPeriod: "BackupRetentionPeriod",
      vpcSecurityGroups: "VpcSecurityGroups",
      availabilityZone: "AvailabilityZone",
      dbSubnetGroup: "DBSubnetGroup",
      preferredMaintenanceWindow: "PreferredMaintenanceWindow",
      pendingModifiedValues: "PendingModifiedValues",
      latestRestorableTime: "LatestRestorableTime",
      engineVersion: "EngineVersion",
      autoMinorVersionUpgrade: "AutoMinorVersionUpgrade",
      publiclyAccessible: "PubliclyAccessible",
      statusInfos: "StatusInfos",
      dbClusterIdentifier: "DBClusterIdentifier",
      storageEncrypted: "StorageEncrypted",
      kmsKeyId: "KmsKeyId",
      dbiResourceId: "DbiResourceId",
      caCertificateIdentifier: "CACertificateIdentifier",
      copyTagsToSnapshot: "CopyTagsToSnapshot",
      promotionTier: "PromotionTier",
      dbInstanceArn: "DBInstanceArn",
      enabledCloudwatchLogsExports: "EnabledCloudwatchLogsExports",
      certificateDetails: "CertificateDetails",
      performanceInsightsEnabled: "PerformanceInsightsEnabled",
      performanceInsightsKmsKeyId: "PerformanceInsightsKMSKeyId",
    },
  },
  { additionalProperties: s.json() },
);
