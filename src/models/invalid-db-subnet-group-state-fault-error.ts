import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidDbSubnetGroupStateFaultError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidDbSubnetGroupStateFaultErrorSchema: Schema<InvalidDbSubnetGroupStateFaultError> =
  s.object<InvalidDbSubnetGroupStateFaultError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
