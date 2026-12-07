import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteEventSubscriptionRequest = {
  /** @default "DeleteEventSubscription" */
  action?: "DeleteEventSubscription";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The name of the Amazon DocumentDB event notification subscription that you want to delete. */
  subscriptionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteEventSubscriptionRequestSchema: Schema<ActionDeleteEventSubscriptionRequest> =
  s.object<ActionDeleteEventSubscriptionRequest>(
    {
      action: s.defaulted(s.literal("DeleteEventSubscription"), "DeleteEventSubscription"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      subscriptionName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        subscriptionName: "SubscriptionName",
      },
    },
    { additionalProperties: s.json() },
  );
