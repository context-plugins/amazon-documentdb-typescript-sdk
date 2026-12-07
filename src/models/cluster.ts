import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shardSchema, type Shard } from "./shard.js";

export type Cluster = {
  /** The name of the elastic cluster. */
  clusterName: string;
  /** The ARN identifier of the elastic cluster. */
  clusterArn: string;
  /** The status of the elastic cluster. */
  status: string;
  /** The URL used to connect to the elastic cluster. */
  clusterEndpoint: string;
  /** The time when the elastic cluster was created in Universal Coordinated Time (UTC). */
  createTime: string;
  /** The name of the elastic cluster administrator. */
  adminUserName: string;
  /** The authentication type for the elastic cluster. */
  authType: string;
  /**
   * The number of vCPUs assigned to each elastic cluster shard. Maximum is 64. Allowed values are
   * 2, 4, 8, 16, 32, 64.
   */
  shardCapacity: number;
  /** The number of shards assigned to the elastic cluster. Maximum is 32. */
  shardCount: number;
  /** A list of EC2 VPC security groups associated with thie elastic cluster. */
  vpcSecurityGroupIds: string[];
  /** The Amazon EC2 subnet IDs for the elastic cluster. */
  subnetIds: string[];
  /**
   * The weekly time range during which system maintenance can occur, in Universal Coordinated Time
   * (UTC). Format: ddd:hh24:mi-ddd:hh24:mi
   */
  preferredMaintenanceWindow: string;
  /** The KMS key identifier to use to encrypt the elastic cluster. */
  kmsKeyId: string;
  /** The total number of shards in the cluster. */
  shards?: Shard[];
  /** The number of days for which automatic snapshots are retained. */
  backupRetentionPeriod?: number;
  /**
   * The daily time range during which automated backups are created if automated backups are
   * enabled, as determined by backupRetentionPeriod.
   */
  preferredBackupWindow?: string;
  /**
   * The number of replica instances applying to all shards in the cluster. A shardInstanceCount
   * value of 1 means there is one writer instance, and any additional instances are replicas that
   * can be used for reads and to improve availability.
   */
  shardInstanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSchema: Schema<Cluster> = s.object<Cluster>(
  {
    clusterName: s.string(),
    clusterArn: s.string(),
    status: s.string(),
    clusterEndpoint: s.string(),
    createTime: s.string(),
    adminUserName: s.string(),
    authType: s.string(),
    shardCapacity: s.int(),
    shardCount: s.int(),
    vpcSecurityGroupIds: s.array(s.string()),
    subnetIds: s.array(s.string()),
    preferredMaintenanceWindow: s.string(),
    kmsKeyId: s.string(),
    shards: s.optional(s.array(s.lazy(() => shardSchema))),
    backupRetentionPeriod: s.optional(s.int()),
    preferredBackupWindow: s.optional(s.string()),
    shardInstanceCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
