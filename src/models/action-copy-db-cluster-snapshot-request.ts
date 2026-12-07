import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCopyDbClusterSnapshotRequest = {
  /** @default "CopyDBClusterSnapshot" */
  action?: "CopyDBClusterSnapshot";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier of the cluster snapshot to copy. This parameter is not case sensitive.
   * Constraints: Must specify a valid cluster snapshot in the available state. If the source
   * cluster snapshot is in the same Amazon Web Services Region as the copy, specify a valid
   * snapshot identifier. If the source cluster snapshot is in a different Amazon Web Services
   * Region or owned by another Amazon Web Services account, specify the snapshot ARN. Example:
   * my-cluster-snapshot1
   */
  sourceDbClusterSnapshotIdentifier: string;
  /**
   * The identifier of the new cluster snapshot to create from the source cluster snapshot. This
   * parameter is not case sensitive. Constraints: Must contain from 1 to 63 letters, numbers, or
   * hyphens. The first character must be a letter. Cannot end with a hyphen or contain two
   * consecutive hyphens. Example: my-cluster-snapshot2
   */
  targetDbClusterSnapshotIdentifier: string;
  /**
   * The KMS key ID for an encrypted cluster snapshot. The KMS key ID is the Amazon Resource Name
   * (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key. If you copy an
   * encrypted cluster snapshot from your Amazon Web Services account, you can specify a value for
   * KmsKeyId to encrypt the copy with a new KMS encryption key. If you don't specify a value for
   * KmsKeyId, then the copy of the cluster snapshot is encrypted with the same KMS key as the
   * source cluster snapshot. If you copy an encrypted cluster snapshot that is shared from another
   * Amazon Web Services account, then you must s
   */
  kmsKeyId?: string;
  /**
   * The URL that contains a Signature Version 4 signed request for theCopyDBClusterSnapshot API
   * action in the Amazon Web Services Region that contains the source cluster snapshot to copy. You
   * must use the PreSignedUrl parameter when copying a cluster snapshot from another Amazon Web
   * Services Region. If you are using an Amazon Web Services SDK tool or the CLI, you can specify
   * SourceRegion (or --source-region for the CLI) instead of specifying PreSignedUrl manually.
   * Specifying SourceRegion autogenerates a pre-signed URL that is a valid request for the
   * operation that can be executed in the source Ama
   */
  preSignedUrl?: string;
  /**
   * Set to true to copy all tags from the source cluster snapshot to the target cluster snapshot,
   * and otherwise false. The default is false.
   */
  copyTags?: boolean;
  /** The tags to be assigned to the cluster snapshot. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCopyDbClusterSnapshotRequestSchema: Schema<ActionCopyDbClusterSnapshotRequest> =
  s.object<ActionCopyDbClusterSnapshotRequest>(
    {
      action: s.defaulted(s.literal("CopyDBClusterSnapshot"), "CopyDBClusterSnapshot"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      sourceDbClusterSnapshotIdentifier: s.string(),
      targetDbClusterSnapshotIdentifier: s.string(),
      kmsKeyId: s.optional(s.string()),
      preSignedUrl: s.optional(s.string()),
      copyTags: s.optional(s.boolean()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        sourceDbClusterSnapshotIdentifier: "SourceDBClusterSnapshotIdentifier",
        targetDbClusterSnapshotIdentifier: "TargetDBClusterSnapshotIdentifier",
        kmsKeyId: "KmsKeyId",
        preSignedUrl: "PreSignedUrl",
        copyTags: "CopyTags",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
