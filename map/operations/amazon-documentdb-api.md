<!-- Generated file — do not edit; regenerated with the SDK. -->

# AmazonDocumentdbApi — operations

Accessor: `client.amazonDocumentdbApi` · Source: `src/resources/amazon-documentdb-api.ts` · 5 operations · Request and error types: namespace `AmazonDocumentdbApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbCluster

- **Signature**: `createDbCluster(request: AmazonDocumentdbApi.CreateDbClusterRequest, options?: RequestOptions): ApiPromise<undefined, AmazonDocumentdbApi.CreateDbClusterError>`
- **Wire**: `POST /?Action=CreateDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `AmazonDocumentdbApi.CreateDbClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonDocumentdbApi.CreateDbClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDbClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDbClusterRequest` | `actionCreateDbClusterRequestSchema` | `src/models/action-create-db-cluster-request.ts` |

### createDbInstance

- **Signature**: `createDbInstance(request: AmazonDocumentdbApi.CreateDbInstanceRequest, options?: RequestOptions): ApiPromise<undefined, AmazonDocumentdbApi.CreateDbInstanceError>`
- **Wire**: `POST /?Action=CreateDBInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `AmazonDocumentdbApi.CreateDbInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonDocumentdbApi.CreateDbInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDbInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDbInstanceRequest` | `actionCreateDbInstanceRequestSchema` | `src/models/action-create-db-instance-request.ts` |

### deleteDbCluster

- **Signature**: `deleteDbCluster(request: AmazonDocumentdbApi.DeleteDbClusterRequest, options?: RequestOptions): ApiPromise<undefined, AmazonDocumentdbApi.DeleteDbClusterError>`
- **Wire**: `POST /?Action=DeleteDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `AmazonDocumentdbApi.DeleteDbClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonDocumentdbApi.DeleteDbClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteDbClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteDbClusterRequest` | `actionDeleteDbClusterRequestSchema` | `src/models/action-delete-db-cluster-request.ts` |

### describeDbClusters

- **Signature**: `describeDbClusters(request: AmazonDocumentdbApi.DescribeDbClustersRequest, options?: RequestOptions): ApiPromise<undefined, AmazonDocumentdbApi.DescribeDbClustersError>`
- **Wire**: `POST /?Action=DescribeDBClusters`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `AmazonDocumentdbApi.DescribeDbClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonDocumentdbApi.DescribeDbClustersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbClustersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbClustersRequest` | `actionDescribeDbClustersRequestSchema` | `src/models/action-describe-db-clusters-request.ts` |

### describeDbInstances

- **Signature**: `describeDbInstances(request: AmazonDocumentdbApi.DescribeDbInstancesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonDocumentdbApi.DescribeDbInstancesError>`
- **Wire**: `POST /?Action=DescribeDBInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `AmazonDocumentdbApi.DescribeDbInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonDocumentdbApi.DescribeDbInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbInstancesRequest` | `actionDescribeDbInstancesRequestSchema` | `src/models/action-describe-db-instances-request.ts` |

