import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Endpoint = {
  /** Specifies the DNS address of the instance. */
  address?: string;
  /** Specifies the port that the database engine is listening on. */
  port?: number;
  /** Specifies the ID that Amazon Route 53 assigns when you create a hosted zone. */
  hostedZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointSchema: Schema<Endpoint> = s.object<Endpoint>(
  {
    address: s.optional(s.string()),
    port: s.optional(s.int()),
    hostedZoneId: s.optional(s.string()),
    _keysMap: {
      address: "Address",
      port: "Port",
      hostedZoneId: "HostedZoneId",
    },
  },
  { additionalProperties: s.json() },
);
