import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateDbClusterSnapshotRequestSchema,
  type ActionCreateDbClusterSnapshotRequest,
} from "../models/action-create-db-cluster-snapshot-request.js";
import {
  actionDeleteDbClusterSnapshotRequestSchema,
  type ActionDeleteDbClusterSnapshotRequest,
} from "../models/action-delete-db-cluster-snapshot-request.js";
import {
  actionDescribeDbClusterSnapshotsRequestSchema,
  type ActionDescribeDbClusterSnapshotsRequest,
} from "../models/action-describe-db-cluster-snapshots-request.js";
import type { Servers } from "../servers.js";

export class DbClusterSnapshotApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create DBCluster Snapshot
   *
   * @remarks
   * Creates a snapshot of a cluster.
   *
   * @returns Success
   *
   * @throws {@link DbClusterSnapshotApi.CreateDbClusterSnapshotError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDbClusterSnapshot(
    request: DbClusterSnapshotApi.CreateDbClusterSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterSnapshotApi.CreateDbClusterSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBClusterSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateDbClusterSnapshotRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterSnapshotApi.CreateDbClusterSnapshotError,
      },
      options,
    );
  }

  /**
   * Delete DBCluster Snapshot
   *
   * @remarks
   * Deletes a cluster snapshot. If the snapshot is being copied, the copy operation is terminated.
   * The cluster snapshot must be in the available state to be deleted.
   *
   * @returns Success
   *
   * @throws {@link DbClusterSnapshotApi.DeleteDbClusterSnapshotError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDbClusterSnapshot(
    request: DbClusterSnapshotApi.DeleteDbClusterSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterSnapshotApi.DeleteDbClusterSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBClusterSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteDbClusterSnapshotRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterSnapshotApi.DeleteDbClusterSnapshotError,
      },
      options,
    );
  }

  /**
   * Describe DBCluster Snapshots
   *
   * @remarks
   * Returns information about cluster snapshots. This API operation supports pagination.
   *
   * @returns Success
   *
   * @throws {@link DbClusterSnapshotApi.DescribeDbClusterSnapshotsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDbClusterSnapshots(
    request: DbClusterSnapshotApi.DescribeDbClusterSnapshotsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterSnapshotApi.DescribeDbClusterSnapshotsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusterSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeDbClusterSnapshotsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterSnapshotApi.DescribeDbClusterSnapshotsError,
      },
      options,
    );
  }
}

export namespace DbClusterSnapshotApi {
  export type CreateDbClusterSnapshotRequest = {
    body2: ActionCreateDbClusterSnapshotRequest;
  };

  export class CreateDbClusterSnapshotError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDbClusterSnapshotError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDbClusterSnapshotRequest = {
    body2: ActionDeleteDbClusterSnapshotRequest;
  };

  export class DeleteDbClusterSnapshotError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDbClusterSnapshotError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbClusterSnapshotsRequest = {
    body2: ActionDescribeDbClusterSnapshotsRequest;
  };

  export class DescribeDbClusterSnapshotsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbClusterSnapshotsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
