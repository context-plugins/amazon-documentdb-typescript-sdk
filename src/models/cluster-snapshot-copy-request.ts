import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterSnapshotCopyRequest = {
  /**
   * The identifier of the new elastic cluster snapshot to create from the source cluster snapshot.
   * This parameter is not case sensitive. Constraints: Must contain from 1 to 63 letters, numbers,
   * or hyphens. The first character must be a letter. Cannot end with a hyphen or contain two
   * consecutive hyphens. Example: elastic-cluster-snapshot-5
   */
  targetSnapshotName: string;
  /**
   * The Amazon Web Services KMS key ID for an encrypted elastic cluster snapshot. The Amazon Web
   * Services KMS key ID is the Amazon Resource Name (ARN), Amazon Web Services KMS key identifier,
   * or the Amazon Web Services KMS key alias for the Amazon Web Services KMS encryption key. If you
   * copy an encrypted elastic cluster snapshot from your Amazon Web Services account, you can
   * specify a value for KmsKeyId to encrypt the copy with a new Amazon Web ServicesS KMS encryption
   * key. If you don't specify a value for KmsKeyId, then the copy of the elastic cluster snapshot
   * is encrypted with the same AWS KMS k
   */
  kmsKeyId?: string;
  /**
   * Set to true to copy all tags from the source cluster snapshot to the target elastic cluster
   * snapshot. The default is false.
   */
  copyTags?: boolean;
  /** The tags to be assigned to the elastic cluster snapshot. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSnapshotCopyRequestSchema: Schema<ClusterSnapshotCopyRequest> =
  s.object<ClusterSnapshotCopyRequest>(
    {
      targetSnapshotName: s.string(),
      kmsKeyId: s.optional(s.string()),
      copyTags: s.optional(s.boolean()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
