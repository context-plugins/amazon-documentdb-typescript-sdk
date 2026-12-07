import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionAddTagsToResourceRequest = {
  /** @default "AddTagsToResource" */
  action?: "AddTagsToResource";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The Amazon DocumentDB resource that the tags are added to. This value is an Amazon Resource
   * Name .
   */
  resourceName: string;
  /** The tags to be assigned to the Amazon DocumentDB resource. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAddTagsToResourceRequestSchema: Schema<ActionAddTagsToResourceRequest> =
  s.object<ActionAddTagsToResourceRequest>(
    {
      action: s.defaulted(s.literal("AddTagsToResource"), "AddTagsToResource"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      resourceName: s.string(),
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceName: "ResourceName",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
