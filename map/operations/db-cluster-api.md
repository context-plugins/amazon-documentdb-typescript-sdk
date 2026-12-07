<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbClusterApi — operations

Accessor: `client.dbClusterApi` · Source: `src/resources/db-cluster-api.ts` · 8 operations · Request and error types: namespace `DbClusterApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbCluster2

- **Signature**: `createDbCluster2(request: DbClusterApi.CreateDbCluster2Request, options?: RequestOptions): ApiPromise<undefined, DbClusterApi.CreateDbCluster2Error>`
- **Wire**: `POST /?Action=CreateDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterApi.CreateDbCluster2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterApi.CreateDbCluster2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDbClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDbClusterRequest` | `actionCreateDbClusterRequestSchema` | `src/models/action-create-db-cluster-request.ts` |

### deleteDbCluster2

- **Signature**: `deleteDbCluster2(request: DbClusterApi.DeleteDbCluster2Request, options?: RequestOptions): ApiPromise<undefined, DbClusterApi.DeleteDbCluster2Error>`
- **Wire**: `POST /?Action=DeleteDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterApi.DeleteDbCluster2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterApi.DeleteDbCluster2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteDbClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteDbClusterRequest` | `actionDeleteDbClusterRequestSchema` | `src/models/action-delete-db-cluster-request.ts` |

### describeDbClusters2

- **Signature**: `describeDbClusters2(request: DbClusterApi.DescribeDbClusters2Request, options?: RequestOptions): ApiPromise<undefined, DbClusterApi.DescribeDbClusters2Error>`
- **Wire**: `POST /?Action=DescribeDBClusters`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterApi.DescribeDbClusters2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterApi.DescribeDbClusters2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbClustersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbClustersRequest` | `actionDescribeDbClustersRequestSchema` | `src/models/action-describe-db-clusters-request.ts` |

### modifyDbCluster

- **Signature**: `modifyDbCluster(request: DbClusterApi.ModifyDbClusterRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterApi.ModifyDbClusterError>`
- **Wire**: `POST /?Action=ModifyDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterApi.ModifyDbClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterApi.ModifyDbClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyDbClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyDbClusterRequest` | `actionModifyDbClusterRequestSchema` | `src/models/action-modify-db-cluster-request.ts` |

### restoreDbClusterFromSnapshot

- **Signature**: `restoreDbClusterFromSnapshot(request: DbClusterApi.RestoreDbClusterFromSnapshotRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterApi.RestoreDbClusterFromSnapshotError>`
- **Wire**: `POST /?Action=RestoreDBClusterFromSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterApi.RestoreDbClusterFromSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterApi.RestoreDbClusterFromSnapshotRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRestoreDbClusterFromSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRestoreDbClusterFromSnapshotRequest` | `actionRestoreDbClusterFromSnapshotRequestSchema` | `src/models/action-restore-db-cluster-from-snapshot-request.ts` |

### restoreDbClusterToPointInTime

- **Signature**: `restoreDbClusterToPointInTime(request: DbClusterApi.RestoreDbClusterToPointInTimeRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterApi.RestoreDbClusterToPointInTimeError>`
- **Wire**: `POST /?Action=RestoreDBClusterToPointInTime`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterApi.RestoreDbClusterToPointInTimeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterApi.RestoreDbClusterToPointInTimeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRestoreDbClusterToPointInTimeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRestoreDbClusterToPointInTimeRequest` | `actionRestoreDbClusterToPointInTimeRequestSchema` | `src/models/action-restore-db-cluster-to-point-in-time-request.ts` |

### startDbCluster

- **Signature**: `startDbCluster(request: DbClusterApi.StartDbClusterRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterApi.StartDbClusterError>`
- **Wire**: `POST /?Action=StartDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterApi.StartDbClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterApi.StartDbClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStartDbClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStartDbClusterRequest` | `actionStartDbClusterRequestSchema` | `src/models/action-start-db-cluster-request.ts` |

### stopDbCluster

- **Signature**: `stopDbCluster(request: DbClusterApi.StopDbClusterRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterApi.StopDbClusterError>`
- **Wire**: `POST /?Action=StopDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterApi.StopDbClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterApi.StopDbClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStopDbClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStopDbClusterRequest` | `actionStopDbClusterRequestSchema` | `src/models/action-stop-db-cluster-request.ts` |

