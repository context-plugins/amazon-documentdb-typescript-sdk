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
  actionDeleteDbClusterRequestSchema,
  type ActionDeleteDbClusterRequest,
} from "../models/action-delete-db-cluster-request.js";
import {
  actionDescribeDbClustersRequestSchema,
  type ActionDescribeDbClustersRequest,
} from "../models/action-describe-db-clusters-request.js";
import {
  actionModifyDbClusterRequestSchema,
  type ActionModifyDbClusterRequest,
} from "../models/action-modify-db-cluster-request.js";
import {
  actionRestoreDbClusterFromSnapshotRequestSchema,
  type ActionRestoreDbClusterFromSnapshotRequest,
} from "../models/action-restore-db-cluster-from-snapshot-request.js";
import {
  actionRestoreDbClusterToPointInTimeRequestSchema,
  type ActionRestoreDbClusterToPointInTimeRequest,
} from "../models/action-restore-db-cluster-to-point-in-time-request.js";
import {
  actionStartDbClusterRequestSchema,
  type ActionStartDbClusterRequest,
} from "../models/action-start-db-cluster-request.js";
import {
  actionStopDbClusterRequestSchema,
  type ActionStopDbClusterRequest,
} from "../models/action-stop-db-cluster-request.js";
import type { Servers } from "../servers.js";

export class DbClusterApi {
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
   * @throws {@link DbClusterApi.CreateDbCluster2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDbCluster2(
    request: DbClusterApi.CreateDbCluster2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterApi.CreateDbCluster2Error> {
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
        errorFactory: DbClusterApi.CreateDbCluster2Error,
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
   * @throws {@link DbClusterApi.DeleteDbCluster2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDbCluster2(
    request: DbClusterApi.DeleteDbCluster2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterApi.DeleteDbCluster2Error> {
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
        errorFactory: DbClusterApi.DeleteDbCluster2Error,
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
   * @throws {@link DbClusterApi.DescribeDbClusters2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDbClusters2(
    request: DbClusterApi.DescribeDbClusters2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterApi.DescribeDbClusters2Error> {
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
        errorFactory: DbClusterApi.DescribeDbClusters2Error,
      },
      options,
    );
  }

  /**
   * Modify DBCluster
   *
   * @remarks
   * Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database
   * configuration parameters by specifying these parameters and the new values in the request.
   *
   * @returns Success
   *
   * @throws {@link DbClusterApi.ModifyDbClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  modifyDbCluster(
    request: DbClusterApi.ModifyDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterApi.ModifyDbClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyDbClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterApi.ModifyDbClusterError,
      },
      options,
    );
  }

  /**
   * Restore DBCluster From Snapshot
   *
   * @remarks
   * Creates a new cluster from a snapshot or cluster snapshot. If a snapshot is specified, the
   * target cluster is created from the source DB snapshot with a default configuration and default
   * security group. If a cluster snapshot is specified, the target cluster is created from the
   * source cluster restore point with the same configuration as the original source DB cluster,
   * except that the new cluster is created with the default security group.
   *
   * @returns Success
   *
   * @throws {@link DbClusterApi.RestoreDbClusterFromSnapshotError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  restoreDbClusterFromSnapshot(
    request: DbClusterApi.RestoreDbClusterFromSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterApi.RestoreDbClusterFromSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RestoreDBClusterFromSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRestoreDbClusterFromSnapshotRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterApi.RestoreDbClusterFromSnapshotError,
      },
      options,
    );
  }

  /**
   * Restore DBCluster To Point In Time
   *
   * @remarks
   * Restores a cluster to an arbitrary point in time. Users can restore to any point in time before
   * LatestRestorableTime for up to BackupRetentionPeriod days. The target cluster is created from
   * the source cluster with the same configuration as the original cluster, except that the new
   * cluster is created with the default security group.
   *
   * @returns Success
   *
   * @throws {@link DbClusterApi.RestoreDbClusterToPointInTimeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  restoreDbClusterToPointInTime(
    request: DbClusterApi.RestoreDbClusterToPointInTimeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterApi.RestoreDbClusterToPointInTimeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RestoreDBClusterToPointInTime"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRestoreDbClusterToPointInTimeRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterApi.RestoreDbClusterToPointInTimeError,
      },
      options,
    );
  }

  /**
   * Start DBCluster
   *
   * @remarks
   * Restarts the stopped cluster that is specified by DBClusterIdentifier. For more information,
   * see Stopping and Starting an Amazon DocumentDB Cluster.
   *
   * @returns Success
   *
   * @throws {@link DbClusterApi.StartDbClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDbCluster(
    request: DbClusterApi.StartDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterApi.StartDbClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StartDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionStartDbClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterApi.StartDbClusterError,
      },
      options,
    );
  }

  /**
   * Stop DBCluster
   *
   * @remarks
   * Stops the running cluster that is specified by DBClusterIdentifier. The cluster must be in the
   * available state. For more information, see Stopping and Starting an Amazon DocumentDB Cluster.
   *
   * @returns Success
   *
   * @throws {@link DbClusterApi.StopDbClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopDbCluster(
    request: DbClusterApi.StopDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterApi.StopDbClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StopDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionStopDbClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterApi.StopDbClusterError,
      },
      options,
    );
  }
}

export namespace DbClusterApi {
  export type CreateDbCluster2Request = {
    body2: ActionCreateDbClusterRequest;
  };

  export class CreateDbCluster2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDbCluster2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDbCluster2Request = {
    body2: ActionDeleteDbClusterRequest;
  };

  export class DeleteDbCluster2Error extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDbCluster2Error> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbClusters2Request = {
    body2: ActionDescribeDbClustersRequest;
  };

  export class DescribeDbClusters2Error extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbClusters2Error> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ModifyDbClusterRequest = {
    body2: ActionModifyDbClusterRequest;
  };

  export class ModifyDbClusterError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDbClusterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RestoreDbClusterFromSnapshotRequest = {
    body2: ActionRestoreDbClusterFromSnapshotRequest;
  };

  export class RestoreDbClusterFromSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreDbClusterFromSnapshotError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RestoreDbClusterToPointInTimeRequest = {
    body2: ActionRestoreDbClusterToPointInTimeRequest;
  };

  export class RestoreDbClusterToPointInTimeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreDbClusterToPointInTimeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type StartDbClusterRequest = {
    body2: ActionStartDbClusterRequest;
  };

  export class StartDbClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartDbClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopDbClusterRequest = {
    body2: ActionStopDbClusterRequest;
  };

  export class StopDbClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopDbClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
