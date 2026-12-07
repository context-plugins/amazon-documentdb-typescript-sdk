import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverlessV2PlatformVersionInfoSchema,
  type ServerlessV2PlatformVersionInfo,
} from "./serverless-v2-platform-version-info.js";

export type ServerlessV2PlatformVersionsMessage = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** A list of ServerlessV2PlatformVersionInfo elements. */
  serverlessV2PlatformVersions?: ServerlessV2PlatformVersionInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverlessV2PlatformVersionsMessageSchema: Schema<ServerlessV2PlatformVersionsMessage> =
  s.object<ServerlessV2PlatformVersionsMessage>(
    {
      marker: s.optional(s.string()),
      serverlessV2PlatformVersions: s.optional(s.array(s.lazy(() => serverlessV2PlatformVersionInfoSchema))),
      _keysMap: {
        marker: "Marker",
        serverlessV2PlatformVersions: "ServerlessV2PlatformVersions",
      },
    },
    { additionalProperties: s.json() },
  );
