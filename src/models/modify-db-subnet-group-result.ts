import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbSubnetGroupSchema, type DbSubnetGroup } from "./db-subnet-group.js";

export type ModifyDbSubnetGroupResult = {
  dbSubnetGroup?: DbSubnetGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDbSubnetGroupResultSchema: Schema<ModifyDbSubnetGroupResult> =
  s.object<ModifyDbSubnetGroupResult>(
    {
      dbSubnetGroup: s.optional(s.lazy(() => dbSubnetGroupSchema)),
      _keysMap: {
        dbSubnetGroup: "DBSubnetGroup",
      },
    },
    { additionalProperties: s.json() },
  );
