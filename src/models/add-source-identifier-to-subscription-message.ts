import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddSourceIdentifierToSubscriptionMessage = {
  /**
   * The name of the Amazon DocumentDB event notification subscription that you want to add a source
   * identifier to.
   */
  subscriptionName: string;
  /**
   * The identifier of the event source to be added: If the source type is an instance, a
   * DBInstanceIdentifier must be provided. If the source type is a security group, a
   * DBSecurityGroupName must be provided. If the source type is a parameter group, a
   * DBParameterGroupName must be provided. If the source type is a snapshot, a DBSnapshotIdentifier
   * must be provided.
   */
  sourceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addSourceIdentifierToSubscriptionMessageSchema: Schema<AddSourceIdentifierToSubscriptionMessage> =
  s.object<AddSourceIdentifierToSubscriptionMessage>(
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
