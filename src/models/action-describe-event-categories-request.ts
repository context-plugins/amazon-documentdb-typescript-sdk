import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeEventCategoriesRequest = {
  /** @default "DescribeEventCategories" */
  action?: "DescribeEventCategories";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The type of source that is generating the events. Valid values: db-instance,
   * db-parameter-group, db-security-group
   */
  sourceType?: string;
  /** This parameter is not currently supported. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeEventCategoriesRequestSchema: Schema<ActionDescribeEventCategoriesRequest> =
  s.object<ActionDescribeEventCategoriesRequest>(
    {
      action: s.defaulted(s.literal("DescribeEventCategories"), "DescribeEventCategories"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      sourceType: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        sourceType: "SourceType",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
