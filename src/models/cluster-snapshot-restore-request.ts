import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterSnapshotRestoreRequest = {
  /** The name of the elastic cluster. */
  clusterName: string;
  /** A list of EC2 VPC security groups to associate with the elastic cluster. */
  vpcSecurityGroupIds?: string[];
  /** The Amazon EC2 subnet IDs for the elastic cluster. */
  subnetIds?: string[];
  /**
   * The KMS key identifier to use to encrypt the new Amazon DocumentDB elastic clusters cluster.
   * The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are
   * creating a cluster using the same Amazon account that owns this KMS encryption key, you can use
   * the KMS key alias instead of the ARN as the KMS encryption key. If an encryption key is not
   * specified here, Amazon DocumentDB uses the default encryption key that KMS creates for your
   * account. Your account has a different default encryption key for each Amazon Region.
   */
  kmsKeyId?: string;
  /**
   * A list of the tag names to be assigned to the restored elastic cluster, in the form of an array
   * of key-value pairs in which the key is the tag name and the value is the key value.
   */
  tags?: Record<string, string>;
  /** The capacity of each shard in the new restored elastic cluster. */
  shardCapacity?: number;
  /**
   * The number of replica instances applying to all shards in the elastic cluster. A
   * shardInstanceCount value of 1 means there is one writer instance, and any additional instances
   * are replicas that can be used for reads and to improve availability.
   */
  shardInstanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSnapshotRestoreRequestSchema: Schema<ClusterSnapshotRestoreRequest> =
  s.object<ClusterSnapshotRestoreRequest>(
    {
      clusterName: s.string(),
      vpcSecurityGroupIds: s.optional(s.array(s.string())),
      subnetIds: s.optional(s.array(s.string())),
      kmsKeyId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      shardCapacity: s.optional(s.int()),
      shardInstanceCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
