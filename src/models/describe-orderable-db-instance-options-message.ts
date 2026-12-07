import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeOrderableDbInstanceOptionsMessage = {
  /** The name of the engine to retrieve instance options for. */
  engine: string;
  /**
   * The engine version filter value. Specify this parameter to show only the available offerings
   * that match the specified engine version.
   */
  engineVersion?: string;
  /**
   * The instance class filter value. Specify this parameter to show only the available offerings
   * that match the specified instance class.
   */
  dbInstanceClass?: string;
  /**
   * The license model filter value. Specify this parameter to show only the available offerings
   * that match the specified license model.
   */
  licenseModel?: string;
  /**
   * The virtual private cloud (VPC) filter value. Specify this parameter to show only the available
   * VPC or non-VPC offerings.
   */
  vpc?: boolean;
  /** This parameter is not currently supported. */
  filters?: Filter[];
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token (marker) is included in the response so that the
   * remaining results can be retrieved. Default: 100 Constraints: Minimum 20, maximum 100.
   */
  maxRecords?: number;
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrderableDbInstanceOptionsMessageSchema: Schema<DescribeOrderableDbInstanceOptionsMessage> =
  s.object<DescribeOrderableDbInstanceOptionsMessage>(
    {
      engine: s.string(),
      engineVersion: s.optional(s.string()),
      dbInstanceClass: s.optional(s.string()),
      licenseModel: s.optional(s.string()),
      vpc: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        engine: "Engine",
        engineVersion: "EngineVersion",
        dbInstanceClass: "DBInstanceClass",
        licenseModel: "LicenseModel",
        vpc: "Vpc",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
