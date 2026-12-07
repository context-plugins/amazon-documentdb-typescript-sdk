import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CertificateDetails = {
  /** The CA identifier of the CA certificate used for the DB instance's server certificate. */
  caIdentifier?: string;
  /** The expiration date of the DB instance’s server certificate. */
  validTill?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateDetailsSchema: Schema<CertificateDetails> = s.object<CertificateDetails>(
  {
    caIdentifier: s.optional(s.string()),
    validTill: s.optional(s.dateTime()),
    _keysMap: {
      caIdentifier: "CAIdentifier",
      validTill: "ValidTill",
    },
  },
  { additionalProperties: s.json() },
);
