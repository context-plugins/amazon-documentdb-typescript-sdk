import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the source type for this event. */
export const SourceTypeEvent = {
  DbInstance: "db-instance",
  DbParameterGroup: "db-parameter-group",
  DbSecurityGroup: "db-security-group",
  DbSnapshot: "db-snapshot",
  DbCluster: "db-cluster",
  DbClusterSnapshot: "db-cluster-snapshot",
} as const;
export type SourceTypeEvent = (typeof SourceTypeEvent)[keyof typeof SourceTypeEvent] | (string & {});

export const sourceTypeEventSchema: EnumSchema<SourceTypeEvent> = s.enumOf<SourceTypeEvent>(SourceTypeEvent);
