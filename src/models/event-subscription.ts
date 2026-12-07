import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventSubscription = {
  /**
   * The Amazon Web Services customer account that is associated with the Amazon DocumentDB event
   * notification subscription.
   */
  customerAwsId?: string;
  /** The Amazon DocumentDB event notification subscription ID. */
  custSubscriptionId?: string;
  /** The topic ARN of the Amazon DocumentDB event notification subscription. */
  snsTopicArn?: string;
  /**
   * The status of the Amazon DocumentDB event notification subscription. Constraints: Can be one of
   * the following: creating, modifying, deleting, active, no-permission, topic-not-exist The
   * no-permission status indicates that Amazon DocumentDB no longer has permission to post to the
   * SNS topic. The topic-not-exist status indicates that the topic was deleted after the
   * subscription was created.
   */
  status?: string;
  /** The time at which the Amazon DocumentDB event notification subscription was created. */
  subscriptionCreationTime?: string;
  /** The source type for the Amazon DocumentDB event notification subscription. */
  sourceType?: string;
  /** A list of source IDs for the Amazon DocumentDB event notification subscription. */
  sourceIdsList?: string[];
  /** A list of event categories for the Amazon DocumentDB event notification subscription. */
  eventCategoriesList?: string[];
  /**
   * A Boolean value indicating whether the subscription is enabled. A value of true indicates that
   * the subscription is enabled.
   */
  enabled?: boolean;
  /** The Amazon Resource Name (ARN) for the event subscription. */
  eventSubscriptionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSubscriptionSchema: Schema<EventSubscription> = s.object<EventSubscription>(
  {
    customerAwsId: s.optional(s.string()),
    custSubscriptionId: s.optional(s.string()),
    snsTopicArn: s.optional(s.string()),
    status: s.optional(s.string()),
    subscriptionCreationTime: s.optional(s.string()),
    sourceType: s.optional(s.string()),
    sourceIdsList: s.optional(s.array(s.string())),
    eventCategoriesList: s.optional(s.array(s.string())),
    enabled: s.optional(s.boolean()),
    eventSubscriptionArn: s.optional(s.string()),
    _keysMap: {
      customerAwsId: "CustomerAwsId",
      custSubscriptionId: "CustSubscriptionId",
      snsTopicArn: "SnsTopicArn",
      status: "Status",
      subscriptionCreationTime: "SubscriptionCreationTime",
      sourceType: "SourceType",
      sourceIdsList: "SourceIdsList",
      eventCategoriesList: "EventCategoriesList",
      enabled: "Enabled",
      eventSubscriptionArn: "EventSubscriptionArn",
    },
  },
  { additionalProperties: s.json() },
);
