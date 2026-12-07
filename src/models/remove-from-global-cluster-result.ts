import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalClusterSchema, type GlobalCluster } from "./global-cluster.js";

export type RemoveFromGlobalClusterResult = {
  globalCluster?: GlobalCluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeFromGlobalClusterResultSchema: Schema<RemoveFromGlobalClusterResult> =
  s.object<RemoveFromGlobalClusterResult>(
    {
      globalCluster: s.optional(s.lazy(() => globalClusterSchema)),
      _keysMap: {
        globalCluster: "GlobalCluster",
      },
    },
    { additionalProperties: s.json() },
  );
