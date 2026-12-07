import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveSourceIdentifierFromSubscriptionMessage = {
  /**
   * The name of the Amazon DocumentDB event notification subscription that you want to remove a
   * source identifier from.
   */
  subscriptionName: string;
  /**
   * The source identifier to be removed from the subscription, such as the instance identifier for
   * an instance, or the name of a security group.
   */
  sourceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeSourceIdentifierFromSubscriptionMessageSchema: Schema<RemoveSourceIdentifierFromSubscriptionMessage> =
  s.object<RemoveSourceIdentifierFromSubscriptionMessage>(
    {
      subscriptionName: s.string(),
      sourceIdentifier: s.string(),
      _keysMap: {
        subscriptionName: "SubscriptionName",
        sourceIdentifier: "SourceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
