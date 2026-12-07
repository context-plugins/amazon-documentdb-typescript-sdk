import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterSnapshotAlreadyExistsFaultError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSnapshotAlreadyExistsFaultErrorSchema: Schema<DbClusterSnapshotAlreadyExistsFaultError> =
  s.object<DbClusterSnapshotAlreadyExistsFaultError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
