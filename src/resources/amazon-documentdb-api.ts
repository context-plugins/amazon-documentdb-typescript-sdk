import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateDbClusterRequestSchema,
  type ActionCreateDbClusterRequest,
} from "../models/action-create-db-cluster-request.js";
import {
  actionCreateDbInstanceRequestSchema,
  type ActionCreateDbInstanceRequest,
} from "../models/action-create-db-instance-request.js";
import {
  actionDeleteDbClusterRequestSchema,
  type ActionDeleteDbClusterRequest,
} from "../models/action-delete-db-cluster-request.js";
import {
  actionDescribeDbClustersRequestSchema,
  type ActionDescribeDbClustersRequest,
} from "../models/action-describe-db-clusters-request.js";
import {
  actionDescribeDbInstancesRequestSchema,
  type ActionDescribeDbInstancesRequest,
} from "../models/action-describe-db-instances-request.js";
import type { Servers } from "../servers.js";

export class AmazonDocumentdbApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create DBCluster
   *
   * @remarks
   * Creates a new Amazon DocumentDB cluster.
   *
   * @returns Success
   *
   * @throws {@link AmazonDocumentdbApi.CreateDbClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDbCluster(
    request: AmazonDocumentdbApi.CreateDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonDocumentdbApi.CreateDbClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateDbClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonDocumentdbApi.CreateDbClusterError,
      },
      options,
    );
  }

  /**
   * Create DBInstance
   *
   * @remarks
   * Creates a new instance.
   *
   * @returns Success
   *
   * @throws {@link AmazonDocumentdbApi.CreateDbInstanceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDbInstance(
    request: AmazonDocumentdbApi.CreateDbInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonDocumentdbApi.CreateDbInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateDbInstanceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonDocumentdbApi.CreateDbInstanceError,
      },
      options,
    );
  }

  /**
   * Delete DBCluster
   *
   * @remarks
   * Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for
   * that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified
   * cluster are not deleted.
   *
   * @returns Success
   *
   * @throws {@link AmazonDocumentdbApi.DeleteDbClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDbCluster(
    request: AmazonDocumentdbApi.DeleteDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonDocumentdbApi.DeleteDbClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteDbClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonDocumentdbApi.DeleteDbClusterError,
      },
      options,
    );
  }

  /**
   * Describe DBClusters
   *
   * @remarks
   * Returns information about provisioned Amazon DocumentDB clusters. This API operation supports
   * pagination. For certain management features such as cluster and instance lifecycle management,
   * Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon
   * Neptune. Use the filterName=engine,Values=docdb filter parameter to return only Amazon
   * DocumentDB clusters.
   *
   * @returns Success
   *
   * @throws {@link AmazonDocumentdbApi.DescribeDbClustersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDbClusters(
    request: AmazonDocumentdbApi.DescribeDbClustersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonDocumentdbApi.DescribeDbClustersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeDbClustersRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonDocumentdbApi.DescribeDbClustersError,
      },
      options,
    );
  }

  /**
   * Describe DBInstances
   *
   * @remarks
   * Returns information about provisioned Amazon DocumentDB instances. This API supports
   * pagination.
   *
   * @returns Success
   *
   * @throws {@link AmazonDocumentdbApi.DescribeDbInstancesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDbInstances(
    request: AmazonDocumentdbApi.DescribeDbInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonDocumentdbApi.DescribeDbInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeDbInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonDocumentdbApi.DescribeDbInstancesError,
      },
      options,
    );
  }
}

export namespace AmazonDocumentdbApi {
  export type CreateDbClusterRequest = {
    body2: ActionCreateDbClusterRequest;
  };

  export class CreateDbClusterError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDbClusterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type CreateDbInstanceRequest = {
    body2: ActionCreateDbInstanceRequest;
  };

  export class CreateDbInstanceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDbInstanceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDbClusterRequest = {
    body2: ActionDeleteDbClusterRequest;
  };

  export class DeleteDbClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDbClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbClustersRequest = {
    body2: ActionDescribeDbClustersRequest;
  };

  export class DescribeDbClustersError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbClustersError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbInstancesRequest = {
    body2: ActionDescribeDbInstancesRequest;
  };

  export class DescribeDbInstancesError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbInstancesError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
