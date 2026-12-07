import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  clusterSnapshotRequestSchema,
  type ClusterSnapshotRequest,
} from "../models/cluster-snapshot-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createClusterSnapshotOutputSchema,
  type CreateClusterSnapshotOutput,
} from "../models/create-cluster-snapshot-output.js";
import {
  deleteClusterSnapshotOutputSchema,
  type DeleteClusterSnapshotOutput,
} from "../models/delete-cluster-snapshot-output.js";
import {
  getClusterSnapshotOutputSchema,
  type GetClusterSnapshotOutput,
} from "../models/get-cluster-snapshot-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listClusterSnapshotsOutputSchema,
  type ListClusterSnapshotsOutput,
} from "../models/list-cluster-snapshots-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ClusterSnapshotApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Cluster Snapshot
   *
   * @remarks
   * Creates a snapshot of an elastic cluster.
   *
   * @returns Success
   *
   * @throws {@link ClusterSnapshotApi.CreateClusterSnapshotError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createClusterSnapshot(
    request: ClusterSnapshotApi.CreateClusterSnapshotRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateClusterSnapshotOutput, ClusterSnapshotApi.CreateClusterSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/cluster-snapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => clusterSnapshotRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createClusterSnapshotOutputSchema },
        errorFactory: ClusterSnapshotApi.CreateClusterSnapshotError,
      },
      options,
    );
  }

  /**
   * Delete Cluster Snapshot
   *
   * @remarks
   * Delete an elastic cluster snapshot.
   *
   * @returns Success
   *
   * @throws {@link ClusterSnapshotApi.DeleteClusterSnapshotError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteClusterSnapshot(
    request: ClusterSnapshotApi.DeleteClusterSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteClusterSnapshotOutput, ClusterSnapshotApi.DeleteClusterSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi(
          "/cluster-snapshot/{snapshotArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "snapshotArn", value: request.snapshotArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteClusterSnapshotOutputSchema },
        errorFactory: ClusterSnapshotApi.DeleteClusterSnapshotError,
      },
      options,
    );
  }

  /**
   * Get Cluster Snapshot
   *
   * @remarks
   * Returns information about a specific elastic cluster snapshot
   *
   * @returns Success
   *
   * @throws {@link ClusterSnapshotApi.GetClusterSnapshotError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getClusterSnapshot(
    request: ClusterSnapshotApi.GetClusterSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<GetClusterSnapshotOutput, ClusterSnapshotApi.GetClusterSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi(
          "/cluster-snapshot/{snapshotArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "snapshotArn", value: request.snapshotArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getClusterSnapshotOutputSchema },
        errorFactory: ClusterSnapshotApi.GetClusterSnapshotError,
      },
      options,
    );
  }

  /**
   * List Cluster Snapshots
   *
   * @remarks
   * Returns information about snapshots for a specified elastic cluster.
   *
   * @returns Success
   *
   * @throws {@link ClusterSnapshotApi.ListClusterSnapshotsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listClusterSnapshots(
    request: ClusterSnapshotApi.ListClusterSnapshotsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListClusterSnapshotsOutput, ClusterSnapshotApi.ListClusterSnapshotsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/cluster-snapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "clusterArn", value: request.clusterArn, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "snapshotType", value: request.snapshotType, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listClusterSnapshotsOutputSchema },
        errorFactory: ClusterSnapshotApi.ListClusterSnapshotsError,
      },
      options,
    );
  }
}

export namespace ClusterSnapshotApi {
  export type CreateClusterSnapshotRequest = {
    body?: ClusterSnapshotRequest;
  };

  export class CreateClusterSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateClusterSnapshotError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteClusterSnapshotRequest = {
    /** The ARN identifier of the elastic cluster snapshot that is to be deleted. */
    snapshotArn: string;
  };

  export class DeleteClusterSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteClusterSnapshotError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type GetClusterSnapshotRequest = {
    /** The ARN identifier of the elastic cluster snapshot. */
    snapshotArn: string;
  };

  export class GetClusterSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClusterSnapshotError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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

  export type ListClusterSnapshotsRequest = {
    /** The ARN identifier of the elastic cluster. */
    clusterArn?: string;
    /**
     * A pagination token provided by a previous request. If this parameter is specified, the
     * response includes only records beyond this token, up to the value specified by max-results.
     * If there is no more data in the responce, the nextToken will not be returned.
     */
    nextToken?: string;
    /** The maximum number of elastic cluster snapshot results to receive in the response. */
    maxResults?: number;
    /**
     * The type of cluster snapshots to be returned. You can specify one of the following values:
     * automated - Return all cluster snapshots that Amazon DocumentDB has automatically created for
     * your Amazon Web Services account. manual - Return all cluster snapshots that you have
     * manually created for your Amazon Web Services account.
     */
    snapshotType?: string;
  };

  export class ListClusterSnapshotsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListClusterSnapshotsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
