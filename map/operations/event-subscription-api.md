<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventSubscriptionApi — operations

Accessor: `client.eventSubscriptionApi` · Source: `src/resources/event-subscription-api.ts` · 4 operations · Request and error types: namespace `EventSubscriptionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-documentdb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEventSubscription

- **Signature**: `createEventSubscription(request: EventSubscriptionApi.CreateEventSubscriptionRequest, options?: RequestOptions): ApiPromise<undefined, EventSubscriptionApi.CreateEventSubscriptionError>`
- **Wire**: `POST /?Action=CreateEventSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `EventSubscriptionApi.CreateEventSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventSubscriptionApi.CreateEventSubscriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateEventSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateEventSubscriptionRequest` | `actionCreateEventSubscriptionRequestSchema` | `src/models/action-create-event-subscription-request.ts` |

### deleteEventSubscription

- **Signature**: `deleteEventSubscription(request: EventSubscriptionApi.DeleteEventSubscriptionRequest, options?: RequestOptions): ApiPromise<undefined, EventSubscriptionApi.DeleteEventSubscriptionError>`
- **Wire**: `POST /?Action=DeleteEventSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `EventSubscriptionApi.DeleteEventSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventSubscriptionApi.DeleteEventSubscriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteEventSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteEventSubscriptionRequest` | `actionDeleteEventSubscriptionRequestSchema` | `src/models/action-delete-event-subscription-request.ts` |

### describeEventSubscriptions

- **Signature**: `describeEventSubscriptions(request: EventSubscriptionApi.DescribeEventSubscriptionsRequest, options?: RequestOptions): ApiPromise<undefined, EventSubscriptionApi.DescribeEventSubscriptionsError>`
- **Wire**: `POST /?Action=DescribeEventSubscriptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `EventSubscriptionApi.DescribeEventSubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventSubscriptionApi.DescribeEventSubscriptionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeEventSubscriptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeEventSubscriptionsRequest` | `actionDescribeEventSubscriptionsRequestSchema` | `src/models/action-describe-event-subscriptions-request.ts` |

### modifyEventSubscription

- **Signature**: `modifyEventSubscription(request: EventSubscriptionApi.ModifyEventSubscriptionRequest, options?: RequestOptions): ApiPromise<undefined, EventSubscriptionApi.ModifyEventSubscriptionError>`
- **Wire**: `POST /?Action=ModifyEventSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDocumentdbError` with `kind: "api"`, an instance of `EventSubscriptionApi.ModifyEventSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventSubscriptionApi.ModifyEventSubscriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyEventSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyEventSubscriptionRequest` | `actionModifyEventSubscriptionRequestSchema` | `src/models/action-modify-event-subscription-request.ts` |

