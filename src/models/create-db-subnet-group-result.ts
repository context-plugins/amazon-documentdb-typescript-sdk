import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbSubnetGroupSchema, type DbSubnetGroup } from "./db-subnet-group.js";

export type CreateDbSubnetGroupResult = {
  dbSubnetGroup?: DbSubnetGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbSubnetGroupResultSchema: Schema<CreateDbSubnetGroupResult> =
  s.object<CreateDbSubnetGroupResult>(
    {
      dbSubnetGroup: s.optional(s.lazy(() => dbSubnetGroupSchema)),
      _keysMap: {
        dbSubnetGroup: "DBSubnetGroup",
      },
    },
    { additionalProperties: s.json() },
  );
