import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListTagsForResourceMessage = {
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

export const listTagsForResourceMessageSchema: Schema<ListTagsForResourceMessage> =
  s.object<ListTagsForResourceMessage>(
    {
      resourceName: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        resourceName: "ResourceName",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
