import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Shard = {
  /** The ID of the shard. */
  shardId: string;
  /** The time when the shard was created in Universal Coordinated Time (UTC). */
  createTime: string;
  /** The current status of the shard. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shardSchema: Schema<Shard> = s.object<Shard>(
  {
    shardId: s.string(),
    createTime: s.string(),
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
