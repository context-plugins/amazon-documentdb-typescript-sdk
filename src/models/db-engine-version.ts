import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverlessV2FeaturesSupportSchema,
  type ServerlessV2FeaturesSupport,
} from "./serverless-v2-features-support.js";
import { upgradeTargetSchema, type UpgradeTarget } from "./upgrade-target.js";

export type DbEngineVersion = {
  /** The name of the database engine. */
  engine?: string;
  /** The version number of the database engine. */
  engineVersion?: string;
  /** The name of the parameter group family for the database engine. */
  dbParameterGroupFamily?: string;
  /** The description of the database engine. */
  dbEngineDescription?: string;
  /** The description of the database engine version. */
  dbEngineVersionDescription?: string;
  /** A list of engine versions that this database engine version can be upgraded to. */
  validUpgradeTarget?: UpgradeTarget[];
  /**
   * The types of logs that the database engine has available for export to Amazon CloudWatch Logs.
   */
  exportableLogTypes?: string[];
  /**
   * A value that indicates whether the engine version supports exporting the log types specified by
   * ExportableLogTypes to CloudWatch Logs.
   */
  supportsLogExportsToCloudwatchLogs?: boolean;
  /**
   * A list of the supported CA certificate identifiers. For more information, see Updating Your
   * Amazon DocumentDB TLS Certificates and Encrypting Data in Transit in the Amazon DocumentDB
   * Developer Guide.
   */
  supportedCaCertificateIdentifiers?: string[];
  /**
   * Indicates whether the engine version supports rotating the server certificate without rebooting
   * the DB instance.
   */
  supportsCertificateRotationWithoutRestart?: boolean;
  serverlessV2FeaturesSupport?: ServerlessV2FeaturesSupport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbEngineVersionSchema: Schema<DbEngineVersion> = s.object<DbEngineVersion>(
  {
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    dbParameterGroupFamily: s.optional(s.string()),
    dbEngineDescription: s.optional(s.string()),
    dbEngineVersionDescription: s.optional(s.string()),
    validUpgradeTarget: s.optional(s.array(s.lazy(() => upgradeTargetSchema))),
    exportableLogTypes: s.optional(s.array(s.string())),
    supportsLogExportsToCloudwatchLogs: s.optional(s.boolean()),
    supportedCaCertificateIdentifiers: s.optional(s.array(s.string())),
    supportsCertificateRotationWithoutRestart: s.optional(s.boolean()),
    serverlessV2FeaturesSupport: s.optional(s.lazy(() => serverlessV2FeaturesSupportSchema)),
    _keysMap: {
      engine: "Engine",
      engineVersion: "EngineVersion",
      dbParameterGroupFamily: "DBParameterGroupFamily",
      dbEngineDescription: "DBEngineDescription",
      dbEngineVersionDescription: "DBEngineVersionDescription",
      validUpgradeTarget: "ValidUpgradeTarget",
      exportableLogTypes: "ExportableLogTypes",
      supportsLogExportsToCloudwatchLogs: "SupportsLogExportsToCloudwatchLogs",
      supportedCaCertificateIdentifiers: "SupportedCACertificateIdentifiers",
      supportsCertificateRotationWithoutRestart: "SupportsCertificateRotationWithoutRestart",
      serverlessV2FeaturesSupport: "ServerlessV2FeaturesSupport",
    },
  },
  { additionalProperties: s.json() },
);
