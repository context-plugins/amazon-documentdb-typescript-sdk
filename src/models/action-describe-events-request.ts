import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type ActionDescribeEventsRequest = {
  /** @default "DescribeEvents" */
  action?: "DescribeEvents";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier of the event source for which events are returned. If not specified, then all
   * sources are included in the response. Constraints: If SourceIdentifier is provided, SourceType
   * must also be provided. If the source type is DBInstance, a DBInstanceIdentifier must be
   * provided. If the source type is DBSecurityGroup, a DBSecurityGroupName must be provided. If the
   * source type is DBParameterGroup, a DBParameterGroupName must be provided. If the source type is
   * DBSnapshot, a DBSnapshotIdentifier must be provided. Cannot end with a hyphen or contain two
   * consecutive hyphens.
   */
  sourceIdentifier?: string;
  /** The event source to retrieve events for. If no value is specified, all events are returned. */
  sourceType?: SourceType;
  /**
   * The beginning of the time interval to retrieve events for, specified in ISO 8601 format.
   * Example: 2009-07-08T18:00Z
   */
  startTime?: Date;
  /**
   * The end of the time interval for which to retrieve events, specified in ISO 8601 format.
   * Example: 2009-07-08T18:00Z
   */
  endTime?: Date;
  /** The number of minutes to retrieve events for. Default: 60 */
  duration?: number;
  /**
   * A list of event categories that trigger notifications for an event notification subscription.
   */
  eventCategories?: string[];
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

export const actionDescribeEventsRequestSchema: Schema<ActionDescribeEventsRequest> =
  s.object<ActionDescribeEventsRequest>(
    {
      action: s.defaulted(s.literal("DescribeEvents"), "DescribeEvents"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      sourceIdentifier: s.optional(s.string()),
      sourceType: s.optional(s.lazy(() => sourceTypeSchema)),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      duration: s.optional(s.int()),
      eventCategories: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        sourceIdentifier: "SourceIdentifier",
        sourceType: "SourceType",
        startTime: "StartTime",
        endTime: "EndTime",
        duration: "Duration",
        eventCategories: "EventCategories",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
