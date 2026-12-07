import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AmazonDocumentdbApi } from "./resources/amazon-documentdb-api.js";
import { ClusterApi } from "./resources/cluster-api.js";
import { ClusterSnapshotApi } from "./resources/cluster-snapshot-api.js";
import { DbClusterApi } from "./resources/db-cluster-api.js";
import { DbClusterParameterGroupApi } from "./resources/db-cluster-parameter-group-api.js";
import { DbClusterSnapshotApi } from "./resources/db-cluster-snapshot-api.js";
import { DbSubnetGroupApi } from "./resources/db-subnet-group-api.js";
import { EventSubscriptionApi } from "./resources/event-subscription-api.js";
import { GlobalClusterApi } from "./resources/global-cluster-api.js";
import { Operations } from "./resources/operations.js";
import { TagApi } from "./resources/tag-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon DocumentDB with MongoDB compatibility. 5
 * operation(s).
 */
export class AmazonDocumentdbClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #amazonDocumentdbApi?: AmazonDocumentdbApi;
  #clusterApi?: ClusterApi;
  #clusterSnapshotApi?: ClusterSnapshotApi;
  #dbClusterApi?: DbClusterApi;
  #dbClusterParameterGroupApi?: DbClusterParameterGroupApi;
  #dbClusterSnapshotApi?: DbClusterSnapshotApi;
  #dbSubnetGroupApi?: DbSubnetGroupApi;
  #eventSubscriptionApi?: EventSubscriptionApi;
  #globalClusterApi?: GlobalClusterApi;
  #operations?: Operations;
  #tagApi?: TagApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_DOCUMENTDB_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonDocumentdbClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get amazonDocumentdbApi(): AmazonDocumentdbApi {
    return (this.#amazonDocumentdbApi ??= new AmazonDocumentdbApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get clusterApi(): ClusterApi {
    return (this.#clusterApi ??= new ClusterApi(this.#rawClient, this.#servers, this.#auth));
  }

  get clusterSnapshotApi(): ClusterSnapshotApi {
    return (this.#clusterSnapshotApi ??= new ClusterSnapshotApi(this.#rawClient, this.#servers, this.#auth));
  }

  get dbClusterApi(): DbClusterApi {
    return (this.#dbClusterApi ??= new DbClusterApi(this.#rawClient, this.#servers, this.#auth));
  }

  get dbClusterParameterGroupApi(): DbClusterParameterGroupApi {
    return (this.#dbClusterParameterGroupApi ??= new DbClusterParameterGroupApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dbClusterSnapshotApi(): DbClusterSnapshotApi {
    return (this.#dbClusterSnapshotApi ??= new DbClusterSnapshotApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dbSubnetGroupApi(): DbSubnetGroupApi {
    return (this.#dbSubnetGroupApi ??= new DbSubnetGroupApi(this.#rawClient, this.#servers, this.#auth));
  }

  get eventSubscriptionApi(): EventSubscriptionApi {
    return (this.#eventSubscriptionApi ??= new EventSubscriptionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get globalClusterApi(): GlobalClusterApi {
    return (this.#globalClusterApi ??= new GlobalClusterApi(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get tagApi(): TagApi {
    return (this.#tagApi ??= new TagApi(this.#rawClient, this.#servers, this.#auth));
  }
}
