import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSubscriptionSchema, type EventSubscription } from "./event-subscription.js";

export type ModifyEventSubscriptionResult = {
  eventSubscription?: EventSubscription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyEventSubscriptionResultSchema: Schema<ModifyEventSubscriptionResult> =
  s.object<ModifyEventSubscriptionResult>(
    {
      eventSubscription: s.optional(s.lazy(() => eventSubscriptionSchema)),
      _keysMap: {
        eventSubscription: "EventSubscription",
      },
    },
    { additionalProperties: s.json() },
  );
