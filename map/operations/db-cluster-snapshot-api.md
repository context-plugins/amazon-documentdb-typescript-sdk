<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbClusterSnapshotApi — operations

Accessor: `client.dbClusterSnapshotApi` · Source: `src/resources/db-cluster-snapshot-api.ts` · 3 operations · Request and error types: namespace `DbClusterSnapshotApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbClusterSnapshot

- **Signature**: `createDbClusterSnapshot(request: DbClusterSnapshotApi.CreateDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterSnapshotApi.CreateDbClusterSnapshotError>`
- **Wire**: `POST /?Action=CreateDBClusterSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterSnapshotApi.CreateDbClusterSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterSnapshotApi.CreateDbClusterSnapshotRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDbClusterSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDbClusterSnapshotRequest` | `actionCreateDbClusterSnapshotRequestSchema` | `src/models/action-create-db-cluster-snapshot-request.ts` |

### deleteDbClusterSnapshot

- **Signature**: `deleteDbClusterSnapshot(request: DbClusterSnapshotApi.DeleteDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterSnapshotApi.DeleteDbClusterSnapshotError>`
- **Wire**: `POST /?Action=DeleteDBClusterSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterSnapshotApi.DeleteDbClusterSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterSnapshotApi.DeleteDbClusterSnapshotRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteDbClusterSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteDbClusterSnapshotRequest` | `actionDeleteDbClusterSnapshotRequestSchema` | `src/models/action-delete-db-cluster-snapshot-request.ts` |

### describeDbClusterSnapshots

- **Signature**: `describeDbClusterSnapshots(request: DbClusterSnapshotApi.DescribeDbClusterSnapshotsRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterSnapshotApi.DescribeDbClusterSnapshotsError>`
- **Wire**: `POST /?Action=DescribeDBClusterSnapshots`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `DbClusterSnapshotApi.DescribeDbClusterSnapshotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterSnapshotApi.DescribeDbClusterSnapshotsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbClusterSnapshotsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbClusterSnapshotsRequest` | `actionDescribeDbClusterSnapshotsRequestSchema` | `src/models/action-describe-db-cluster-snapshots-request.ts` |

