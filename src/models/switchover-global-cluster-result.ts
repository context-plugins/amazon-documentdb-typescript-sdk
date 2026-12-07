import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalClusterSchema, type GlobalCluster } from "./global-cluster.js";

export type SwitchoverGlobalClusterResult = {
  globalCluster?: GlobalCluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const switchoverGlobalClusterResultSchema: Schema<SwitchoverGlobalClusterResult> =
  s.object<SwitchoverGlobalClusterResult>(
    {
      globalCluster: s.optional(s.lazy(() => globalClusterSchema)),
      _keysMap: {
        globalCluster: "GlobalCluster",
      },
    },
    { additionalProperties: s.json() },
  );
