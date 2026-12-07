<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClusterSnapshotApi — operations

Accessor: `client.clusterSnapshotApi` · Source: `src/resources/cluster-snapshot-api.ts` · 4 operations · Request and error types: namespace `ClusterSnapshotApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createClusterSnapshot

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createClusterSnapshot(request?: ClusterSnapshotApi.CreateClusterSnapshotRequest, options?: RequestOptions): ApiPromise<CreateClusterSnapshotOutput, ClusterSnapshotApi.CreateClusterSnapshotError>`
- **Wire**: `POST /cluster-snapshot`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateClusterSnapshotOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `ClusterSnapshotApi.CreateClusterSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterSnapshotApi.CreateClusterSnapshotRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ClusterSnapshotRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClusterSnapshotRequest` | `clusterSnapshotRequestSchema` | `src/models/cluster-snapshot-request.ts` |
| `CreateClusterSnapshotOutput` | `createClusterSnapshotOutputSchema` | `src/models/create-cluster-snapshot-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteClusterSnapshot

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteClusterSnapshot(request: ClusterSnapshotApi.DeleteClusterSnapshotRequest, options?: RequestOptions): ApiPromise<DeleteClusterSnapshotOutput, ClusterSnapshotApi.DeleteClusterSnapshotError>`
- **Wire**: `DELETE /cluster-snapshot/{snapshotArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteClusterSnapshotOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `ClusterSnapshotApi.DeleteClusterSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterSnapshotApi.DeleteClusterSnapshotRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `snapshotArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteClusterSnapshotOutput` | `deleteClusterSnapshotOutputSchema` | `src/models/delete-cluster-snapshot-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getClusterSnapshot

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getClusterSnapshot(request: ClusterSnapshotApi.GetClusterSnapshotRequest, options?: RequestOptions): ApiPromise<GetClusterSnapshotOutput, ClusterSnapshotApi.GetClusterSnapshotError>`
- **Wire**: `GET /cluster-snapshot/{snapshotArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetClusterSnapshotOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `ClusterSnapshotApi.GetClusterSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterSnapshotApi.GetClusterSnapshotRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `snapshotArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetClusterSnapshotOutput` | `getClusterSnapshotOutputSchema` | `src/models/get-cluster-snapshot-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listClusterSnapshots

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listClusterSnapshots(request?: ClusterSnapshotApi.ListClusterSnapshotsRequest, options?: RequestOptions): ApiPromise<ListClusterSnapshotsOutput, ClusterSnapshotApi.ListClusterSnapshotsError>`
- **Wire**: `GET /cluster-snapshots`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListClusterSnapshotsOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `ClusterSnapshotApi.ListClusterSnapshotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterSnapshotApi.ListClusterSnapshotsRequest` (4):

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

