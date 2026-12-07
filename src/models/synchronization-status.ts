import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of synchronization of each Amazon DocumentDB cluster in the global cluster. */
export const SynchronizationStatus = {
  Connected: "connected",
  PendingResync: "pending-resync",
} as const;
export type SynchronizationStatus =
  | (typeof SynchronizationStatus)[keyof typeof SynchronizationStatus]
  | (string & {});

export const synchronizationStatusSchema: EnumSchema<SynchronizationStatus> =
  s.enumOf<SynchronizationStatus>(SynchronizationStatus);
