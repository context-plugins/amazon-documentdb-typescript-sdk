import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterRole = {
  /** The Amazon Resource Name (ARN) of the IAMrole that is associated with the DB cluster. */
  roleArn?: string;
  /**
   * Describes the state of association between the IAMrole and the cluster. The Status property
   * returns one of the following values: ACTIVE - The IAMrole ARN is associated with the cluster
   * and can be used to access other Amazon Web Services services on your behalf. PENDING - The
   * IAMrole ARN is being associated with the cluster. INVALID - The IAMrole ARN is associated with
   * the cluster, but the cluster cannot assume the IAMrole to access other Amazon Web Services
   * services on your behalf.
   */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterRoleSchema: Schema<DbClusterRole> = s.object<DbClusterRole>(
  {
    roleArn: s.optional(s.string()),
    status: s.optional(s.string()),
    _keysMap: {
      roleArn: "RoleArn",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
