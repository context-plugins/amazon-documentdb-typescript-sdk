import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDbInstanceMessage = {
  /**
   * The instance identifier for the instance to be deleted. This parameter isn't case sensitive.
   * Constraints: Must match the name of an existing instance.
   */
  dbInstanceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbInstanceMessageSchema: Schema<DeleteDbInstanceMessage> =
  s.object<DeleteDbInstanceMessage>(
    {
      dbInstanceIdentifier: s.string(),
      _keysMap: {
        dbInstanceIdentifier: "DBInstanceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
