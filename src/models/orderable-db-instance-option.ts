import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityZoneSchema, type AvailabilityZone } from "./availability-zone.js";

export type OrderableDbInstanceOption = {
  /** The engine type of an instance. */
  engine?: string;
  /** The engine version of an instance. */
  engineVersion?: string;
  /** The instance class for an instance. */
  dbInstanceClass?: string;
  /** The license model for an instance. */
  licenseModel?: string;
  /** A list of Availability Zones for an instance. */
  availabilityZones?: AvailabilityZone[];
  /** Indicates whether an instance is in a virtual private cloud (VPC). */
  vpc?: boolean;
  /** The storage type to associate with the DB cluster */
  storageType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderableDbInstanceOptionSchema: Schema<OrderableDbInstanceOption> =
  s.object<OrderableDbInstanceOption>(
    {
      engine: s.optional(s.string()),
      engineVersion: s.optional(s.string()),
      dbInstanceClass: s.optional(s.string()),
      licenseModel: s.optional(s.string()),
      availabilityZones: s.optional(s.array(s.lazy(() => availabilityZoneSchema))),
      vpc: s.optional(s.boolean()),
      storageType: s.optional(s.string()),
      _keysMap: {
        engine: "Engine",
        engineVersion: "EngineVersion",
        dbInstanceClass: "DBInstanceClass",
        licenseModel: "LicenseModel",
        availabilityZones: "AvailabilityZones",
        vpc: "Vpc",
        storageType: "StorageType",
      },
    },
    { additionalProperties: s.json() },
  );
