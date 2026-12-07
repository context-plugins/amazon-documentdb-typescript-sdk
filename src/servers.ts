import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://rds.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://docdb-elastic.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi: resolveBaseUrl(
      defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi: (subPath) => ({
      baseUrl: base.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi.region.decode(
        options.serverOptions?.defaultAmazonDocumentDbWithMongoDbCompatibilityClusterApi?.region,
      ),
    },
  };
}
