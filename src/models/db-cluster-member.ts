import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterMember = {
  /** Specifies the instance identifier for this member of the cluster. */
  dbInstanceIdentifier?: string;
  /**
   * A value that is true if the cluster member is the primary instance for the cluster and false
   * otherwise.
   */
  isClusterWriter?: boolean;
  /** Specifies the status of the cluster parameter group for this member of the DB cluster. */
  dbClusterParameterGroupStatus?: string;
  /**
   * A value that specifies the order in which an Amazon DocumentDB replica is promoted to the
   * primary instance after a failure of the existing primary instance.
   */
  promotionTier?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterMemberSchema: Schema<DbClusterMember> = s.object<DbClusterMember>(
  {
    dbInstanceIdentifier: s.optional(s.string()),
    isClusterWriter: s.optional(s.boolean()),
    dbClusterParameterGroupStatus: s.optional(s.string()),
    promotionTier: s.optional(s.int()),
    _keysMap: {
      dbInstanceIdentifier: "DBInstanceIdentifier",
      isClusterWriter: "IsClusterWriter",
      dbClusterParameterGroupStatus: "DBClusterParameterGroupStatus",
      promotionTier: "PromotionTier",
    },
  },
  { additionalProperties: s.json() },
);
