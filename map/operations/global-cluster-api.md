<!-- Generated file — do not edit; regenerated with the SDK. -->

# GlobalClusterApi — operations

Accessor: `client.globalClusterApi` · Source: `src/resources/global-cluster-api.ts` · 4 operations · Request and error types: namespace `GlobalClusterApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGlobalCluster

- **Signature**: `createGlobalCluster(request: GlobalClusterApi.CreateGlobalClusterRequest, options?: RequestOptions): ApiPromise<undefined, GlobalClusterApi.CreateGlobalClusterError>`
- **Wire**: `POST /?Action=CreateGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `GlobalClusterApi.CreateGlobalClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalClusterApi.CreateGlobalClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateGlobalClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateGlobalClusterRequest` | `actionCreateGlobalClusterRequestSchema` | `src/models/action-create-global-cluster-request.ts` |

### deleteGlobalCluster

- **Signature**: `deleteGlobalCluster(request: GlobalClusterApi.DeleteGlobalClusterRequest, options?: RequestOptions): ApiPromise<undefined, GlobalClusterApi.DeleteGlobalClusterError>`
- **Wire**: `POST /?Action=DeleteGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `GlobalClusterApi.DeleteGlobalClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalClusterApi.DeleteGlobalClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteGlobalClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteGlobalClusterRequest` | `actionDeleteGlobalClusterRequestSchema` | `src/models/action-delete-global-cluster-request.ts` |

### describeGlobalClusters

- **Signature**: `describeGlobalClusters(request: GlobalClusterApi.DescribeGlobalClustersRequest, options?: RequestOptions): ApiPromise<undefined, GlobalClusterApi.DescribeGlobalClustersError>`
- **Wire**: `POST /?Action=DescribeGlobalClusters`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `GlobalClusterApi.DescribeGlobalClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalClusterApi.DescribeGlobalClustersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeGlobalClustersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeGlobalClustersRequest` | `actionDescribeGlobalClustersRequestSchema` | `src/models/action-describe-global-clusters-request.ts` |

### modifyGlobalCluster

- **Signature**: `modifyGlobalCluster(request: GlobalClusterApi.ModifyGlobalClusterRequest, options?: RequestOptions): ApiPromise<undefined, GlobalClusterApi.ModifyGlobalClusterError>`
- **Wire**: `POST /?Action=ModifyGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `GlobalClusterApi.ModifyGlobalClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalClusterApi.ModifyGlobalClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyGlobalClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyGlobalClusterRequest` | `actionModifyGlobalClusterRequestSchema` | `src/models/action-modify-global-cluster-request.ts` |

