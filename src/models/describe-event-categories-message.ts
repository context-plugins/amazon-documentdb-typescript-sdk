import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeEventCategoriesMessage = {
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

export const describeEventCategoriesMessageSchema: Schema<DescribeEventCategoriesMessage> =
  s.object<DescribeEventCategoriesMessage>(
    {
      sourceType: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        sourceType: "SourceType",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
