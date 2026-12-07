import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTagsFromResourceMessage = {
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

export const removeTagsFromResourceMessageSchema: Schema<RemoveTagsFromResourceMessage> =
  s.object<RemoveTagsFromResourceMessage>(
    {
      resourceName: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        resourceName: "ResourceName",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
