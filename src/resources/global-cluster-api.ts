import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateGlobalClusterRequestSchema,
  type ActionCreateGlobalClusterRequest,
} from "../models/action-create-global-cluster-request.js";
import {
  actionDeleteGlobalClusterRequestSchema,
  type ActionDeleteGlobalClusterRequest,
} from "../models/action-delete-global-cluster-request.js";
import {
  actionDescribeGlobalClustersRequestSchema,
  type ActionDescribeGlobalClustersRequest,
} from "../models/action-describe-global-clusters-request.js";
import {
  actionModifyGlobalClusterRequestSchema,
  type ActionModifyGlobalClusterRequest,
} from "../models/action-modify-global-cluster-request.js";
import type { Servers } from "../servers.js";

export class GlobalClusterApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Global Cluster
   *
   * @remarks
   * Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services
   * Regions. The global cluster contains one primary cluster with read-write capability, and up-to
   * 10 read-only secondary clusters. Global clusters uses storage-based fast replication across
   * regions with latencies less than one second, using dedicated infrastructure with no impact to
   * your workload’s performance. You can create a global cluster that is initially empty, and then
   * add a primary and a secondary to it. Or you can specify an existing cluster during the create
   * operation, and this cluster becomes the primary of the global cluster. This action only applies
   * to Amazon DocumentDB clusters.
   *
   * @returns Success
   *
   * @throws {@link GlobalClusterApi.CreateGlobalClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGlobalCluster(
    request: GlobalClusterApi.CreateGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GlobalClusterApi.CreateGlobalClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateGlobalClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GlobalClusterApi.CreateGlobalClusterError,
      },
      options,
    );
  }

  /**
   * Delete Global Cluster
   *
   * @remarks
   * Deletes a global cluster. The primary and secondary clusters must already be detached or
   * deleted before attempting to delete a global cluster. This action only applies to Amazon
   * DocumentDB clusters.
   *
   * @returns Success
   *
   * @throws {@link GlobalClusterApi.DeleteGlobalClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGlobalCluster(
    request: GlobalClusterApi.DeleteGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GlobalClusterApi.DeleteGlobalClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteGlobalClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GlobalClusterApi.DeleteGlobalClusterError,
      },
      options,
    );
  }

  /**
   * Describe Global Clusters
   *
   * @remarks
   * Returns information about Amazon DocumentDB global clusters. This API supports pagination. This
   * action only applies to Amazon DocumentDB clusters.
   *
   * @returns Success
   *
   * @throws {@link GlobalClusterApi.DescribeGlobalClustersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeGlobalClusters(
    request: GlobalClusterApi.DescribeGlobalClustersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GlobalClusterApi.DescribeGlobalClustersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeGlobalClusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeGlobalClustersRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GlobalClusterApi.DescribeGlobalClustersError,
      },
      options,
    );
  }

  /**
   * Modify Global Cluster
   *
   * @remarks
   * Modify a setting for an Amazon DocumentDB global cluster. You can change one or more
   * configuration parameters (for example: deletion protection), or the global cluster identifier
   * by specifying these parameters and the new values in the request. This action only applies to
   * Amazon DocumentDB clusters.
   *
   * @returns Success
   *
   * @throws {@link GlobalClusterApi.ModifyGlobalClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  modifyGlobalCluster(
    request: GlobalClusterApi.ModifyGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GlobalClusterApi.ModifyGlobalClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyGlobalClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GlobalClusterApi.ModifyGlobalClusterError,
      },
      options,
    );
  }
}

export namespace GlobalClusterApi {
  export type CreateGlobalClusterRequest = {
    body2: ActionCreateGlobalClusterRequest;
  };

  export class CreateGlobalClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateGlobalClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGlobalClusterRequest = {
    body2: ActionDeleteGlobalClusterRequest;
  };

  export class DeleteGlobalClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGlobalClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGlobalClustersRequest = {
    body2: ActionDescribeGlobalClustersRequest;
  };

  export class DescribeGlobalClustersError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGlobalClustersError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ModifyGlobalClusterRequest = {
    body2: ActionModifyGlobalClusterRequest;
  };

  export class ModifyGlobalClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyGlobalClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
