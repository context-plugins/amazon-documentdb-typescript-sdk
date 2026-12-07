import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribePendingMaintenanceActionsRequest = {
  /** @default "DescribePendingMaintenanceActions" */
  action?: "DescribePendingMaintenanceActions";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The ARN of a resource to return pending maintenance actions for. */
  resourceIdentifier?: string;
  /**
   * A filter that specifies one or more resources to return pending maintenance actions for.
   * Supported filters: db-cluster-id - Accepts cluster identifiers and cluster Amazon Resource
   * Names (ARNs). The results list includes only pending maintenance actions for the clusters
   * identified by these ARNs. db-instance-id - Accepts instance identifiers and instance ARNs. The
   * results list includes only pending maintenance actions for the DB instances identified by these
   * ARNs.
   */
  filters?: Filter[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token (marker) is included in the response so that the
   * remaining results can be retrieved. Default: 100 Constraints: Minimum 20, maximum 100.
   */
  maxRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribePendingMaintenanceActionsRequestSchema: Schema<ActionDescribePendingMaintenanceActionsRequest> =
  s.object<ActionDescribePendingMaintenanceActionsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribePendingMaintenanceActions"),
        "DescribePendingMaintenanceActions",
      ),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      resourceIdentifier: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      marker: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceIdentifier: "ResourceIdentifier",
        filters: "Filters",
        marker: "Marker",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
