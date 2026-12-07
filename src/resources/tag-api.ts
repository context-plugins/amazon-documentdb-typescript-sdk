import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAddTagsToResourceRequestSchema,
  type ActionAddTagsToResourceRequest,
} from "../models/action-add-tags-to-resource-request.js";
import {
  actionListTagsForResourceRequestSchema,
  type ActionListTagsForResourceRequest,
} from "../models/action-list-tags-for-resource-request.js";
import {
  actionRemoveTagsFromResourceRequestSchema,
  type ActionRemoveTagsFromResourceRequest,
} from "../models/action-remove-tags-from-resource-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "../models/list-tags-for-resource-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class TagApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Tags To Resource
   *
   * @remarks
   * Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost
   * allocation reporting to track costs that are associated with Amazon DocumentDB resources or in
   * a Condition statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB.
   *
   * @returns Success
   *
   * @throws {@link TagApi.AddTagsToResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addTagsToResource(
    request: TagApi.AddTagsToResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.AddTagsToResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AddTagsToResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAddTagsToResourceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.AddTagsToResourceError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists all tags on an Amazon DocumentDB resource.
   *
   * @returns Success
   *
   * @throws {@link TagApi.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: TagApi.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListTagsForResourceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists all tags on a elastic cluster resource
   *
   * @returns Success
   *
   * @throws {@link TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApi(
    request: TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListTagsForResourceResponse,
    TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsForResourceResponseSchema },
        errorFactory: TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError,
      },
      options,
    );
  }

  /**
   * Remove Tags From Resource
   *
   * @remarks
   * Removes metadata tags from an Amazon DocumentDB resource.
   *
   * @returns Success
   *
   * @throws {@link TagApi.RemoveTagsFromResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeTagsFromResource(
    request: TagApi.RemoveTagsFromResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.RemoveTagsFromResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveTagsFromResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRemoveTagsFromResourceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.RemoveTagsFromResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds metadata tags to an elastic cluster resource
   *
   * @returns Success
   *
   * @throws {@link TagApi.TagResourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: TagApi.TagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, TagApi.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: TagApi.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes metadata tags from an elastic cluster resource
   *
   * @returns Success
   *
   * @throws {@link TagApi.UntagResourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: TagApi.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, TagApi.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate:
          this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: TagApi.UntagResourceError,
      },
      options,
    );
  }
}

export namespace TagApi {
  export type AddTagsToResourceRequest = {
    body2: ActionAddTagsToResourceRequest;
  };

  export class AddTagsToResourceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddTagsToResourceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequest = {
    body2: ActionListTagsForResourceRequest;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiRequest = {
    /** The ARN identifier of the elastic cluster resource. */
    resourceArn: string;
  };

  export class ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError> =
      [
        {
          on: 500,
          kind: "internalServerException",
          decode: { kind: "json", schema: internalServerExceptionSchema },
        },
        {
          on: 404,
          kind: "resourceNotFoundException",
          decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
        },
        { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
        { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      ];
  }

  export type RemoveTagsFromResourceRequest = {
    body2: ActionRemoveTagsFromResourceRequest;
  };

  export class RemoveTagsFromResourceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTagsFromResourceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequest = {
    /** The ARN identifier of the elastic cluster resource. */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UntagResourceRequest = {
    /** The ARN identifier of the elastic cluster resource. */
    resourceArn: string;
    /** The tag keys to be removed from the elastic cluster resource. */
    tagKeys: string[];
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
