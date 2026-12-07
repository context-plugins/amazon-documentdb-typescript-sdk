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
  actionAddSourceIdentifierToSubscriptionRequestSchema,
  type ActionAddSourceIdentifierToSubscriptionRequest,
} from "../models/action-add-source-identifier-to-subscription-request.js";
import {
  actionApplyPendingMaintenanceActionRequestSchema,
  type ActionApplyPendingMaintenanceActionRequest,
} from "../models/action-apply-pending-maintenance-action-request.js";
import {
  actionCopyDbClusterParameterGroupRequestSchema,
  type ActionCopyDbClusterParameterGroupRequest,
} from "../models/action-copy-db-cluster-parameter-group-request.js";
import {
  actionCopyDbClusterSnapshotRequestSchema,
  type ActionCopyDbClusterSnapshotRequest,
} from "../models/action-copy-db-cluster-snapshot-request.js";
import {
  actionDeleteDbInstanceRequestSchema,
  type ActionDeleteDbInstanceRequest,
} from "../models/action-delete-db-instance-request.js";
import {
  actionDescribeCertificatesRequestSchema,
  type ActionDescribeCertificatesRequest,
} from "../models/action-describe-certificates-request.js";
import {
  actionDescribeDbClusterParametersRequestSchema,
  type ActionDescribeDbClusterParametersRequest,
} from "../models/action-describe-db-cluster-parameters-request.js";
import {
  actionDescribeDbClusterSnapshotAttributesRequestSchema,
  type ActionDescribeDbClusterSnapshotAttributesRequest,
} from "../models/action-describe-db-cluster-snapshot-attributes-request.js";
import {
  actionDescribeDbEngineVersionsRequestSchema,
  type ActionDescribeDbEngineVersionsRequest,
} from "../models/action-describe-db-engine-versions-request.js";
import {
  actionDescribeEngineDefaultClusterParametersRequestSchema,
  type ActionDescribeEngineDefaultClusterParametersRequest,
} from "../models/action-describe-engine-default-cluster-parameters-request.js";
import {
  actionDescribeEventCategoriesRequestSchema,
  type ActionDescribeEventCategoriesRequest,
} from "../models/action-describe-event-categories-request.js";
import {
  actionDescribeEventsRequestSchema,
  type ActionDescribeEventsRequest,
} from "../models/action-describe-events-request.js";
import {
  actionDescribeOrderableDbInstanceOptionsRequestSchema,
  type ActionDescribeOrderableDbInstanceOptionsRequest,
} from "../models/action-describe-orderable-db-instance-options-request.js";
import {
  actionDescribePendingMaintenanceActionsRequestSchema,
  type ActionDescribePendingMaintenanceActionsRequest,
} from "../models/action-describe-pending-maintenance-actions-request.js";
import {
  actionDescribeServerlessV2PlatformVersionsRequestSchema,
  type ActionDescribeServerlessV2PlatformVersionsRequest,
} from "../models/action-describe-serverless-v2-platform-versions-request.js";
import {
  actionFailoverDbClusterRequestSchema,
  type ActionFailoverDbClusterRequest,
} from "../models/action-failover-db-cluster-request.js";
import {
  actionFailoverGlobalClusterRequestSchema,
  type ActionFailoverGlobalClusterRequest,
} from "../models/action-failover-global-cluster-request.js";
import {
  actionModifyDbClusterSnapshotAttributeRequestSchema,
  type ActionModifyDbClusterSnapshotAttributeRequest,
} from "../models/action-modify-db-cluster-snapshot-attribute-request.js";
import {
  actionModifyDbInstanceRequestSchema,
  type ActionModifyDbInstanceRequest,
} from "../models/action-modify-db-instance-request.js";
import {
  actionRebootDbInstanceRequestSchema,
  type ActionRebootDbInstanceRequest,
} from "../models/action-reboot-db-instance-request.js";
import {
  actionRemoveFromGlobalClusterRequestSchema,
  type ActionRemoveFromGlobalClusterRequest,
} from "../models/action-remove-from-global-cluster-request.js";
import {
  actionRemoveSourceIdentifierFromSubscriptionRequestSchema,
  type ActionRemoveSourceIdentifierFromSubscriptionRequest,
} from "../models/action-remove-source-identifier-from-subscription-request.js";
import {
  actionSwitchoverGlobalClusterRequestSchema,
  type ActionSwitchoverGlobalClusterRequest,
} from "../models/action-switchover-global-cluster-request.js";
import {
  applyPendingMaintenanceActionOutputSchema,
  type ApplyPendingMaintenanceActionOutput,
} from "../models/apply-pending-maintenance-action-output.js";
import {
  clusterSnapshotCopyRequestSchema,
  type ClusterSnapshotCopyRequest,
} from "../models/cluster-snapshot-copy-request.js";
import {
  clusterSnapshotRestoreRequestSchema,
  type ClusterSnapshotRestoreRequest,
} from "../models/cluster-snapshot-restore-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  copyClusterSnapshotOutputSchema,
  type CopyClusterSnapshotOutput,
} from "../models/copy-cluster-snapshot-output.js";
import {
  getPendingMaintenanceActionOutputSchema,
  type GetPendingMaintenanceActionOutput,
} from "../models/get-pending-maintenance-action-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listClusterSnapshotsOutputSchema,
  type ListClusterSnapshotsOutput,
} from "../models/list-cluster-snapshots-output.js";
import { listClustersOutputSchema, type ListClustersOutput } from "../models/list-clusters-output.js";
import {
  listPendingMaintenanceActionsOutputSchema,
  type ListPendingMaintenanceActionsOutput,
} from "../models/list-pending-maintenance-actions-output.js";
import { pendingActionRequestSchema, type PendingActionRequest } from "../models/pending-action-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  restoreClusterFromSnapshotOutputSchema,
  type RestoreClusterFromSnapshotOutput,
} from "../models/restore-cluster-from-snapshot-output.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { startClusterOutputSchema, type StartClusterOutput } from "../models/start-cluster-output.js";
import { stopClusterOutputSchema, type StopClusterOutput } from "../models/stop-cluster-output.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Source Identifier To Subscription
   *
   * @remarks
   * Adds a source identifier to an existing event notification subscription.
   *
   * @returns Success
   *
   * @throws {@link Operations.AddSourceIdentifierToSubscriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addSourceIdentifierToSubscription(
    request: Operations.AddSourceIdentifierToSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AddSourceIdentifierToSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AddSourceIdentifierToSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionAddSourceIdentifierToSubscriptionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AddSourceIdentifierToSubscriptionError,
      },
      options,
    );
  }

  /**
   * Apply Pending Maintenance Action
   *
   * @remarks
   * Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB
   * instance).
   *
   * @returns Success
   *
   * @throws {@link Operations.ApplyPendingMaintenanceActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  applyPendingMaintenanceAction(
    request: Operations.ApplyPendingMaintenanceActionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ApplyPendingMaintenanceActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ApplyPendingMaintenanceAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionApplyPendingMaintenanceActionRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ApplyPendingMaintenanceActionError,
      },
      options,
    );
  }

  /**
   * Apply Pending Maintenance Action
   *
   * @remarks
   * The type of pending maintenance action to be applied to the resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.ApplyPendingMaintenanceAction1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  applyPendingMaintenanceAction1(
    request: Operations.ApplyPendingMaintenanceAction1Request = {},
    options?: RequestOptions,
  ): ApiPromise<ApplyPendingMaintenanceActionOutput, Operations.ApplyPendingMaintenanceAction1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/pending-action"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => pendingActionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: applyPendingMaintenanceActionOutputSchema },
        errorFactory: Operations.ApplyPendingMaintenanceAction1Error,
      },
      options,
    );
  }

  /**
   * Copy Cluster Snapshot
   *
   * @remarks
   * Copies a snapshot of an elastic cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.CopyClusterSnapshotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  copyClusterSnapshot(
    request: Operations.CopyClusterSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<CopyClusterSnapshotOutput, Operations.CopyClusterSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi(
          "/cluster-snapshot/{snapshotArn}/copy",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "snapshotArn", value: request.snapshotArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => clusterSnapshotCopyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: copyClusterSnapshotOutputSchema },
        errorFactory: Operations.CopyClusterSnapshotError,
      },
      options,
    );
  }

  /**
   * Copy DBCluster Parameter Group
   *
   * @remarks
   * Copies the specified cluster parameter group.
   *
   * @returns Success
   *
   * @throws {@link Operations.CopyDbClusterParameterGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  copyDbClusterParameterGroup(
    request: Operations.CopyDbClusterParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CopyDbClusterParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CopyDBClusterParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCopyDbClusterParameterGroupRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CopyDbClusterParameterGroupError,
      },
      options,
    );
  }

  /**
   * Copy DBCluster Snapshot
   *
   * @remarks
   * Copies a snapshot of a cluster. To copy a cluster snapshot from a shared manual cluster
   * snapshot, SourceDBClusterSnapshotIdentifier must be the Amazon Resource Name (ARN) of the
   * shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or
   * not, in the same Amazon Web Services Region. To cancel the copy operation after it is in
   * progress, delete the target cluster snapshot identified by TargetDBClusterSnapshotIdentifier
   * while that cluster snapshot is in the copying status.
   *
   * @returns Success
   *
   * @throws {@link Operations.CopyDbClusterSnapshotError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  copyDbClusterSnapshot(
    request: Operations.CopyDbClusterSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CopyDbClusterSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CopyDBClusterSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCopyDbClusterSnapshotRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CopyDbClusterSnapshotError,
      },
      options,
    );
  }

  /**
   * Delete DBInstance
   *
   * @remarks
   * Deletes a previously provisioned instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteDbInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDbInstance(
    request: Operations.DeleteDbInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteDbInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteDbInstanceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteDbInstanceError,
      },
      options,
    );
  }

  /**
   * Describe Certificates
   *
   * @remarks
   * Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for
   * this Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeCertificatesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCertificates(
    request: Operations.DescribeCertificatesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeCertificatesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeCertificatesError,
      },
      options,
    );
  }

  /**
   * Describe DBCluster Parameters
   *
   * @remarks
   * Returns the detailed parameter list for a particular cluster parameter group.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDbClusterParametersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDbClusterParameters(
    request: Operations.DescribeDbClusterParametersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeDbClusterParametersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusterParameters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeDbClusterParametersRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeDbClusterParametersError,
      },
      options,
    );
  }

  /**
   * Describe DBCluster Snapshot Attributes
   *
   * @remarks
   * Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot.
   * When you share snapshots with other Amazon Web Services accounts,
   * DescribeDBClusterSnapshotAttributes returns the restore attribute and a list of IDs for the
   * Amazon Web Services accounts that are authorized to copy or restore the manual cluster
   * snapshot. If all is included in the list of values for the restore attribute, then the manual
   * cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDbClusterSnapshotAttributesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDbClusterSnapshotAttributes(
    request: Operations.DescribeDbClusterSnapshotAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeDbClusterSnapshotAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusterSnapshotAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeDbClusterSnapshotAttributesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeDbClusterSnapshotAttributesError,
      },
      options,
    );
  }

  /**
   * Describe DBEngine Versions
   *
   * @remarks
   * Returns a list of the available engines.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDbEngineVersions(
    request: Operations.DescribeDbEngineVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBEngineVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeDbEngineVersionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Engine Default Cluster Parameters
   *
   * @remarks
   * Returns the default engine and system parameter information for the cluster database engine.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEngineDefaultClusterParameters(
    request: Operations.DescribeEngineDefaultClusterParametersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeEngineDefaultClusterParameters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeEngineDefaultClusterParametersRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Event Categories
   *
   * @remarks
   * Displays a list of categories for all event source types, or, if specified, for a specified
   * source type.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventCategories(
    request: Operations.DescribeEventCategoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeEventCategories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeEventCategoriesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Events
   *
   * @remarks
   * Returns events related to instances, security groups, snapshots, and DB parameter groups for
   * the past 14 days. You can obtain events specific to a particular DB instance, security group,
   * snapshot, or parameter group by providing the name as a parameter. By default, the events of
   * the past hour are returned.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEvents(
    request: Operations.DescribeEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeEventsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Orderable DBInstance Options
   *
   * @remarks
   * Returns a list of orderable instance options for the specified engine.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeOrderableDbInstanceOptions(
    request: Operations.DescribeOrderableDbInstanceOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeOrderableDBInstanceOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeOrderableDbInstanceOptionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Pending Maintenance Actions
   *
   * @remarks
   * Returns a list of resources (for example, instances) that have at least one pending maintenance
   * action.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribePendingMaintenanceActionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePendingMaintenanceActions(
    request: Operations.DescribePendingMaintenanceActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribePendingMaintenanceActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribePendingMaintenanceActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribePendingMaintenanceActionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribePendingMaintenanceActionsError,
      },
      options,
    );
  }

  /**
   * Describe Serverless V2Platform Versions
   *
   * @remarks
   * Describes the properties of specific platform versions for Amazon DocumentDB Serverless v2.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeServerlessV2PlatformVersions(
    request: Operations.DescribeServerlessV2PlatformVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeServerlessV2PlatformVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeServerlessV2PlatformVersionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Failover DBCluster
   *
   * @remarks
   * Forces a failover for a cluster. A failover for a cluster promotes one of the Amazon DocumentDB
   * replicas (read-only instances) in the cluster to be the primary instance (the cluster writer).
   * If the primary instance fails, Amazon DocumentDB automatically fails over to an Amazon
   * DocumentDB replica, if one exists. You can force a failover when you want to simulate a failure
   * of a primary instance for testing.
   *
   * @returns Success
   *
   * @throws {@link Operations.FailoverDbClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  failoverDbCluster(
    request: Operations.FailoverDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.FailoverDbClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=FailoverDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionFailoverDbClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.FailoverDbClusterError,
      },
      options,
    );
  }

  /**
   * Failover Global Cluster
   *
   * @remarks
   * Promotes the specified secondary DB cluster to be the primary DB cluster in the global cluster
   * when failing over a global cluster occurs. Use this operation to respond to an unplanned event,
   * such as a regional disaster in the primary region. Failing over can result in a loss of write
   * transaction data that wasn't replicated to the chosen secondary before the failover event
   * occurred. However, the recovery process that promotes a DB instance on the chosen seconday DB
   * cluster to be the primary writer DB instance guarantees that the data is in a transactionally
   * consistent state.
   *
   * @returns Success
   *
   * @throws {@link Operations.FailoverGlobalClusterError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  failoverGlobalCluster(
    request: Operations.FailoverGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.FailoverGlobalClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=FailoverGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionFailoverGlobalClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.FailoverGlobalClusterError,
      },
      options,
    );
  }

  /**
   * Get Pending Maintenance Action
   *
   * @remarks
   * Retrieves all maintenance actions that are pending.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPendingMaintenanceActionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPendingMaintenanceAction(
    request: Operations.GetPendingMaintenanceActionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPendingMaintenanceActionOutput, Operations.GetPendingMaintenanceActionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi(
          "/pending-action/{resourceArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPendingMaintenanceActionOutputSchema },
        errorFactory: Operations.GetPendingMaintenanceActionError,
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
   * @throws {@link Operations.ListClusterSnapshots2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listClusterSnapshots2(
    request: Operations.ListClusterSnapshots2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListClusterSnapshotsOutput, Operations.ListClusterSnapshots2Error> {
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
        errorFactory: Operations.ListClusterSnapshots2Error,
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
   * @throws {@link Operations.ListClusters2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listClusters2(
    request: Operations.ListClusters2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListClustersOutput, Operations.ListClusters2Error> {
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
        errorFactory: Operations.ListClusters2Error,
      },
      options,
    );
  }

  /**
   * List Pending Maintenance Actions
   *
   * @remarks
   * Retrieves a list of all maintenance actions that are pending.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPendingMaintenanceActionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPendingMaintenanceActions(
    request: Operations.ListPendingMaintenanceActionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPendingMaintenanceActionsOutput, Operations.ListPendingMaintenanceActionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi("/pending-actions"),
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
        success: { kind: "json", schema: listPendingMaintenanceActionsOutputSchema },
        errorFactory: Operations.ListPendingMaintenanceActionsError,
      },
      options,
    );
  }

  /**
   * Modify DBCluster Snapshot Attribute
   *
   * @remarks
   * Adds an attribute and values to, or removes an attribute and values from, a manual cluster
   * snapshot. To share a manual cluster snapshot with other Amazon Web Services accounts, specify
   * restore as the AttributeName, and use the ValuesToAdd parameter to add a list of IDs of the
   * Amazon Web Services accounts that are authorized to restore the manual cluster snapshot. Use
   * the value all to make the manual cluster snapshot public, which means that it can be copied or
   * restored by all Amazon Web Services accounts. Do not add the all value for any manual cluster
   * snapshots that contain private information that you don't want available to all Amazon Web
   * Services accounts. If a manual cluster snapshot is encrypted, it can be shared, but only by
   * specifying a list of authorized Amazon Web Services account IDs for the ValuesToAdd parameter.
   * You can't use all as a value for that parameter in this case.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyDbClusterSnapshotAttributeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  modifyDbClusterSnapshotAttribute(
    request: Operations.ModifyDbClusterSnapshotAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyDbClusterSnapshotAttributeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDBClusterSnapshotAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyDbClusterSnapshotAttributeRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ModifyDbClusterSnapshotAttributeError,
      },
      options,
    );
  }

  /**
   * Modify DBInstance
   *
   * @remarks
   * Modifies settings for an instance. You can change one or more database configuration parameters
   * by specifying these parameters and the new values in the request.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyDbInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  modifyDbInstance(
    request: Operations.ModifyDbInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyDbInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDBInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyDbInstanceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ModifyDbInstanceError,
      },
      options,
    );
  }

  /**
   * Reboot DBInstance
   *
   * @remarks
   * You might need to reboot your instance, usually for maintenance reasons. For example, if you
   * make certain changes, or if you change the cluster parameter group that is associated with the
   * instance, you must reboot the instance for the changes to take effect. Rebooting an instance
   * restarts the database engine service. Rebooting an instance results in a momentary outage,
   * during which the instance status is set to rebooting.
   *
   * @returns Success
   *
   * @throws {@link Operations.RebootDbInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rebootDbInstance(
    request: Operations.RebootDbInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RebootDbInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RebootDBInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRebootDbInstanceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RebootDbInstanceError,
      },
      options,
    );
  }

  /**
   * Remove From Global Cluster
   *
   * @remarks
   * Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a
   * standalone cluster with read-write capability instead of being read-only and receiving data
   * from a primary in a different region. This action only applies to Amazon DocumentDB clusters.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveFromGlobalClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeFromGlobalCluster(
    request: Operations.RemoveFromGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RemoveFromGlobalClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveFromGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRemoveFromGlobalClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RemoveFromGlobalClusterError,
      },
      options,
    );
  }

  /**
   * Remove Source Identifier From Subscription
   *
   * @remarks
   * Removes a source identifier from an existing Amazon DocumentDB event notification subscription.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveSourceIdentifierFromSubscriptionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeSourceIdentifierFromSubscription(
    request: Operations.RemoveSourceIdentifierFromSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RemoveSourceIdentifierFromSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveSourceIdentifierFromSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionRemoveSourceIdentifierFromSubscriptionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RemoveSourceIdentifierFromSubscriptionError,
      },
      options,
    );
  }

  /**
   * Restore Cluster From Snapshot
   *
   * @remarks
   * Restores an elastic cluster from a snapshot.
   *
   * @returns Success
   *
   * @throws {@link Operations.RestoreClusterFromSnapshotError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  restoreClusterFromSnapshot(
    request: Operations.RestoreClusterFromSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<RestoreClusterFromSnapshotOutput, Operations.RestoreClusterFromSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi(
          "/cluster-snapshot/{snapshotArn}/restore",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "snapshotArn", value: request.snapshotArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => clusterSnapshotRestoreRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: restoreClusterFromSnapshotOutputSchema },
        errorFactory: Operations.RestoreClusterFromSnapshotError,
      },
      options,
    );
  }

  /**
   * Start Cluster
   *
   * @remarks
   * Restarts the stopped elastic cluster that is specified by clusterARN.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartClusterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startCluster(
    request: Operations.StartClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<StartClusterOutput, Operations.StartClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi(
          "/cluster/{clusterArn}/start",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clusterArn", value: request.clusterArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startClusterOutputSchema },
        errorFactory: Operations.StartClusterError,
      },
      options,
    );
  }

  /**
   * Stop Cluster
   *
   * @remarks
   * Stops the running elastic cluster that is specified by clusterArn. The elastic cluster must be
   * in the available state.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopClusterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopCluster(
    request: Operations.StopClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<StopClusterOutput, Operations.StopClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi(
          "/cluster/{clusterArn}/stop",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clusterArn", value: request.clusterArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopClusterOutputSchema },
        errorFactory: Operations.StopClusterError,
      },
      options,
    );
  }

  /**
   * Switchover Global Cluster
   *
   * @remarks
   * Switches over the specified secondary Amazon DocumentDB cluster to be the new primary Amazon
   * DocumentDB cluster in the global database cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.SwitchoverGlobalClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDocumentdbError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  switchoverGlobalCluster(
    request: Operations.SwitchoverGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SwitchoverGlobalClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SwitchoverGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSwitchoverGlobalClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SwitchoverGlobalClusterError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AddSourceIdentifierToSubscriptionRequest = {
    body2: ActionAddSourceIdentifierToSubscriptionRequest;
  };

  export class AddSourceIdentifierToSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddSourceIdentifierToSubscriptionError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ApplyPendingMaintenanceActionRequest = {
    body2: ActionApplyPendingMaintenanceActionRequest;
  };

  export class ApplyPendingMaintenanceActionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ApplyPendingMaintenanceActionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ApplyPendingMaintenanceAction1Request = {
    body?: PendingActionRequest;
  };

  export class ApplyPendingMaintenanceAction1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ApplyPendingMaintenanceAction1Error> = [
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

  export type CopyClusterSnapshotRequest = {
    /** The Amazon Resource Name (ARN) identifier of the elastic cluster snapshot. */
    snapshotArn: string;
    body?: ClusterSnapshotCopyRequest;
  };

  export class CopyClusterSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CopyClusterSnapshotError> = [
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

  export type CopyDbClusterParameterGroupRequest = {
    body2: ActionCopyDbClusterParameterGroupRequest;
  };

  export class CopyDbClusterParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CopyDbClusterParameterGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type CopyDbClusterSnapshotRequest = {
    body2: ActionCopyDbClusterSnapshotRequest;
  };

  export class CopyDbClusterSnapshotError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CopyDbClusterSnapshotError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDbInstanceRequest = {
    body2: ActionDeleteDbInstanceRequest;
  };

  export class DeleteDbInstanceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDbInstanceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeCertificatesRequest = {
    body2: ActionDescribeCertificatesRequest;
  };

  export class DescribeCertificatesError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCertificatesError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbClusterParametersRequest = {
    body2: ActionDescribeDbClusterParametersRequest;
  };

  export class DescribeDbClusterParametersError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbClusterParametersError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbClusterSnapshotAttributesRequest = {
    body2: ActionDescribeDbClusterSnapshotAttributesRequest;
  };

  export class DescribeDbClusterSnapshotAttributesError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbClusterSnapshotAttributesError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbEngineVersionsRequest = {
    body2: ActionDescribeDbEngineVersionsRequest;
  };

  export type DescribeEngineDefaultClusterParametersRequest = {
    body2: ActionDescribeEngineDefaultClusterParametersRequest;
  };

  export type DescribeEventCategoriesRequest = {
    body2: ActionDescribeEventCategoriesRequest;
  };

  export type DescribeEventsRequest = {
    body2: ActionDescribeEventsRequest;
  };

  export type DescribeOrderableDbInstanceOptionsRequest = {
    body2: ActionDescribeOrderableDbInstanceOptionsRequest;
  };

  export type DescribePendingMaintenanceActionsRequest = {
    body2: ActionDescribePendingMaintenanceActionsRequest;
  };

  export class DescribePendingMaintenanceActionsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePendingMaintenanceActionsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeServerlessV2PlatformVersionsRequest = {
    body2: ActionDescribeServerlessV2PlatformVersionsRequest;
  };

  export type FailoverDbClusterRequest = {
    body2: ActionFailoverDbClusterRequest;
  };

  export class FailoverDbClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<FailoverDbClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type FailoverGlobalClusterRequest = {
    body2: ActionFailoverGlobalClusterRequest;
  };

  export class FailoverGlobalClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<FailoverGlobalClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPendingMaintenanceActionRequest = {
    /** Retrieves pending maintenance actions for a specific Amazon Resource Name (ARN). */
    resourceArn: string;
  };

  export class GetPendingMaintenanceActionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPendingMaintenanceActionError> = [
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

  export type ListClusterSnapshots2Request = {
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

  export class ListClusterSnapshots2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListClusterSnapshots2Error> = [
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

  export type ListClusters2Request = {
    /**
     * A pagination token provided by a previous request. If this parameter is specified, the
     * response includes only records beyond this token, up to the value specified by max-results.
     * If there is no more data in the responce, the nextToken will not be returned.
     */
    nextToken?: string;
    /** The maximum number of elastic cluster snapshot results to receive in the response. */
    maxResults?: number;
  };

  export class ListClusters2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListClusters2Error> = [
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

  export type ListPendingMaintenanceActionsRequest = {
    /**
     * An optional pagination token provided by a previous request. If this parameter is specified,
     * the response includes only records beyond the marker, up to the value specified by
     * maxResults.
     */
    nextToken?: string;
    /**
     * The maximum number of results to include in the response. If more records exist than the
     * specified maxResults value, a pagination token (marker) is included in the response so that
     * the remaining results can be retrieved.
     */
    maxResults?: number;
  };

  export class ListPendingMaintenanceActionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPendingMaintenanceActionsError> = [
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

  export type ModifyDbClusterSnapshotAttributeRequest = {
    body2: ActionModifyDbClusterSnapshotAttributeRequest;
  };

  export class ModifyDbClusterSnapshotAttributeError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDbClusterSnapshotAttributeError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyDbInstanceRequest = {
    body2: ActionModifyDbInstanceRequest;
  };

  export class ModifyDbInstanceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDbInstanceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RebootDbInstanceRequest = {
    body2: ActionRebootDbInstanceRequest;
  };

  export class RebootDbInstanceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RebootDbInstanceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveFromGlobalClusterRequest = {
    body2: ActionRemoveFromGlobalClusterRequest;
  };

  export class RemoveFromGlobalClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFromGlobalClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveSourceIdentifierFromSubscriptionRequest = {
    body2: ActionRemoveSourceIdentifierFromSubscriptionRequest;
  };

  export class RemoveSourceIdentifierFromSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveSourceIdentifierFromSubscriptionError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RestoreClusterFromSnapshotRequest = {
    /** The ARN identifier of the elastic cluster snapshot. */
    snapshotArn: string;
    body?: ClusterSnapshotRestoreRequest;
  };

  export class RestoreClusterFromSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreClusterFromSnapshotError> = [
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

  export type StartClusterRequest = {
    /** The ARN identifier of the elastic cluster. */
    clusterArn: string;
  };

  export class StartClusterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartClusterError> = [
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

  export type StopClusterRequest = {
    /** The ARN identifier of the elastic cluster. */
    clusterArn: string;
  };

  export class StopClusterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopClusterError> = [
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

  export type SwitchoverGlobalClusterRequest = {
    body2: ActionSwitchoverGlobalClusterRequest;
  };

  export class SwitchoverGlobalClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SwitchoverGlobalClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
