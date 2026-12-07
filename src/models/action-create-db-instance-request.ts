import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateDbInstanceRequest = {
  /** @default "CreateDBInstance" */
  action?: "CreateDBInstance";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The instance identifier. This parameter is stored as a lowercase string. Constraints: Must
   * contain from 1 to 63 letters, numbers, or hyphens. The first character must be a letter. Cannot
   * end with a hyphen or contain two consecutive hyphens. Example: mydbinstance
   */
  dbInstanceIdentifier: string;
  /** The compute and memory capacity of the instance; for example, db.r5.large. */
  dbInstanceClass: string;
  /** The name of the database engine to be used for this instance. Valid value: docdb */
  engine: string;
  /**
   * The Amazon EC2 Availability Zone that the instance is created in. Default: A random,
   * system-chosen Availability Zone in the endpoint's Amazon Web Services Region. Example:
   * us-east-1d
   */
  availabilityZone?: string;
  /**
   * The time range each week during which system maintenance can occur, in Universal Coordinated
   * Time (UTC). Format: ddd:hh24:mi-ddd:hh24:mi The default is a 30-minute window selected at
   * random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random
   * day of the week. Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun Constraints: Minimum 30-minute
   * window.
   */
  preferredMaintenanceWindow?: string;
  /**
   * This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor
   * version upgrades regardless of the value set. Default: false
   */
  autoMinorVersionUpgrade?: boolean;
  /** The tags to be assigned to the instance. You can assign up to 10 tags to an instance. */
  tags?: Tag[];
  /** The identifier of the cluster that the instance will belong to. */
  dbClusterIdentifier: string;
  /**
   * A value that indicates whether to copy tags from the DB instance to snapshots of the DB
   * instance. By default, tags are not copied.
   */
  copyTagsToSnapshot?: boolean;
  /**
   * A value that specifies the order in which an Amazon DocumentDB replica is promoted to the
   * primary instance after a failure of the existing primary instance. Default: 1 Valid values:
   * 0-15
   */
  promotionTier?: number;
  /**
   * A value that indicates whether to enable Performance Insights for the DB Instance. For more
   * information, see Using Amazon Performance Insights.
   */
  enablePerformanceInsights?: boolean;
  /**
   * The KMS key identifier for encryption of Performance Insights data. The KMS key identifier is
   * the key ARN, key ID, alias ARN, or alias name for the KMS key. If you do not specify a value
   * for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a
   * default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a
   * different default KMS key for each Amazon Web Services region.
   */
  performanceInsightsKmsKeyId?: string;
  /**
   * The CA certificate identifier to use for the DB instance's server certificate. For more
   * information, see Updating Your Amazon DocumentDB TLS Certificates and Encrypting Data in
   * Transit in the Amazon DocumentDB Developer Guide.
   */
  caCertificateIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateDbInstanceRequestSchema: Schema<ActionCreateDbInstanceRequest> =
  s.object<ActionCreateDbInstanceRequest>(
    {
      action: s.defaulted(s.literal("CreateDBInstance"), "CreateDBInstance"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbInstanceIdentifier: s.string(),
      dbInstanceClass: s.string(),
      engine: s.string(),
      availabilityZone: s.optional(s.string()),
      preferredMaintenanceWindow: s.optional(s.string()),
      autoMinorVersionUpgrade: s.optional(s.boolean()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      dbClusterIdentifier: s.string(),
      copyTagsToSnapshot: s.optional(s.boolean()),
      promotionTier: s.optional(s.int()),
      enablePerformanceInsights: s.optional(s.boolean()),
      performanceInsightsKmsKeyId: s.optional(s.string()),
      caCertificateIdentifier: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbInstanceIdentifier: "DBInstanceIdentifier",
        dbInstanceClass: "DBInstanceClass",
        engine: "Engine",
        availabilityZone: "AvailabilityZone",
        preferredMaintenanceWindow: "PreferredMaintenanceWindow",
        autoMinorVersionUpgrade: "AutoMinorVersionUpgrade",
        tags: "Tags",
        dbClusterIdentifier: "DBClusterIdentifier",
        copyTagsToSnapshot: "CopyTagsToSnapshot",
        promotionTier: "PromotionTier",
        enablePerformanceInsights: "EnablePerformanceInsights",
        performanceInsightsKmsKeyId: "PerformanceInsightsKMSKeyId",
        caCertificateIdentifier: "CACertificateIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
