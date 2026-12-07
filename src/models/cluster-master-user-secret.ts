import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterMasterUserSecret = {
  /** The Amazon Resource Name (ARN) of the secret. */
  secretArn?: string;
  /**
   * The status of the secret. The possible status values include the following: creating - The
   * secret is being created. active - The secret is available for normal use and rotation. rotating
   * - The secret is being rotated. impaired - The secret can be used to access database
   * credentials, but it can't be rotated. A secret might have this status if, for example,
   * permissions are changed so that Amazon DocumentDB can no longer access either the secret or the
   * KMS key for the secret. When a secret has this status, you can correct the condition that
   * caused the status. Alternatively, modify the instance to
   */
  secretStatus?: string;
  /** The Amazon Web Services KMS key identifier that is used to encrypt the secret. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterMasterUserSecretSchema: Schema<ClusterMasterUserSecret> =
  s.object<ClusterMasterUserSecret>(
    {
      secretArn: s.optional(s.string()),
      secretStatus: s.optional(s.string()),
      kmsKeyId: s.optional(s.string()),
      _keysMap: {
        secretArn: "SecretArn",
        secretStatus: "SecretStatus",
        kmsKeyId: "KmsKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
