import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCopyDbClusterParameterGroupRequest = {
  /** @default "CopyDBClusterParameterGroup" */
  action?: "CopyDBClusterParameterGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier or Amazon Resource Name (ARN) for the source cluster parameter group.
   * Constraints: Must specify a valid cluster parameter group. If the source cluster parameter
   * group is in the same Amazon Web Services Region as the copy, specify a valid parameter group
   * identifier; for example, my-db-cluster-param-group, or a valid ARN. If the source parameter
   * group is in a different Amazon Web Services Region than the copy, specify a valid cluster
   * parameter group ARN; for example,
   * arn:aws:rds:us-east-1:123456789012:sample-cluster:sample-parameter-group.
   */
  sourceDbClusterParameterGroupIdentifier: string;
  /**
   * The identifier for the copied cluster parameter group. Constraints: Cannot be null, empty, or
   * blank. Must contain from 1 to 255 letters, numbers, or hyphens. The first character must be a
   * letter. Cannot end with a hyphen or contain two consecutive hyphens. Example:
   * my-cluster-param-group1
   */
  targetDbClusterParameterGroupIdentifier: string;
  /** A description for the copied cluster parameter group. */
  targetDbClusterParameterGroupDescription: string;
  /** The tags that are to be assigned to the parameter group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCopyDbClusterParameterGroupRequestSchema: Schema<ActionCopyDbClusterParameterGroupRequest> =
  s.object<ActionCopyDbClusterParameterGroupRequest>(
    {
      action: s.defaulted(s.literal("CopyDBClusterParameterGroup"), "CopyDBClusterParameterGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      sourceDbClusterParameterGroupIdentifier: s.string(),
      targetDbClusterParameterGroupIdentifier: s.string(),
      targetDbClusterParameterGroupDescription: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        sourceDbClusterParameterGroupIdentifier: "SourceDBClusterParameterGroupIdentifier",
        targetDbClusterParameterGroupIdentifier: "TargetDBClusterParameterGroupIdentifier",
        targetDbClusterParameterGroupDescription: "TargetDBClusterParameterGroupDescription",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
