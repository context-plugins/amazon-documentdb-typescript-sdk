import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbEngineVersionSchema, type DbEngineVersion } from "./db-engine-version.js";

export type DbEngineVersionMessage = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Detailed information about one or more engine versions. */
  dbEngineVersions?: DbEngineVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbEngineVersionMessageSchema: Schema<DbEngineVersionMessage> = s.object<DbEngineVersionMessage>(
  {
    marker: s.optional(s.string()),
    dbEngineVersions: s.optional(s.array(s.lazy(() => dbEngineVersionSchema))),
    _keysMap: {
      marker: "Marker",
      dbEngineVersions: "DBEngineVersions",
    },
  },
  { additionalProperties: s.json() },
);
