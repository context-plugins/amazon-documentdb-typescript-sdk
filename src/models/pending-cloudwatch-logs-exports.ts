import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PendingCloudwatchLogsExports = {
  /**
   * Log types that are in the process of being deactivated. After they are deactivated, these log
   * types aren't exported to CloudWatch Logs.
   */
  logTypesToEnable?: string[];
  /**
   * Log types that are in the process of being enabled. After they are enabled, these log types are
   * exported to Amazon CloudWatch Logs.
   */
  logTypesToDisable?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingCloudwatchLogsExportsSchema: Schema<PendingCloudwatchLogsExports> =
  s.object<PendingCloudwatchLogsExports>(
    {
      logTypesToEnable: s.optional(s.array(s.string())),
      logTypesToDisable: s.optional(s.array(s.string())),
      _keysMap: {
        logTypesToEnable: "LogTypesToEnable",
        logTypesToDisable: "LogTypesToDisable",
      },
    },
    { additionalProperties: s.json() },
  );
