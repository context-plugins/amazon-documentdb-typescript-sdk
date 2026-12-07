import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterSnapshotAttribute = {
  /**
   * The name of the manual cluster snapshot attribute. The attribute named restore refers to the
   * list of Amazon Web Services accounts that have permission to copy or restore the manual cluster
   * snapshot.
   */
  attributeName?: string;
  /**
   * The values for the manual cluster snapshot attribute. If the AttributeName field is set to
   * restore, then this element returns a list of IDs of the Amazon Web Services accounts that are
   * authorized to copy or restore the manual cluster snapshot. If a value of all is in the list,
   * then the manual cluster snapshot is public and available for any Amazon Web Services account to
   * copy or restore.
   */
  attributeValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSnapshotAttributeSchema: Schema<DbClusterSnapshotAttribute> =
  s.object<DbClusterSnapshotAttribute>(
    {
      attributeName: s.optional(s.string()),
      attributeValues: s.optional(s.array(s.string())),
      _keysMap: {
        attributeName: "AttributeName",
        attributeValues: "AttributeValues",
      },
    },
    { additionalProperties: s.json() },
  );
