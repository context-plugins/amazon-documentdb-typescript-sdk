import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates when to apply parameter updates. */
export const ApplyMethod = {
  Immediate: "immediate",
  PendingReboot: "pending-reboot",
} as const;
export type ApplyMethod = (typeof ApplyMethod)[keyof typeof ApplyMethod] | (string & {});

export const applyMethodSchema: EnumSchema<ApplyMethod> = s.enumOf<ApplyMethod>(ApplyMethod);
