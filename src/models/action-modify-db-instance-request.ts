import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyDbInstanceRequest = {
  /** @default "ModifyDBInstance" */
  action?: "ModifyDBInstance";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The instance identifier. This value is stored as a lowercase string. Constraints: Must match
   * the identifier of an existing DBInstance.
   */
  dbInstanceIdentifier: string;
  /**
   * The new compute and memory capacity of the instance; for example, db.r5.large. Not all instance
   * classes are available in all Amazon Web Services Regions. If you modify the instance class, an
   * outage occurs during the change. The change is applied during the next maintenance window,
   * unless ApplyImmediately is specified as true for this request. Default: Uses existing setting.
   */
  dbInstanceClass?: string;
  /**
   * Specifies whether the modifications in this request and any pending modifications are
   * asynchronously applied as soon as possible, regardless of the PreferredMaintenanceWindow
   * setting for the instance. If this parameter is set to false, changes to the instance are
   * applied during the next maintenance window. Some parameter changes can cause an outage and are
   * applied on the next reboot. Default: false
   */
  applyImmediately?: boolean;
  /**
   * The weekly time range (in UTC) during which system maintenance can occur, which might result in
   * an outage. Changing this parameter doesn't result in an outage except in the following
   * situation, and the change is asynchronously applied as soon as possible. If there are pending
   * actions that cause a reboot, and the maintenance window is changed to include the current time,
   * changing this parameter causes a reboot of the instance. If you are moving this window to the
   * current time, there must be at least 30 minutes between the current time and end of the window
   * to ensure that pending changes are app
   */
  preferredMaintenanceWindow?: string;
  /**
   * This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor
   * version upgrades regardless of the value set.
   */
  autoMinorVersionUpgrade?: boolean;
  /**
   * The new instance identifier for the instance when renaming an instance. When you change the
   * instance identifier, an instance reboot occurs immediately if you set Apply Immediately to
   * true. It occurs during the next maintenance window if you set Apply Immediately to false. This
   * value is stored as a lowercase string. Constraints: Must contain from 1 to 63 letters, numbers,
   * or hyphens. The first character must be a letter. Cannot end with a hyphen or contain two
   * consecutive hyphens. Example: mydbinstance
   */
  newDbInstanceIdentifier?: string;
  /** Indicates the certificate that needs to be associated with the instance. */
  caCertificateIdentifier?: string;
  /**
   * A value that indicates whether to copy all tags from the DB instance to snapshots of the DB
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
   * Specifies whether the DB instance is restarted when you rotate your SSL/TLS certificate. By
   * default, the DB instance is restarted when you rotate your SSL/TLS certificate. The certificate
   * is not updated until the DB instance is restarted. Set this parameter only if you are not using
   * SSL/TLS to connect to the DB instance. If you are using SSL/TLS to connect to the DB instance,
   * see Updating Your Amazon DocumentDB TLS Certificates and Encrypting Data in Transit in the
   * Amazon DocumentDB Developer Guide.
   */
  certificateRotationRestart?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyDbInstanceRequestSchema: Schema<ActionModifyDbInstanceRequest> =
  s.object<ActionModifyDbInstanceRequest>(
    {
      action: s.defaulted(s.literal("ModifyDBInstance"), "ModifyDBInstance"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbInstanceIdentifier: s.string(),
      dbInstanceClass: s.optional(s.string()),
      applyImmediately: s.optional(s.boolean()),
      preferredMaintenanceWindow: s.optional(s.string()),
      autoMinorVersionUpgrade: s.optional(s.boolean()),
      newDbInstanceIdentifier: s.optional(s.string()),
      caCertificateIdentifier: s.optional(s.string()),
      copyTagsToSnapshot: s.optional(s.boolean()),
      promotionTier: s.optional(s.int()),
      enablePerformanceInsights: s.optional(s.boolean()),
      performanceInsightsKmsKeyId: s.optional(s.string()),
      certificateRotationRestart: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbInstanceIdentifier: "DBInstanceIdentifier",
        dbInstanceClass: "DBInstanceClass",
        applyImmediately: "ApplyImmediately",
        preferredMaintenanceWindow: "PreferredMaintenanceWindow",
        autoMinorVersionUpgrade: "AutoMinorVersionUpgrade",
        newDbInstanceIdentifier: "NewDBInstanceIdentifier",
        caCertificateIdentifier: "CACertificateIdentifier",
        copyTagsToSnapshot: "CopyTagsToSnapshot",
        promotionTier: "PromotionTier",
        enablePerformanceInsights: "EnablePerformanceInsights",
        performanceInsightsKmsKeyId: "PerformanceInsightsKMSKeyId",
        certificateRotationRestart: "CertificateRotationRestart",
      },
    },
    { additionalProperties: s.json() },
  );
