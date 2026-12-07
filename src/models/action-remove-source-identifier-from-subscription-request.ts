import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRemoveSourceIdentifierFromSubscriptionRequest = {
  /** @default "RemoveSourceIdentifierFromSubscription" */
  action?: "RemoveSourceIdentifierFromSubscription";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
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

export const actionRemoveSourceIdentifierFromSubscriptionRequestSchema: Schema<ActionRemoveSourceIdentifierFromSubscriptionRequest> =
  s.object<ActionRemoveSourceIdentifierFromSubscriptionRequest>(
    {
      action: s.defaulted(
        s.literal("RemoveSourceIdentifierFromSubscription"),
        "RemoveSourceIdentifierFromSubscription",
      ),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      subscriptionName: s.string(),
      sourceIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        subscriptionName: "SubscriptionName",
        sourceIdentifier: "SourceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
