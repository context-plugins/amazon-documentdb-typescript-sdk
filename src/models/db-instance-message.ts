import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbInstanceSchema, type DbInstance } from "./db-instance.js";

export type DbInstanceMessage = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Detailed information about one or more instances. */
  dbInstances?: DbInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbInstanceMessageSchema: Schema<DbInstanceMessage> = s.object<DbInstanceMessage>(
  {
    marker: s.optional(s.string()),
    dbInstances: s.optional(s.array(s.lazy(() => dbInstanceSchema))),
    _keysMap: {
      marker: "Marker",
      dbInstances: "DBInstances",
    },
  },
  { additionalProperties: s.json() },
);
