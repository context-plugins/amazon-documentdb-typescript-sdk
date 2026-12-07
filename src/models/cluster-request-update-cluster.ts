import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterRequestUpdateCluster = {
  /**
   * The authentication type used to determine where to fetch the password used for accessing the
   * elastic cluster. Valid types are PLAIN_TEXT or SECRET_ARN.
   */
  authType?: string;
  /**
   * The number of vCPUs assigned to each elastic cluster shard. Maximum is 64. Allowed values are
   * 2, 4, 8, 16, 32, 64.
   */
  shardCapacity?: number;
  /** The number of shards assigned to the elastic cluster. Maximum is 32. */
  shardCount?: number;
  /** A list of EC2 VPC security groups to associate with the elastic cluster. */
  vpcSecurityGroupIds?: string[];
  /** The Amazon EC2 subnet IDs for the elastic cluster. */
  subnetIds?: string[];
  /**
   * The password associated with the elastic cluster administrator. This password can contain any
   * printable ASCII character except forward slash (/), double quote ("), or the "at" symbol (@).
   * Constraints: Must contain from 8 to 100 characters.
   */
  adminUserPassword?: string;
  /** The client token for the elastic cluster. */
  clientToken?: string;
  /**
   * The weekly time range during which system maintenance can occur, in Universal Coordinated Time
   * (UTC). Format: ddd:hh24:mi-ddd:hh24:mi Default: a 30-minute window selected at random from an
   * 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the
   * week. Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun Constraints: Minimum 30-minute window.
   */
  preferredMaintenanceWindow?: string;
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

export const clusterRequestUpdateClusterSchema: Schema<ClusterRequestUpdateCluster> =
  s.object<ClusterRequestUpdateCluster>(
    {
      authType: s.optional(s.string()),
      shardCapacity: s.optional(s.int()),
      shardCount: s.optional(s.int()),
      vpcSecurityGroupIds: s.optional(s.array(s.string())),
      subnetIds: s.optional(s.array(s.string())),
      adminUserPassword: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      preferredMaintenanceWindow: s.optional(s.string()),
      backupRetentionPeriod: s.optional(s.int()),
      preferredBackupWindow: s.optional(s.string()),
      shardInstanceCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
