import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeCertificatesRequest = {
  /** @default "DescribeCertificates" */
  action?: "DescribeCertificates";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The user-supplied certificate identifier. If this parameter is specified, information for only
   * the specified certificate is returned. If this parameter is omitted, a list of up to MaxRecords
   * certificates is returned. This parameter is not case sensitive. Constraints Must match an
   * existing CertificateIdentifier.
   */
  certificateIdentifier?: string;
  /** This parameter is not currently supported. */
  filters?: Filter[];
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token called a marker is included in the response so
   * that the remaining results can be retrieved. Default: 100 Constraints: Minimum: 20 Maximum: 100
   */
  maxRecords?: number;
  /**
   * An optional pagination token provided by a previous DescribeCertificates request. If this
   * parameter is specified, the response includes only records beyond the marker, up to the value
   * specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeCertificatesRequestSchema: Schema<ActionDescribeCertificatesRequest> =
  s.object<ActionDescribeCertificatesRequest>(
    {
      action: s.defaulted(s.literal("DescribeCertificates"), "DescribeCertificates"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      certificateIdentifier: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        certificateIdentifier: "CertificateIdentifier",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
