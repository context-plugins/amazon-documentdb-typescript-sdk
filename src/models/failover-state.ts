import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type FailoverState = {
  /**
   * The current status of the global cluster. Possible values are as follows: pending – The service
   * received a request to switch over or fail over the global cluster. The global cluster's primary
   * cluster and the specified secondary cluster are being verified before the operation starts.
   * failing-over – The chosen secondary cluster is being promoted to become the new primary cluster
   * to fail over the global cluster. cancelling – The request to switch over or fail over the
   * global cluster was cancelled and the primary cluster and the selected secondary cluster are
   * returning to their previous states.
   */
  status?: Status;
  /**
   * The Amazon Resource Name (ARN) of the Amazon DocumentDB cluster that is currently being
   * demoted, and which is associated with this state.
   */
  fromDbClusterArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon DocumentDB cluster that is currently being
   * promoted, and which is associated with this state.
   */
  toDbClusterArn?: string;
  /**
   * Indicates whether the operation is a global switchover or a global failover. If data loss is
   * allowed, then the operation is a global failover. Otherwise, it's a switchover.
   */
  isDataLossAllowed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverStateSchema: Schema<FailoverState> = s.object<FailoverState>(
  {
    status: s.optional(s.lazy(() => statusSchema)),
    fromDbClusterArn: s.optional(s.string()),
    toDbClusterArn: s.optional(s.string()),
    isDataLossAllowed: s.optional(s.boolean()),
    _keysMap: {
      status: "Status",
      fromDbClusterArn: "FromDbClusterArn",
      toDbClusterArn: "ToDbClusterArn",
      isDataLossAllowed: "IsDataLossAllowed",
    },
  },
  { additionalProperties: s.json() },
);
