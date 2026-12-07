import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeServerlessV2PlatformVersionsRequest = {
  /** @default "DescribeServerlessV2PlatformVersions" */
  action?: "DescribeServerlessV2PlatformVersions";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** A specific platform version to return details for. Example: 3 */
  serverlessV2PlatformVersion?: string;
  /** The database engine to return platform version details for. */
  engine?: string;
  /** This parameter isn't currently supported. */
  filters?: Filter[];
  /**
   * Specifies whether to return only the default platform versions for each engine. The default
   * platform version is the version used for new DB clusters.
   */
  defaultOnly?: boolean;
  /**
   * Specifies whether to also include platform versions that are no longer in use. If you don't
   * specify a value, the response includes only active platform versions.
   */
  includeAll?: boolean;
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

export const actionDescribeServerlessV2PlatformVersionsRequestSchema: Schema<ActionDescribeServerlessV2PlatformVersionsRequest> =
  s.object<ActionDescribeServerlessV2PlatformVersionsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeServerlessV2PlatformVersions"),
        "DescribeServerlessV2PlatformVersions",
      ),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      serverlessV2PlatformVersion: s.optional(s.string()),
      engine: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      defaultOnly: s.optional(s.boolean()),
      includeAll: s.optional(s.boolean()),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        serverlessV2PlatformVersion: "ServerlessV2PlatformVersion",
        engine: "Engine",
        filters: "Filters",
        defaultOnly: "DefaultOnly",
        includeAll: "IncludeAll",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
