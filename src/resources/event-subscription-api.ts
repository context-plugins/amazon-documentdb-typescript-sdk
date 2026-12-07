import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateEventSubscriptionRequestSchema,
  type ActionCreateEventSubscriptionRequest,
} from "../models/action-create-event-subscription-request.js";
import {
  actionDeleteEventSubscriptionRequestSchema,
  type ActionDeleteEventSubscriptionRequest,
} from "../models/action-delete-event-subscription-request.js";
import {
  actionDescribeEventSubscriptionsRequestSchema,
  type ActionDescribeEventSubscriptionsRequest,
} from "../models/action-describe-event-subscriptions-request.js";
import {
  actionModifyEventSubscriptionRequestSchema,
  type ActionModifyEventSubscriptionRequest,
} from "../models/action-modify-event-subscription-request.js";
import type { Servers } from "../servers.js";

export class EventSubscriptionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Event Subscription
   *
   * @remarks
   * Creates an Amazon DocumentDB event notification subscription. This action requires a topic
   * Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS
   * console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in
   * Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console. You can
   * specify the type of source (SourceType) that you want to be notified of. You can also provide a
   * list of Amazon DocumentDB sources (SourceIds) that trigger the events, and you can provide a
   * list of event categories (EventCategories) for events that you want to be notified of. For
   * example, you can specify SourceType = db-instance, SourceIds = mydbinstance1, mydbinstance2 and
   * EventCategories = Availability, Backup. If you specify both the SourceType and SourceIds (such
   * as SourceType = db-instance and SourceIdentifier = myDBInstance1), you are notified of all the
   * db-instance events for the specified source. If you specify a SourceType but do not specify a
   * SourceIdentifier, you receive notice of the events for that source type for all your Amazon
   * DocumentDB sources. If you do not specify either the SourceType or the SourceId
   *
   * @returns Success
   *
   * @throws {@link EventSubscriptionApi.CreateEventSubscriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEventSubscription(
    request: EventSubscriptionApi.CreateEventSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventSubscriptionApi.CreateEventSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateEventSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateEventSubscriptionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventSubscriptionApi.CreateEventSubscriptionError,
      },
      options,
    );
  }

  /**
   * Delete Event Subscription
   *
   * @remarks
   * Deletes an Amazon DocumentDB event notification subscription.
   *
   * @returns Success
   *
   * @throws {@link EventSubscriptionApi.DeleteEventSubscriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEventSubscription(
    request: EventSubscriptionApi.DeleteEventSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventSubscriptionApi.DeleteEventSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteEventSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteEventSubscriptionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventSubscriptionApi.DeleteEventSubscriptionError,
      },
      options,
    );
  }

  /**
   * Describe Event Subscriptions
   *
   * @remarks
   * Lists all the subscription descriptions for a customer account. The description for a
   * subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID,
   * CreationTime, and Status. If you specify a SubscriptionName, lists the description for that
   * subscription.
   *
   * @returns Success
   *
   * @throws {@link EventSubscriptionApi.DescribeEventSubscriptionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventSubscriptions(
    request: EventSubscriptionApi.DescribeEventSubscriptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventSubscriptionApi.DescribeEventSubscriptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeEventSubscriptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeEventSubscriptionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventSubscriptionApi.DescribeEventSubscriptionsError,
      },
      options,
    );
  }

  /**
   * Modify Event Subscription
   *
   * @remarks
   * Modifies an existing Amazon DocumentDB event notification subscription.
   *
   * @returns Success
   *
   * @throws {@link EventSubscriptionApi.ModifyEventSubscriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  modifyEventSubscription(
    request: EventSubscriptionApi.ModifyEventSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventSubscriptionApi.ModifyEventSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyEventSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyEventSubscriptionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventSubscriptionApi.ModifyEventSubscriptionError,
      },
      options,
    );
  }
}

export namespace EventSubscriptionApi {
  export type CreateEventSubscriptionRequest = {
    body2: ActionCreateEventSubscriptionRequest;
  };

  export class CreateEventSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventSubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEventSubscriptionRequest = {
    body2: ActionDeleteEventSubscriptionRequest;
  };

  export class DeleteEventSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventSubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventSubscriptionsRequest = {
    body2: ActionDescribeEventSubscriptionsRequest;
  };

  export class DescribeEventSubscriptionsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventSubscriptionsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ModifyEventSubscriptionRequest = {
    body2: ActionModifyEventSubscriptionRequest;
  };

  export class ModifyEventSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyEventSubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
