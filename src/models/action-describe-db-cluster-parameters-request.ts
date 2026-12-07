import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeDbClusterParametersRequest = {
  /** @default "DescribeDBClusterParameters" */
  action?: "DescribeDBClusterParameters";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The name of a specific cluster parameter group to return parameter details for. Constraints: If
   * provided, must match the name of an existing DBClusterParameterGroup.
   */
  dbClusterParameterGroupName: string;
  /**
   * A value that indicates to return only parameters for a specific source. Parameter sources can
   * be engine, service, or customer.
   */
  source?: string;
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

export const actionDescribeDbClusterParametersRequestSchema: Schema<ActionDescribeDbClusterParametersRequest> =
  s.object<ActionDescribeDbClusterParametersRequest>(
    {
      action: s.defaulted(s.literal("DescribeDBClusterParameters"), "DescribeDBClusterParameters"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterParameterGroupName: s.string(),
      source: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        source: "Source",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
