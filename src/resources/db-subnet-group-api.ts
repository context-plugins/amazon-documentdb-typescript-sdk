import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateDbSubnetGroupRequestSchema,
  type ActionCreateDbSubnetGroupRequest,
} from "../models/action-create-db-subnet-group-request.js";
import {
  actionDeleteDbSubnetGroupRequestSchema,
  type ActionDeleteDbSubnetGroupRequest,
} from "../models/action-delete-db-subnet-group-request.js";
import {
  actionDescribeDbSubnetGroupsRequestSchema,
  type ActionDescribeDbSubnetGroupsRequest,
} from "../models/action-describe-db-subnet-groups-request.js";
import {
  actionModifyDbSubnetGroupRequestSchema,
  type ActionModifyDbSubnetGroupRequest,
} from "../models/action-modify-db-subnet-group-request.js";
import type { Servers } from "../servers.js";

export class DbSubnetGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create DBSubnet Group
   *
   * @remarks
   * Creates a new subnet group. subnet groups must contain at least one subnet in at least two
   * Availability Zones in the Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link DbSubnetGroupApi.CreateDbSubnetGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDbSubnetGroup(
    request: DbSubnetGroupApi.CreateDbSubnetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbSubnetGroupApi.CreateDbSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateDbSubnetGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbSubnetGroupApi.CreateDbSubnetGroupError,
      },
      options,
    );
  }

  /**
   * Delete DBSubnet Group
   *
   * @remarks
   * Deletes a subnet group. The specified database subnet group must not be associated with any DB
   * instances.
   *
   * @returns Success
   *
   * @throws {@link DbSubnetGroupApi.DeleteDbSubnetGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDbSubnetGroup(
    request: DbSubnetGroupApi.DeleteDbSubnetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbSubnetGroupApi.DeleteDbSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteDbSubnetGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbSubnetGroupApi.DeleteDbSubnetGroupError,
      },
      options,
    );
  }

  /**
   * Describe DBSubnet Groups
   *
   * @remarks
   * Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list
   * will contain only the descriptions of the specified DBSubnetGroup.
   *
   * @returns Success
   *
   * @throws {@link DbSubnetGroupApi.DescribeDbSubnetGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDbSubnetGroups(
    request: DbSubnetGroupApi.DescribeDbSubnetGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbSubnetGroupApi.DescribeDbSubnetGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBSubnetGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeDbSubnetGroupsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbSubnetGroupApi.DescribeDbSubnetGroupsError,
      },
      options,
    );
  }

  /**
   * Modify DBSubnet Group
   *
   * @remarks
   * Modifies an existing subnet group. subnet groups must contain at least one subnet in at least
   * two Availability Zones in the Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link DbSubnetGroupApi.ModifyDbSubnetGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  modifyDbSubnetGroup(
    request: DbSubnetGroupApi.ModifyDbSubnetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbSubnetGroupApi.ModifyDbSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDBSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyDbSubnetGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbSubnetGroupApi.ModifyDbSubnetGroupError,
      },
      options,
    );
  }
}

export namespace DbSubnetGroupApi {
  export type CreateDbSubnetGroupRequest = {
    body2: ActionCreateDbSubnetGroupRequest;
  };

  export class CreateDbSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDbSubnetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDbSubnetGroupRequest = {
    body2: ActionDeleteDbSubnetGroupRequest;
  };

  export class DeleteDbSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDbSubnetGroupError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbSubnetGroupsRequest = {
    body2: ActionDescribeDbSubnetGroupsRequest;
  };

  export class DescribeDbSubnetGroupsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbSubnetGroupsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ModifyDbSubnetGroupRequest = {
    body2: ActionModifyDbSubnetGroupRequest;
  };

  export class ModifyDbSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDbSubnetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
