import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  orderableDbInstanceOptionSchema,
  type OrderableDbInstanceOption,
} from "./orderable-db-instance-option.js";

export type OrderableDbInstanceOptionsMessage = {
  /** The options that are available for a particular orderable instance. */
  orderableDbInstanceOptions?: OrderableDbInstanceOption[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderableDbInstanceOptionsMessageSchema: Schema<OrderableDbInstanceOptionsMessage> =
  s.object<OrderableDbInstanceOptionsMessage>(
    {
      orderableDbInstanceOptions: s.optional(s.array(s.lazy(() => orderableDbInstanceOptionSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        orderableDbInstanceOptions: "OrderableDBInstanceOptions",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
