import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalClusterSchema, type GlobalCluster } from "./global-cluster.js";

export type GlobalClustersMessage = {
  marker?: string;
  globalClusters?: GlobalCluster[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalClustersMessageSchema: Schema<GlobalClustersMessage> = s.object<GlobalClustersMessage>(
  {
    marker: s.optional(s.string()),
    globalClusters: s.optional(s.array(s.lazy(() => globalClusterSchema))),
    _keysMap: {
      marker: "Marker",
      globalClusters: "GlobalClusters",
    },
  },
  { additionalProperties: s.json() },
);
