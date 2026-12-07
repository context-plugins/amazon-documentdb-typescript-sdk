<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbClusterParameterGroupApi — operations

Accessor: `client.dbClusterParameterGroupApi` · Source: `src/resources/db-cluster-parameter-group-api.ts` · 5 operations · Request and error types: namespace `DbClusterParameterGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbClusterParameterGroup

- **Signature**: `createDbClusterParameterGroup(request: DbClusterParameterGroupApi.CreateDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterParameterGroupApi.CreateDbClusterParameterGroupError>`
- **Wire**: `POST /?Action=CreateDBClusterParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterParameterGroupApi.CreateDbClusterParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterParameterGroupApi.CreateDbClusterParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDbClusterParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDbClusterParameterGroupRequest` | `actionCreateDbClusterParameterGroupRequestSchema` | `src/models/action-create-db-cluster-parameter-group-request.ts` |

### deleteDbClusterParameterGroup

- **Signature**: `deleteDbClusterParameterGroup(request: DbClusterParameterGroupApi.DeleteDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError>`
- **Wire**: `POST /?Action=DeleteDBClusterParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterParameterGroupApi.DeleteDbClusterParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteDbClusterParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteDbClusterParameterGroupRequest` | `actionDeleteDbClusterParameterGroupRequestSchema` | `src/models/action-delete-db-cluster-parameter-group-request.ts` |

### describeDbClusterParameterGroups

- **Signature**: `describeDbClusterParameterGroups(request: DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError>`
- **Wire**: `POST /?Action=DescribeDBClusterParameterGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbClusterParameterGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbClusterParameterGroupsRequest` | `actionDescribeDbClusterParameterGroupsRequestSchema` | `src/models/action-describe-db-cluster-parameter-groups-request.ts` |

### modifyDbClusterParameterGroup

- **Signature**: `modifyDbClusterParameterGroup(request: DbClusterParameterGroupApi.ModifyDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError>`
- **Wire**: `POST /?Action=ModifyDBClusterParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterParameterGroupApi.ModifyDbClusterParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyDbClusterParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyDbClusterParameterGroupRequest` | `actionModifyDbClusterParameterGroupRequestSchema` | `src/models/action-modify-db-cluster-parameter-group-request.ts` |

### resetDbClusterParameterGroup

- **Signature**: `resetDbClusterParameterGroup(request: DbClusterParameterGroupApi.ResetDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterParameterGroupApi.ResetDbClusterParameterGroupError>`
- **Wire**: `POST /?Action=ResetDBClusterParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterParameterGroupApi.ResetDbClusterParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterParameterGroupApi.ResetDbClusterParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResetDbClusterParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResetDbClusterParameterGroupRequest` | `actionResetDbClusterParameterGroupRequestSchema` | `src/models/action-reset-db-cluster-parameter-group-request.ts` |

