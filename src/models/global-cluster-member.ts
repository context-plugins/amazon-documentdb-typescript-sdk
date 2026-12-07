import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { synchronizationStatusSchema, type SynchronizationStatus } from "./synchronization-status.js";

export type GlobalClusterMember = {
  /** The Amazon Resource Name (ARN) for each Amazon DocumentDB cluster. */
  dbClusterArn?: string;
  /**
   * The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Amazon
   * DocumentDB global cluster.
   */
  readers?: string[];
  /**
   * Specifies whether the Amazon DocumentDB cluster is the primary cluster (that is, has read-write
   * capability) for the Amazon DocumentDB global cluster with which it is associated.
   */
  isWriter?: boolean;
  /** The status of synchronization of each Amazon DocumentDB cluster in the global cluster. */
  synchronizationStatus?: SynchronizationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalClusterMemberSchema: Schema<GlobalClusterMember> = s.object<GlobalClusterMember>(
  {
    dbClusterArn: s.optional(s.string()),
    readers: s.optional(s.array(s.string())),
    isWriter: s.optional(s.boolean()),
    synchronizationStatus: s.optional(s.lazy(() => synchronizationStatusSchema)),
    _keysMap: {
      dbClusterArn: "DBClusterArn",
      readers: "Readers",
      isWriter: "IsWriter",
      synchronizationStatus: "SynchronizationStatus",
    },
  },
  { additionalProperties: s.json() },
);
