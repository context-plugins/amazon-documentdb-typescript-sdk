import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetSchema, type Subnet } from "./subnet.js";

export type DbSubnetGroup = {
  /** The name of the subnet group. */
  dbSubnetGroupName?: string;
  /** Provides the description of the subnet group. */
  dbSubnetGroupDescription?: string;
  /** Provides the virtual private cloud (VPC) ID of the subnet group. */
  vpcId?: string;
  /** Provides the status of the subnet group. */
  subnetGroupStatus?: string;
  /** Detailed information about one or more subnets within a subnet group. */
  subnets?: Subnet[];
  /** The Amazon Resource Name (ARN) for the DB subnet group. */
  dbSubnetGroupArn?: string;
  /**
   * The network type of the DB subnet group. Valid Values: IPV4 | DUAL A DBSubnetGroup can support
   * only the IPv4 protocol or the IPv4 and the IPv6 protocols (DUAL).
   */
  supportedNetworkTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbSubnetGroupSchema: Schema<DbSubnetGroup> = s.object<DbSubnetGroup>(
  {
    dbSubnetGroupName: s.optional(s.string()),
    dbSubnetGroupDescription: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    subnetGroupStatus: s.optional(s.string()),
    subnets: s.optional(s.array(s.lazy(() => subnetSchema))),
    dbSubnetGroupArn: s.optional(s.string()),
    supportedNetworkTypes: s.optional(s.array(s.string())),
    _keysMap: {
      dbSubnetGroupName: "DBSubnetGroupName",
      dbSubnetGroupDescription: "DBSubnetGroupDescription",
      vpcId: "VpcId",
      subnetGroupStatus: "SubnetGroupStatus",
      subnets: "Subnets",
      dbSubnetGroupArn: "DBSubnetGroupArn",
      supportedNetworkTypes: "SupportedNetworkTypes",
    },
  },
  { additionalProperties: s.json() },
);
