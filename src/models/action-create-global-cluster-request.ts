import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateGlobalClusterRequest = {
  /** @default "CreateGlobalCluster" */
  action?: "CreateGlobalCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The cluster identifier of the new global cluster. */
  globalClusterIdentifier: string;
  /**
   * The Amazon Resource Name (ARN) to use as the primary cluster of the global cluster. This
   * parameter is optional.
   */
  sourceDbClusterIdentifier?: string;
  /** The name of the database engine to be used for this cluster. */
  engine?: string;
  /** The engine version of the global cluster. */
  engineVersion?: string;
  /**
   * The deletion protection setting for the new global cluster. The global cluster can't be deleted
   * when deletion protection is enabled.
   */
  deletionProtection?: boolean;
  /**
   * The name for your database of up to 64 alpha-numeric characters. If you do not provide a name,
   * Amazon DocumentDB will not create a database in the global cluster you are creating.
   */
  databaseName?: string;
  /** The storage encryption setting for the new global cluster. */
  storageEncrypted?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateGlobalClusterRequestSchema: Schema<ActionCreateGlobalClusterRequest> =
  s.object<ActionCreateGlobalClusterRequest>(
    {
      action: s.defaulted(s.literal("CreateGlobalCluster"), "CreateGlobalCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      globalClusterIdentifier: s.string(),
      sourceDbClusterIdentifier: s.optional(s.string()),
      engine: s.optional(s.string()),
      engineVersion: s.optional(s.string()),
      deletionProtection: s.optional(s.boolean()),
      databaseName: s.optional(s.string()),
      storageEncrypted: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        globalClusterIdentifier: "GlobalClusterIdentifier",
        sourceDbClusterIdentifier: "SourceDBClusterIdentifier",
        engine: "Engine",
        engineVersion: "EngineVersion",
        deletionProtection: "DeletionProtection",
        databaseName: "DatabaseName",
        storageEncrypted: "StorageEncrypted",
      },
    },
    { additionalProperties: s.json() },
  );
