<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 32 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addSourceIdentifierToSubscription

- **Signature**: `addSourceIdentifierToSubscription(request: Operations.AddSourceIdentifierToSubscriptionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.AddSourceIdentifierToSubscriptionError>`
- **Wire**: `POST /?Action=AddSourceIdentifierToSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.AddSourceIdentifierToSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AddSourceIdentifierToSubscriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddSourceIdentifierToSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddSourceIdentifierToSubscriptionRequest` | `actionAddSourceIdentifierToSubscriptionRequestSchema` | `src/models/action-add-source-identifier-to-subscription-request.ts` |

### applyPendingMaintenanceAction

- **Signature**: `applyPendingMaintenanceAction(request: Operations.ApplyPendingMaintenanceActionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ApplyPendingMaintenanceActionError>`
- **Wire**: `POST /?Action=ApplyPendingMaintenanceAction`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.ApplyPendingMaintenanceActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ApplyPendingMaintenanceActionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionApplyPendingMaintenanceActionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionApplyPendingMaintenanceActionRequest` | `actionApplyPendingMaintenanceActionRequestSchema` | `src/models/action-apply-pending-maintenance-action-request.ts` |

### applyPendingMaintenanceAction1

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `applyPendingMaintenanceAction1(request?: Operations.ApplyPendingMaintenanceAction1Request, options?: RequestOptions): ApiPromise<ApplyPendingMaintenanceActionOutput, Operations.ApplyPendingMaintenanceAction1Error>`
- **Wire**: `POST /pending-action`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApplyPendingMaintenanceActionOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.ApplyPendingMaintenanceAction1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ApplyPendingMaintenanceAction1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PendingActionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PendingActionRequest` | `pendingActionRequestSchema` | `src/models/pending-action-request.ts` |
| `ApplyPendingMaintenanceActionOutput` | `applyPendingMaintenanceActionOutputSchema` | `src/models/apply-pending-maintenance-action-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### copyClusterSnapshot

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `copyClusterSnapshot(request: Operations.CopyClusterSnapshotRequest, options?: RequestOptions): ApiPromise<CopyClusterSnapshotOutput, Operations.CopyClusterSnapshotError>`
- **Wire**: `POST /cluster-snapshot/{snapshotArn}/copy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CopyClusterSnapshotOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.CopyClusterSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CopyClusterSnapshotRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `snapshotArn` | `path` | `string` | yes |
| `body` | `body` | `ClusterSnapshotCopyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClusterSnapshotCopyRequest` | `clusterSnapshotCopyRequestSchema` | `src/models/cluster-snapshot-copy-request.ts` |
| `CopyClusterSnapshotOutput` | `copyClusterSnapshotOutputSchema` | `src/models/copy-cluster-snapshot-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### copyDbClusterParameterGroup

- **Signature**: `copyDbClusterParameterGroup(request: Operations.CopyDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CopyDbClusterParameterGroupError>`
- **Wire**: `POST /?Action=CopyDBClusterParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.CopyDbClusterParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CopyDbClusterParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCopyDbClusterParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCopyDbClusterParameterGroupRequest` | `actionCopyDbClusterParameterGroupRequestSchema` | `src/models/action-copy-db-cluster-parameter-group-request.ts` |

### copyDbClusterSnapshot

- **Signature**: `copyDbClusterSnapshot(request: Operations.CopyDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CopyDbClusterSnapshotError>`
- **Wire**: `POST /?Action=CopyDBClusterSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.CopyDbClusterSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CopyDbClusterSnapshotRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCopyDbClusterSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCopyDbClusterSnapshotRequest` | `actionCopyDbClusterSnapshotRequestSchema` | `src/models/action-copy-db-cluster-snapshot-request.ts` |

### deleteDbInstance

- **Signature**: `deleteDbInstance(request: Operations.DeleteDbInstanceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteDbInstanceError>`
- **Wire**: `POST /?Action=DeleteDBInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.DeleteDbInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteDbInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteDbInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteDbInstanceRequest` | `actionDeleteDbInstanceRequestSchema` | `src/models/action-delete-db-instance-request.ts` |

### describeCertificates

- **Signature**: `describeCertificates(request: Operations.DescribeCertificatesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeCertificatesError>`
- **Wire**: `POST /?Action=DescribeCertificates`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.DescribeCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeCertificatesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCertificatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCertificatesRequest` | `actionDescribeCertificatesRequestSchema` | `src/models/action-describe-certificates-request.ts` |

### describeDbClusterParameters

- **Signature**: `describeDbClusterParameters(request: Operations.DescribeDbClusterParametersRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeDbClusterParametersError>`
- **Wire**: `POST /?Action=DescribeDBClusterParameters`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.DescribeDbClusterParametersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDbClusterParametersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbClusterParametersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbClusterParametersRequest` | `actionDescribeDbClusterParametersRequestSchema` | `src/models/action-describe-db-cluster-parameters-request.ts` |

### describeDbClusterSnapshotAttributes

- **Signature**: `describeDbClusterSnapshotAttributes(request: Operations.DescribeDbClusterSnapshotAttributesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeDbClusterSnapshotAttributesError>`
- **Wire**: `POST /?Action=DescribeDBClusterSnapshotAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.DescribeDbClusterSnapshotAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDbClusterSnapshotAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbClusterSnapshotAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbClusterSnapshotAttributesRequest` | `actionDescribeDbClusterSnapshotAttributesRequestSchema` | `src/models/action-describe-db-cluster-snapshot-attributes-request.ts` |

### describeDbEngineVersions

- **Signature**: `describeDbEngineVersions(request: Operations.DescribeDbEngineVersionsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeDBEngineVersions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeDbEngineVersionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbEngineVersionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbEngineVersionsRequest` | `actionDescribeDbEngineVersionsRequestSchema` | `src/models/action-describe-db-engine-versions-request.ts` |

### describeEngineDefaultClusterParameters

- **Signature**: `describeEngineDefaultClusterParameters(request: Operations.DescribeEngineDefaultClusterParametersRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeEngineDefaultClusterParameters`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeEngineDefaultClusterParametersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeEngineDefaultClusterParametersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeEngineDefaultClusterParametersRequest` | `actionDescribeEngineDefaultClusterParametersRequestSchema` | `src/models/action-describe-engine-default-cluster-parameters-request.ts` |

### describeEventCategories

- **Signature**: `describeEventCategories(request: Operations.DescribeEventCategoriesRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeEventCategories`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeEventCategoriesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeEventCategoriesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeEventCategoriesRequest` | `actionDescribeEventCategoriesRequestSchema` | `src/models/action-describe-event-categories-request.ts` |

### describeEvents

- **Signature**: `describeEvents(request: Operations.DescribeEventsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeEvents`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeEventsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeEventsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeEventsRequest` | `actionDescribeEventsRequestSchema` | `src/models/action-describe-events-request.ts` |

### describeOrderableDbInstanceOptions

- **Signature**: `describeOrderableDbInstanceOptions(request: Operations.DescribeOrderableDbInstanceOptionsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeOrderableDBInstanceOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeOrderableDbInstanceOptionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeOrderableDbInstanceOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeOrderableDbInstanceOptionsRequest` | `actionDescribeOrderableDbInstanceOptionsRequestSchema` | `src/models/action-describe-orderable-db-instance-options-request.ts` |

### describePendingMaintenanceActions

- **Signature**: `describePendingMaintenanceActions(request: Operations.DescribePendingMaintenanceActionsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribePendingMaintenanceActionsError>`
- **Wire**: `POST /?Action=DescribePendingMaintenanceActions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.DescribePendingMaintenanceActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribePendingMaintenanceActionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribePendingMaintenanceActionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribePendingMaintenanceActionsRequest` | `actionDescribePendingMaintenanceActionsRequestSchema` | `src/models/action-describe-pending-maintenance-actions-request.ts` |

### describeServerlessV2PlatformVersions

- **Signature**: `describeServerlessV2PlatformVersions(request: Operations.DescribeServerlessV2PlatformVersionsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeServerlessV2PlatformVersions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeServerlessV2PlatformVersionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeServerlessV2PlatformVersionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeServerlessV2PlatformVersionsRequest` | `actionDescribeServerlessV2PlatformVersionsRequestSchema` | `src/models/action-describe-serverless-v2-platform-versions-request.ts` |

### failoverDbCluster

- **Signature**: `failoverDbCluster(request: Operations.FailoverDbClusterRequest, options?: RequestOptions): ApiPromise<undefined, Operations.FailoverDbClusterError>`
- **Wire**: `POST /?Action=FailoverDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.FailoverDbClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.FailoverDbClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionFailoverDbClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionFailoverDbClusterRequest` | `actionFailoverDbClusterRequestSchema` | `src/models/action-failover-db-cluster-request.ts` |

### failoverGlobalCluster

- **Signature**: `failoverGlobalCluster(request: Operations.FailoverGlobalClusterRequest, options?: RequestOptions): ApiPromise<undefined, Operations.FailoverGlobalClusterError>`
- **Wire**: `POST /?Action=FailoverGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.FailoverGlobalClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.FailoverGlobalClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionFailoverGlobalClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionFailoverGlobalClusterRequest` | `actionFailoverGlobalClusterRequestSchema` | `src/models/action-failover-global-cluster-request.ts` |

### getPendingMaintenanceAction

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPendingMaintenanceAction(request: Operations.GetPendingMaintenanceActionRequest, options?: RequestOptions): ApiPromise<GetPendingMaintenanceActionOutput, Operations.GetPendingMaintenanceActionError>`
- **Wire**: `GET /pending-action/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPendingMaintenanceActionOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.GetPendingMaintenanceActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPendingMaintenanceActionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPendingMaintenanceActionOutput` | `getPendingMaintenanceActionOutputSchema` | `src/models/get-pending-maintenance-action-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listClusterSnapshots2

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listClusterSnapshots2(request?: Operations.ListClusterSnapshots2Request, options?: RequestOptions): ApiPromise<ListClusterSnapshotsOutput, Operations.ListClusterSnapshots2Error>`
- **Wire**: `GET /cluster-snapshots`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListClusterSnapshotsOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.ListClusterSnapshots2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListClusterSnapshots2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clusterArn` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `snapshotType` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListClusterSnapshotsOutput` | `listClusterSnapshotsOutputSchema` | `src/models/list-cluster-snapshots-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listClusters2

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listClusters2(request?: Operations.ListClusters2Request, options?: RequestOptions): ApiPromise<ListClustersOutput, Operations.ListClusters2Error>`
- **Wire**: `GET /clusters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListClustersOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.ListClusters2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListClusters2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListClustersOutput` | `listClustersOutputSchema` | `src/models/list-clusters-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPendingMaintenanceActions

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPendingMaintenanceActions(request?: Operations.ListPendingMaintenanceActionsRequest, options?: RequestOptions): ApiPromise<ListPendingMaintenanceActionsOutput, Operations.ListPendingMaintenanceActionsError>`
- **Wire**: `GET /pending-actions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPendingMaintenanceActionsOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.ListPendingMaintenanceActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPendingMaintenanceActionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPendingMaintenanceActionsOutput` | `listPendingMaintenanceActionsOutputSchema` | `src/models/list-pending-maintenance-actions-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### modifyDbClusterSnapshotAttribute

- **Signature**: `modifyDbClusterSnapshotAttribute(request: Operations.ModifyDbClusterSnapshotAttributeRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyDbClusterSnapshotAttributeError>`
- **Wire**: `POST /?Action=ModifyDBClusterSnapshotAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.ModifyDbClusterSnapshotAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyDbClusterSnapshotAttributeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyDbClusterSnapshotAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyDbClusterSnapshotAttributeRequest` | `actionModifyDbClusterSnapshotAttributeRequestSchema` | `src/models/action-modify-db-cluster-snapshot-attribute-request.ts` |

### modifyDbInstance

- **Signature**: `modifyDbInstance(request: Operations.ModifyDbInstanceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyDbInstanceError>`
- **Wire**: `POST /?Action=ModifyDBInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.ModifyDbInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyDbInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyDbInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyDbInstanceRequest` | `actionModifyDbInstanceRequestSchema` | `src/models/action-modify-db-instance-request.ts` |

### rebootDbInstance

- **Signature**: `rebootDbInstance(request: Operations.RebootDbInstanceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RebootDbInstanceError>`
- **Wire**: `POST /?Action=RebootDBInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.RebootDbInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RebootDbInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRebootDbInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRebootDbInstanceRequest` | `actionRebootDbInstanceRequestSchema` | `src/models/action-reboot-db-instance-request.ts` |

### removeFromGlobalCluster

- **Signature**: `removeFromGlobalCluster(request: Operations.RemoveFromGlobalClusterRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RemoveFromGlobalClusterError>`
- **Wire**: `POST /?Action=RemoveFromGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.RemoveFromGlobalClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveFromGlobalClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveFromGlobalClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveFromGlobalClusterRequest` | `actionRemoveFromGlobalClusterRequestSchema` | `src/models/action-remove-from-global-cluster-request.ts` |

### removeSourceIdentifierFromSubscription

- **Signature**: `removeSourceIdentifierFromSubscription(request: Operations.RemoveSourceIdentifierFromSubscriptionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RemoveSourceIdentifierFromSubscriptionError>`
- **Wire**: `POST /?Action=RemoveSourceIdentifierFromSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.RemoveSourceIdentifierFromSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveSourceIdentifierFromSubscriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveSourceIdentifierFromSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveSourceIdentifierFromSubscriptionRequest` | `actionRemoveSourceIdentifierFromSubscriptionRequestSchema` | `src/models/action-remove-source-identifier-from-subscription-request.ts` |

### restoreClusterFromSnapshot

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `restoreClusterFromSnapshot(request: Operations.RestoreClusterFromSnapshotRequest, options?: RequestOptions): ApiPromise<RestoreClusterFromSnapshotOutput, Operations.RestoreClusterFromSnapshotError>`
- **Wire**: `POST /cluster-snapshot/{snapshotArn}/restore`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RestoreClusterFromSnapshotOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.RestoreClusterFromSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RestoreClusterFromSnapshotRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `snapshotArn` | `path` | `string` | yes |
| `body` | `body` | `ClusterSnapshotRestoreRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClusterSnapshotRestoreRequest` | `clusterSnapshotRestoreRequestSchema` | `src/models/cluster-snapshot-restore-request.ts` |
| `RestoreClusterFromSnapshotOutput` | `restoreClusterFromSnapshotOutputSchema` | `src/models/restore-cluster-from-snapshot-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startCluster

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startCluster(request: Operations.StartClusterRequest, options?: RequestOptions): ApiPromise<StartClusterOutput, Operations.StartClusterError>`
- **Wire**: `POST /cluster/{clusterArn}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartClusterOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.StartClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clusterArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartClusterOutput` | `startClusterOutputSchema` | `src/models/start-cluster-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopCluster

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopCluster(request: Operations.StopClusterRequest, options?: RequestOptions): ApiPromise<StopClusterOutput, Operations.StopClusterError>`
- **Wire**: `POST /cluster/{clusterArn}/stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopClusterOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.StopClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clusterArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopClusterOutput` | `stopClusterOutputSchema` | `src/models/stop-cluster-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### switchoverGlobalCluster

- **Signature**: `switchoverGlobalCluster(request: Operations.SwitchoverGlobalClusterRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SwitchoverGlobalClusterError>`
- **Wire**: `POST /?Action=SwitchoverGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `Operations.SwitchoverGlobalClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SwitchoverGlobalClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSwitchoverGlobalClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSwitchoverGlobalClusterRequest` | `actionSwitchoverGlobalClusterRequestSchema` | `src/models/action-switchover-global-cluster-request.ts` |

