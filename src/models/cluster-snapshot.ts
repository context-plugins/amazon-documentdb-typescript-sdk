import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterSnapshot = {
  /** The Amazon EC2 subnet IDs for the elastic cluster. */
  subnetIds: string[];
  /** The name of the elastic cluster snapshot. */
  snapshotName: string;
  /** The ARN identifier of the elastic cluster snapshot. */
  snapshotArn: string;
  /** The time when the elastic cluster snapshot was created in Universal Coordinated Time (UTC). */
  snapshotCreationTime: string;
  /** The ARN identifier of the elastic cluster. */
  clusterArn: string;
  /** The time when the elastic cluster was created in Universal Coordinated Time (UTC). */
  clusterCreationTime: string;
  /** The status of the elastic cluster snapshot. */
  status: string;
  /** A list of EC2 VPC security groups to associate with the elastic cluster. */
  vpcSecurityGroupIds: string[];
  /** The name of the elastic cluster administrator. */
  adminUserName: string;
  /**
   * The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are
   * creating a cluster using the same Amazon account that owns this KMS encryption key, you can use
   * the KMS key alias instead of the ARN as the KMS encryption key. If an encryption key is not
   * specified here, Amazon DocumentDB uses the default encryption key that KMS creates for your
   * account. Your account has a different default encryption key for each Amazon Region.
   */
  kmsKeyId: string;
  /**
   * The type of cluster snapshots to be returned. You can specify one of the following values:
   * automated - Return all cluster snapshots that Amazon DocumentDB has automatically created for
   * your Amazon Web Services account. manual - Return all cluster snapshots that you have manually
   * created for your Amazon Web Services account.
   */
  snapshotType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSnapshotSchema: Schema<ClusterSnapshot> = s.object<ClusterSnapshot>(
  {
    subnetIds: s.array(s.string()),
    snapshotName: s.string(),
    snapshotArn: s.string(),
    snapshotCreationTime: s.string(),
    clusterArn: s.string(),
    clusterCreationTime: s.string(),
    status: s.string(),
    vpcSecurityGroupIds: s.array(s.string()),
    adminUserName: s.string(),
    kmsKeyId: s.string(),
    snapshotType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
