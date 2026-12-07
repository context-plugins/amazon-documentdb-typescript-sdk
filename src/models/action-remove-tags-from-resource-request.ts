import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRemoveTagsFromResourceRequest = {
  /** @default "RemoveTagsFromResource" */
  action?: "RemoveTagsFromResource";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The Amazon DocumentDB resource that the tags are removed from. This value is an Amazon Resource
   * Name (ARN).
   */
  resourceName: string;
  /** The tag key (name) of the tag to be removed. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRemoveTagsFromResourceRequestSchema: Schema<ActionRemoveTagsFromResourceRequest> =
  s.object<ActionRemoveTagsFromResourceRequest>(
    {
      action: s.defaulted(s.literal("RemoveTagsFromResource"), "RemoveTagsFromResource"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      resourceName: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceName: "ResourceName",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
