import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbInstanceSchema, type DbInstance } from "./db-instance.js";

export type ModifyDbInstanceResult = {
  dbInstance?: DbInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDbInstanceResultSchema: Schema<ModifyDbInstanceResult> = s.object<ModifyDbInstanceResult>(
  {
    dbInstance: s.optional(s.lazy(() => dbInstanceSchema)),
    _keysMap: {
      dbInstance: "DBInstance",
    },
  },
  { additionalProperties: s.json() },
);
