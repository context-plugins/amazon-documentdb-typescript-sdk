import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThrottlingException = {
  message: string;
  /** The number of seconds to wait before retrying the operation. */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttlingExceptionSchema: Schema<ThrottlingException> = s.object<ThrottlingException>(
  {
    message: s.string(),
    retryAfterSeconds: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
