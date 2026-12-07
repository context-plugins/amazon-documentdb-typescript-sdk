import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidDbParameterGroupStateFaultError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidDbParameterGroupStateFaultErrorSchema: Schema<InvalidDbParameterGroupStateFaultError> =
  s.object<InvalidDbParameterGroupStateFaultError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
