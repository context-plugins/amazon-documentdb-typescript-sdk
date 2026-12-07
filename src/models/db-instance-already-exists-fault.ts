import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbInstanceAlreadyExistsFault = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbInstanceAlreadyExistsFaultSchema: Schema<DbInstanceAlreadyExistsFault> =
  s.object<DbInstanceAlreadyExistsFault>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
