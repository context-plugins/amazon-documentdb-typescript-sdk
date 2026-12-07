import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventCategoriesMapSchema, type EventCategoriesMap } from "./event-categories-map.js";

export type EventCategoriesMessage = {
  /** A list of event category maps. */
  eventCategoriesMapList?: EventCategoriesMap[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventCategoriesMessageSchema: Schema<EventCategoriesMessage> = s.object<EventCategoriesMessage>(
  {
    eventCategoriesMapList: s.optional(s.array(s.lazy(() => eventCategoriesMapSchema))),
    _keysMap: {
      eventCategoriesMapList: "EventCategoriesMapList",
    },
  },
  { additionalProperties: s.json() },
);
