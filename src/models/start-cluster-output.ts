import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSchema, type Cluster } from "./cluster.js";

export type StartClusterOutput = {
  cluster: Cluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startClusterOutputSchema: Schema<StartClusterOutput> = s.object<StartClusterOutput>(
  {
    cluster: clusterSchema,
  },
  { additionalProperties: s.json() },
);
