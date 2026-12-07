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
  clusterRequestUpdateClusterSchema,
  type ClusterRequestUpdateCluster,
} from "../models/cluster-request-update-cluster.js";
import { clusterRequestSchema, type ClusterRequest } from "../models/cluster-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createClusterOutputSchema, type CreateClusterOutput } from "../models/create-cluster-output.js";
import { deleteClusterOutputSchema, type DeleteClusterOutput } from "../models/delete-cluster-output.js";
import { getClusterOutputSchema, type GetClusterOutput } from "../models/get-cluster-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listClustersOutputSchema, type ListClustersOutput } from "../models/list-clusters-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateClusterOutputSchema, type UpdateClusterOutput } from "../models/update-cluster-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ClusterApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Cluster
   *
   * @remarks
   * Creates a new Amazon DocumentDB elastic cluster and returns its cluster structure.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.CreateClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCluster(
    request: ClusterApi.CreateClusterRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateClusterOutput, ClusterApi.CreateClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/cluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => clusterRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createClusterOutputSchema },
        errorFactory: ClusterApi.CreateClusterError,
      },
      options,
    );
  }

  /**
   * Delete Cluster
   *
   * @remarks
   * Delete an elastic cluster.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.DeleteClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCluster(
    request: ClusterApi.DeleteClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteClusterOutput, ClusterApi.DeleteClusterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate:
          this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/cluster/{clusterArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clusterArn", value: request.clusterArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteClusterOutputSchema },
        errorFactory: ClusterApi.DeleteClusterError,
      },
      options,
    );
  }

  /**
   * Get Cluster
   *
   * @remarks
   * Returns information about a specific elastic cluster.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.GetClusterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCluster(
    request: ClusterApi.GetClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<GetClusterOutput, ClusterApi.GetClusterError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/cluster/{clusterArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clusterArn", value: request.clusterArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getClusterOutputSchema },
        errorFactory: ClusterApi.GetClusterError,
      },
      options,
    );
  }

  /**
   * List Clusters
   *
   * @remarks
   * Returns information about provisioned Amazon DocumentDB elastic clusters.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.ListClustersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listClusters(
    request: ClusterApi.ListClustersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListClustersOutput, ClusterApi.ListClustersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/clusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listClustersOutputSchema },
        errorFactory: ClusterApi.ListClustersError,
      },
      options,
    );
  }

  /**
   * Update Cluster
   *
   * @remarks
   * Modifies an elastic cluster. This includes updating admin-username/password, upgrading the API
   * version, and setting up a backup window and maintenance window
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.UpdateClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCluster(
    request: ClusterApi.UpdateClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateClusterOutput, ClusterApi.UpdateClusterError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate:
          this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/cluster/{clusterArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clusterArn", value: request.clusterArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => clusterRequestUpdateClusterSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateClusterOutputSchema },
        errorFactory: ClusterApi.UpdateClusterError,
      },
      options,
    );
  }
}

export namespace ClusterApi {
  export type CreateClusterRequest = {
    body?: ClusterRequest;
  };

  export class CreateClusterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateClusterError> = [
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
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteClusterRequest = {
    /** The ARN identifier of the elastic cluster that is to be deleted. */
    clusterArn: string;
  };

  export class DeleteClusterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteClusterError> = [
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

  export type GetClusterRequest = {
    /** The ARN identifier of the elastic cluster. */
    clusterArn: string;
  };

  export class GetClusterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClusterError> = [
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

  export type ListClustersRequest = {
    /**
     * A pagination token provided by a previous request. If this parameter is specified, the
     * response includes only records beyond this token, up to the value specified by max-results.
     * If there is no more data in the responce, the nextToken will not be returned.
     */
    nextToken?: string;
    /** The maximum number of elastic cluster snapshot results to receive in the response. */
    maxResults?: number;
  };

  export class ListClustersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListClustersError> = [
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

  export type UpdateClusterRequest = {
    /** The ARN identifier of the elastic cluster. */
    clusterArn: string;
    body?: ClusterRequestUpdateCluster;
  };

  export class UpdateClusterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateClusterError> = [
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
}
