import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbInstanceNotFoundFaultError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbInstanceNotFoundFaultErrorSchema: Schema<DbInstanceNotFoundFaultError> =
  s.object<DbInstanceNotFoundFaultError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
