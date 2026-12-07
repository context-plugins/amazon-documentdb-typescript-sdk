<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClusterApi — operations

Accessor: `client.clusterApi` · Source: `src/resources/cluster-api.ts` · 5 operations · Request and error types: namespace `ClusterApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCluster

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCluster(request?: ClusterApi.CreateClusterRequest, options?: RequestOptions): ApiPromise<CreateClusterOutput, ClusterApi.CreateClusterError>`
- **Wire**: `POST /cluster`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateClusterOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `ClusterApi.CreateClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterApi.CreateClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ClusterRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClusterRequest` | `clusterRequestSchema` | `src/models/cluster-request.ts` |
| `CreateClusterOutput` | `createClusterOutputSchema` | `src/models/create-cluster-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteCluster

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCluster(request: ClusterApi.DeleteClusterRequest, options?: RequestOptions): ApiPromise<DeleteClusterOutput, ClusterApi.DeleteClusterError>`
- **Wire**: `DELETE /cluster/{clusterArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteClusterOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `ClusterApi.DeleteClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterApi.DeleteClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clusterArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteClusterOutput` | `deleteClusterOutputSchema` | `src/models/delete-cluster-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCluster

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCluster(request: ClusterApi.GetClusterRequest, options?: RequestOptions): ApiPromise<GetClusterOutput, ClusterApi.GetClusterError>`
- **Wire**: `GET /cluster/{clusterArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetClusterOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `ClusterApi.GetClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterApi.GetClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clusterArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetClusterOutput` | `getClusterOutputSchema` | `src/models/get-cluster-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listClusters

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listClusters(request?: ClusterApi.ListClustersRequest, options?: RequestOptions): ApiPromise<ListClustersOutput, ClusterApi.ListClustersError>`
- **Wire**: `GET /clusters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListClustersOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `ClusterApi.ListClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterApi.ListClustersRequest` (2):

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

### updateCluster

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCluster(request: ClusterApi.UpdateClusterRequest, options?: RequestOptions): ApiPromise<UpdateClusterOutput, ClusterApi.UpdateClusterError>`
- **Wire**: `PUT /cluster/{clusterArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateClusterOutput`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `ClusterApi.UpdateClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterApi.UpdateClusterRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clusterArn` | `path` | `string` | yes |
| `body` | `body` | `ClusterRequestUpdateCluster` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClusterRequestUpdateCluster` | `clusterRequestUpdateClusterSchema` | `src/models/cluster-request-update-cluster.ts` |
| `UpdateClusterOutput` | `updateClusterOutputSchema` | `src/models/update-cluster-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

