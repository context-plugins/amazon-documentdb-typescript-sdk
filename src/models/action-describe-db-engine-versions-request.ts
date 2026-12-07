import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeDbEngineVersionsRequest = {
  /** @default "DescribeDBEngineVersions" */
  action?: "DescribeDBEngineVersions";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The database engine to return. */
  engine?: string;
  /** The database engine version to return. Example: 3.6.0 */
  engineVersion?: string;
  /**
   * The name of a specific parameter group family to return details for. Constraints: If provided,
   * must match an existing DBParameterGroupFamily.
   */
  dbParameterGroupFamily?: string;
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
  /**
   * Indicates that only the default version of the specified engine or engine and major version
   * combination is returned.
   */
  defaultOnly?: boolean;
  /**
   * If this parameter is specified and the requested engine supports the CharacterSetName parameter
   * for CreateDBInstance, the response includes a list of supported character sets for each engine
   * version.
   */
  listSupportedCharacterSets?: boolean;
  /**
   * If this parameter is specified and the requested engine supports the TimeZone parameter for
   * CreateDBInstance, the response includes a list of supported time zones for each engine version.
   */
  listSupportedTimezones?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeDbEngineVersionsRequestSchema: Schema<ActionDescribeDbEngineVersionsRequest> =
  s.object<ActionDescribeDbEngineVersionsRequest>(
    {
      action: s.defaulted(s.literal("DescribeDBEngineVersions"), "DescribeDBEngineVersions"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      engine: s.optional(s.string()),
      engineVersion: s.optional(s.string()),
      dbParameterGroupFamily: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      defaultOnly: s.optional(s.boolean()),
      listSupportedCharacterSets: s.optional(s.boolean()),
      listSupportedTimezones: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        engine: "Engine",
        engineVersion: "EngineVersion",
        dbParameterGroupFamily: "DBParameterGroupFamily",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
        defaultOnly: "DefaultOnly",
        listSupportedCharacterSets: "ListSupportedCharacterSets",
        listSupportedTimezones: "ListSupportedTimezones",
      },
    },
    { additionalProperties: s.json() },
  );
