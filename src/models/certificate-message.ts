import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";

export type CertificateMessage = {
  /** A list of certificates for this Amazon Web Services account. */
  certificates?: Certificate[];
  /**
   * An optional pagination token provided if the number of records retrieved is greater than
   * MaxRecords. If this parameter is specified, the marker specifies the next record in the list.
   * Including the value of Marker in the next call to DescribeCertificates results in the next page
   * of certificates.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateMessageSchema: Schema<CertificateMessage> = s.object<CertificateMessage>(
  {
    certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
    marker: s.optional(s.string()),
    _keysMap: {
      certificates: "Certificates",
      marker: "Marker",
    },
  },
  { additionalProperties: s.json() },
);
