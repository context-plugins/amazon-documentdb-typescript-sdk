import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterRequest = {
  /**
   * The name of the new elastic cluster. This parameter is stored as a lowercase string.
   * Constraints: Must contain from 1 to 63 letters, numbers, or hyphens. The first character must
   * be a letter. Cannot end with a hyphen or contain two consecutive hyphens. Example: my-cluster
   */
  clusterName: string;
  /**
   * The authentication type used to determine where to fetch the password used for accessing the
   * elastic cluster. Valid types are PLAIN_TEXT or SECRET_ARN.
   */
  authType: string;
  /**
   * The name of the Amazon DocumentDB elastic clusters administrator. Constraints: Must be from 1
   * to 63 letters or numbers. The first character must be a letter. Cannot be a reserved word.
   */
  adminUserName: string;
  /**
   * The password for the Amazon DocumentDB elastic clusters administrator. The password can contain
   * any printable ASCII characters. Constraints: Must contain from 8 to 100 characters. Cannot
   * contain a forward slash (/), double quote ("), or the "at" symbol (@).
   */
  adminUserPassword: string;
  /**
   * The number of vCPUs assigned to each elastic cluster shard. Maximum is 64. Allowed values are
   * 2, 4, 8, 16, 32, 64.
   */
  shardCapacity: number;
  /** The number of shards assigned to the elastic cluster. Maximum is 32. */
  shardCount: number;
  /** A list of EC2 VPC security groups to associate with the new elastic cluster. */
  vpcSecurityGroupIds?: string[];
  /** The Amazon EC2 subnet IDs for the new elastic cluster. */
  subnetIds?: string[];
  /**
   * The KMS key identifier to use to encrypt the new elastic cluster. The KMS key identifier is the
   * Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a cluster using the
   * same Amazon account that owns this KMS encryption key, you can use the KMS key alias instead of
   * the ARN as the KMS encryption key. If an encryption key is not specified, Amazon DocumentDB
   * uses the default encryption key that KMS creates for your account. Your account has a different
   * default encryption key for each Amazon Region.
   */
  kmsKeyId?: string;
  /** The client token for the elastic cluster. */
  clientToken?: string;
  /**
   * The weekly time range during which system maintenance can occur, in Universal Coordinated Time
   * (UTC). Format: ddd:hh24:mi-ddd:hh24:mi Default: a 30-minute window selected at random from an
   * 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the
   * week. Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun Constraints: Minimum 30-minute window.
   */
  preferredMaintenanceWindow?: string;
  /** The tags to be assigned to the new elastic cluster. */
  tags?: Record<string, string>;
  /** The number of days for which automatic snapshots are retained. */
  backupRetentionPeriod?: number;
  /**
   * The daily time range during which automated backups are created if automated backups are
   * enabled, as determined by the backupRetentionPeriod.
   */
  preferredBackupWindow?: string;
  /**
   * The number of replica instances applying to all shards in the elastic cluster. A
   * shardInstanceCount value of 1 means there is one writer instance, and any additional instances
   * are replicas that can be used for reads and to improve availability.
   */
  shardInstanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterRequestSchema: Schema<ClusterRequest> = s.object<ClusterRequest>(
  {
    clusterName: s.string(),
    authType: s.string(),
    adminUserName: s.string(),
    adminUserPassword: s.string(),
    shardCapacity: s.int(),
    shardCount: s.int(),
    vpcSecurityGroupIds: s.optional(s.array(s.string())),
    subnetIds: s.optional(s.array(s.string())),
    kmsKeyId: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    preferredMaintenanceWindow: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    backupRetentionPeriod: s.optional(s.int()),
    preferredBackupWindow: s.optional(s.string()),
    shardInstanceCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
