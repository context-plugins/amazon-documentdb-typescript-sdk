import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSubscriptionSchema, type EventSubscription } from "./event-subscription.js";

export type EventSubscriptionsMessage = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** A list of event subscriptions. */
  eventSubscriptionsList?: EventSubscription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSubscriptionsMessageSchema: Schema<EventSubscriptionsMessage> =
  s.object<EventSubscriptionsMessage>(
    {
      marker: s.optional(s.string()),
      eventSubscriptionsList: s.optional(s.array(s.lazy(() => eventSubscriptionSchema))),
      _keysMap: {
        marker: "Marker",
        eventSubscriptionsList: "EventSubscriptionsList",
      },
    },
    { additionalProperties: s.json() },
  );
