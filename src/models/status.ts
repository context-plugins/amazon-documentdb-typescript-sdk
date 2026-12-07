import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the global cluster. Possible values are as follows: pending – The service
 * received a request to switch over or fail over the global cluster. The global cluster's primary
 * cluster and the specified secondary cluster are being verified before the operation starts.
 * failing-over – The chosen secondary cluster is being promoted to become the new primary cluster
 * to fail over the global cluster. cancelling – The request to switch over or fail over the global
 * cluster was cancelled and the primary cluster and the selected secondary cluster are returning to
 * their previous states.
 */
export const Status = {
  Pending: "pending",
  FailingOver: "failing-over",
  Cancelling: "cancelling",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
