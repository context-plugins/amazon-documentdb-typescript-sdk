import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyDbClusterSnapshotAttributeMessage = {
  /** The identifier for the cluster snapshot to modify the attributes for. */
  dbClusterSnapshotIdentifier: string;
  /**
   * The name of the cluster snapshot attribute to modify. To manage authorization for other Amazon
   * Web Services accounts to copy or restore a manual cluster snapshot, set this value to restore.
   */
  attributeName: string;
  /**
   * A list of cluster snapshot attributes to add to the attribute specified by AttributeName. To
   * authorize other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set
   * this list to include one or more Amazon Web Services account IDs. To make the manual cluster
   * snapshot restorable by any Amazon Web Services account, set it to all. Do not add the all value
   * for any manual cluster snapshots that contain private information that you don't want to be
   * available to all Amazon Web Services accounts.
   */
  valuesToAdd?: string[];
  /**
   * A list of cluster snapshot attributes to remove from the attribute specified by AttributeName.
   * To remove authorization for other Amazon Web Services accounts to copy or restore a manual
   * cluster snapshot, set this list to include one or more Amazon Web Services account identifiers.
   * To remove authorization for any Amazon Web Services account to copy or restore the cluster
   * snapshot, set it to all . If you specify all, an Amazon Web Services account whose account ID
   * is explicitly added to the restore attribute can still copy or restore a manual cluster
   * snapshot.
   */
  valuesToRemove?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDbClusterSnapshotAttributeMessageSchema: Schema<ModifyDbClusterSnapshotAttributeMessage> =
  s.object<ModifyDbClusterSnapshotAttributeMessage>(
    {
      dbClusterSnapshotIdentifier: s.string(),
      attributeName: s.string(),
      valuesToAdd: s.optional(s.array(s.string())),
      valuesToRemove: s.optional(s.array(s.string())),
      _keysMap: {
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
        attributeName: "AttributeName",
        valuesToAdd: "ValuesToAdd",
        valuesToRemove: "ValuesToRemove",
      },
    },
    { additionalProperties: s.json() },
  );
