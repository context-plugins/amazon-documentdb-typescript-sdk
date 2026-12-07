# Reference

> Source: [AmazonDocumentdbClient](src/client.ts)

## AmazonDocumentdbApi

> Source: [AmazonDocumentdbApi](src/resources/amazon-documentdb-api.ts)

<details>
<summary><code>createDbCluster(request: AmazonDocumentdbApi.CreateDbClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonDocumentdbApi.CreateDbClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Amazon DocumentDB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonDocumentdbApi.createDbCluster({
    body2: { dbClusterIdentifier: "some example string", engine: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonDocumentdbApi.CreateDbClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonDocumentdbApi
  .createDbCluster({ body2: { dbClusterIdentifier: "some example string", engine: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateDbClusterRequest](src/models/action-create-db-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonDocumentdbApi.createDbCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonDocumentdbApi.CreateDbClusterError](src/resources/amazon-documentdb-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonDocumentdbApi.createDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonDocumentdbApi.CreateDbClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDbInstance(request: AmazonDocumentdbApi.CreateDbInstanceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonDocumentdbApi.CreateDbInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonDocumentdbApi.createDbInstance({
    body2: {
      dbInstanceIdentifier: "some example string",
      dbInstanceClass: "some example string",
      engine: "some example string",
      dbClusterIdentifier: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonDocumentdbApi.CreateDbInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonDocumentdbApi
  .createDbInstance({
    body2: {
      dbInstanceIdentifier: "some example string",
      dbInstanceClass: "some example string",
      engine: "some example string",
      dbClusterIdentifier: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateDbInstanceRequest](src/models/action-create-db-instance-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonDocumentdbApi.createDbInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonDocumentdbApi.CreateDbInstanceError](src/resources/amazon-documentdb-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonDocumentdbApi.createDbInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonDocumentdbApi.CreateDbInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbCluster(request: AmazonDocumentdbApi.DeleteDbClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonDocumentdbApi.DeleteDbClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonDocumentdbApi.deleteDbCluster({ body2: { dbClusterIdentifier: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type AmazonDocumentdbApi.DeleteDbClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonDocumentdbApi
  .deleteDbCluster({ body2: { dbClusterIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteDbClusterRequest](src/models/action-delete-db-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonDocumentdbApi.deleteDbCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonDocumentdbApi.DeleteDbClusterError](src/resources/amazon-documentdb-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonDocumentdbApi.deleteDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonDocumentdbApi.DeleteDbClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusters(request: AmazonDocumentdbApi.DescribeDbClustersRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonDocumentdbApi.DescribeDbClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the filterName=engine,Values=docdb filter parameter to return only Amazon DocumentDB clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonDocumentdbApi.describeDbClusters({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type AmazonDocumentdbApi.DescribeDbClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonDocumentdbApi.describeDbClusters({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbClustersRequest](src/models/action-describe-db-clusters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonDocumentdbApi.describeDbClusters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonDocumentdbApi.DescribeDbClustersError](src/resources/amazon-documentdb-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonDocumentdbApi.describeDbClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonDocumentdbApi.DescribeDbClustersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbInstances(request: AmazonDocumentdbApi.DescribeDbInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonDocumentdbApi.DescribeDbInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about provisioned Amazon DocumentDB instances. This API supports pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonDocumentdbApi.describeDbInstances({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type AmazonDocumentdbApi.DescribeDbInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonDocumentdbApi.describeDbInstances({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbInstancesRequest](src/models/action-describe-db-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonDocumentdbApi.describeDbInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonDocumentdbApi.DescribeDbInstancesError](src/resources/amazon-documentdb-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonDocumentdbApi.describeDbInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonDocumentdbApi.DescribeDbInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ClusterApi

> Source: [ClusterApi](src/resources/cluster-api.ts)

<details>
<summary><code>createCluster(request?: ClusterApi.CreateClusterRequest, options?: RequestOptions): ApiPromise&lt;CreateClusterOutput, ClusterApi.CreateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Amazon DocumentDB elastic cluster and returns its cluster structure.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusterApi.createCluster();
  // TODO: Handle 'response' of type CreateClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.CreateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi.createCluster().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateClusterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ClusterRequest](src/models/cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.createCluster(request)`

- **OnSuccess**: <code>[CreateClusterOutput](src/models/create-cluster-output.ts)</code>
- **OnError**: throws <code>[ClusterApi.CreateClusterError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.createCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateClusterOutput, ClusterApi.CreateClusterError&gt;</code>, with `result.value` of type <code>[CreateClusterOutput](src/models/create-cluster-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCluster(request: ClusterApi.DeleteClusterRequest, options?: RequestOptions): ApiPromise&lt;DeleteClusterOutput, ClusterApi.DeleteClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an elastic cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusterApi.deleteCluster({ clusterArn: "some example string" });
  // TODO: Handle 'response' of type DeleteClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.DeleteClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi.deleteCluster({ clusterArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteClusterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterArn</code> | <code>string</code> | The ARN identifier of the elastic cluster that is to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.deleteCluster(request)`

- **OnSuccess**: <code>[DeleteClusterOutput](src/models/delete-cluster-output.ts)</code>
- **OnError**: throws <code>[ClusterApi.DeleteClusterError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.deleteCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteClusterOutput, ClusterApi.DeleteClusterError&gt;</code>, with `result.value` of type <code>[DeleteClusterOutput](src/models/delete-cluster-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCluster(request: ClusterApi.GetClusterRequest, options?: RequestOptions): ApiPromise&lt;GetClusterOutput, ClusterApi.GetClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific elastic cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusterApi.getCluster({ clusterArn: "some example string" });
  // TODO: Handle 'response' of type GetClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.GetClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi.getCluster({ clusterArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetClusterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterArn</code> | <code>string</code> | The ARN identifier of the elastic cluster. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.getCluster(request)`

- **OnSuccess**: <code>[GetClusterOutput](src/models/get-cluster-output.ts)</code>
- **OnError**: throws <code>[ClusterApi.GetClusterError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.getCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetClusterOutput, ClusterApi.GetClusterError&gt;</code>, with `result.value` of type <code>[GetClusterOutput](src/models/get-cluster-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClusters(request?: ClusterApi.ListClustersRequest, options?: RequestOptions): ApiPromise&lt;ListClustersOutput, ClusterApi.ListClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about provisioned Amazon DocumentDB elastic clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusterApi.listClusters();
  // TODO: Handle 'response' of type ListClustersOutput
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.ListClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi.listClusters().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListClustersOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond this token, up to the value specified by max-results. If there is no more data in the responce, the nextToken will not be returned. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of elastic cluster snapshot results to receive in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.listClusters(request)`

- **OnSuccess**: <code>[ListClustersOutput](src/models/list-clusters-output.ts)</code>
- **OnError**: throws <code>[ClusterApi.ListClustersError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.listClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListClustersOutput, ClusterApi.ListClustersError&gt;</code>, with `result.value` of type <code>[ListClustersOutput](src/models/list-clusters-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCluster(request: ClusterApi.UpdateClusterRequest, options?: RequestOptions): ApiPromise&lt;UpdateClusterOutput, ClusterApi.UpdateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an elastic cluster. This includes updating admin-username/password, upgrading the API version, and setting up a backup window and maintenance window

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusterApi.updateCluster({ clusterArn: "some example string" });
  // TODO: Handle 'response' of type UpdateClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.UpdateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi.updateCluster({ clusterArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateClusterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterArn</code> | <code>string</code> | The ARN identifier of the elastic cluster. |
| <code>body?</code> | <code>[ClusterRequestUpdateCluster](src/models/cluster-request-update-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.updateCluster(request)`

- **OnSuccess**: <code>[UpdateClusterOutput](src/models/update-cluster-output.ts)</code>
- **OnError**: throws <code>[ClusterApi.UpdateClusterError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.updateCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateClusterOutput, ClusterApi.UpdateClusterError&gt;</code>, with `result.value` of type <code>[UpdateClusterOutput](src/models/update-cluster-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ClusterSnapshotApi

> Source: [ClusterSnapshotApi](src/resources/cluster-snapshot-api.ts)

<details>
<summary><code>createClusterSnapshot(request?: ClusterSnapshotApi.CreateClusterSnapshotRequest, options?: RequestOptions): ApiPromise&lt;CreateClusterSnapshotOutput, ClusterSnapshotApi.CreateClusterSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a snapshot of an elastic cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusterSnapshotApi.createClusterSnapshot();
  // TODO: Handle 'response' of type CreateClusterSnapshotOutput
} catch (err) {
  // TODO: Handle 'err' of type ClusterSnapshotApi.CreateClusterSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterSnapshotApi.createClusterSnapshot().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateClusterSnapshotOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ClusterSnapshotRequest](src/models/cluster-snapshot-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterSnapshotApi.createClusterSnapshot(request)`

- **OnSuccess**: <code>[CreateClusterSnapshotOutput](src/models/create-cluster-snapshot-output.ts)</code>
- **OnError**: throws <code>[ClusterSnapshotApi.CreateClusterSnapshotError](src/resources/cluster-snapshot-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterSnapshotApi.createClusterSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateClusterSnapshotOutput, ClusterSnapshotApi.CreateClusterSnapshotError&gt;</code>, with `result.value` of type <code>[CreateClusterSnapshotOutput](src/models/create-cluster-snapshot-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteClusterSnapshot(request: ClusterSnapshotApi.DeleteClusterSnapshotRequest, options?: RequestOptions): ApiPromise&lt;DeleteClusterSnapshotOutput, ClusterSnapshotApi.DeleteClusterSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an elastic cluster snapshot.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusterSnapshotApi.deleteClusterSnapshot({
    snapshotArn: "some example string",
  });
  // TODO: Handle 'response' of type DeleteClusterSnapshotOutput
} catch (err) {
  // TODO: Handle 'err' of type ClusterSnapshotApi.DeleteClusterSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterSnapshotApi
  .deleteClusterSnapshot({ snapshotArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteClusterSnapshotOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>snapshotArn</code> | <code>string</code> | The ARN identifier of the elastic cluster snapshot that is to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterSnapshotApi.deleteClusterSnapshot(request)`

- **OnSuccess**: <code>[DeleteClusterSnapshotOutput](src/models/delete-cluster-snapshot-output.ts)</code>
- **OnError**: throws <code>[ClusterSnapshotApi.DeleteClusterSnapshotError](src/resources/cluster-snapshot-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterSnapshotApi.deleteClusterSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteClusterSnapshotOutput, ClusterSnapshotApi.DeleteClusterSnapshotError&gt;</code>, with `result.value` of type <code>[DeleteClusterSnapshotOutput](src/models/delete-cluster-snapshot-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getClusterSnapshot(request: ClusterSnapshotApi.GetClusterSnapshotRequest, options?: RequestOptions): ApiPromise&lt;GetClusterSnapshotOutput, ClusterSnapshotApi.GetClusterSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific elastic cluster snapshot

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusterSnapshotApi.getClusterSnapshot({ snapshotArn: "some example string" });
  // TODO: Handle 'response' of type GetClusterSnapshotOutput
} catch (err) {
  // TODO: Handle 'err' of type ClusterSnapshotApi.GetClusterSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterSnapshotApi
  .getClusterSnapshot({ snapshotArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetClusterSnapshotOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>snapshotArn</code> | <code>string</code> | The ARN identifier of the elastic cluster snapshot. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterSnapshotApi.getClusterSnapshot(request)`

- **OnSuccess**: <code>[GetClusterSnapshotOutput](src/models/get-cluster-snapshot-output.ts)</code>
- **OnError**: throws <code>[ClusterSnapshotApi.GetClusterSnapshotError](src/resources/cluster-snapshot-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterSnapshotApi.getClusterSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetClusterSnapshotOutput, ClusterSnapshotApi.GetClusterSnapshotError&gt;</code>, with `result.value` of type <code>[GetClusterSnapshotOutput](src/models/get-cluster-snapshot-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClusterSnapshots(request?: ClusterSnapshotApi.ListClusterSnapshotsRequest, options?: RequestOptions): ApiPromise&lt;ListClusterSnapshotsOutput, ClusterSnapshotApi.ListClusterSnapshotsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about snapshots for a specified elastic cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusterSnapshotApi.listClusterSnapshots();
  // TODO: Handle 'response' of type ListClusterSnapshotsOutput
} catch (err) {
  // TODO: Handle 'err' of type ClusterSnapshotApi.ListClusterSnapshotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterSnapshotApi.listClusterSnapshots().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListClusterSnapshotsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterArn?</code> | <code>string</code> | The ARN identifier of the elastic cluster. |
| <code>nextToken?</code> | <code>string</code> | A pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond this token, up to the value specified by max-results. If there is no more data in the responce, the nextToken will not be returned. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of elastic cluster snapshot results to receive in the response. |
| <code>snapshotType?</code> | <code>string</code> | The type of cluster snapshots to be returned. You can specify one of the following values: automated - Return all cluster snapshots that Amazon DocumentDB has automatically created for your Amazon Web Services account. manual - Return all cluster snapshots that you have manually created for your Amazon Web Services account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterSnapshotApi.listClusterSnapshots(request)`

- **OnSuccess**: <code>[ListClusterSnapshotsOutput](src/models/list-cluster-snapshots-output.ts)</code>
- **OnError**: throws <code>[ClusterSnapshotApi.ListClusterSnapshotsError](src/resources/cluster-snapshot-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterSnapshotApi.listClusterSnapshots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListClusterSnapshotsOutput, ClusterSnapshotApi.ListClusterSnapshotsError&gt;</code>, with `result.value` of type <code>[ListClusterSnapshotsOutput](src/models/list-cluster-snapshots-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbClusterApi

> Source: [DbClusterApi](src/resources/db-cluster-api.ts)

<details>
<summary><code>createDbCluster2(request: DbClusterApi.CreateDbCluster2Request, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterApi.CreateDbCluster2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Amazon DocumentDB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterApi.createDbCluster2({
    body2: { dbClusterIdentifier: "some example string", engine: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterApi.CreateDbCluster2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterApi
  .createDbCluster2({ body2: { dbClusterIdentifier: "some example string", engine: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateDbClusterRequest](src/models/action-create-db-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterApi.createDbCluster2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterApi.CreateDbCluster2Error](src/resources/db-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterApi.createDbCluster2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterApi.CreateDbCluster2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbCluster2(request: DbClusterApi.DeleteDbCluster2Request, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterApi.DeleteDbCluster2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterApi.deleteDbCluster2({ body2: { dbClusterIdentifier: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterApi.DeleteDbCluster2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterApi
  .deleteDbCluster2({ body2: { dbClusterIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteDbClusterRequest](src/models/action-delete-db-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterApi.deleteDbCluster2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterApi.DeleteDbCluster2Error](src/resources/db-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterApi.deleteDbCluster2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterApi.DeleteDbCluster2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusters2(request: DbClusterApi.DescribeDbClusters2Request, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterApi.DescribeDbClusters2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the filterName=engine,Values=docdb filter parameter to return only Amazon DocumentDB clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterApi.describeDbClusters2({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterApi.DescribeDbClusters2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterApi.describeDbClusters2({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbClustersRequest](src/models/action-describe-db-clusters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterApi.describeDbClusters2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterApi.DescribeDbClusters2Error](src/resources/db-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterApi.describeDbClusters2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterApi.DescribeDbClusters2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbCluster(request: DbClusterApi.ModifyDbClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterApi.ModifyDbClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterApi.modifyDbCluster({ body2: { dbClusterIdentifier: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterApi.ModifyDbClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterApi
  .modifyDbCluster({ body2: { dbClusterIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyDbClusterRequest](src/models/action-modify-db-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterApi.modifyDbCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterApi.ModifyDbClusterError](src/resources/db-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterApi.modifyDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterApi.ModifyDbClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreDbClusterFromSnapshot(request: DbClusterApi.RestoreDbClusterFromSnapshotRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterApi.RestoreDbClusterFromSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new cluster from a snapshot or cluster snapshot. If a snapshot is specified, the target cluster is created from the source DB snapshot with a default configuration and default security group. If a cluster snapshot is specified, the target cluster is created from the source cluster restore point with the same configuration as the original source DB cluster, except that the new cluster is created with the default security group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterApi.restoreDbClusterFromSnapshot({
    body2: {
      dbClusterIdentifier: "some example string",
      snapshotIdentifier: "some example string",
      engine: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterApi.RestoreDbClusterFromSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterApi
  .restoreDbClusterFromSnapshot({
    body2: {
      dbClusterIdentifier: "some example string",
      snapshotIdentifier: "some example string",
      engine: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRestoreDbClusterFromSnapshotRequest](src/models/action-restore-db-cluster-from-snapshot-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterApi.restoreDbClusterFromSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterApi.RestoreDbClusterFromSnapshotError](src/resources/db-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterApi.restoreDbClusterFromSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterApi.RestoreDbClusterFromSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreDbClusterToPointInTime(request: DbClusterApi.RestoreDbClusterToPointInTimeRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterApi.RestoreDbClusterToPointInTimeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores a cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target cluster is created from the source cluster with the same configuration as the original cluster, except that the new cluster is created with the default security group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterApi.restoreDbClusterToPointInTime({
    body2: { dbClusterIdentifier: "some example string", sourceDbClusterIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterApi.RestoreDbClusterToPointInTimeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterApi
  .restoreDbClusterToPointInTime({
    body2: { dbClusterIdentifier: "some example string", sourceDbClusterIdentifier: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRestoreDbClusterToPointInTimeRequest](src/models/action-restore-db-cluster-to-point-in-time-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterApi.restoreDbClusterToPointInTime(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterApi.RestoreDbClusterToPointInTimeError](src/resources/db-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterApi.restoreDbClusterToPointInTime(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterApi.RestoreDbClusterToPointInTimeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDbCluster(request: DbClusterApi.StartDbClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterApi.StartDbClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restarts the stopped cluster that is specified by DBClusterIdentifier. For more information, see Stopping and Starting an Amazon DocumentDB Cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterApi.startDbCluster({ body2: { dbClusterIdentifier: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterApi.StartDbClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterApi
  .startDbCluster({ body2: { dbClusterIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionStartDbClusterRequest](src/models/action-start-db-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterApi.startDbCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterApi.StartDbClusterError](src/resources/db-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterApi.startDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterApi.StartDbClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopDbCluster(request: DbClusterApi.StopDbClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterApi.StopDbClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the running cluster that is specified by DBClusterIdentifier. The cluster must be in the available state. For more information, see Stopping and Starting an Amazon DocumentDB Cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterApi.stopDbCluster({ body2: { dbClusterIdentifier: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterApi.StopDbClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterApi
  .stopDbCluster({ body2: { dbClusterIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionStopDbClusterRequest](src/models/action-stop-db-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterApi.stopDbCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterApi.StopDbClusterError](src/resources/db-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterApi.stopDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterApi.StopDbClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbClusterParameterGroupApi

> Source: [DbClusterParameterGroupApi](src/resources/db-cluster-parameter-group-api.ts)

<details>
<summary><code>createDbClusterParameterGroup(request: DbClusterParameterGroupApi.CreateDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterParameterGroupApi.CreateDbClusterParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new cluster parameter group. Parameters in a cluster parameter group apply to all of the instances in a cluster. A cluster parameter group is initially created with the default parameters for the database engine used by instances in the cluster. In Amazon DocumentDB, you cannot make modifications directly to the default.docdb3.6 cluster parameter group. If your Amazon DocumentDB cluster is using the default cluster parameter group and you want to modify a value in it, you must first create a new parameter group or copy an existing parameter group, modify it, and then apply the modified parameter group to your cluster. For the new cluster parameter group and associated settings to take effect, you must then reboot the instances in the cluster without failover. For more information, see Modifying Amazon DocumentDB Cluster Parameter Groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterParameterGroupApi.createDbClusterParameterGroup({
    body2: {
      dbClusterParameterGroupName: "some example string",
      dbParameterGroupFamily: "some example string",
      description: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterParameterGroupApi.CreateDbClusterParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroupApi
  .createDbClusterParameterGroup({
    body2: {
      dbClusterParameterGroupName: "some example string",
      dbParameterGroupFamily: "some example string",
      description: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateDbClusterParameterGroupRequest](src/models/action-create-db-cluster-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroupApi.createDbClusterParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterParameterGroupApi.CreateDbClusterParameterGroupError](src/resources/db-cluster-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterParameterGroupApi.createDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterParameterGroupApi.CreateDbClusterParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbClusterParameterGroup(request: DbClusterParameterGroupApi.DeleteDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified cluster parameter group. The cluster parameter group to be deleted can't be associated with any clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterParameterGroupApi.deleteDbClusterParameterGroup({
    body2: { dbClusterParameterGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroupApi
  .deleteDbClusterParameterGroup({ body2: { dbClusterParameterGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteDbClusterParameterGroupRequest](src/models/action-delete-db-cluster-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroupApi.deleteDbClusterParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError](src/resources/db-cluster-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterParameterGroupApi.deleteDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterParameterGroups(request: DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list contains only the description of the specified cluster parameter group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterParameterGroupApi.describeDbClusterParameterGroups({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroupApi
  .describeDbClusterParameterGroups({ body2: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbClusterParameterGroupsRequest](src/models/action-describe-db-cluster-parameter-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroupApi.describeDbClusterParameterGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError](src/resources/db-cluster-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterParameterGroupApi.describeDbClusterParameterGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbClusterParameterGroup(request: DbClusterParameterGroupApi.ModifyDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the parameters of a cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot or maintenance window before the change can take effect. After you create a cluster parameter group, you should wait at least 5 minutes before creating your first cluster that uses that cluster parameter group as the default parameter group. This allows Amazon DocumentDB to fully complete the create action before the parameter group is used as the default for a new cluster. This step is especially important for parameters that are critical when creating the default database for a cluster, such as the character set for the default database defined by the character_set_database parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterParameterGroupApi.modifyDbClusterParameterGroup({
    body2: { dbClusterParameterGroupName: "some example string", parameters: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroupApi
  .modifyDbClusterParameterGroup({
    body2: { dbClusterParameterGroupName: "some example string", parameters: [{}] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyDbClusterParameterGroupRequest](src/models/action-modify-db-cluster-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroupApi.modifyDbClusterParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError](src/resources/db-cluster-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterParameterGroupApi.modifyDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetDbClusterParameterGroup(request: DbClusterParameterGroupApi.ResetDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterParameterGroupApi.ResetDbClusterParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the parameters of a cluster parameter group to the default value. To reset specific parameters, submit a list of the following: ParameterName and ApplyMethod. To reset the entire cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. When you reset the entire group, dynamic parameters are updated immediately and static parameters are set to pending-reboot to take effect on the next DB instance reboot.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterParameterGroupApi.resetDbClusterParameterGroup({
    body2: { dbClusterParameterGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterParameterGroupApi.ResetDbClusterParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroupApi
  .resetDbClusterParameterGroup({ body2: { dbClusterParameterGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionResetDbClusterParameterGroupRequest](src/models/action-reset-db-cluster-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroupApi.resetDbClusterParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterParameterGroupApi.ResetDbClusterParameterGroupError](src/resources/db-cluster-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterParameterGroupApi.resetDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterParameterGroupApi.ResetDbClusterParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbClusterSnapshotApi

> Source: [DbClusterSnapshotApi](src/resources/db-cluster-snapshot-api.ts)

<details>
<summary><code>createDbClusterSnapshot(request: DbClusterSnapshotApi.CreateDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterSnapshotApi.CreateDbClusterSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a snapshot of a cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterSnapshotApi.createDbClusterSnapshot({
    body2: { dbClusterSnapshotIdentifier: "some example string", dbClusterIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterSnapshotApi.CreateDbClusterSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterSnapshotApi
  .createDbClusterSnapshot({
    body2: { dbClusterSnapshotIdentifier: "some example string", dbClusterIdentifier: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateDbClusterSnapshotRequest](src/models/action-create-db-cluster-snapshot-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterSnapshotApi.createDbClusterSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterSnapshotApi.CreateDbClusterSnapshotError](src/resources/db-cluster-snapshot-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterSnapshotApi.createDbClusterSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterSnapshotApi.CreateDbClusterSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbClusterSnapshot(request: DbClusterSnapshotApi.DeleteDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterSnapshotApi.DeleteDbClusterSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a cluster snapshot. If the snapshot is being copied, the copy operation is terminated. The cluster snapshot must be in the available state to be deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterSnapshotApi.deleteDbClusterSnapshot({
    body2: { dbClusterSnapshotIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterSnapshotApi.DeleteDbClusterSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterSnapshotApi
  .deleteDbClusterSnapshot({ body2: { dbClusterSnapshotIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteDbClusterSnapshotRequest](src/models/action-delete-db-cluster-snapshot-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterSnapshotApi.deleteDbClusterSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterSnapshotApi.DeleteDbClusterSnapshotError](src/resources/db-cluster-snapshot-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterSnapshotApi.deleteDbClusterSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterSnapshotApi.DeleteDbClusterSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterSnapshots(request: DbClusterSnapshotApi.DescribeDbClusterSnapshotsRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterSnapshotApi.DescribeDbClusterSnapshotsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about cluster snapshots. This API operation supports pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterSnapshotApi.describeDbClusterSnapshots({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterSnapshotApi.DescribeDbClusterSnapshotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterSnapshotApi.describeDbClusterSnapshots({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbClusterSnapshotsRequest](src/models/action-describe-db-cluster-snapshots-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterSnapshotApi.describeDbClusterSnapshots(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterSnapshotApi.DescribeDbClusterSnapshotsError](src/resources/db-cluster-snapshot-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterSnapshotApi.describeDbClusterSnapshots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterSnapshotApi.DescribeDbClusterSnapshotsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbSubnetGroupApi

> Source: [DbSubnetGroupApi](src/resources/db-subnet-group-api.ts)

<details>
<summary><code>createDbSubnetGroup(request: DbSubnetGroupApi.CreateDbSubnetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbSubnetGroupApi.CreateDbSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbSubnetGroupApi.createDbSubnetGroup({
    body2: {
      dbSubnetGroupName: "some example string",
      dbSubnetGroupDescription: "some example string",
      subnetIds: ["some example string"],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbSubnetGroupApi.CreateDbSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbSubnetGroupApi
  .createDbSubnetGroup({
    body2: {
      dbSubnetGroupName: "some example string",
      dbSubnetGroupDescription: "some example string",
      subnetIds: ["some example string"],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateDbSubnetGroupRequest](src/models/action-create-db-subnet-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbSubnetGroupApi.createDbSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbSubnetGroupApi.CreateDbSubnetGroupError](src/resources/db-subnet-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbSubnetGroupApi.createDbSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbSubnetGroupApi.CreateDbSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbSubnetGroup(request: DbSubnetGroupApi.DeleteDbSubnetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbSubnetGroupApi.DeleteDbSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a subnet group. The specified database subnet group must not be associated with any DB instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbSubnetGroupApi.deleteDbSubnetGroup({ body2: { dbSubnetGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type DbSubnetGroupApi.DeleteDbSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbSubnetGroupApi
  .deleteDbSubnetGroup({ body2: { dbSubnetGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteDbSubnetGroupRequest](src/models/action-delete-db-subnet-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbSubnetGroupApi.deleteDbSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbSubnetGroupApi.DeleteDbSubnetGroupError](src/resources/db-subnet-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbSubnetGroupApi.deleteDbSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbSubnetGroupApi.DeleteDbSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbSubnetGroups(request: DbSubnetGroupApi.DescribeDbSubnetGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbSubnetGroupApi.DescribeDbSubnetGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbSubnetGroupApi.describeDbSubnetGroups({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type DbSubnetGroupApi.DescribeDbSubnetGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbSubnetGroupApi.describeDbSubnetGroups({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbSubnetGroupsRequest](src/models/action-describe-db-subnet-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbSubnetGroupApi.describeDbSubnetGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbSubnetGroupApi.DescribeDbSubnetGroupsError](src/resources/db-subnet-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbSubnetGroupApi.describeDbSubnetGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbSubnetGroupApi.DescribeDbSubnetGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbSubnetGroup(request: DbSubnetGroupApi.ModifyDbSubnetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbSubnetGroupApi.ModifyDbSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbSubnetGroupApi.modifyDbSubnetGroup({
    body2: { dbSubnetGroupName: "some example string", subnetIds: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbSubnetGroupApi.ModifyDbSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbSubnetGroupApi
  .modifyDbSubnetGroup({
    body2: { dbSubnetGroupName: "some example string", subnetIds: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyDbSubnetGroupRequest](src/models/action-modify-db-subnet-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbSubnetGroupApi.modifyDbSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbSubnetGroupApi.ModifyDbSubnetGroupError](src/resources/db-subnet-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbSubnetGroupApi.modifyDbSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbSubnetGroupApi.ModifyDbSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EventSubscriptionApi

> Source: [EventSubscriptionApi](src/resources/event-subscription-api.ts)

<details>
<summary><code>createEventSubscription(request: EventSubscriptionApi.CreateEventSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, EventSubscriptionApi.CreateEventSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console. You can specify the type of source (SourceType) that you want to be notified of. You can also provide a list of Amazon DocumentDB sources (SourceIds) that trigger the events, and you can provide a list of event categories (EventCategories) for events that you want to be notified of. For example, you can specify SourceType = db-instance, SourceIds = mydbinstance1, mydbinstance2 and EventCategories = Availability, Backup. If you specify both the SourceType and SourceIds (such as SourceType = db-instance and SourceIdentifier = myDBInstance1), you are notified of all the db-instance events for the specified source. If you specify a SourceType but do not specify a SourceIdentifier, you receive notice of the events for that source type for all your Amazon DocumentDB sources. If you do not specify either the SourceType or the SourceId

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventSubscriptionApi.createEventSubscription({
    body2: { subscriptionName: "some example string", snsTopicArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type EventSubscriptionApi.CreateEventSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventSubscriptionApi
  .createEventSubscription({
    body2: { subscriptionName: "some example string", snsTopicArn: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateEventSubscriptionRequest](src/models/action-create-event-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventSubscriptionApi.createEventSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventSubscriptionApi.CreateEventSubscriptionError](src/resources/event-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventSubscriptionApi.createEventSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventSubscriptionApi.CreateEventSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEventSubscription(request: EventSubscriptionApi.DeleteEventSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, EventSubscriptionApi.DeleteEventSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon DocumentDB event notification subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventSubscriptionApi.deleteEventSubscription({
    body2: { subscriptionName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type EventSubscriptionApi.DeleteEventSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventSubscriptionApi
  .deleteEventSubscription({ body2: { subscriptionName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteEventSubscriptionRequest](src/models/action-delete-event-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventSubscriptionApi.deleteEventSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventSubscriptionApi.DeleteEventSubscriptionError](src/resources/event-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventSubscriptionApi.deleteEventSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventSubscriptionApi.DeleteEventSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventSubscriptions(request: EventSubscriptionApi.DescribeEventSubscriptionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, EventSubscriptionApi.DescribeEventSubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. If you specify a SubscriptionName, lists the description for that subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventSubscriptionApi.describeEventSubscriptions({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type EventSubscriptionApi.DescribeEventSubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventSubscriptionApi.describeEventSubscriptions({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeEventSubscriptionsRequest](src/models/action-describe-event-subscriptions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventSubscriptionApi.describeEventSubscriptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventSubscriptionApi.DescribeEventSubscriptionsError](src/resources/event-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventSubscriptionApi.describeEventSubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventSubscriptionApi.DescribeEventSubscriptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyEventSubscription(request: EventSubscriptionApi.ModifyEventSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, EventSubscriptionApi.ModifyEventSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an existing Amazon DocumentDB event notification subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventSubscriptionApi.modifyEventSubscription({
    body2: { subscriptionName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type EventSubscriptionApi.ModifyEventSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventSubscriptionApi
  .modifyEventSubscription({ body2: { subscriptionName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyEventSubscriptionRequest](src/models/action-modify-event-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventSubscriptionApi.modifyEventSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventSubscriptionApi.ModifyEventSubscriptionError](src/resources/event-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventSubscriptionApi.modifyEventSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventSubscriptionApi.ModifyEventSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GlobalClusterApi

> Source: [GlobalClusterApi](src/resources/global-cluster-api.ts)

<details>
<summary><code>createGlobalCluster(request: GlobalClusterApi.CreateGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, GlobalClusterApi.CreateGlobalClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to 10 read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance. You can create a global cluster that is initially empty, and then add a primary and a secondary to it. Or you can specify an existing cluster during the create operation, and this cluster becomes the primary of the global cluster. This action only applies to Amazon DocumentDB clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.globalClusterApi.createGlobalCluster({
    body2: { globalClusterIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GlobalClusterApi.CreateGlobalClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalClusterApi
  .createGlobalCluster({ body2: { globalClusterIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateGlobalClusterRequest](src/models/action-create-global-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalClusterApi.createGlobalCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GlobalClusterApi.CreateGlobalClusterError](src/resources/global-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalClusterApi.createGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GlobalClusterApi.CreateGlobalClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGlobalCluster(request: GlobalClusterApi.DeleteGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, GlobalClusterApi.DeleteGlobalClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster. This action only applies to Amazon DocumentDB clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.globalClusterApi.deleteGlobalCluster({
    body2: { globalClusterIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GlobalClusterApi.DeleteGlobalClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalClusterApi
  .deleteGlobalCluster({ body2: { globalClusterIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteGlobalClusterRequest](src/models/action-delete-global-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalClusterApi.deleteGlobalCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GlobalClusterApi.DeleteGlobalClusterError](src/resources/global-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalClusterApi.deleteGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GlobalClusterApi.DeleteGlobalClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGlobalClusters(request: GlobalClusterApi.DescribeGlobalClustersRequest, options?: RequestOptions): ApiPromise&lt;undefined, GlobalClusterApi.DescribeGlobalClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about Amazon DocumentDB global clusters. This API supports pagination. This action only applies to Amazon DocumentDB clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.globalClusterApi.describeGlobalClusters({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type GlobalClusterApi.DescribeGlobalClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalClusterApi.describeGlobalClusters({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeGlobalClustersRequest](src/models/action-describe-global-clusters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalClusterApi.describeGlobalClusters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GlobalClusterApi.DescribeGlobalClustersError](src/resources/global-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalClusterApi.describeGlobalClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GlobalClusterApi.DescribeGlobalClustersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyGlobalCluster(request: GlobalClusterApi.ModifyGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, GlobalClusterApi.ModifyGlobalClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request. This action only applies to Amazon DocumentDB clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.globalClusterApi.modifyGlobalCluster({
    body2: { globalClusterIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GlobalClusterApi.ModifyGlobalClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalClusterApi
  .modifyGlobalCluster({ body2: { globalClusterIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyGlobalClusterRequest](src/models/action-modify-global-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalClusterApi.modifyGlobalCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GlobalClusterApi.ModifyGlobalClusterError](src/resources/global-cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalClusterApi.modifyGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GlobalClusterApi.ModifyGlobalClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>addSourceIdentifierToSubscription(request: Operations.AddSourceIdentifierToSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AddSourceIdentifierToSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a source identifier to an existing event notification subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.addSourceIdentifierToSubscription({
    body2: { subscriptionName: "some example string", sourceIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AddSourceIdentifierToSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .addSourceIdentifierToSubscription({
    body2: { subscriptionName: "some example string", sourceIdentifier: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddSourceIdentifierToSubscriptionRequest](src/models/action-add-source-identifier-to-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.addSourceIdentifierToSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AddSourceIdentifierToSubscriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.addSourceIdentifierToSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AddSourceIdentifierToSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>applyPendingMaintenanceAction(request: Operations.ApplyPendingMaintenanceActionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ApplyPendingMaintenanceActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.applyPendingMaintenanceAction({
    body2: {
      resourceIdentifier: "some example string",
      applyAction: "some example string",
      optInType: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ApplyPendingMaintenanceActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .applyPendingMaintenanceAction({
    body2: {
      resourceIdentifier: "some example string",
      applyAction: "some example string",
      optInType: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionApplyPendingMaintenanceActionRequest](src/models/action-apply-pending-maintenance-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.applyPendingMaintenanceAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ApplyPendingMaintenanceActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.applyPendingMaintenanceAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ApplyPendingMaintenanceActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>applyPendingMaintenanceAction1(request?: Operations.ApplyPendingMaintenanceAction1Request, options?: RequestOptions): ApiPromise&lt;ApplyPendingMaintenanceActionOutput, Operations.ApplyPendingMaintenanceAction1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The type of pending maintenance action to be applied to the resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.applyPendingMaintenanceAction1();
  // TODO: Handle 'response' of type ApplyPendingMaintenanceActionOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ApplyPendingMaintenanceAction1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.applyPendingMaintenanceAction1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApplyPendingMaintenanceActionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PendingActionRequest](src/models/pending-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.applyPendingMaintenanceAction1(request)`

- **OnSuccess**: <code>[ApplyPendingMaintenanceActionOutput](src/models/apply-pending-maintenance-action-output.ts)</code>
- **OnError**: throws <code>[Operations.ApplyPendingMaintenanceAction1Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.applyPendingMaintenanceAction1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApplyPendingMaintenanceActionOutput, Operations.ApplyPendingMaintenanceAction1Error&gt;</code>, with `result.value` of type <code>[ApplyPendingMaintenanceActionOutput](src/models/apply-pending-maintenance-action-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>copyClusterSnapshot(request: Operations.CopyClusterSnapshotRequest, options?: RequestOptions): ApiPromise&lt;CopyClusterSnapshotOutput, Operations.CopyClusterSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copies a snapshot of an elastic cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.copyClusterSnapshot({
    snapshotArn: "some example string",
    body: { targetSnapshotName: "sampleSnapshotName" },
  });
  // TODO: Handle 'response' of type CopyClusterSnapshotOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CopyClusterSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .copyClusterSnapshot({
    snapshotArn: "some example string",
    body: { targetSnapshotName: "sampleSnapshotName" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CopyClusterSnapshotOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>snapshotArn</code> | <code>string</code> | The Amazon Resource Name (ARN) identifier of the elastic cluster snapshot. |
| <code>body?</code> | <code>[ClusterSnapshotCopyRequest](src/models/cluster-snapshot-copy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.copyClusterSnapshot(request)`

- **OnSuccess**: <code>[CopyClusterSnapshotOutput](src/models/copy-cluster-snapshot-output.ts)</code>
- **OnError**: throws <code>[Operations.CopyClusterSnapshotError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.copyClusterSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CopyClusterSnapshotOutput, Operations.CopyClusterSnapshotError&gt;</code>, with `result.value` of type <code>[CopyClusterSnapshotOutput](src/models/copy-cluster-snapshot-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>copyDbClusterParameterGroup(request: Operations.CopyDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CopyDbClusterParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copies the specified cluster parameter group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.copyDbClusterParameterGroup({
    body2: {
      sourceDbClusterParameterGroupIdentifier: "some example string",
      targetDbClusterParameterGroupIdentifier: "some example string",
      targetDbClusterParameterGroupDescription: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CopyDbClusterParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .copyDbClusterParameterGroup({
    body2: {
      sourceDbClusterParameterGroupIdentifier: "some example string",
      targetDbClusterParameterGroupIdentifier: "some example string",
      targetDbClusterParameterGroupDescription: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCopyDbClusterParameterGroupRequest](src/models/action-copy-db-cluster-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.copyDbClusterParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CopyDbClusterParameterGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.copyDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CopyDbClusterParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>copyDbClusterSnapshot(request: Operations.CopyDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CopyDbClusterSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copies a snapshot of a cluster. To copy a cluster snapshot from a shared manual cluster snapshot, SourceDBClusterSnapshotIdentifier must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region. To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by TargetDBClusterSnapshotIdentifier while that cluster snapshot is in the copying status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.copyDbClusterSnapshot({
    body2: {
      sourceDbClusterSnapshotIdentifier: "some example string",
      targetDbClusterSnapshotIdentifier: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CopyDbClusterSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .copyDbClusterSnapshot({
    body2: {
      sourceDbClusterSnapshotIdentifier: "some example string",
      targetDbClusterSnapshotIdentifier: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCopyDbClusterSnapshotRequest](src/models/action-copy-db-cluster-snapshot-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.copyDbClusterSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CopyDbClusterSnapshotError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.copyDbClusterSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CopyDbClusterSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbInstance(request: Operations.DeleteDbInstanceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteDbInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a previously provisioned instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteDbInstance({ body2: { dbInstanceIdentifier: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteDbInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteDbInstance({ body2: { dbInstanceIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteDbInstanceRequest](src/models/action-delete-db-instance-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteDbInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteDbInstanceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteDbInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteDbInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCertificates(request: Operations.DescribeCertificatesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for this Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeCertificates({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeCertificates({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeCertificatesRequest](src/models/action-describe-certificates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeCertificates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeCertificatesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeCertificatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterParameters(request: Operations.DescribeDbClusterParametersRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeDbClusterParametersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the detailed parameter list for a particular cluster parameter group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeDbClusterParameters({
    body2: { dbClusterParameterGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDbClusterParametersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDbClusterParameters({ body2: { dbClusterParameterGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbClusterParametersRequest](src/models/action-describe-db-cluster-parameters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDbClusterParameters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeDbClusterParametersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDbClusterParameters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeDbClusterParametersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterSnapshotAttributes(request: Operations.DescribeDbClusterSnapshotAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeDbClusterSnapshotAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot. When you share snapshots with other Amazon Web Services accounts, DescribeDBClusterSnapshotAttributes returns the restore attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If all is included in the list of values for the restore attribute, then the manual cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeDbClusterSnapshotAttributes({
    body2: { dbClusterSnapshotIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDbClusterSnapshotAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDbClusterSnapshotAttributes({ body2: { dbClusterSnapshotIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbClusterSnapshotAttributesRequest](src/models/action-describe-db-cluster-snapshot-attributes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDbClusterSnapshotAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeDbClusterSnapshotAttributesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDbClusterSnapshotAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeDbClusterSnapshotAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbEngineVersions(request: Operations.DescribeDbEngineVersionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the available engines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeDbEngineVersions({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeDbEngineVersions({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbEngineVersionsRequest](src/models/action-describe-db-engine-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDbEngineVersions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeDbEngineVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEngineDefaultClusterParameters(request: Operations.DescribeEngineDefaultClusterParametersRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the default engine and system parameter information for the cluster database engine.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEngineDefaultClusterParameters({
    body2: { dbParameterGroupFamily: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeEngineDefaultClusterParameters({ body2: { dbParameterGroupFamily: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeEngineDefaultClusterParametersRequest](src/models/action-describe-engine-default-cluster-parameters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEngineDefaultClusterParameters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeEngineDefaultClusterParameters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventCategories(request: Operations.DescribeEventCategoriesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays a list of categories for all event source types, or, if specified, for a specified source type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEventCategories({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeEventCategories({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeEventCategoriesRequest](src/models/action-describe-event-categories-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEventCategories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeEventCategories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEvents(request: Operations.DescribeEventsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns events related to instances, security groups, snapshots, and DB parameter groups for the past 14 days. You can obtain events specific to a particular DB instance, security group, snapshot, or parameter group by providing the name as a parameter. By default, the events of the past hour are returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEvents({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeEvents({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeEventsRequest](src/models/action-describe-events-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOrderableDbInstanceOptions(request: Operations.DescribeOrderableDbInstanceOptionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of orderable instance options for the specified engine.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeOrderableDbInstanceOptions({ body2: { engine: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeOrderableDbInstanceOptions({ body2: { engine: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeOrderableDbInstanceOptionsRequest](src/models/action-describe-orderable-db-instance-options-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeOrderableDbInstanceOptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeOrderableDbInstanceOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePendingMaintenanceActions(request: Operations.DescribePendingMaintenanceActionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribePendingMaintenanceActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of resources (for example, instances) that have at least one pending maintenance action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describePendingMaintenanceActions({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribePendingMaintenanceActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describePendingMaintenanceActions({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribePendingMaintenanceActionsRequest](src/models/action-describe-pending-maintenance-actions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describePendingMaintenanceActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribePendingMaintenanceActionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describePendingMaintenanceActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribePendingMaintenanceActionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeServerlessV2PlatformVersions(request: Operations.DescribeServerlessV2PlatformVersionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the properties of specific platform versions for Amazon DocumentDB Serverless v2.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeServerlessV2PlatformVersions({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeServerlessV2PlatformVersions({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeServerlessV2PlatformVersionsRequest](src/models/action-describe-serverless-v2-platform-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeServerlessV2PlatformVersions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeServerlessV2PlatformVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>failoverDbCluster(request: Operations.FailoverDbClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.FailoverDbClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Forces a failover for a cluster. A failover for a cluster promotes one of the Amazon DocumentDB replicas (read-only instances) in the cluster to be the primary instance (the cluster writer). If the primary instance fails, Amazon DocumentDB automatically fails over to an Amazon DocumentDB replica, if one exists. You can force a failover when you want to simulate a failure of a primary instance for testing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.failoverDbCluster({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.FailoverDbClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.failoverDbCluster({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionFailoverDbClusterRequest](src/models/action-failover-db-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.failoverDbCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.FailoverDbClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.failoverDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.FailoverDbClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>failoverGlobalCluster(request: Operations.FailoverGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.FailoverGlobalClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Promotes the specified secondary DB cluster to be the primary DB cluster in the global cluster when failing over a global cluster occurs. Use this operation to respond to an unplanned event, such as a regional disaster in the primary region. Failing over can result in a loss of write transaction data that wasn't replicated to the chosen secondary before the failover event occurred. However, the recovery process that promotes a DB instance on the chosen seconday DB cluster to be the primary writer DB instance guarantees that the data is in a transactionally consistent state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.failoverGlobalCluster({
    body2: {
      globalClusterIdentifier: "some example string",
      targetDbClusterIdentifier: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.FailoverGlobalClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .failoverGlobalCluster({
    body2: {
      globalClusterIdentifier: "some example string",
      targetDbClusterIdentifier: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionFailoverGlobalClusterRequest](src/models/action-failover-global-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.failoverGlobalCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.FailoverGlobalClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.failoverGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.FailoverGlobalClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPendingMaintenanceAction(request: Operations.GetPendingMaintenanceActionRequest, options?: RequestOptions): ApiPromise&lt;GetPendingMaintenanceActionOutput, Operations.GetPendingMaintenanceActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all maintenance actions that are pending.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getPendingMaintenanceAction({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type GetPendingMaintenanceActionOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPendingMaintenanceActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPendingMaintenanceAction({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPendingMaintenanceActionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | Retrieves pending maintenance actions for a specific Amazon Resource Name (ARN). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPendingMaintenanceAction(request)`

- **OnSuccess**: <code>[GetPendingMaintenanceActionOutput](src/models/get-pending-maintenance-action-output.ts)</code>
- **OnError**: throws <code>[Operations.GetPendingMaintenanceActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPendingMaintenanceAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPendingMaintenanceActionOutput, Operations.GetPendingMaintenanceActionError&gt;</code>, with `result.value` of type <code>[GetPendingMaintenanceActionOutput](src/models/get-pending-maintenance-action-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClusterSnapshots2(request?: Operations.ListClusterSnapshots2Request, options?: RequestOptions): ApiPromise&lt;ListClusterSnapshotsOutput, Operations.ListClusterSnapshots2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about snapshots for a specified elastic cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listClusterSnapshots2();
  // TODO: Handle 'response' of type ListClusterSnapshotsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListClusterSnapshots2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listClusterSnapshots2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListClusterSnapshotsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterArn?</code> | <code>string</code> | The ARN identifier of the elastic cluster. |
| <code>nextToken?</code> | <code>string</code> | A pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond this token, up to the value specified by max-results. If there is no more data in the responce, the nextToken will not be returned. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of elastic cluster snapshot results to receive in the response. |
| <code>snapshotType?</code> | <code>string</code> | The type of cluster snapshots to be returned. You can specify one of the following values: automated - Return all cluster snapshots that Amazon DocumentDB has automatically created for your Amazon Web Services account. manual - Return all cluster snapshots that you have manually created for your Amazon Web Services account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listClusterSnapshots2(request)`

- **OnSuccess**: <code>[ListClusterSnapshotsOutput](src/models/list-cluster-snapshots-output.ts)</code>
- **OnError**: throws <code>[Operations.ListClusterSnapshots2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listClusterSnapshots2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListClusterSnapshotsOutput, Operations.ListClusterSnapshots2Error&gt;</code>, with `result.value` of type <code>[ListClusterSnapshotsOutput](src/models/list-cluster-snapshots-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClusters2(request?: Operations.ListClusters2Request, options?: RequestOptions): ApiPromise&lt;ListClustersOutput, Operations.ListClusters2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about provisioned Amazon DocumentDB elastic clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listClusters2();
  // TODO: Handle 'response' of type ListClustersOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListClusters2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listClusters2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListClustersOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond this token, up to the value specified by max-results. If there is no more data in the responce, the nextToken will not be returned. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of elastic cluster snapshot results to receive in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listClusters2(request)`

- **OnSuccess**: <code>[ListClustersOutput](src/models/list-clusters-output.ts)</code>
- **OnError**: throws <code>[Operations.ListClusters2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listClusters2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListClustersOutput, Operations.ListClusters2Error&gt;</code>, with `result.value` of type <code>[ListClustersOutput](src/models/list-clusters-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPendingMaintenanceActions(request?: Operations.ListPendingMaintenanceActionsRequest, options?: RequestOptions): ApiPromise&lt;ListPendingMaintenanceActionsOutput, Operations.ListPendingMaintenanceActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of all maintenance actions that are pending.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listPendingMaintenanceActions();
  // TODO: Handle 'response' of type ListPendingMaintenanceActionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPendingMaintenanceActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listPendingMaintenanceActions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPendingMaintenanceActionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by maxResults. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to include in the response. If more records exist than the specified maxResults value, a pagination token (marker) is included in the response so that the remaining results can be retrieved. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPendingMaintenanceActions(request)`

- **OnSuccess**: <code>[ListPendingMaintenanceActionsOutput](src/models/list-pending-maintenance-actions-output.ts)</code>
- **OnError**: throws <code>[Operations.ListPendingMaintenanceActionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPendingMaintenanceActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPendingMaintenanceActionsOutput, Operations.ListPendingMaintenanceActionsError&gt;</code>, with `result.value` of type <code>[ListPendingMaintenanceActionsOutput](src/models/list-pending-maintenance-actions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbClusterSnapshotAttribute(request: Operations.ModifyDbClusterSnapshotAttributeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyDbClusterSnapshotAttributeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an attribute and values to, or removes an attribute and values from, a manual cluster snapshot. To share a manual cluster snapshot with other Amazon Web Services accounts, specify restore as the AttributeName, and use the ValuesToAdd parameter to add a list of IDs of the Amazon Web Services accounts that are authorized to restore the manual cluster snapshot. Use the value all to make the manual cluster snapshot public, which means that it can be copied or restored by all Amazon Web Services accounts. Do not add the all value for any manual cluster snapshots that contain private information that you don't want available to all Amazon Web Services accounts. If a manual cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon Web Services account IDs for the ValuesToAdd parameter. You can't use all as a value for that parameter in this case.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyDbClusterSnapshotAttribute({
    body2: { dbClusterSnapshotIdentifier: "some example string", attributeName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyDbClusterSnapshotAttributeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyDbClusterSnapshotAttribute({
    body2: { dbClusterSnapshotIdentifier: "some example string", attributeName: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyDbClusterSnapshotAttributeRequest](src/models/action-modify-db-cluster-snapshot-attribute-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyDbClusterSnapshotAttribute(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyDbClusterSnapshotAttributeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyDbClusterSnapshotAttribute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyDbClusterSnapshotAttributeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbInstance(request: Operations.ModifyDbInstanceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyDbInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyDbInstance({ body2: { dbInstanceIdentifier: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyDbInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyDbInstance({ body2: { dbInstanceIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyDbInstanceRequest](src/models/action-modify-db-instance-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyDbInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyDbInstanceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyDbInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyDbInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootDbInstance(request: Operations.RebootDbInstanceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RebootDbInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. Rebooting an instance restarts the database engine service. Rebooting an instance results in a momentary outage, during which the instance status is set to rebooting.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rebootDbInstance({ body2: { dbInstanceIdentifier: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RebootDbInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rebootDbInstance({ body2: { dbInstanceIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRebootDbInstanceRequest](src/models/action-reboot-db-instance-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rebootDbInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RebootDbInstanceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rebootDbInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RebootDbInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFromGlobalCluster(request: Operations.RemoveFromGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RemoveFromGlobalClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. This action only applies to Amazon DocumentDB clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.removeFromGlobalCluster({
    body2: { globalClusterIdentifier: "some example string", dbClusterIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveFromGlobalClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeFromGlobalCluster({
    body2: { globalClusterIdentifier: "some example string", dbClusterIdentifier: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveFromGlobalClusterRequest](src/models/action-remove-from-global-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeFromGlobalCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RemoveFromGlobalClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeFromGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RemoveFromGlobalClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeSourceIdentifierFromSubscription(request: Operations.RemoveSourceIdentifierFromSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RemoveSourceIdentifierFromSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a source identifier from an existing Amazon DocumentDB event notification subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.removeSourceIdentifierFromSubscription({
    body2: { subscriptionName: "some example string", sourceIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveSourceIdentifierFromSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeSourceIdentifierFromSubscription({
    body2: { subscriptionName: "some example string", sourceIdentifier: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveSourceIdentifierFromSubscriptionRequest](src/models/action-remove-source-identifier-from-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeSourceIdentifierFromSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RemoveSourceIdentifierFromSubscriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeSourceIdentifierFromSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RemoveSourceIdentifierFromSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreClusterFromSnapshot(request: Operations.RestoreClusterFromSnapshotRequest, options?: RequestOptions): ApiPromise&lt;RestoreClusterFromSnapshotOutput, Operations.RestoreClusterFromSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores an elastic cluster from a snapshot.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.restoreClusterFromSnapshot({ snapshotArn: "some example string" });
  // TODO: Handle 'response' of type RestoreClusterFromSnapshotOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.RestoreClusterFromSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .restoreClusterFromSnapshot({ snapshotArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestoreClusterFromSnapshotOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>snapshotArn</code> | <code>string</code> | The ARN identifier of the elastic cluster snapshot. |
| <code>body?</code> | <code>[ClusterSnapshotRestoreRequest](src/models/cluster-snapshot-restore-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.restoreClusterFromSnapshot(request)`

- **OnSuccess**: <code>[RestoreClusterFromSnapshotOutput](src/models/restore-cluster-from-snapshot-output.ts)</code>
- **OnError**: throws <code>[Operations.RestoreClusterFromSnapshotError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.restoreClusterFromSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestoreClusterFromSnapshotOutput, Operations.RestoreClusterFromSnapshotError&gt;</code>, with `result.value` of type <code>[RestoreClusterFromSnapshotOutput](src/models/restore-cluster-from-snapshot-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startCluster(request: Operations.StartClusterRequest, options?: RequestOptions): ApiPromise&lt;StartClusterOutput, Operations.StartClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restarts the stopped elastic cluster that is specified by clusterARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startCluster({ clusterArn: "some example string" });
  // TODO: Handle 'response' of type StartClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startCluster({ clusterArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartClusterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterArn</code> | <code>string</code> | The ARN identifier of the elastic cluster. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startCluster(request)`

- **OnSuccess**: <code>[StartClusterOutput](src/models/start-cluster-output.ts)</code>
- **OnError**: throws <code>[Operations.StartClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartClusterOutput, Operations.StartClusterError&gt;</code>, with `result.value` of type <code>[StartClusterOutput](src/models/start-cluster-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopCluster(request: Operations.StopClusterRequest, options?: RequestOptions): ApiPromise&lt;StopClusterOutput, Operations.StopClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the running elastic cluster that is specified by clusterArn. The elastic cluster must be in the available state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopCluster({ clusterArn: "some example string" });
  // TODO: Handle 'response' of type StopClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.stopCluster({ clusterArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopClusterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterArn</code> | <code>string</code> | The ARN identifier of the elastic cluster. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopCluster(request)`

- **OnSuccess**: <code>[StopClusterOutput](src/models/stop-cluster-output.ts)</code>
- **OnError**: throws <code>[Operations.StopClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopClusterOutput, Operations.StopClusterError&gt;</code>, with `result.value` of type <code>[StopClusterOutput](src/models/stop-cluster-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>switchoverGlobalCluster(request: Operations.SwitchoverGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SwitchoverGlobalClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Switches over the specified secondary Amazon DocumentDB cluster to be the new primary Amazon DocumentDB cluster in the global database cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.switchoverGlobalCluster({
    body2: {
      globalClusterIdentifier: "some example string",
      targetDbClusterIdentifier: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SwitchoverGlobalClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .switchoverGlobalCluster({
    body2: {
      globalClusterIdentifier: "some example string",
      targetDbClusterIdentifier: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSwitchoverGlobalClusterRequest](src/models/action-switchover-global-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.switchoverGlobalCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SwitchoverGlobalClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.switchoverGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SwitchoverGlobalClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TagApi

> Source: [TagApi](src/resources/tag-api.ts)

<details>
<summary><code>addTagsToResource(request: TagApi.AddTagsToResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.AddTagsToResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a Condition statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.addTagsToResource({ body2: { resourceName: "some example string", tags: [{}] } });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.AddTagsToResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .addTagsToResource({ body2: { resourceName: "some example string", tags: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddTagsToResourceRequest](src/models/action-add-tags-to-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.addTagsToResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.AddTagsToResourceError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.addTagsToResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.AddTagsToResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: TagApi.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all tags on an Amazon DocumentDB resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.listTagsForResource({ body2: { resourceName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .listTagsForResource({ body2: { resourceName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListTagsForResourceRequest](src/models/action-list-tags-for-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.ListTagsForResourceError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApi(request: TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all tags on a elastic cluster resource

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagApi.listTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApi({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .listTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApi({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN identifier of the elastic cluster resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.listTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApi(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.listTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, TagApi.ListTagsForResourceAmazonDocumentDbWithMongoDbCompatibilityTagApiError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTagsFromResource(request: TagApi.RemoveTagsFromResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.RemoveTagsFromResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes metadata tags from an Amazon DocumentDB resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.removeTagsFromResource({
    body2: { resourceName: "some example string", tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.RemoveTagsFromResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .removeTagsFromResource({
    body2: { resourceName: "some example string", tagKeys: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveTagsFromResourceRequest](src/models/action-remove-tags-from-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.removeTagsFromResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.RemoveTagsFromResourceError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.removeTagsFromResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.RemoveTagsFromResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: TagApi.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, TagApi.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds metadata tags to an elastic cluster resource

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagApi.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type TagApi.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN identifier of the elastic cluster resource. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[TagApi.TagResourceError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, TagApi.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: TagApi.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, TagApi.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes metadata tags from an elastic cluster resource

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagApi.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type TagApi.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN identifier of the elastic cluster resource. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys to be removed from the elastic cluster resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[TagApi.UntagResourceError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, TagApi.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDocumentdbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

