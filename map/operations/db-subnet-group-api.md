<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbSubnetGroupApi — operations

Accessor: `client.dbSubnetGroupApi` · Source: `src/resources/db-subnet-group-api.ts` · 4 operations · Request and error types: namespace `DbSubnetGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbSubnetGroup

- **Signature**: `createDbSubnetGroup(request: DbSubnetGroupApi.CreateDbSubnetGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbSubnetGroupApi.CreateDbSubnetGroupError>`
- **Wire**: `POST /?Action=CreateDBSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbSubnetGroupApi.CreateDbSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbSubnetGroupApi.CreateDbSubnetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDbSubnetGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDbSubnetGroupRequest` | `actionCreateDbSubnetGroupRequestSchema` | `src/models/action-create-db-subnet-group-request.ts` |

### deleteDbSubnetGroup

- **Signature**: `deleteDbSubnetGroup(request: DbSubnetGroupApi.DeleteDbSubnetGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbSubnetGroupApi.DeleteDbSubnetGroupError>`
- **Wire**: `POST /?Action=DeleteDBSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbSubnetGroupApi.DeleteDbSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbSubnetGroupApi.DeleteDbSubnetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteDbSubnetGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteDbSubnetGroupRequest` | `actionDeleteDbSubnetGroupRequestSchema` | `src/models/action-delete-db-subnet-group-request.ts` |

### describeDbSubnetGroups

- **Signature**: `describeDbSubnetGroups(request: DbSubnetGroupApi.DescribeDbSubnetGroupsRequest, options?: RequestOptions): ApiPromise<undefined, DbSubnetGroupApi.DescribeDbSubnetGroupsError>`
- **Wire**: `POST /?Action=DescribeDBSubnetGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbSubnetGroupApi.DescribeDbSubnetGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbSubnetGroupApi.DescribeDbSubnetGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbSubnetGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbSubnetGroupsRequest` | `actionDescribeDbSubnetGroupsRequestSchema` | `src/models/action-describe-db-subnet-groups-request.ts` |

### modifyDbSubnetGroup

- **Signature**: `modifyDbSubnetGroup(request: DbSubnetGroupApi.ModifyDbSubnetGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbSubnetGroupApi.ModifyDbSubnetGroupError>`
- **Wire**: `POST /?Action=ModifyDBSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbSubnetGroupApi.ModifyDbSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbSubnetGroupApi.ModifyDbSubnetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyDbSubnetGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyDbSubnetGroupRequest` | `actionModifyDbSubnetGroupRequestSchema` | `src/models/action-modify-db-subnet-group-request.ts` |

