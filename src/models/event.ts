import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceTypeEventSchema, type SourceTypeEvent } from "./source-type-event.js";

export type Event = {
  /** Provides the identifier for the source of the event. */
  sourceIdentifier?: string;
  /** Specifies the source type for this event. */
  sourceType?: SourceTypeEvent;
  /** Provides the text of this event. */
  message?: string;
  /** Specifies the category for the event. */
  eventCategories?: string[];
  /** Specifies the date and time of the event. */
  date?: Date;
  /** The Amazon Resource Name (ARN) for the event. */
  sourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    sourceIdentifier: s.optional(s.string()),
    sourceType: s.optional(s.lazy(() => sourceTypeEventSchema)),
    message: s.optional(s.string()),
    eventCategories: s.optional(s.array(s.string())),
    date: s.optional(s.dateTime()),
    sourceArn: s.optional(s.string()),
    _keysMap: {
      sourceIdentifier: "SourceIdentifier",
      sourceType: "SourceType",
      message: "Message",
      eventCategories: "EventCategories",
      date: "Date",
      sourceArn: "SourceArn",
    },
  },
  { additionalProperties: s.json() },
);
