import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDbClusterMessage = {
  /** The identifier of the cluster to restart. Example: docdb-2019-05-28-15-24-52 */
  dbClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDbClusterMessageSchema: Schema<StartDbClusterMessage> = s.object<StartDbClusterMessage>(
  {
    dbClusterIdentifier: s.string(),
    _keysMap: {
      dbClusterIdentifier: "DBClusterIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
