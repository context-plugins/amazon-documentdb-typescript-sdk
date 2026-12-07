import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterInListSchema, type ClusterInList } from "./cluster-in-list.js";

export type ListClustersOutput = {
  /** A list of Amazon DocumentDB elastic clusters. */
  clusters?: ClusterInList[];
  /**
   * A pagination token provided by a previous request. If this parameter is specified, the response
   * includes only records beyond this token, up to the value specified by max-results. If there is
   * no more data in the responce, the nextToken will not be returned.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClustersOutputSchema: Schema<ListClustersOutput> = s.object<ListClustersOutput>(
  {
    clusters: s.optional(s.array(s.lazy(() => clusterInListSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
