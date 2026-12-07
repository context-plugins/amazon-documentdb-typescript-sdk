import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Certificate = {
  /** The unique key that identifies a certificate. Example: rds-ca-2019 */
  certificateIdentifier?: string;
  /** The type of the certificate. Example: CA */
  certificateType?: string;
  /** The thumbprint of the certificate. */
  thumbprint?: string;
  /** The starting date-time from which the certificate is valid. Example: 2019-07-31T17:57:09Z */
  validFrom?: Date;
  /** The date-time after which the certificate is no longer valid. Example: 2024-07-31T17:57:09Z */
  validTill?: Date;
  /**
   * The Amazon Resource Name (ARN) for the certificate. Example:
   * arn:aws:rds:us-east-1::cert:rds-ca-2019
   */
  certificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateSchema: Schema<Certificate> = s.object<Certificate>(
  {
    certificateIdentifier: s.optional(s.string()),
    certificateType: s.optional(s.string()),
    thumbprint: s.optional(s.string()),
    validFrom: s.optional(s.dateTime()),
    validTill: s.optional(s.dateTime()),
    certificateArn: s.optional(s.string()),
    _keysMap: {
      certificateIdentifier: "CertificateIdentifier",
      certificateType: "CertificateType",
      thumbprint: "Thumbprint",
      validFrom: "ValidFrom",
      validTill: "ValidTill",
      certificateArn: "CertificateArn",
    },
  },
  { additionalProperties: s.json() },
);
