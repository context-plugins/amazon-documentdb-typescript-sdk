<!-- Generated file — do not edit; regenerated with the SDK. -->

# TagApi — operations

Accessor: `client.tagApi` · Source: `src/resources/tag-api.ts` · 6 operations · Request and error types: namespace `TagApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addTagsToResource

- **Signature**: `addTagsToResource(request: TagApi.AddTagsToResourceRequest, options?: RequestOptions): ApiPromise<undefined, TagApi.AddTagsToResourceError>`
- **Wire**: `POST /?Action=AddTagsToResource`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `TagApi.AddTagsToResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.AddTagsToResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddTagsToResourceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddTagsToResourceRequest` | `actionAddTagsToResourceRequestSchema` | `src/models/action-add-tags-to-resource-request.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: TagApi.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<undefined, TagApi.ListTagsForResourceError>`
- **Wire**: `POST /?Action=ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `TagApi.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.ListTagsForResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListTagsForResourceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListTagsForResourceRequest` | `actionListTagsForResourceRequestSchema` | `src/models/action-list-tags-for-resource-request.ts` |

### listTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApi

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApi(request: TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiRequest, options?: RequestOptions): ApiPromise<ListTagsForResourceResponse, TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError>`
- **Wire**: `GET /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTagsForResourceResponse`
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsForResourceResponse` | `listTagsForResourceResponseSchema` | `src/models/list-tags-for-resource-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### removeTagsFromResource

- **Signature**: `removeTagsFromResource(request: TagApi.RemoveTagsFromResourceRequest, options?: RequestOptions): ApiPromise<undefined, TagApi.RemoveTagsFromResourceError>`
- **Wire**: `POST /?Action=RemoveTagsFromResource`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `TagApi.RemoveTagsFromResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.RemoveTagsFromResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveTagsFromResourceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveTagsFromResourceRequest` | `actionRemoveTagsFromResourceRequestSchema` | `src/models/action-remove-tags-from-resource-request.ts` |

### tagResource

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource(request: TagApi.TagResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, TagApi.TagResourceError>`
- **Wire**: `POST /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `TagApi.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.TagResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `body` | `body` | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### untagResource

- **Server**: `defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource(request: TagApi.UntagResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, TagApi.UntagResourceError>`
- **Wire**: `DELETE /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `TagApi.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.UntagResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `tagKeys` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

