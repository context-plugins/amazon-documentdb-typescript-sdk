import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteGlobalClusterRequest = {
  /** @default "DeleteGlobalCluster" */
  action?: "DeleteGlobalCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The cluster identifier of the global cluster being deleted. */
  globalClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteGlobalClusterRequestSchema: Schema<ActionDeleteGlobalClusterRequest> =
  s.object<ActionDeleteGlobalClusterRequest>(
    {
      action: s.defaulted(s.literal("DeleteGlobalCluster"), "DeleteGlobalCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      globalClusterIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        globalClusterIdentifier: "GlobalClusterIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
