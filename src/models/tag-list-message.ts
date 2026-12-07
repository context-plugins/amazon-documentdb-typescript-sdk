import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagListMessage = {
  /** A list of one or more tags. */
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagListMessageSchema: Schema<TagListMessage> = s.object<TagListMessage>(
  {
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);
