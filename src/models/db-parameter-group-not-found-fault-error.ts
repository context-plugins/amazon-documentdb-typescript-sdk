import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbParameterGroupNotFoundFaultError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbParameterGroupNotFoundFaultErrorSchema: Schema<DbParameterGroupNotFoundFaultError> =
  s.object<DbParameterGroupNotFoundFaultError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
