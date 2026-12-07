import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterInList = {
  /** The name of the elastic cluster. */
  clusterName: string;
  /** The ARN identifier of the elastic cluster. */
  clusterArn: string;
  /** The status of the elastic cluster. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterInListSchema: Schema<ClusterInList> = s.object<ClusterInList>(
  {
    clusterName: s.string(),
    clusterArn: s.string(),
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
