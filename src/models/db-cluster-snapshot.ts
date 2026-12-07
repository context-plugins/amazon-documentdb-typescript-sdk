import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterSnapshot = {
  /**
   * Provides the list of Amazon EC2 Availability Zones that instances in the cluster snapshot can
   * be restored in.
   */
  availabilityZones?: string[];
  /** Specifies the identifier for the cluster snapshot. */
  dbClusterSnapshotIdentifier?: string;
  /**
   * Specifies the cluster identifier of the cluster that this cluster snapshot was created from.
   */
  dbClusterIdentifier?: string;
  /** Provides the time when the snapshot was taken, in UTC. */
  snapshotCreateTime?: Date;
  /** Specifies the name of the database engine. */
  engine?: string;
  /** Specifies the status of this cluster snapshot. */
  status?: string;
  /** Specifies the port that the cluster was listening on at the time of the snapshot. */
  port?: number;
  /** Provides the virtual private cloud (VPC) ID that is associated with the cluster snapshot. */
  vpcId?: string;
  /** Specifies the time when the cluster was created, in Universal Coordinated Time (UTC). */
  clusterCreateTime?: Date;
  /** Provides the master user name for the cluster snapshot. */
  masterUsername?: string;
  /** Provides the version of the database engine for this cluster snapshot. */
  engineVersion?: string;
  /** Provides the type of the cluster snapshot. */
  snapshotType?: string;
  /** Specifies the percentage of the estimated data that has been transferred. */
  percentProgress?: number;
  /** Specifies whether the cluster snapshot is encrypted. */
  storageEncrypted?: boolean;
  /** If StorageEncrypted is true, the KMS key identifier for the encrypted cluster snapshot. */
  kmsKeyId?: string;
  /** The Amazon Resource Name (ARN) for the cluster snapshot. */
  dbClusterSnapshotArn?: string;
  /**
   * If the cluster snapshot was copied from a source cluster snapshot, the ARN for the source
   * cluster snapshot; otherwise, a null value.
   */
  sourceDbClusterSnapshotArn?: string;
  /**
   * Storage type associated with your cluster snapshot For information on storage types for Amazon
   * DocumentDB clusters, see Cluster storage configurations in the Amazon DocumentDB Developer
   * Guide. Valid values for storage type - standard | iopt1 Default value is standard
   */
  storageType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSnapshotSchema: Schema<DbClusterSnapshot> = s.object<DbClusterSnapshot>(
  {
    availabilityZones: s.optional(s.array(s.string())),
    dbClusterSnapshotIdentifier: s.optional(s.string()),
    dbClusterIdentifier: s.optional(s.string()),
    snapshotCreateTime: s.optional(s.dateTime()),
    engine: s.optional(s.string()),
    status: s.optional(s.string()),
    port: s.optional(s.int()),
    vpcId: s.optional(s.string()),
    clusterCreateTime: s.optional(s.dateTime()),
    masterUsername: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    snapshotType: s.optional(s.string()),
    percentProgress: s.optional(s.int()),
    storageEncrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    dbClusterSnapshotArn: s.optional(s.string()),
    sourceDbClusterSnapshotArn: s.optional(s.string()),
    storageType: s.optional(s.string()),
    _keysMap: {
      availabilityZones: "AvailabilityZones",
      dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
      dbClusterIdentifier: "DBClusterIdentifier",
      snapshotCreateTime: "SnapshotCreateTime",
      engine: "Engine",
      status: "Status",
      port: "Port",
      vpcId: "VpcId",
      clusterCreateTime: "ClusterCreateTime",
      masterUsername: "MasterUsername",
      engineVersion: "EngineVersion",
      snapshotType: "SnapshotType",
      percentProgress: "PercentProgress",
      storageEncrypted: "StorageEncrypted",
      kmsKeyId: "KmsKeyId",
      dbClusterSnapshotArn: "DBClusterSnapshotArn",
      sourceDbClusterSnapshotArn: "SourceDBClusterSnapshotArn",
      storageType: "StorageType",
    },
  },
  { additionalProperties: s.json() },
);
