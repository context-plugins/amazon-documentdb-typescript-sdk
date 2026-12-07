import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveFromGlobalClusterMessage = {
  /** The cluster identifier to detach from the Amazon DocumentDB global cluster. */
  globalClusterIdentifier: string;
  /**
   * The Amazon Resource Name (ARN) identifying the cluster that was detached from the Amazon
   * DocumentDB global cluster.
   */
  dbClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeFromGlobalClusterMessageSchema: Schema<RemoveFromGlobalClusterMessage> =
  s.object<RemoveFromGlobalClusterMessage>(
    {
      globalClusterIdentifier: s.string(),
      dbClusterIdentifier: s.string(),
      _keysMap: {
        globalClusterIdentifier: "GlobalClusterIdentifier",
        dbClusterIdentifier: "DbClusterIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
