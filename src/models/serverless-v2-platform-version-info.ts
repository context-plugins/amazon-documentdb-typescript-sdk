import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverlessV2FeaturesSupportSchema,
  type ServerlessV2FeaturesSupport,
} from "./serverless-v2-features-support.js";

export type ServerlessV2PlatformVersionInfo = {
  /** The version number of the serverless platform. */
  serverlessV2PlatformVersion?: string;
  /** The description of the serverless platform. */
  serverlessV2PlatformVersionDescription?: string;
  /** The name of the database engine. */
  engine?: string;
  serverlessV2FeaturesSupport?: ServerlessV2FeaturesSupport;
  /**
   * The status of the serverless platform. Valid statuses are the following: enabled - The platform
   * version is in use. disabled - The platform version is not in use.
   */
  status?: string;
  /**
   * Specifies whether this platform version is the default version for the engine. The default
   * platform version is the version used for new DB clusters.
   */
  isDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverlessV2PlatformVersionInfoSchema: Schema<ServerlessV2PlatformVersionInfo> =
  s.object<ServerlessV2PlatformVersionInfo>(
    {
      serverlessV2PlatformVersion: s.optional(s.string()),
      serverlessV2PlatformVersionDescription: s.optional(s.string()),
      engine: s.optional(s.string()),
      serverlessV2FeaturesSupport: s.optional(s.lazy(() => serverlessV2FeaturesSupportSchema)),
      status: s.optional(s.string()),
      isDefault: s.optional(s.boolean()),
      _keysMap: {
        serverlessV2PlatformVersion: "ServerlessV2PlatformVersion",
        serverlessV2PlatformVersionDescription: "ServerlessV2PlatformVersionDescription",
        engine: "Engine",
        serverlessV2FeaturesSupport: "ServerlessV2FeaturesSupport",
        status: "Status",
        isDefault: "IsDefault",
      },
    },
    { additionalProperties: s.json() },
  );
