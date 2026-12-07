import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbSubnetGroupSchema, type DbSubnetGroup } from "./db-subnet-group.js";

export type DbSubnetGroupMessage = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Detailed information about one or more subnet groups. */
  dbSubnetGroups?: DbSubnetGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbSubnetGroupMessageSchema: Schema<DbSubnetGroupMessage> = s.object<DbSubnetGroupMessage>(
  {
    marker: s.optional(s.string()),
    dbSubnetGroups: s.optional(s.array(s.lazy(() => dbSubnetGroupSchema))),
    _keysMap: {
      marker: "Marker",
      dbSubnetGroups: "DBSubnetGroups",
    },
  },
  { additionalProperties: s.json() },
);
