import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGlobalClusterMessage = {
  /** The cluster identifier of the global cluster being deleted. */
  globalClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGlobalClusterMessageSchema: Schema<DeleteGlobalClusterMessage> =
  s.object<DeleteGlobalClusterMessage>(
    {
      globalClusterIdentifier: s.string(),
      _keysMap: {
        globalClusterIdentifier: "GlobalClusterIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
