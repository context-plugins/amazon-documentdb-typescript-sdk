import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbSubnetGroupAlreadyExistsFault = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbSubnetGroupAlreadyExistsFaultSchema: Schema<DbSubnetGroupAlreadyExistsFault> =
  s.object<DbSubnetGroupAlreadyExistsFault>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
