import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionListTagsForResourceRequest = {
  /** @default "ListTagsForResource" */
  action?: "ListTagsForResource";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The Amazon DocumentDB resource with tags to be listed. This value is an Amazon Resource Name
   * (ARN).
   */
  resourceName: string;
  /** This parameter is not currently supported. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListTagsForResourceRequestSchema: Schema<ActionListTagsForResourceRequest> =
  s.object<ActionListTagsForResourceRequest>(
    {
      action: s.defaulted(s.literal("ListTagsForResource"), "ListTagsForResource"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      resourceName: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceName: "ResourceName",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
