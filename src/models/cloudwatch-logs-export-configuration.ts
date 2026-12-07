import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudwatchLogsExportConfiguration = {
  /** The list of log types to enable. */
  enableLogTypes?: string[];
  /** The list of log types to disable. */
  disableLogTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudwatchLogsExportConfigurationSchema: Schema<CloudwatchLogsExportConfiguration> =
  s.object<CloudwatchLogsExportConfiguration>(
    {
      enableLogTypes: s.optional(s.array(s.string())),
      disableLogTypes: s.optional(s.array(s.string())),
      _keysMap: {
        enableLogTypes: "EnableLogTypes",
        disableLogTypes: "DisableLogTypes",
      },
    },
    { additionalProperties: s.json() },
  );
