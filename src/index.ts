export { AmazonDocumentdbClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AmazonDocumentdbApi } from "./resources/amazon-documentdb-api.js";
export { ClusterApi } from "./resources/cluster-api.js";
export { ClusterSnapshotApi } from "./resources/cluster-snapshot-api.js";
export { DbClusterApi } from "./resources/db-cluster-api.js";
export { DbClusterParameterGroupApi } from "./resources/db-cluster-parameter-group-api.js";
export { DbClusterSnapshotApi } from "./resources/db-cluster-snapshot-api.js";
export { DbSubnetGroupApi } from "./resources/db-subnet-group-api.js";
export { EventSubscriptionApi } from "./resources/event-subscription-api.js";
export { GlobalClusterApi } from "./resources/global-cluster-api.js";
export { Operations } from "./resources/operations.js";
export { TagApi } from "./resources/tag-api.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export {
  actionAddSourceIdentifierToSubscriptionRequestSchema,
  type ActionAddSourceIdentifierToSubscriptionRequest,
} from "./models/action-add-source-identifier-to-subscription-request.js";
export {
  actionAddTagsToResourceRequestSchema,
  type ActionAddTagsToResourceRequest,
} from "./models/action-add-tags-to-resource-request.js";
export {
  actionApplyPendingMaintenanceActionRequestSchema,
  type ActionApplyPendingMaintenanceActionRequest,
} from "./models/action-apply-pending-maintenance-action-request.js";
export {
  actionCopyDbClusterParameterGroupRequestSchema,
  type ActionCopyDbClusterParameterGroupRequest,
} from "./models/action-copy-db-cluster-parameter-group-request.js";
export {
  actionCopyDbClusterSnapshotRequestSchema,
  type ActionCopyDbClusterSnapshotRequest,
} from "./models/action-copy-db-cluster-snapshot-request.js";
export {
  actionCreateDbClusterRequestSchema,
  type ActionCreateDbClusterRequest,
} from "./models/action-create-db-cluster-request.js";
export {
  actionCreateDbClusterParameterGroupRequestSchema,
  type ActionCreateDbClusterParameterGroupRequest,
} from "./models/action-create-db-cluster-parameter-group-request.js";
export {
  actionCreateDbClusterSnapshotRequestSchema,
  type ActionCreateDbClusterSnapshotRequest,
} from "./models/action-create-db-cluster-snapshot-request.js";
export {
  actionCreateDbInstanceRequestSchema,
  type ActionCreateDbInstanceRequest,
} from "./models/action-create-db-instance-request.js";
export {
  actionCreateDbSubnetGroupRequestSchema,
  type ActionCreateDbSubnetGroupRequest,
} from "./models/action-create-db-subnet-group-request.js";
export {
  actionCreateEventSubscriptionRequestSchema,
  type ActionCreateEventSubscriptionRequest,
} from "./models/action-create-event-subscription-request.js";
export {
  actionCreateGlobalClusterRequestSchema,
  type ActionCreateGlobalClusterRequest,
} from "./models/action-create-global-cluster-request.js";
export {
  actionDeleteDbClusterRequestSchema,
  type ActionDeleteDbClusterRequest,
} from "./models/action-delete-db-cluster-request.js";
export {
  actionDeleteDbClusterParameterGroupRequestSchema,
  type ActionDeleteDbClusterParameterGroupRequest,
} from "./models/action-delete-db-cluster-parameter-group-request.js";
export {
  actionDeleteDbClusterSnapshotRequestSchema,
  type ActionDeleteDbClusterSnapshotRequest,
} from "./models/action-delete-db-cluster-snapshot-request.js";
export {
  actionDeleteDbInstanceRequestSchema,
  type ActionDeleteDbInstanceRequest,
} from "./models/action-delete-db-instance-request.js";
export {
  actionDeleteDbSubnetGroupRequestSchema,
  type ActionDeleteDbSubnetGroupRequest,
} from "./models/action-delete-db-subnet-group-request.js";
export {
  actionDeleteEventSubscriptionRequestSchema,
  type ActionDeleteEventSubscriptionRequest,
} from "./models/action-delete-event-subscription-request.js";
export {
  actionDeleteGlobalClusterRequestSchema,
  type ActionDeleteGlobalClusterRequest,
} from "./models/action-delete-global-cluster-request.js";
export {
  actionDescribeCertificatesRequestSchema,
  type ActionDescribeCertificatesRequest,
} from "./models/action-describe-certificates-request.js";
export {
  actionDescribeDbClusterParameterGroupsRequestSchema,
  type ActionDescribeDbClusterParameterGroupsRequest,
} from "./models/action-describe-db-cluster-parameter-groups-request.js";
export {
  actionDescribeDbClusterParametersRequestSchema,
  type ActionDescribeDbClusterParametersRequest,
} from "./models/action-describe-db-cluster-parameters-request.js";
export {
  actionDescribeDbClusterSnapshotAttributesRequestSchema,
  type ActionDescribeDbClusterSnapshotAttributesRequest,
} from "./models/action-describe-db-cluster-snapshot-attributes-request.js";
export {
  actionDescribeDbClusterSnapshotsRequestSchema,
  type ActionDescribeDbClusterSnapshotsRequest,
} from "./models/action-describe-db-cluster-snapshots-request.js";
export {
  actionDescribeDbClustersRequestSchema,
  type ActionDescribeDbClustersRequest,
} from "./models/action-describe-db-clusters-request.js";
export {
  actionDescribeDbEngineVersionsRequestSchema,
  type ActionDescribeDbEngineVersionsRequest,
} from "./models/action-describe-db-engine-versions-request.js";
export {
  actionDescribeDbInstancesRequestSchema,
  type ActionDescribeDbInstancesRequest,
} from "./models/action-describe-db-instances-request.js";
export {
  actionDescribeDbSubnetGroupsRequestSchema,
  type ActionDescribeDbSubnetGroupsRequest,
} from "./models/action-describe-db-subnet-groups-request.js";
export {
  actionDescribeEngineDefaultClusterParametersRequestSchema,
  type ActionDescribeEngineDefaultClusterParametersRequest,
} from "./models/action-describe-engine-default-cluster-parameters-request.js";
export {
  actionDescribeEventCategoriesRequestSchema,
  type ActionDescribeEventCategoriesRequest,
} from "./models/action-describe-event-categories-request.js";
export {
  actionDescribeEventSubscriptionsRequestSchema,
  type ActionDescribeEventSubscriptionsRequest,
} from "./models/action-describe-event-subscriptions-request.js";
export {
  actionDescribeEventsRequestSchema,
  type ActionDescribeEventsRequest,
} from "./models/action-describe-events-request.js";
export {
  actionDescribeGlobalClustersRequestSchema,
  type ActionDescribeGlobalClustersRequest,
} from "./models/action-describe-global-clusters-request.js";
export {
  actionDescribeOrderableDbInstanceOptionsRequestSchema,
  type ActionDescribeOrderableDbInstanceOptionsRequest,
} from "./models/action-describe-orderable-db-instance-options-request.js";
export {
  actionDescribePendingMaintenanceActionsRequestSchema,
  type ActionDescribePendingMaintenanceActionsRequest,
} from "./models/action-describe-pending-maintenance-actions-request.js";
export {
  actionDescribeServerlessV2PlatformVersionsRequestSchema,
  type ActionDescribeServerlessV2PlatformVersionsRequest,
} from "./models/action-describe-serverless-v2-platform-versions-request.js";
export {
  actionFailoverDbClusterRequestSchema,
  type ActionFailoverDbClusterRequest,
} from "./models/action-failover-db-cluster-request.js";
export {
  actionFailoverGlobalClusterRequestSchema,
  type ActionFailoverGlobalClusterRequest,
} from "./models/action-failover-global-cluster-request.js";
export {
  actionListTagsForResourceRequestSchema,
  type ActionListTagsForResourceRequest,
} from "./models/action-list-tags-for-resource-request.js";
export {
  actionModifyDbClusterRequestSchema,
  type ActionModifyDbClusterRequest,
} from "./models/action-modify-db-cluster-request.js";
export {
  actionModifyDbClusterParameterGroupRequestSchema,
  type ActionModifyDbClusterParameterGroupRequest,
} from "./models/action-modify-db-cluster-parameter-group-request.js";
export {
  actionModifyDbClusterSnapshotAttributeRequestSchema,
  type ActionModifyDbClusterSnapshotAttributeRequest,
} from "./models/action-modify-db-cluster-snapshot-attribute-request.js";
export {
  actionModifyDbInstanceRequestSchema,
  type ActionModifyDbInstanceRequest,
} from "./models/action-modify-db-instance-request.js";
export {
  actionModifyDbSubnetGroupRequestSchema,
  type ActionModifyDbSubnetGroupRequest,
} from "./models/action-modify-db-subnet-group-request.js";
export {
  actionModifyEventSubscriptionRequestSchema,
  type ActionModifyEventSubscriptionRequest,
} from "./models/action-modify-event-subscription-request.js";
export {
  actionModifyGlobalClusterRequestSchema,
  type ActionModifyGlobalClusterRequest,
} from "./models/action-modify-global-cluster-request.js";
export {
  actionRebootDbInstanceRequestSchema,
  type ActionRebootDbInstanceRequest,
} from "./models/action-reboot-db-instance-request.js";
export {
  actionRemoveFromGlobalClusterRequestSchema,
  type ActionRemoveFromGlobalClusterRequest,
} from "./models/action-remove-from-global-cluster-request.js";
export {
  actionRemoveSourceIdentifierFromSubscriptionRequestSchema,
  type ActionRemoveSourceIdentifierFromSubscriptionRequest,
} from "./models/action-remove-source-identifier-from-subscription-request.js";
export {
  actionRemoveTagsFromResourceRequestSchema,
  type ActionRemoveTagsFromResourceRequest,
} from "./models/action-remove-tags-from-resource-request.js";
export {
  actionResetDbClusterParameterGroupRequestSchema,
  type ActionResetDbClusterParameterGroupRequest,
} from "./models/action-reset-db-cluster-parameter-group-request.js";
export {
  actionRestoreDbClusterFromSnapshotRequestSchema,
  type ActionRestoreDbClusterFromSnapshotRequest,
} from "./models/action-restore-db-cluster-from-snapshot-request.js";
export {
  actionRestoreDbClusterToPointInTimeRequestSchema,
  type ActionRestoreDbClusterToPointInTimeRequest,
} from "./models/action-restore-db-cluster-to-point-in-time-request.js";
export {
  actionStartDbClusterRequestSchema,
  type ActionStartDbClusterRequest,
} from "./models/action-start-db-cluster-request.js";
export {
  actionStopDbClusterRequestSchema,
  type ActionStopDbClusterRequest,
} from "./models/action-stop-db-cluster-request.js";
export {
  actionSwitchoverGlobalClusterRequestSchema,
  type ActionSwitchoverGlobalClusterRequest,
} from "./models/action-switchover-global-cluster-request.js";
export {
  addSourceIdentifierToSubscriptionMessageSchema,
  type AddSourceIdentifierToSubscriptionMessage,
} from "./models/add-source-identifier-to-subscription-message.js";
export {
  addSourceIdentifierToSubscriptionResultSchema,
  type AddSourceIdentifierToSubscriptionResult,
} from "./models/add-source-identifier-to-subscription-result.js";
export {
  addTagsToResourceMessageSchema,
  type AddTagsToResourceMessage,
} from "./models/add-tags-to-resource-message.js";
export { ApplyMethod, applyMethodSchema } from "./models/apply-method.js";
export {
  applyPendingMaintenanceActionMessageSchema,
  type ApplyPendingMaintenanceActionMessage,
} from "./models/apply-pending-maintenance-action-message.js";
export {
  applyPendingMaintenanceActionOutputSchema,
  type ApplyPendingMaintenanceActionOutput,
} from "./models/apply-pending-maintenance-action-output.js";
export {
  applyPendingMaintenanceActionResultSchema,
  type ApplyPendingMaintenanceActionResult,
} from "./models/apply-pending-maintenance-action-result.js";
export {
  authorizationNotFoundFaultSchema,
  type AuthorizationNotFoundFault,
} from "./models/authorization-not-found-fault.js";
export {
  authorizationNotFoundFaultErrorSchema,
  type AuthorizationNotFoundFaultError,
} from "./models/authorization-not-found-fault-error.js";
export { availabilityZoneSchema, type AvailabilityZone } from "./models/availability-zone.js";
export { certificateSchema, type Certificate } from "./models/certificate.js";
export { certificateDetailsSchema, type CertificateDetails } from "./models/certificate-details.js";
export { certificateMessageSchema, type CertificateMessage } from "./models/certificate-message.js";
export {
  certificateNotFoundFaultSchema,
  type CertificateNotFoundFault,
} from "./models/certificate-not-found-fault.js";
export {
  certificateNotFoundFaultErrorSchema,
  type CertificateNotFoundFaultError,
} from "./models/certificate-not-found-fault-error.js";
export {
  cloudwatchLogsExportConfigurationSchema,
  type CloudwatchLogsExportConfiguration,
} from "./models/cloudwatch-logs-export-configuration.js";
export { clusterSchema, type Cluster } from "./models/cluster.js";
export { clusterRequestSchema, type ClusterRequest } from "./models/cluster-request.js";
export {
  clusterRequestUpdateClusterSchema,
  type ClusterRequestUpdateCluster,
} from "./models/cluster-request-update-cluster.js";
export {
  clusterSnapshotCopyRequestSchema,
  type ClusterSnapshotCopyRequest,
} from "./models/cluster-snapshot-copy-request.js";
export {
  clusterSnapshotRequestSchema,
  type ClusterSnapshotRequest,
} from "./models/cluster-snapshot-request.js";
export {
  clusterSnapshotRestoreRequestSchema,
  type ClusterSnapshotRestoreRequest,
} from "./models/cluster-snapshot-restore-request.js";
export { clusterInListSchema, type ClusterInList } from "./models/cluster-in-list.js";
export {
  clusterMasterUserSecretSchema,
  type ClusterMasterUserSecret,
} from "./models/cluster-master-user-secret.js";
export { clusterSnapshotSchema, type ClusterSnapshot } from "./models/cluster-snapshot.js";
export {
  clusterSnapshotInListSchema,
  type ClusterSnapshotInList,
} from "./models/cluster-snapshot-in-list.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export {
  copyClusterSnapshotOutputSchema,
  type CopyClusterSnapshotOutput,
} from "./models/copy-cluster-snapshot-output.js";
export {
  copyDbClusterParameterGroupMessageSchema,
  type CopyDbClusterParameterGroupMessage,
} from "./models/copy-db-cluster-parameter-group-message.js";
export {
  copyDbClusterParameterGroupResultSchema,
  type CopyDbClusterParameterGroupResult,
} from "./models/copy-db-cluster-parameter-group-result.js";
export {
  copyDbClusterSnapshotMessageSchema,
  type CopyDbClusterSnapshotMessage,
} from "./models/copy-db-cluster-snapshot-message.js";
export {
  copyDbClusterSnapshotResultSchema,
  type CopyDbClusterSnapshotResult,
} from "./models/copy-db-cluster-snapshot-result.js";
export { createClusterOutputSchema, type CreateClusterOutput } from "./models/create-cluster-output.js";
export {
  createClusterSnapshotOutputSchema,
  type CreateClusterSnapshotOutput,
} from "./models/create-cluster-snapshot-output.js";
export {
  createDbClusterMessageSchema,
  type CreateDbClusterMessage,
} from "./models/create-db-cluster-message.js";
export {
  createDbClusterParameterGroupMessageSchema,
  type CreateDbClusterParameterGroupMessage,
} from "./models/create-db-cluster-parameter-group-message.js";
export {
  createDbClusterParameterGroupResultSchema,
  type CreateDbClusterParameterGroupResult,
} from "./models/create-db-cluster-parameter-group-result.js";
export {
  createDbClusterResultSchema,
  type CreateDbClusterResult,
} from "./models/create-db-cluster-result.js";
export {
  createDbClusterSnapshotMessageSchema,
  type CreateDbClusterSnapshotMessage,
} from "./models/create-db-cluster-snapshot-message.js";
export {
  createDbClusterSnapshotResultSchema,
  type CreateDbClusterSnapshotResult,
} from "./models/create-db-cluster-snapshot-result.js";
export {
  createDbInstanceMessageSchema,
  type CreateDbInstanceMessage,
} from "./models/create-db-instance-message.js";
export {
  createDbInstanceResultSchema,
  type CreateDbInstanceResult,
} from "./models/create-db-instance-result.js";
export {
  createDbSubnetGroupMessageSchema,
  type CreateDbSubnetGroupMessage,
} from "./models/create-db-subnet-group-message.js";
export {
  createDbSubnetGroupResultSchema,
  type CreateDbSubnetGroupResult,
} from "./models/create-db-subnet-group-result.js";
export {
  createEventSubscriptionMessageSchema,
  type CreateEventSubscriptionMessage,
} from "./models/create-event-subscription-message.js";
export {
  createEventSubscriptionResultSchema,
  type CreateEventSubscriptionResult,
} from "./models/create-event-subscription-result.js";
export {
  createGlobalClusterMessageSchema,
  type CreateGlobalClusterMessage,
} from "./models/create-global-cluster-message.js";
export {
  createGlobalClusterResultSchema,
  type CreateGlobalClusterResult,
} from "./models/create-global-cluster-result.js";
export { dbClusterSchema, type DbCluster } from "./models/db-cluster.js";
export {
  dbClusterAlreadyExistsFaultSchema,
  type DbClusterAlreadyExistsFault,
} from "./models/db-cluster-already-exists-fault.js";
export {
  dbClusterAlreadyExistsFaultErrorSchema,
  type DbClusterAlreadyExistsFaultError,
} from "./models/db-cluster-already-exists-fault-error.js";
export { dbClusterMemberSchema, type DbClusterMember } from "./models/db-cluster-member.js";
export { dbClusterMessageSchema, type DbClusterMessage } from "./models/db-cluster-message.js";
export {
  dbClusterNotFoundFaultSchema,
  type DbClusterNotFoundFault,
} from "./models/db-cluster-not-found-fault.js";
export {
  dbClusterNotFoundFaultErrorSchema,
  type DbClusterNotFoundFaultError,
} from "./models/db-cluster-not-found-fault-error.js";
export {
  dbClusterParameterGroupSchema,
  type DbClusterParameterGroup,
} from "./models/db-cluster-parameter-group.js";
export {
  dbClusterParameterGroupDetailsSchema,
  type DbClusterParameterGroupDetails,
} from "./models/db-cluster-parameter-group-details.js";
export {
  dbClusterParameterGroupNameMessageSchema,
  type DbClusterParameterGroupNameMessage,
} from "./models/db-cluster-parameter-group-name-message.js";
export {
  dbClusterParameterGroupsMessageSchema,
  type DbClusterParameterGroupsMessage,
} from "./models/db-cluster-parameter-groups-message.js";
export {
  dbClusterQuotaExceededFaultSchema,
  type DbClusterQuotaExceededFault,
} from "./models/db-cluster-quota-exceeded-fault.js";
export {
  dbClusterQuotaExceededFaultErrorSchema,
  type DbClusterQuotaExceededFaultError,
} from "./models/db-cluster-quota-exceeded-fault-error.js";
export { dbClusterRoleSchema, type DbClusterRole } from "./models/db-cluster-role.js";
export { dbClusterSnapshotSchema, type DbClusterSnapshot } from "./models/db-cluster-snapshot.js";
export {
  dbClusterSnapshotAlreadyExistsFaultSchema,
  type DbClusterSnapshotAlreadyExistsFault,
} from "./models/db-cluster-snapshot-already-exists-fault.js";
export {
  dbClusterSnapshotAlreadyExistsFaultErrorSchema,
  type DbClusterSnapshotAlreadyExistsFaultError,
} from "./models/db-cluster-snapshot-already-exists-fault-error.js";
export {
  dbClusterSnapshotAttributeSchema,
  type DbClusterSnapshotAttribute,
} from "./models/db-cluster-snapshot-attribute.js";
export {
  dbClusterSnapshotAttributesResultSchema,
  type DbClusterSnapshotAttributesResult,
} from "./models/db-cluster-snapshot-attributes-result.js";
export {
  dbClusterSnapshotMessageSchema,
  type DbClusterSnapshotMessage,
} from "./models/db-cluster-snapshot-message.js";
export {
  dbClusterSnapshotNotFoundFaultSchema,
  type DbClusterSnapshotNotFoundFault,
} from "./models/db-cluster-snapshot-not-found-fault.js";
export {
  dbClusterSnapshotNotFoundFaultErrorSchema,
  type DbClusterSnapshotNotFoundFaultError,
} from "./models/db-cluster-snapshot-not-found-fault-error.js";
export { dbEngineVersionSchema, type DbEngineVersion } from "./models/db-engine-version.js";
export {
  dbEngineVersionMessageSchema,
  type DbEngineVersionMessage,
} from "./models/db-engine-version-message.js";
export { dbInstanceSchema, type DbInstance } from "./models/db-instance.js";
export {
  dbInstanceAlreadyExistsFaultSchema,
  type DbInstanceAlreadyExistsFault,
} from "./models/db-instance-already-exists-fault.js";
export {
  dbInstanceAlreadyExistsFaultErrorSchema,
  type DbInstanceAlreadyExistsFaultError,
} from "./models/db-instance-already-exists-fault-error.js";
export { dbInstanceMessageSchema, type DbInstanceMessage } from "./models/db-instance-message.js";
export {
  dbInstanceNotFoundFaultSchema,
  type DbInstanceNotFoundFault,
} from "./models/db-instance-not-found-fault.js";
export {
  dbInstanceNotFoundFaultErrorSchema,
  type DbInstanceNotFoundFaultError,
} from "./models/db-instance-not-found-fault-error.js";
export { dbInstanceStatusInfoSchema, type DbInstanceStatusInfo } from "./models/db-instance-status-info.js";
export {
  dbParameterGroupAlreadyExistsFaultSchema,
  type DbParameterGroupAlreadyExistsFault,
} from "./models/db-parameter-group-already-exists-fault.js";
export {
  dbParameterGroupAlreadyExistsFaultErrorSchema,
  type DbParameterGroupAlreadyExistsFaultError,
} from "./models/db-parameter-group-already-exists-fault-error.js";
export {
  dbParameterGroupNotFoundFaultSchema,
  type DbParameterGroupNotFoundFault,
} from "./models/db-parameter-group-not-found-fault.js";
export {
  dbParameterGroupNotFoundFaultErrorSchema,
  type DbParameterGroupNotFoundFaultError,
} from "./models/db-parameter-group-not-found-fault-error.js";
export {
  dbSnapshotAlreadyExistsFaultSchema,
  type DbSnapshotAlreadyExistsFault,
} from "./models/db-snapshot-already-exists-fault.js";
export {
  dbSnapshotAlreadyExistsFaultErrorSchema,
  type DbSnapshotAlreadyExistsFaultError,
} from "./models/db-snapshot-already-exists-fault-error.js";
export { dbSubnetGroupSchema, type DbSubnetGroup } from "./models/db-subnet-group.js";
export {
  dbSubnetGroupAlreadyExistsFaultSchema,
  type DbSubnetGroupAlreadyExistsFault,
} from "./models/db-subnet-group-already-exists-fault.js";
export {
  dbSubnetGroupAlreadyExistsFaultErrorSchema,
  type DbSubnetGroupAlreadyExistsFaultError,
} from "./models/db-subnet-group-already-exists-fault-error.js";
export {
  dbSubnetGroupDoesNotCoverEnoughAZsSchema,
  type DbSubnetGroupDoesNotCoverEnoughAZs,
} from "./models/db-subnet-group-does-not-cover-enough-azs.js";
export {
  dbSubnetGroupDoesNotCoverEnoughAZsErrorSchema,
  type DbSubnetGroupDoesNotCoverEnoughAZsError,
} from "./models/db-subnet-group-does-not-cover-enough-azs-error.js";
export { dbSubnetGroupMessageSchema, type DbSubnetGroupMessage } from "./models/db-subnet-group-message.js";
export {
  dbSubnetGroupNotFoundFaultSchema,
  type DbSubnetGroupNotFoundFault,
} from "./models/db-subnet-group-not-found-fault.js";
export {
  dbSubnetGroupNotFoundFaultErrorSchema,
  type DbSubnetGroupNotFoundFaultError,
} from "./models/db-subnet-group-not-found-fault-error.js";
export { deleteClusterOutputSchema, type DeleteClusterOutput } from "./models/delete-cluster-output.js";
export {
  deleteClusterSnapshotOutputSchema,
  type DeleteClusterSnapshotOutput,
} from "./models/delete-cluster-snapshot-output.js";
export {
  deleteDbClusterMessageSchema,
  type DeleteDbClusterMessage,
} from "./models/delete-db-cluster-message.js";
export {
  deleteDbClusterParameterGroupMessageSchema,
  type DeleteDbClusterParameterGroupMessage,
} from "./models/delete-db-cluster-parameter-group-message.js";
export {
  deleteDbClusterResultSchema,
  type DeleteDbClusterResult,
} from "./models/delete-db-cluster-result.js";
export {
  deleteDbClusterSnapshotMessageSchema,
  type DeleteDbClusterSnapshotMessage,
} from "./models/delete-db-cluster-snapshot-message.js";
export {
  deleteDbClusterSnapshotResultSchema,
  type DeleteDbClusterSnapshotResult,
} from "./models/delete-db-cluster-snapshot-result.js";
export {
  deleteDbInstanceMessageSchema,
  type DeleteDbInstanceMessage,
} from "./models/delete-db-instance-message.js";
export {
  deleteDbInstanceResultSchema,
  type DeleteDbInstanceResult,
} from "./models/delete-db-instance-result.js";
export {
  deleteDbSubnetGroupMessageSchema,
  type DeleteDbSubnetGroupMessage,
} from "./models/delete-db-subnet-group-message.js";
export {
  deleteEventSubscriptionMessageSchema,
  type DeleteEventSubscriptionMessage,
} from "./models/delete-event-subscription-message.js";
export {
  deleteEventSubscriptionResultSchema,
  type DeleteEventSubscriptionResult,
} from "./models/delete-event-subscription-result.js";
export {
  deleteGlobalClusterMessageSchema,
  type DeleteGlobalClusterMessage,
} from "./models/delete-global-cluster-message.js";
export {
  deleteGlobalClusterResultSchema,
  type DeleteGlobalClusterResult,
} from "./models/delete-global-cluster-result.js";
export {
  describeCertificatesMessageSchema,
  type DescribeCertificatesMessage,
} from "./models/describe-certificates-message.js";
export {
  describeDbClusterParameterGroupsMessageSchema,
  type DescribeDbClusterParameterGroupsMessage,
} from "./models/describe-db-cluster-parameter-groups-message.js";
export {
  describeDbClusterParametersMessageSchema,
  type DescribeDbClusterParametersMessage,
} from "./models/describe-db-cluster-parameters-message.js";
export {
  describeDbClusterSnapshotAttributesMessageSchema,
  type DescribeDbClusterSnapshotAttributesMessage,
} from "./models/describe-db-cluster-snapshot-attributes-message.js";
export {
  describeDbClusterSnapshotAttributesResultSchema,
  type DescribeDbClusterSnapshotAttributesResult,
} from "./models/describe-db-cluster-snapshot-attributes-result.js";
export {
  describeDbClusterSnapshotsMessageSchema,
  type DescribeDbClusterSnapshotsMessage,
} from "./models/describe-db-cluster-snapshots-message.js";
export {
  describeDbClustersMessageSchema,
  type DescribeDbClustersMessage,
} from "./models/describe-db-clusters-message.js";
export {
  describeDbEngineVersionsMessageSchema,
  type DescribeDbEngineVersionsMessage,
} from "./models/describe-db-engine-versions-message.js";
export {
  describeDbInstancesMessageSchema,
  type DescribeDbInstancesMessage,
} from "./models/describe-db-instances-message.js";
export {
  describeDbSubnetGroupsMessageSchema,
  type DescribeDbSubnetGroupsMessage,
} from "./models/describe-db-subnet-groups-message.js";
export {
  describeEngineDefaultClusterParametersMessageSchema,
  type DescribeEngineDefaultClusterParametersMessage,
} from "./models/describe-engine-default-cluster-parameters-message.js";
export {
  describeEngineDefaultClusterParametersResultSchema,
  type DescribeEngineDefaultClusterParametersResult,
} from "./models/describe-engine-default-cluster-parameters-result.js";
export {
  describeEventCategoriesMessageSchema,
  type DescribeEventCategoriesMessage,
} from "./models/describe-event-categories-message.js";
export {
  describeEventSubscriptionsMessageSchema,
  type DescribeEventSubscriptionsMessage,
} from "./models/describe-event-subscriptions-message.js";
export { describeEventsMessageSchema, type DescribeEventsMessage } from "./models/describe-events-message.js";
export {
  describeGlobalClustersMessageSchema,
  type DescribeGlobalClustersMessage,
} from "./models/describe-global-clusters-message.js";
export {
  describeOrderableDbInstanceOptionsMessageSchema,
  type DescribeOrderableDbInstanceOptionsMessage,
} from "./models/describe-orderable-db-instance-options-message.js";
export {
  describePendingMaintenanceActionsMessageSchema,
  type DescribePendingMaintenanceActionsMessage,
} from "./models/describe-pending-maintenance-actions-message.js";
export {
  describeServerlessV2PlatformVersionsMessageSchema,
  type DescribeServerlessV2PlatformVersionsMessage,
} from "./models/describe-serverless-v2-platform-versions-message.js";
export { endpointSchema, type Endpoint } from "./models/endpoint.js";
export { engineDefaultsSchema, type EngineDefaults } from "./models/engine-defaults.js";
export { eventSchema, type Event } from "./models/event.js";
export { eventCategoriesMapSchema, type EventCategoriesMap } from "./models/event-categories-map.js";
export {
  eventCategoriesMessageSchema,
  type EventCategoriesMessage,
} from "./models/event-categories-message.js";
export { eventSubscriptionSchema, type EventSubscription } from "./models/event-subscription.js";
export {
  eventSubscriptionQuotaExceededFaultSchema,
  type EventSubscriptionQuotaExceededFault,
} from "./models/event-subscription-quota-exceeded-fault.js";
export {
  eventSubscriptionQuotaExceededFaultErrorSchema,
  type EventSubscriptionQuotaExceededFaultError,
} from "./models/event-subscription-quota-exceeded-fault-error.js";
export {
  eventSubscriptionsMessageSchema,
  type EventSubscriptionsMessage,
} from "./models/event-subscriptions-message.js";
export { eventsMessageSchema, type EventsMessage } from "./models/events-message.js";
export {
  failoverDbClusterMessageSchema,
  type FailoverDbClusterMessage,
} from "./models/failover-db-cluster-message.js";
export {
  failoverDbClusterResultSchema,
  type FailoverDbClusterResult,
} from "./models/failover-db-cluster-result.js";
export {
  failoverGlobalClusterMessageSchema,
  type FailoverGlobalClusterMessage,
} from "./models/failover-global-cluster-message.js";
export {
  failoverGlobalClusterResultSchema,
  type FailoverGlobalClusterResult,
} from "./models/failover-global-cluster-result.js";
export { failoverStateSchema, type FailoverState } from "./models/failover-state.js";
export { filterSchema, type Filter } from "./models/filter.js";
export { getClusterOutputSchema, type GetClusterOutput } from "./models/get-cluster-output.js";
export {
  getClusterSnapshotOutputSchema,
  type GetClusterSnapshotOutput,
} from "./models/get-cluster-snapshot-output.js";
export {
  getPendingMaintenanceActionOutputSchema,
  type GetPendingMaintenanceActionOutput,
} from "./models/get-pending-maintenance-action-output.js";
export { globalClusterSchema, type GlobalCluster } from "./models/global-cluster.js";
export {
  globalClusterAlreadyExistsFaultSchema,
  type GlobalClusterAlreadyExistsFault,
} from "./models/global-cluster-already-exists-fault.js";
export {
  globalClusterAlreadyExistsFaultErrorSchema,
  type GlobalClusterAlreadyExistsFaultError,
} from "./models/global-cluster-already-exists-fault-error.js";
export { globalClusterMemberSchema, type GlobalClusterMember } from "./models/global-cluster-member.js";
export {
  globalClusterNotFoundFaultSchema,
  type GlobalClusterNotFoundFault,
} from "./models/global-cluster-not-found-fault.js";
export {
  globalClusterNotFoundFaultErrorSchema,
  type GlobalClusterNotFoundFaultError,
} from "./models/global-cluster-not-found-fault-error.js";
export { globalClustersMessageSchema, type GlobalClustersMessage } from "./models/global-clusters-message.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  invalidDbClusterSnapshotStateFaultSchema,
  type InvalidDbClusterSnapshotStateFault,
} from "./models/invalid-db-cluster-snapshot-state-fault.js";
export {
  invalidDbClusterSnapshotStateFaultErrorSchema,
  type InvalidDbClusterSnapshotStateFaultError,
} from "./models/invalid-db-cluster-snapshot-state-fault-error.js";
export {
  invalidDbClusterStateFaultSchema,
  type InvalidDbClusterStateFault,
} from "./models/invalid-db-cluster-state-fault.js";
export {
  invalidDbClusterStateFaultErrorSchema,
  type InvalidDbClusterStateFaultError,
} from "./models/invalid-db-cluster-state-fault-error.js";
export {
  invalidDbInstanceStateFaultSchema,
  type InvalidDbInstanceStateFault,
} from "./models/invalid-db-instance-state-fault.js";
export {
  invalidDbInstanceStateFaultErrorSchema,
  type InvalidDbInstanceStateFaultError,
} from "./models/invalid-db-instance-state-fault-error.js";
export {
  invalidDbParameterGroupStateFaultSchema,
  type InvalidDbParameterGroupStateFault,
} from "./models/invalid-db-parameter-group-state-fault.js";
export {
  invalidDbParameterGroupStateFaultErrorSchema,
  type InvalidDbParameterGroupStateFaultError,
} from "./models/invalid-db-parameter-group-state-fault-error.js";
export {
  invalidDbSubnetGroupStateFaultSchema,
  type InvalidDbSubnetGroupStateFault,
} from "./models/invalid-db-subnet-group-state-fault.js";
export {
  invalidDbSubnetGroupStateFaultErrorSchema,
  type InvalidDbSubnetGroupStateFaultError,
} from "./models/invalid-db-subnet-group-state-fault-error.js";
export {
  invalidEventSubscriptionStateFaultSchema,
  type InvalidEventSubscriptionStateFault,
} from "./models/invalid-event-subscription-state-fault.js";
export {
  invalidEventSubscriptionStateFaultErrorSchema,
  type InvalidEventSubscriptionStateFaultError,
} from "./models/invalid-event-subscription-state-fault-error.js";
export {
  invalidGlobalClusterStateFaultSchema,
  type InvalidGlobalClusterStateFault,
} from "./models/invalid-global-cluster-state-fault.js";
export {
  invalidGlobalClusterStateFaultErrorSchema,
  type InvalidGlobalClusterStateFaultError,
} from "./models/invalid-global-cluster-state-fault-error.js";
export {
  listClusterSnapshotsOutputSchema,
  type ListClusterSnapshotsOutput,
} from "./models/list-cluster-snapshots-output.js";
export { listClustersOutputSchema, type ListClustersOutput } from "./models/list-clusters-output.js";
export {
  listPendingMaintenanceActionsOutputSchema,
  type ListPendingMaintenanceActionsOutput,
} from "./models/list-pending-maintenance-actions-output.js";
export {
  listTagsForResourceMessageSchema,
  type ListTagsForResourceMessage,
} from "./models/list-tags-for-resource-message.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export {
  modifyDbClusterMessageSchema,
  type ModifyDbClusterMessage,
} from "./models/modify-db-cluster-message.js";
export {
  modifyDbClusterParameterGroupMessageSchema,
  type ModifyDbClusterParameterGroupMessage,
} from "./models/modify-db-cluster-parameter-group-message.js";
export {
  modifyDbClusterResultSchema,
  type ModifyDbClusterResult,
} from "./models/modify-db-cluster-result.js";
export {
  modifyDbClusterSnapshotAttributeMessageSchema,
  type ModifyDbClusterSnapshotAttributeMessage,
} from "./models/modify-db-cluster-snapshot-attribute-message.js";
export {
  modifyDbClusterSnapshotAttributeResultSchema,
  type ModifyDbClusterSnapshotAttributeResult,
} from "./models/modify-db-cluster-snapshot-attribute-result.js";
export {
  modifyDbInstanceMessageSchema,
  type ModifyDbInstanceMessage,
} from "./models/modify-db-instance-message.js";
export {
  modifyDbInstanceResultSchema,
  type ModifyDbInstanceResult,
} from "./models/modify-db-instance-result.js";
export {
  modifyDbSubnetGroupMessageSchema,
  type ModifyDbSubnetGroupMessage,
} from "./models/modify-db-subnet-group-message.js";
export {
  modifyDbSubnetGroupResultSchema,
  type ModifyDbSubnetGroupResult,
} from "./models/modify-db-subnet-group-result.js";
export {
  modifyEventSubscriptionMessageSchema,
  type ModifyEventSubscriptionMessage,
} from "./models/modify-event-subscription-message.js";
export {
  modifyEventSubscriptionResultSchema,
  type ModifyEventSubscriptionResult,
} from "./models/modify-event-subscription-result.js";
export {
  modifyGlobalClusterMessageSchema,
  type ModifyGlobalClusterMessage,
} from "./models/modify-global-cluster-message.js";
export {
  modifyGlobalClusterResultSchema,
  type ModifyGlobalClusterResult,
} from "./models/modify-global-cluster-result.js";
export {
  orderableDbInstanceOptionSchema,
  type OrderableDbInstanceOption,
} from "./models/orderable-db-instance-option.js";
export {
  orderableDbInstanceOptionsMessageSchema,
  type OrderableDbInstanceOptionsMessage,
} from "./models/orderable-db-instance-options-message.js";
export { parameterSchema, type Parameter } from "./models/parameter.js";
export { pendingActionRequestSchema, type PendingActionRequest } from "./models/pending-action-request.js";
export {
  pendingCloudwatchLogsExportsSchema,
  type PendingCloudwatchLogsExports,
} from "./models/pending-cloudwatch-logs-exports.js";
export {
  pendingMaintenanceActionSchema,
  type PendingMaintenanceAction,
} from "./models/pending-maintenance-action.js";
export {
  pendingMaintenanceActionDetailsSchema,
  type PendingMaintenanceActionDetails,
} from "./models/pending-maintenance-action-details.js";
export {
  pendingMaintenanceActionsMessageSchema,
  type PendingMaintenanceActionsMessage,
} from "./models/pending-maintenance-actions-message.js";
export { pendingModifiedValuesSchema, type PendingModifiedValues } from "./models/pending-modified-values.js";
export {
  rebootDbInstanceMessageSchema,
  type RebootDbInstanceMessage,
} from "./models/reboot-db-instance-message.js";
export {
  rebootDbInstanceResultSchema,
  type RebootDbInstanceResult,
} from "./models/reboot-db-instance-result.js";
export {
  removeFromGlobalClusterMessageSchema,
  type RemoveFromGlobalClusterMessage,
} from "./models/remove-from-global-cluster-message.js";
export {
  removeFromGlobalClusterResultSchema,
  type RemoveFromGlobalClusterResult,
} from "./models/remove-from-global-cluster-result.js";
export {
  removeSourceIdentifierFromSubscriptionMessageSchema,
  type RemoveSourceIdentifierFromSubscriptionMessage,
} from "./models/remove-source-identifier-from-subscription-message.js";
export {
  removeSourceIdentifierFromSubscriptionResultSchema,
  type RemoveSourceIdentifierFromSubscriptionResult,
} from "./models/remove-source-identifier-from-subscription-result.js";
export {
  removeTagsFromResourceMessageSchema,
  type RemoveTagsFromResourceMessage,
} from "./models/remove-tags-from-resource-message.js";
export {
  resetDbClusterParameterGroupMessageSchema,
  type ResetDbClusterParameterGroupMessage,
} from "./models/reset-db-cluster-parameter-group-message.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export {
  resourceNotFoundFaultSchema,
  type ResourceNotFoundFault,
} from "./models/resource-not-found-fault.js";
export {
  resourceNotFoundFaultErrorSchema,
  type ResourceNotFoundFaultError,
} from "./models/resource-not-found-fault-error.js";
export {
  resourcePendingMaintenanceActionSchema,
  type ResourcePendingMaintenanceAction,
} from "./models/resource-pending-maintenance-action.js";
export {
  resourcePendingMaintenanceActionsSchema,
  type ResourcePendingMaintenanceActions,
} from "./models/resource-pending-maintenance-actions.js";
export {
  restoreClusterFromSnapshotOutputSchema,
  type RestoreClusterFromSnapshotOutput,
} from "./models/restore-cluster-from-snapshot-output.js";
export {
  restoreDbClusterFromSnapshotMessageSchema,
  type RestoreDbClusterFromSnapshotMessage,
} from "./models/restore-db-cluster-from-snapshot-message.js";
export {
  restoreDbClusterFromSnapshotResultSchema,
  type RestoreDbClusterFromSnapshotResult,
} from "./models/restore-db-cluster-from-snapshot-result.js";
export {
  restoreDbClusterToPointInTimeMessageSchema,
  type RestoreDbClusterToPointInTimeMessage,
} from "./models/restore-db-cluster-to-point-in-time-message.js";
export {
  restoreDbClusterToPointInTimeResultSchema,
  type RestoreDbClusterToPointInTimeResult,
} from "./models/restore-db-cluster-to-point-in-time-result.js";
export {
  snsTopicArnNotFoundFaultSchema,
  type SnsTopicArnNotFoundFault,
} from "./models/sns-topic-arn-not-found-fault.js";
export {
  snsTopicArnNotFoundFaultErrorSchema,
  type SnsTopicArnNotFoundFaultError,
} from "./models/sns-topic-arn-not-found-fault-error.js";
export {
  serverlessV2FeaturesSupportSchema,
  type ServerlessV2FeaturesSupport,
} from "./models/serverless-v2-features-support.js";
export {
  serverlessV2PlatformVersionInfoSchema,
  type ServerlessV2PlatformVersionInfo,
} from "./models/serverless-v2-platform-version-info.js";
export {
  serverlessV2PlatformVersionsMessageSchema,
  type ServerlessV2PlatformVersionsMessage,
} from "./models/serverless-v2-platform-versions-message.js";
export {
  serverlessV2ScalingConfigurationSchema,
  type ServerlessV2ScalingConfiguration,
} from "./models/serverless-v2-scaling-configuration.js";
export {
  serverlessV2ScalingConfigurationInfoSchema,
  type ServerlessV2ScalingConfigurationInfo,
} from "./models/serverless-v2-scaling-configuration-info.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { shardSchema, type Shard } from "./models/shard.js";
export { sourceNotFoundFaultSchema, type SourceNotFoundFault } from "./models/source-not-found-fault.js";
export {
  sourceNotFoundFaultErrorSchema,
  type SourceNotFoundFaultError,
} from "./models/source-not-found-fault-error.js";
export { SourceType, sourceTypeSchema } from "./models/source-type.js";
export { SourceTypeEvent, sourceTypeEventSchema } from "./models/source-type-event.js";
export { startClusterOutputSchema, type StartClusterOutput } from "./models/start-cluster-output.js";
export {
  startDbClusterMessageSchema,
  type StartDbClusterMessage,
} from "./models/start-db-cluster-message.js";
export { startDbClusterResultSchema, type StartDbClusterResult } from "./models/start-db-cluster-result.js";
export { Status, statusSchema } from "./models/status.js";
export { stopClusterOutputSchema, type StopClusterOutput } from "./models/stop-cluster-output.js";
export { stopDbClusterMessageSchema, type StopDbClusterMessage } from "./models/stop-db-cluster-message.js";
export { stopDbClusterResultSchema, type StopDbClusterResult } from "./models/stop-db-cluster-result.js";
export { subnetSchema, type Subnet } from "./models/subnet.js";
export {
  subscriptionNotFoundFaultSchema,
  type SubscriptionNotFoundFault,
} from "./models/subscription-not-found-fault.js";
export {
  subscriptionNotFoundFaultErrorSchema,
  type SubscriptionNotFoundFaultError,
} from "./models/subscription-not-found-fault-error.js";
export {
  switchoverGlobalClusterMessageSchema,
  type SwitchoverGlobalClusterMessage,
} from "./models/switchover-global-cluster-message.js";
export {
  switchoverGlobalClusterResultSchema,
  type SwitchoverGlobalClusterResult,
} from "./models/switchover-global-cluster-result.js";
export { SynchronizationStatus, synchronizationStatusSchema } from "./models/synchronization-status.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagListMessageSchema, type TagListMessage } from "./models/tag-list-message.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { updateClusterOutputSchema, type UpdateClusterOutput } from "./models/update-cluster-output.js";
export { upgradeTargetSchema, type UpgradeTarget } from "./models/upgrade-target.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./models/validation-exception-field.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export {
  vpcSecurityGroupMembershipSchema,
  type VpcSecurityGroupMembership,
} from "./models/vpc-security-group-membership.js";

export {
  CoreError as AmazonDocumentdbError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
