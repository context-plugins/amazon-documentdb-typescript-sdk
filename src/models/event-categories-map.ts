import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventCategoriesMap = {
  /** The source type that the returned categories belong to. */
  sourceType?: string;
  /** The event categories for the specified source type. */
  eventCategories?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventCategoriesMapSchema: Schema<EventCategoriesMap> = s.object<EventCategoriesMap>(
  {
    sourceType: s.optional(s.string()),
    eventCategories: s.optional(s.array(s.string())),
    _keysMap: {
      sourceType: "SourceType",
      eventCategories: "EventCategories",
    },
  },
  { additionalProperties: s.json() },
);
