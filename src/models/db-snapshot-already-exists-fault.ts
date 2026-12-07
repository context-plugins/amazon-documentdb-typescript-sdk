import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbSnapshotAlreadyExistsFault = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbSnapshotAlreadyExistsFaultSchema: Schema<DbSnapshotAlreadyExistsFault> =
  s.object<DbSnapshotAlreadyExistsFault>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
