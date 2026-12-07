import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpgradeTarget = {
  /** The name of the upgrade target database engine. */
  engine?: string;
  /** The version number of the upgrade target database engine. */
  engineVersion?: string;
  /** The version of the database engine that an instance can be upgraded to. */
  description?: string;
  /**
   * A value that indicates whether the target version is applied to any source DB instances that
   * have AutoMinorVersionUpgrade set to true.
   */
  autoUpgrade?: boolean;
  /** A value that indicates whether a database engine is upgraded to a major version. */
  isMajorVersionUpgrade?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upgradeTargetSchema: Schema<UpgradeTarget> = s.object<UpgradeTarget>(
  {
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    description: s.optional(s.string()),
    autoUpgrade: s.optional(s.boolean()),
    isMajorVersionUpgrade: s.optional(s.boolean()),
    _keysMap: {
      engine: "Engine",
      engineVersion: "EngineVersion",
      description: "Description",
      autoUpgrade: "AutoUpgrade",
      isMajorVersionUpgrade: "IsMajorVersionUpgrade",
    },
  },
  { additionalProperties: s.json() },
);
