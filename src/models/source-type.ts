import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event source to retrieve events for. If no value is specified, all events are returned. */
export const SourceType = {
  DbInstance: "db-instance",
  DbParameterGroup: "db-parameter-group",
  DbSecurityGroup: "db-security-group",
  DbSnapshot: "db-snapshot",
  DbCluster: "db-cluster",
  DbClusterSnapshot: "db-cluster-snapshot",
} as const;
export type SourceType = (typeof SourceType)[keyof typeof SourceType] | (string & {});

export const sourceTypeSchema: EnumSchema<SourceType> = s.enumOf<SourceType>(SourceType);
