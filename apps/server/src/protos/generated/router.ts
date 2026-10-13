import type * as grpc from '@grpc/grpc-js';
import type { EnumTypeDefinition, MessageTypeDefinition } from '@grpc/proto-loader';

import type { AMP as _lnrpc_AMP, AMP__Output as _lnrpc_AMP__Output } from './lnrpc/AMP';
import type { AMPInvoiceState as _lnrpc_AMPInvoiceState, AMPInvoiceState__Output as _lnrpc_AMPInvoiceState__Output } from './lnrpc/AMPInvoiceState';
import type { AMPRecord as _lnrpc_AMPRecord, AMPRecord__Output as _lnrpc_AMPRecord__Output } from './lnrpc/AMPRecord';
import type { AbandonChannelRequest as _lnrpc_AbandonChannelRequest, AbandonChannelRequest__Output as _lnrpc_AbandonChannelRequest__Output } from './lnrpc/AbandonChannelRequest';
import type { AbandonChannelResponse as _lnrpc_AbandonChannelResponse, AbandonChannelResponse__Output as _lnrpc_AbandonChannelResponse__Output } from './lnrpc/AbandonChannelResponse';
import type { AddInvoiceResponse as _lnrpc_AddInvoiceResponse, AddInvoiceResponse__Output as _lnrpc_AddInvoiceResponse__Output } from './lnrpc/AddInvoiceResponse';
import type { AliasMap as _lnrpc_AliasMap, AliasMap__Output as _lnrpc_AliasMap__Output } from './lnrpc/AliasMap';
import type { Amount as _lnrpc_Amount, Amount__Output as _lnrpc_Amount__Output } from './lnrpc/Amount';
import type { BakeMacaroonRequest as _lnrpc_BakeMacaroonRequest, BakeMacaroonRequest__Output as _lnrpc_BakeMacaroonRequest__Output } from './lnrpc/BakeMacaroonRequest';
import type { BakeMacaroonResponse as _lnrpc_BakeMacaroonResponse, BakeMacaroonResponse__Output as _lnrpc_BakeMacaroonResponse__Output } from './lnrpc/BakeMacaroonResponse';
import type { BatchOpenChannel as _lnrpc_BatchOpenChannel, BatchOpenChannel__Output as _lnrpc_BatchOpenChannel__Output } from './lnrpc/BatchOpenChannel';
import type { BatchOpenChannelRequest as _lnrpc_BatchOpenChannelRequest, BatchOpenChannelRequest__Output as _lnrpc_BatchOpenChannelRequest__Output } from './lnrpc/BatchOpenChannelRequest';
import type { BatchOpenChannelResponse as _lnrpc_BatchOpenChannelResponse, BatchOpenChannelResponse__Output as _lnrpc_BatchOpenChannelResponse__Output } from './lnrpc/BatchOpenChannelResponse';
import type { BlindedHop as _lnrpc_BlindedHop, BlindedHop__Output as _lnrpc_BlindedHop__Output } from './lnrpc/BlindedHop';
import type { BlindedPath as _lnrpc_BlindedPath, BlindedPath__Output as _lnrpc_BlindedPath__Output } from './lnrpc/BlindedPath';
import type { BlindedPathConfig as _lnrpc_BlindedPathConfig, BlindedPathConfig__Output as _lnrpc_BlindedPathConfig__Output } from './lnrpc/BlindedPathConfig';
import type { BlindedPaymentPath as _lnrpc_BlindedPaymentPath, BlindedPaymentPath__Output as _lnrpc_BlindedPaymentPath__Output } from './lnrpc/BlindedPaymentPath';
import type { Chain as _lnrpc_Chain, Chain__Output as _lnrpc_Chain__Output } from './lnrpc/Chain';
import type { ChanBackupExportRequest as _lnrpc_ChanBackupExportRequest, ChanBackupExportRequest__Output as _lnrpc_ChanBackupExportRequest__Output } from './lnrpc/ChanBackupExportRequest';
import type { ChanBackupSnapshot as _lnrpc_ChanBackupSnapshot, ChanBackupSnapshot__Output as _lnrpc_ChanBackupSnapshot__Output } from './lnrpc/ChanBackupSnapshot';
import type { ChanInfoRequest as _lnrpc_ChanInfoRequest, ChanInfoRequest__Output as _lnrpc_ChanInfoRequest__Output } from './lnrpc/ChanInfoRequest';
import type { ChanPointShim as _lnrpc_ChanPointShim, ChanPointShim__Output as _lnrpc_ChanPointShim__Output } from './lnrpc/ChanPointShim';
import type { Channel as _lnrpc_Channel, Channel__Output as _lnrpc_Channel__Output } from './lnrpc/Channel';
import type { ChannelAcceptRequest as _lnrpc_ChannelAcceptRequest, ChannelAcceptRequest__Output as _lnrpc_ChannelAcceptRequest__Output } from './lnrpc/ChannelAcceptRequest';
import type { ChannelAcceptResponse as _lnrpc_ChannelAcceptResponse, ChannelAcceptResponse__Output as _lnrpc_ChannelAcceptResponse__Output } from './lnrpc/ChannelAcceptResponse';
import type { ChannelBackup as _lnrpc_ChannelBackup, ChannelBackup__Output as _lnrpc_ChannelBackup__Output } from './lnrpc/ChannelBackup';
import type { ChannelBackupSubscription as _lnrpc_ChannelBackupSubscription, ChannelBackupSubscription__Output as _lnrpc_ChannelBackupSubscription__Output } from './lnrpc/ChannelBackupSubscription';
import type { ChannelBackups as _lnrpc_ChannelBackups, ChannelBackups__Output as _lnrpc_ChannelBackups__Output } from './lnrpc/ChannelBackups';
import type { ChannelBalanceRequest as _lnrpc_ChannelBalanceRequest, ChannelBalanceRequest__Output as _lnrpc_ChannelBalanceRequest__Output } from './lnrpc/ChannelBalanceRequest';
import type { ChannelBalanceResponse as _lnrpc_ChannelBalanceResponse, ChannelBalanceResponse__Output as _lnrpc_ChannelBalanceResponse__Output } from './lnrpc/ChannelBalanceResponse';
import type { ChannelCloseSummary as _lnrpc_ChannelCloseSummary, ChannelCloseSummary__Output as _lnrpc_ChannelCloseSummary__Output } from './lnrpc/ChannelCloseSummary';
import type { ChannelCloseUpdate as _lnrpc_ChannelCloseUpdate, ChannelCloseUpdate__Output as _lnrpc_ChannelCloseUpdate__Output } from './lnrpc/ChannelCloseUpdate';
import type { ChannelConstraints as _lnrpc_ChannelConstraints, ChannelConstraints__Output as _lnrpc_ChannelConstraints__Output } from './lnrpc/ChannelConstraints';
import type { ChannelEdge as _lnrpc_ChannelEdge, ChannelEdge__Output as _lnrpc_ChannelEdge__Output } from './lnrpc/ChannelEdge';
import type { ChannelEdgeUpdate as _lnrpc_ChannelEdgeUpdate, ChannelEdgeUpdate__Output as _lnrpc_ChannelEdgeUpdate__Output } from './lnrpc/ChannelEdgeUpdate';
import type { ChannelEventSubscription as _lnrpc_ChannelEventSubscription, ChannelEventSubscription__Output as _lnrpc_ChannelEventSubscription__Output } from './lnrpc/ChannelEventSubscription';
import type { ChannelEventUpdate as _lnrpc_ChannelEventUpdate, ChannelEventUpdate__Output as _lnrpc_ChannelEventUpdate__Output } from './lnrpc/ChannelEventUpdate';
import type { ChannelFeeReport as _lnrpc_ChannelFeeReport, ChannelFeeReport__Output as _lnrpc_ChannelFeeReport__Output } from './lnrpc/ChannelFeeReport';
import type { ChannelGraph as _lnrpc_ChannelGraph, ChannelGraph__Output as _lnrpc_ChannelGraph__Output } from './lnrpc/ChannelGraph';
import type { ChannelGraphRequest as _lnrpc_ChannelGraphRequest, ChannelGraphRequest__Output as _lnrpc_ChannelGraphRequest__Output } from './lnrpc/ChannelGraphRequest';
import type { ChannelOpenUpdate as _lnrpc_ChannelOpenUpdate, ChannelOpenUpdate__Output as _lnrpc_ChannelOpenUpdate__Output } from './lnrpc/ChannelOpenUpdate';
import type { ChannelPoint as _lnrpc_ChannelPoint, ChannelPoint__Output as _lnrpc_ChannelPoint__Output } from './lnrpc/ChannelPoint';
import type { ChannelUpdate as _lnrpc_ChannelUpdate, ChannelUpdate__Output as _lnrpc_ChannelUpdate__Output } from './lnrpc/ChannelUpdate';
import type { CheckMacPermRequest as _lnrpc_CheckMacPermRequest, CheckMacPermRequest__Output as _lnrpc_CheckMacPermRequest__Output } from './lnrpc/CheckMacPermRequest';
import type { CheckMacPermResponse as _lnrpc_CheckMacPermResponse, CheckMacPermResponse__Output as _lnrpc_CheckMacPermResponse__Output } from './lnrpc/CheckMacPermResponse';
import type { CloseChannelRequest as _lnrpc_CloseChannelRequest, CloseChannelRequest__Output as _lnrpc_CloseChannelRequest__Output } from './lnrpc/CloseChannelRequest';
import type { CloseOutput as _lnrpc_CloseOutput, CloseOutput__Output as _lnrpc_CloseOutput__Output } from './lnrpc/CloseOutput';
import type { CloseStatusUpdate as _lnrpc_CloseStatusUpdate, CloseStatusUpdate__Output as _lnrpc_CloseStatusUpdate__Output } from './lnrpc/CloseStatusUpdate';
import type { ClosedChannelUpdate as _lnrpc_ClosedChannelUpdate, ClosedChannelUpdate__Output as _lnrpc_ClosedChannelUpdate__Output } from './lnrpc/ClosedChannelUpdate';
import type { ClosedChannelsRequest as _lnrpc_ClosedChannelsRequest, ClosedChannelsRequest__Output as _lnrpc_ClosedChannelsRequest__Output } from './lnrpc/ClosedChannelsRequest';
import type { ClosedChannelsResponse as _lnrpc_ClosedChannelsResponse, ClosedChannelsResponse__Output as _lnrpc_ClosedChannelsResponse__Output } from './lnrpc/ClosedChannelsResponse';
import type { ConfirmationUpdate as _lnrpc_ConfirmationUpdate, ConfirmationUpdate__Output as _lnrpc_ConfirmationUpdate__Output } from './lnrpc/ConfirmationUpdate';
import type { ConnectPeerRequest as _lnrpc_ConnectPeerRequest, ConnectPeerRequest__Output as _lnrpc_ConnectPeerRequest__Output } from './lnrpc/ConnectPeerRequest';
import type { ConnectPeerResponse as _lnrpc_ConnectPeerResponse, ConnectPeerResponse__Output as _lnrpc_ConnectPeerResponse__Output } from './lnrpc/ConnectPeerResponse';
import type { CustomMessage as _lnrpc_CustomMessage, CustomMessage__Output as _lnrpc_CustomMessage__Output } from './lnrpc/CustomMessage';
import type { DebugLevelRequest as _lnrpc_DebugLevelRequest, DebugLevelRequest__Output as _lnrpc_DebugLevelRequest__Output } from './lnrpc/DebugLevelRequest';
import type { DebugLevelResponse as _lnrpc_DebugLevelResponse, DebugLevelResponse__Output as _lnrpc_DebugLevelResponse__Output } from './lnrpc/DebugLevelResponse';
import type { DeleteAllPaymentsRequest as _lnrpc_DeleteAllPaymentsRequest, DeleteAllPaymentsRequest__Output as _lnrpc_DeleteAllPaymentsRequest__Output } from './lnrpc/DeleteAllPaymentsRequest';
import type { DeleteAllPaymentsResponse as _lnrpc_DeleteAllPaymentsResponse, DeleteAllPaymentsResponse__Output as _lnrpc_DeleteAllPaymentsResponse__Output } from './lnrpc/DeleteAllPaymentsResponse';
import type { DeleteMacaroonIDRequest as _lnrpc_DeleteMacaroonIDRequest, DeleteMacaroonIDRequest__Output as _lnrpc_DeleteMacaroonIDRequest__Output } from './lnrpc/DeleteMacaroonIDRequest';
import type { DeleteMacaroonIDResponse as _lnrpc_DeleteMacaroonIDResponse, DeleteMacaroonIDResponse__Output as _lnrpc_DeleteMacaroonIDResponse__Output } from './lnrpc/DeleteMacaroonIDResponse';
import type { DeletePaymentRequest as _lnrpc_DeletePaymentRequest, DeletePaymentRequest__Output as _lnrpc_DeletePaymentRequest__Output } from './lnrpc/DeletePaymentRequest';
import type { DeletePaymentResponse as _lnrpc_DeletePaymentResponse, DeletePaymentResponse__Output as _lnrpc_DeletePaymentResponse__Output } from './lnrpc/DeletePaymentResponse';
import type { DisconnectPeerRequest as _lnrpc_DisconnectPeerRequest, DisconnectPeerRequest__Output as _lnrpc_DisconnectPeerRequest__Output } from './lnrpc/DisconnectPeerRequest';
import type { DisconnectPeerResponse as _lnrpc_DisconnectPeerResponse, DisconnectPeerResponse__Output as _lnrpc_DisconnectPeerResponse__Output } from './lnrpc/DisconnectPeerResponse';
import type { EdgeLocator as _lnrpc_EdgeLocator, EdgeLocator__Output as _lnrpc_EdgeLocator__Output } from './lnrpc/EdgeLocator';
import type { EstimateFeeRequest as _lnrpc_EstimateFeeRequest, EstimateFeeRequest__Output as _lnrpc_EstimateFeeRequest__Output } from './lnrpc/EstimateFeeRequest';
import type { EstimateFeeResponse as _lnrpc_EstimateFeeResponse, EstimateFeeResponse__Output as _lnrpc_EstimateFeeResponse__Output } from './lnrpc/EstimateFeeResponse';
import type { ExportChannelBackupRequest as _lnrpc_ExportChannelBackupRequest, ExportChannelBackupRequest__Output as _lnrpc_ExportChannelBackupRequest__Output } from './lnrpc/ExportChannelBackupRequest';
import type { FailedUpdate as _lnrpc_FailedUpdate, FailedUpdate__Output as _lnrpc_FailedUpdate__Output } from './lnrpc/FailedUpdate';
import type { Failure as _lnrpc_Failure, Failure__Output as _lnrpc_Failure__Output } from './lnrpc/Failure';
import type { Feature as _lnrpc_Feature, Feature__Output as _lnrpc_Feature__Output } from './lnrpc/Feature';
import type { FeeLimit as _lnrpc_FeeLimit, FeeLimit__Output as _lnrpc_FeeLimit__Output } from './lnrpc/FeeLimit';
import type { FeeReportRequest as _lnrpc_FeeReportRequest, FeeReportRequest__Output as _lnrpc_FeeReportRequest__Output } from './lnrpc/FeeReportRequest';
import type { FeeReportResponse as _lnrpc_FeeReportResponse, FeeReportResponse__Output as _lnrpc_FeeReportResponse__Output } from './lnrpc/FeeReportResponse';
import type { FloatMetric as _lnrpc_FloatMetric, FloatMetric__Output as _lnrpc_FloatMetric__Output } from './lnrpc/FloatMetric';
import type { ForwardingEvent as _lnrpc_ForwardingEvent, ForwardingEvent__Output as _lnrpc_ForwardingEvent__Output } from './lnrpc/ForwardingEvent';
import type { ForwardingHistoryRequest as _lnrpc_ForwardingHistoryRequest, ForwardingHistoryRequest__Output as _lnrpc_ForwardingHistoryRequest__Output } from './lnrpc/ForwardingHistoryRequest';
import type { ForwardingHistoryResponse as _lnrpc_ForwardingHistoryResponse, ForwardingHistoryResponse__Output as _lnrpc_ForwardingHistoryResponse__Output } from './lnrpc/ForwardingHistoryResponse';
import type { FundingPsbtFinalize as _lnrpc_FundingPsbtFinalize, FundingPsbtFinalize__Output as _lnrpc_FundingPsbtFinalize__Output } from './lnrpc/FundingPsbtFinalize';
import type { FundingPsbtVerify as _lnrpc_FundingPsbtVerify, FundingPsbtVerify__Output as _lnrpc_FundingPsbtVerify__Output } from './lnrpc/FundingPsbtVerify';
import type { FundingShim as _lnrpc_FundingShim, FundingShim__Output as _lnrpc_FundingShim__Output } from './lnrpc/FundingShim';
import type { FundingShimCancel as _lnrpc_FundingShimCancel, FundingShimCancel__Output as _lnrpc_FundingShimCancel__Output } from './lnrpc/FundingShimCancel';
import type { FundingStateStepResp as _lnrpc_FundingStateStepResp, FundingStateStepResp__Output as _lnrpc_FundingStateStepResp__Output } from './lnrpc/FundingStateStepResp';
import type { FundingTransitionMsg as _lnrpc_FundingTransitionMsg, FundingTransitionMsg__Output as _lnrpc_FundingTransitionMsg__Output } from './lnrpc/FundingTransitionMsg';
import type { GetDebugInfoRequest as _lnrpc_GetDebugInfoRequest, GetDebugInfoRequest__Output as _lnrpc_GetDebugInfoRequest__Output } from './lnrpc/GetDebugInfoRequest';
import type { GetDebugInfoResponse as _lnrpc_GetDebugInfoResponse, GetDebugInfoResponse__Output as _lnrpc_GetDebugInfoResponse__Output } from './lnrpc/GetDebugInfoResponse';
import type { GetInfoRequest as _lnrpc_GetInfoRequest, GetInfoRequest__Output as _lnrpc_GetInfoRequest__Output } from './lnrpc/GetInfoRequest';
import type { GetInfoResponse as _lnrpc_GetInfoResponse, GetInfoResponse__Output as _lnrpc_GetInfoResponse__Output } from './lnrpc/GetInfoResponse';
import type { GetRecoveryInfoRequest as _lnrpc_GetRecoveryInfoRequest, GetRecoveryInfoRequest__Output as _lnrpc_GetRecoveryInfoRequest__Output } from './lnrpc/GetRecoveryInfoRequest';
import type { GetRecoveryInfoResponse as _lnrpc_GetRecoveryInfoResponse, GetRecoveryInfoResponse__Output as _lnrpc_GetRecoveryInfoResponse__Output } from './lnrpc/GetRecoveryInfoResponse';
import type { GetTransactionsRequest as _lnrpc_GetTransactionsRequest, GetTransactionsRequest__Output as _lnrpc_GetTransactionsRequest__Output } from './lnrpc/GetTransactionsRequest';
import type { GraphTopologySubscription as _lnrpc_GraphTopologySubscription, GraphTopologySubscription__Output as _lnrpc_GraphTopologySubscription__Output } from './lnrpc/GraphTopologySubscription';
import type { GraphTopologyUpdate as _lnrpc_GraphTopologyUpdate, GraphTopologyUpdate__Output as _lnrpc_GraphTopologyUpdate__Output } from './lnrpc/GraphTopologyUpdate';
import type { HTLC as _lnrpc_HTLC, HTLC__Output as _lnrpc_HTLC__Output } from './lnrpc/HTLC';
import type { HTLCAttempt as _lnrpc_HTLCAttempt, HTLCAttempt__Output as _lnrpc_HTLCAttempt__Output } from './lnrpc/HTLCAttempt';
import type { Hop as _lnrpc_Hop, Hop__Output as _lnrpc_Hop__Output } from './lnrpc/Hop';
import type { HopHint as _lnrpc_HopHint, HopHint__Output as _lnrpc_HopHint__Output } from './lnrpc/HopHint';
import type { InboundFee as _lnrpc_InboundFee, InboundFee__Output as _lnrpc_InboundFee__Output } from './lnrpc/InboundFee';
import type { InstantUpdate as _lnrpc_InstantUpdate, InstantUpdate__Output as _lnrpc_InstantUpdate__Output } from './lnrpc/InstantUpdate';
import type { InterceptFeedback as _lnrpc_InterceptFeedback, InterceptFeedback__Output as _lnrpc_InterceptFeedback__Output } from './lnrpc/InterceptFeedback';
import type { Invoice as _lnrpc_Invoice, Invoice__Output as _lnrpc_Invoice__Output } from './lnrpc/Invoice';
import type { InvoiceHTLC as _lnrpc_InvoiceHTLC, InvoiceHTLC__Output as _lnrpc_InvoiceHTLC__Output } from './lnrpc/InvoiceHTLC';
import type { InvoiceSubscription as _lnrpc_InvoiceSubscription, InvoiceSubscription__Output as _lnrpc_InvoiceSubscription__Output } from './lnrpc/InvoiceSubscription';
import type { KeyDescriptor as _lnrpc_KeyDescriptor, KeyDescriptor__Output as _lnrpc_KeyDescriptor__Output } from './lnrpc/KeyDescriptor';
import type { KeyLocator as _lnrpc_KeyLocator, KeyLocator__Output as _lnrpc_KeyLocator__Output } from './lnrpc/KeyLocator';
import type { LightningClient as _lnrpc_LightningClient, LightningDefinition as _lnrpc_LightningDefinition } from './lnrpc/Lightning';
import type { LightningAddress as _lnrpc_LightningAddress, LightningAddress__Output as _lnrpc_LightningAddress__Output } from './lnrpc/LightningAddress';
import type { LightningNode as _lnrpc_LightningNode, LightningNode__Output as _lnrpc_LightningNode__Output } from './lnrpc/LightningNode';
import type { ListAliasesRequest as _lnrpc_ListAliasesRequest, ListAliasesRequest__Output as _lnrpc_ListAliasesRequest__Output } from './lnrpc/ListAliasesRequest';
import type { ListAliasesResponse as _lnrpc_ListAliasesResponse, ListAliasesResponse__Output as _lnrpc_ListAliasesResponse__Output } from './lnrpc/ListAliasesResponse';
import type { ListChannelsRequest as _lnrpc_ListChannelsRequest, ListChannelsRequest__Output as _lnrpc_ListChannelsRequest__Output } from './lnrpc/ListChannelsRequest';
import type { ListChannelsResponse as _lnrpc_ListChannelsResponse, ListChannelsResponse__Output as _lnrpc_ListChannelsResponse__Output } from './lnrpc/ListChannelsResponse';
import type { ListInvoiceRequest as _lnrpc_ListInvoiceRequest, ListInvoiceRequest__Output as _lnrpc_ListInvoiceRequest__Output } from './lnrpc/ListInvoiceRequest';
import type { ListInvoiceResponse as _lnrpc_ListInvoiceResponse, ListInvoiceResponse__Output as _lnrpc_ListInvoiceResponse__Output } from './lnrpc/ListInvoiceResponse';
import type { ListMacaroonIDsRequest as _lnrpc_ListMacaroonIDsRequest, ListMacaroonIDsRequest__Output as _lnrpc_ListMacaroonIDsRequest__Output } from './lnrpc/ListMacaroonIDsRequest';
import type { ListMacaroonIDsResponse as _lnrpc_ListMacaroonIDsResponse, ListMacaroonIDsResponse__Output as _lnrpc_ListMacaroonIDsResponse__Output } from './lnrpc/ListMacaroonIDsResponse';
import type { ListPaymentsRequest as _lnrpc_ListPaymentsRequest, ListPaymentsRequest__Output as _lnrpc_ListPaymentsRequest__Output } from './lnrpc/ListPaymentsRequest';
import type { ListPaymentsResponse as _lnrpc_ListPaymentsResponse, ListPaymentsResponse__Output as _lnrpc_ListPaymentsResponse__Output } from './lnrpc/ListPaymentsResponse';
import type { ListPeersRequest as _lnrpc_ListPeersRequest, ListPeersRequest__Output as _lnrpc_ListPeersRequest__Output } from './lnrpc/ListPeersRequest';
import type { ListPeersResponse as _lnrpc_ListPeersResponse, ListPeersResponse__Output as _lnrpc_ListPeersResponse__Output } from './lnrpc/ListPeersResponse';
import type { ListPermissionsRequest as _lnrpc_ListPermissionsRequest, ListPermissionsRequest__Output as _lnrpc_ListPermissionsRequest__Output } from './lnrpc/ListPermissionsRequest';
import type { ListPermissionsResponse as _lnrpc_ListPermissionsResponse, ListPermissionsResponse__Output as _lnrpc_ListPermissionsResponse__Output } from './lnrpc/ListPermissionsResponse';
import type { ListUnspentRequest as _lnrpc_ListUnspentRequest, ListUnspentRequest__Output as _lnrpc_ListUnspentRequest__Output } from './lnrpc/ListUnspentRequest';
import type { ListUnspentResponse as _lnrpc_ListUnspentResponse, ListUnspentResponse__Output as _lnrpc_ListUnspentResponse__Output } from './lnrpc/ListUnspentResponse';
import type { LookupHtlcResolutionRequest as _lnrpc_LookupHtlcResolutionRequest, LookupHtlcResolutionRequest__Output as _lnrpc_LookupHtlcResolutionRequest__Output } from './lnrpc/LookupHtlcResolutionRequest';
import type { LookupHtlcResolutionResponse as _lnrpc_LookupHtlcResolutionResponse, LookupHtlcResolutionResponse__Output as _lnrpc_LookupHtlcResolutionResponse__Output } from './lnrpc/LookupHtlcResolutionResponse';
import type { MPPRecord as _lnrpc_MPPRecord, MPPRecord__Output as _lnrpc_MPPRecord__Output } from './lnrpc/MPPRecord';
import type { MacaroonId as _lnrpc_MacaroonId, MacaroonId__Output as _lnrpc_MacaroonId__Output } from './lnrpc/MacaroonId';
import type { MacaroonPermission as _lnrpc_MacaroonPermission, MacaroonPermission__Output as _lnrpc_MacaroonPermission__Output } from './lnrpc/MacaroonPermission';
import type { MacaroonPermissionList as _lnrpc_MacaroonPermissionList, MacaroonPermissionList__Output as _lnrpc_MacaroonPermissionList__Output } from './lnrpc/MacaroonPermissionList';
import type { MiddlewareRegistration as _lnrpc_MiddlewareRegistration, MiddlewareRegistration__Output as _lnrpc_MiddlewareRegistration__Output } from './lnrpc/MiddlewareRegistration';
import type { MultiChanBackup as _lnrpc_MultiChanBackup, MultiChanBackup__Output as _lnrpc_MultiChanBackup__Output } from './lnrpc/MultiChanBackup';
import type { NetworkInfo as _lnrpc_NetworkInfo, NetworkInfo__Output as _lnrpc_NetworkInfo__Output } from './lnrpc/NetworkInfo';
import type { NetworkInfoRequest as _lnrpc_NetworkInfoRequest, NetworkInfoRequest__Output as _lnrpc_NetworkInfoRequest__Output } from './lnrpc/NetworkInfoRequest';
import type { NewAddressRequest as _lnrpc_NewAddressRequest, NewAddressRequest__Output as _lnrpc_NewAddressRequest__Output } from './lnrpc/NewAddressRequest';
import type { NewAddressResponse as _lnrpc_NewAddressResponse, NewAddressResponse__Output as _lnrpc_NewAddressResponse__Output } from './lnrpc/NewAddressResponse';
import type { NodeAddress as _lnrpc_NodeAddress, NodeAddress__Output as _lnrpc_NodeAddress__Output } from './lnrpc/NodeAddress';
import type { NodeInfo as _lnrpc_NodeInfo, NodeInfo__Output as _lnrpc_NodeInfo__Output } from './lnrpc/NodeInfo';
import type { NodeInfoRequest as _lnrpc_NodeInfoRequest, NodeInfoRequest__Output as _lnrpc_NodeInfoRequest__Output } from './lnrpc/NodeInfoRequest';
import type { NodeMetricsRequest as _lnrpc_NodeMetricsRequest, NodeMetricsRequest__Output as _lnrpc_NodeMetricsRequest__Output } from './lnrpc/NodeMetricsRequest';
import type { NodeMetricsResponse as _lnrpc_NodeMetricsResponse, NodeMetricsResponse__Output as _lnrpc_NodeMetricsResponse__Output } from './lnrpc/NodeMetricsResponse';
import type { NodePair as _lnrpc_NodePair, NodePair__Output as _lnrpc_NodePair__Output } from './lnrpc/NodePair';
import type { NodeUpdate as _lnrpc_NodeUpdate, NodeUpdate__Output as _lnrpc_NodeUpdate__Output } from './lnrpc/NodeUpdate';
import type { Op as _lnrpc_Op, Op__Output as _lnrpc_Op__Output } from './lnrpc/Op';
import type { OpenChannelRequest as _lnrpc_OpenChannelRequest, OpenChannelRequest__Output as _lnrpc_OpenChannelRequest__Output } from './lnrpc/OpenChannelRequest';
import type { OpenStatusUpdate as _lnrpc_OpenStatusUpdate, OpenStatusUpdate__Output as _lnrpc_OpenStatusUpdate__Output } from './lnrpc/OpenStatusUpdate';
import type { OutPoint as _lnrpc_OutPoint, OutPoint__Output as _lnrpc_OutPoint__Output } from './lnrpc/OutPoint';
import type { OutputDetail as _lnrpc_OutputDetail, OutputDetail__Output as _lnrpc_OutputDetail__Output } from './lnrpc/OutputDetail';
import type { PayReq as _lnrpc_PayReq, PayReq__Output as _lnrpc_PayReq__Output } from './lnrpc/PayReq';
import type { PayReqString as _lnrpc_PayReqString, PayReqString__Output as _lnrpc_PayReqString__Output } from './lnrpc/PayReqString';
import type { Payment as _lnrpc_Payment, Payment__Output as _lnrpc_Payment__Output } from './lnrpc/Payment';
import type { PaymentHash as _lnrpc_PaymentHash, PaymentHash__Output as _lnrpc_PaymentHash__Output } from './lnrpc/PaymentHash';
import type { Peer as _lnrpc_Peer, Peer__Output as _lnrpc_Peer__Output } from './lnrpc/Peer';
import type { PeerEvent as _lnrpc_PeerEvent, PeerEvent__Output as _lnrpc_PeerEvent__Output } from './lnrpc/PeerEvent';
import type { PeerEventSubscription as _lnrpc_PeerEventSubscription, PeerEventSubscription__Output as _lnrpc_PeerEventSubscription__Output } from './lnrpc/PeerEventSubscription';
import type { PendingChannelsRequest as _lnrpc_PendingChannelsRequest, PendingChannelsRequest__Output as _lnrpc_PendingChannelsRequest__Output } from './lnrpc/PendingChannelsRequest';
import type { PendingChannelsResponse as _lnrpc_PendingChannelsResponse, PendingChannelsResponse__Output as _lnrpc_PendingChannelsResponse__Output } from './lnrpc/PendingChannelsResponse';
import type { PendingHTLC as _lnrpc_PendingHTLC, PendingHTLC__Output as _lnrpc_PendingHTLC__Output } from './lnrpc/PendingHTLC';
import type { PendingUpdate as _lnrpc_PendingUpdate, PendingUpdate__Output as _lnrpc_PendingUpdate__Output } from './lnrpc/PendingUpdate';
import type { PolicyUpdateRequest as _lnrpc_PolicyUpdateRequest, PolicyUpdateRequest__Output as _lnrpc_PolicyUpdateRequest__Output } from './lnrpc/PolicyUpdateRequest';
import type { PolicyUpdateResponse as _lnrpc_PolicyUpdateResponse, PolicyUpdateResponse__Output as _lnrpc_PolicyUpdateResponse__Output } from './lnrpc/PolicyUpdateResponse';
import type { PreviousOutPoint as _lnrpc_PreviousOutPoint, PreviousOutPoint__Output as _lnrpc_PreviousOutPoint__Output } from './lnrpc/PreviousOutPoint';
import type { PsbtShim as _lnrpc_PsbtShim, PsbtShim__Output as _lnrpc_PsbtShim__Output } from './lnrpc/PsbtShim';
import type { QueryRoutesRequest as _lnrpc_QueryRoutesRequest, QueryRoutesRequest__Output as _lnrpc_QueryRoutesRequest__Output } from './lnrpc/QueryRoutesRequest';
import type { QueryRoutesResponse as _lnrpc_QueryRoutesResponse, QueryRoutesResponse__Output as _lnrpc_QueryRoutesResponse__Output } from './lnrpc/QueryRoutesResponse';
import type { RPCMessage as _lnrpc_RPCMessage, RPCMessage__Output as _lnrpc_RPCMessage__Output } from './lnrpc/RPCMessage';
import type { RPCMiddlewareRequest as _lnrpc_RPCMiddlewareRequest, RPCMiddlewareRequest__Output as _lnrpc_RPCMiddlewareRequest__Output } from './lnrpc/RPCMiddlewareRequest';
import type { RPCMiddlewareResponse as _lnrpc_RPCMiddlewareResponse, RPCMiddlewareResponse__Output as _lnrpc_RPCMiddlewareResponse__Output } from './lnrpc/RPCMiddlewareResponse';
import type { ReadyForPsbtFunding as _lnrpc_ReadyForPsbtFunding, ReadyForPsbtFunding__Output as _lnrpc_ReadyForPsbtFunding__Output } from './lnrpc/ReadyForPsbtFunding';
import type { Resolution as _lnrpc_Resolution, Resolution__Output as _lnrpc_Resolution__Output } from './lnrpc/Resolution';
import type { RestoreBackupResponse as _lnrpc_RestoreBackupResponse, RestoreBackupResponse__Output as _lnrpc_RestoreBackupResponse__Output } from './lnrpc/RestoreBackupResponse';
import type { RestoreChanBackupRequest as _lnrpc_RestoreChanBackupRequest, RestoreChanBackupRequest__Output as _lnrpc_RestoreChanBackupRequest__Output } from './lnrpc/RestoreChanBackupRequest';
import type { Route as _lnrpc_Route, Route__Output as _lnrpc_Route__Output } from './lnrpc/Route';
import type { RouteHint as _lnrpc_RouteHint, RouteHint__Output as _lnrpc_RouteHint__Output } from './lnrpc/RouteHint';
import type { RoutingPolicy as _lnrpc_RoutingPolicy, RoutingPolicy__Output as _lnrpc_RoutingPolicy__Output } from './lnrpc/RoutingPolicy';
import type { SendCoinsRequest as _lnrpc_SendCoinsRequest, SendCoinsRequest__Output as _lnrpc_SendCoinsRequest__Output } from './lnrpc/SendCoinsRequest';
import type { SendCoinsResponse as _lnrpc_SendCoinsResponse, SendCoinsResponse__Output as _lnrpc_SendCoinsResponse__Output } from './lnrpc/SendCoinsResponse';
import type { SendCustomMessageRequest as _lnrpc_SendCustomMessageRequest, SendCustomMessageRequest__Output as _lnrpc_SendCustomMessageRequest__Output } from './lnrpc/SendCustomMessageRequest';
import type { SendCustomMessageResponse as _lnrpc_SendCustomMessageResponse, SendCustomMessageResponse__Output as _lnrpc_SendCustomMessageResponse__Output } from './lnrpc/SendCustomMessageResponse';
import type { SendManyRequest as _lnrpc_SendManyRequest, SendManyRequest__Output as _lnrpc_SendManyRequest__Output } from './lnrpc/SendManyRequest';
import type { SendManyResponse as _lnrpc_SendManyResponse, SendManyResponse__Output as _lnrpc_SendManyResponse__Output } from './lnrpc/SendManyResponse';
import type { SendRequest as _lnrpc_SendRequest, SendRequest__Output as _lnrpc_SendRequest__Output } from './lnrpc/SendRequest';
import type { SendResponse as _lnrpc_SendResponse, SendResponse__Output as _lnrpc_SendResponse__Output } from './lnrpc/SendResponse';
import type { SendToRouteRequest as _lnrpc_SendToRouteRequest, SendToRouteRequest__Output as _lnrpc_SendToRouteRequest__Output } from './lnrpc/SendToRouteRequest';
import type { SetID as _lnrpc_SetID, SetID__Output as _lnrpc_SetID__Output } from './lnrpc/SetID';
import type { SignMessageRequest as _lnrpc_SignMessageRequest, SignMessageRequest__Output as _lnrpc_SignMessageRequest__Output } from './lnrpc/SignMessageRequest';
import type { SignMessageResponse as _lnrpc_SignMessageResponse, SignMessageResponse__Output as _lnrpc_SignMessageResponse__Output } from './lnrpc/SignMessageResponse';
import type { StopRequest as _lnrpc_StopRequest, StopRequest__Output as _lnrpc_StopRequest__Output } from './lnrpc/StopRequest';
import type { StopResponse as _lnrpc_StopResponse, StopResponse__Output as _lnrpc_StopResponse__Output } from './lnrpc/StopResponse';
import type { StreamAuth as _lnrpc_StreamAuth, StreamAuth__Output as _lnrpc_StreamAuth__Output } from './lnrpc/StreamAuth';
import type { SubscribeCustomMessagesRequest as _lnrpc_SubscribeCustomMessagesRequest, SubscribeCustomMessagesRequest__Output as _lnrpc_SubscribeCustomMessagesRequest__Output } from './lnrpc/SubscribeCustomMessagesRequest';
import type { TimestampedError as _lnrpc_TimestampedError, TimestampedError__Output as _lnrpc_TimestampedError__Output } from './lnrpc/TimestampedError';
import type { Transaction as _lnrpc_Transaction, Transaction__Output as _lnrpc_Transaction__Output } from './lnrpc/Transaction';
import type { TransactionDetails as _lnrpc_TransactionDetails, TransactionDetails__Output as _lnrpc_TransactionDetails__Output } from './lnrpc/TransactionDetails';
import type { Utxo as _lnrpc_Utxo, Utxo__Output as _lnrpc_Utxo__Output } from './lnrpc/Utxo';
import type { VerifyChanBackupResponse as _lnrpc_VerifyChanBackupResponse, VerifyChanBackupResponse__Output as _lnrpc_VerifyChanBackupResponse__Output } from './lnrpc/VerifyChanBackupResponse';
import type { VerifyMessageRequest as _lnrpc_VerifyMessageRequest, VerifyMessageRequest__Output as _lnrpc_VerifyMessageRequest__Output } from './lnrpc/VerifyMessageRequest';
import type { VerifyMessageResponse as _lnrpc_VerifyMessageResponse, VerifyMessageResponse__Output as _lnrpc_VerifyMessageResponse__Output } from './lnrpc/VerifyMessageResponse';
import type { WalletAccountBalance as _lnrpc_WalletAccountBalance, WalletAccountBalance__Output as _lnrpc_WalletAccountBalance__Output } from './lnrpc/WalletAccountBalance';
import type { WalletBalanceRequest as _lnrpc_WalletBalanceRequest, WalletBalanceRequest__Output as _lnrpc_WalletBalanceRequest__Output } from './lnrpc/WalletBalanceRequest';
import type { WalletBalanceResponse as _lnrpc_WalletBalanceResponse, WalletBalanceResponse__Output as _lnrpc_WalletBalanceResponse__Output } from './lnrpc/WalletBalanceResponse';
import type { AddAliasesRequest as _routerrpc_AddAliasesRequest, AddAliasesRequest__Output as _routerrpc_AddAliasesRequest__Output } from './routerrpc/AddAliasesRequest';
import type { AddAliasesResponse as _routerrpc_AddAliasesResponse, AddAliasesResponse__Output as _routerrpc_AddAliasesResponse__Output } from './routerrpc/AddAliasesResponse';
import type { AprioriParameters as _routerrpc_AprioriParameters, AprioriParameters__Output as _routerrpc_AprioriParameters__Output } from './routerrpc/AprioriParameters';
import type { BimodalParameters as _routerrpc_BimodalParameters, BimodalParameters__Output as _routerrpc_BimodalParameters__Output } from './routerrpc/BimodalParameters';
import type { BuildRouteRequest as _routerrpc_BuildRouteRequest, BuildRouteRequest__Output as _routerrpc_BuildRouteRequest__Output } from './routerrpc/BuildRouteRequest';
import type { BuildRouteResponse as _routerrpc_BuildRouteResponse, BuildRouteResponse__Output as _routerrpc_BuildRouteResponse__Output } from './routerrpc/BuildRouteResponse';
import type { CircuitKey as _routerrpc_CircuitKey, CircuitKey__Output as _routerrpc_CircuitKey__Output } from './routerrpc/CircuitKey';
import type { DeleteAliasesRequest as _routerrpc_DeleteAliasesRequest, DeleteAliasesRequest__Output as _routerrpc_DeleteAliasesRequest__Output } from './routerrpc/DeleteAliasesRequest';
import type { DeleteAliasesResponse as _routerrpc_DeleteAliasesResponse, DeleteAliasesResponse__Output as _routerrpc_DeleteAliasesResponse__Output } from './routerrpc/DeleteAliasesResponse';
import type { FinalHtlcEvent as _routerrpc_FinalHtlcEvent, FinalHtlcEvent__Output as _routerrpc_FinalHtlcEvent__Output } from './routerrpc/FinalHtlcEvent';
import type { ForwardEvent as _routerrpc_ForwardEvent, ForwardEvent__Output as _routerrpc_ForwardEvent__Output } from './routerrpc/ForwardEvent';
import type { ForwardFailEvent as _routerrpc_ForwardFailEvent, ForwardFailEvent__Output as _routerrpc_ForwardFailEvent__Output } from './routerrpc/ForwardFailEvent';
import type { ForwardHtlcInterceptRequest as _routerrpc_ForwardHtlcInterceptRequest, ForwardHtlcInterceptRequest__Output as _routerrpc_ForwardHtlcInterceptRequest__Output } from './routerrpc/ForwardHtlcInterceptRequest';
import type { ForwardHtlcInterceptResponse as _routerrpc_ForwardHtlcInterceptResponse, ForwardHtlcInterceptResponse__Output as _routerrpc_ForwardHtlcInterceptResponse__Output } from './routerrpc/ForwardHtlcInterceptResponse';
import type { GetMissionControlConfigRequest as _routerrpc_GetMissionControlConfigRequest, GetMissionControlConfigRequest__Output as _routerrpc_GetMissionControlConfigRequest__Output } from './routerrpc/GetMissionControlConfigRequest';
import type { GetMissionControlConfigResponse as _routerrpc_GetMissionControlConfigResponse, GetMissionControlConfigResponse__Output as _routerrpc_GetMissionControlConfigResponse__Output } from './routerrpc/GetMissionControlConfigResponse';
import type { HtlcEvent as _routerrpc_HtlcEvent, HtlcEvent__Output as _routerrpc_HtlcEvent__Output } from './routerrpc/HtlcEvent';
import type { HtlcInfo as _routerrpc_HtlcInfo, HtlcInfo__Output as _routerrpc_HtlcInfo__Output } from './routerrpc/HtlcInfo';
import type { LinkFailEvent as _routerrpc_LinkFailEvent, LinkFailEvent__Output as _routerrpc_LinkFailEvent__Output } from './routerrpc/LinkFailEvent';
import type { MissionControlConfig as _routerrpc_MissionControlConfig, MissionControlConfig__Output as _routerrpc_MissionControlConfig__Output } from './routerrpc/MissionControlConfig';
import type { PairData as _routerrpc_PairData, PairData__Output as _routerrpc_PairData__Output } from './routerrpc/PairData';
import type { PairHistory as _routerrpc_PairHistory, PairHistory__Output as _routerrpc_PairHistory__Output } from './routerrpc/PairHistory';
import type { PaymentStatus as _routerrpc_PaymentStatus, PaymentStatus__Output as _routerrpc_PaymentStatus__Output } from './routerrpc/PaymentStatus';
import type { QueryMissionControlRequest as _routerrpc_QueryMissionControlRequest, QueryMissionControlRequest__Output as _routerrpc_QueryMissionControlRequest__Output } from './routerrpc/QueryMissionControlRequest';
import type { QueryMissionControlResponse as _routerrpc_QueryMissionControlResponse, QueryMissionControlResponse__Output as _routerrpc_QueryMissionControlResponse__Output } from './routerrpc/QueryMissionControlResponse';
import type { QueryProbabilityRequest as _routerrpc_QueryProbabilityRequest, QueryProbabilityRequest__Output as _routerrpc_QueryProbabilityRequest__Output } from './routerrpc/QueryProbabilityRequest';
import type { QueryProbabilityResponse as _routerrpc_QueryProbabilityResponse, QueryProbabilityResponse__Output as _routerrpc_QueryProbabilityResponse__Output } from './routerrpc/QueryProbabilityResponse';
import type { ResetMissionControlRequest as _routerrpc_ResetMissionControlRequest, ResetMissionControlRequest__Output as _routerrpc_ResetMissionControlRequest__Output } from './routerrpc/ResetMissionControlRequest';
import type { ResetMissionControlResponse as _routerrpc_ResetMissionControlResponse, ResetMissionControlResponse__Output as _routerrpc_ResetMissionControlResponse__Output } from './routerrpc/ResetMissionControlResponse';
import type { RouteFeeRequest as _routerrpc_RouteFeeRequest, RouteFeeRequest__Output as _routerrpc_RouteFeeRequest__Output } from './routerrpc/RouteFeeRequest';
import type { RouteFeeResponse as _routerrpc_RouteFeeResponse, RouteFeeResponse__Output as _routerrpc_RouteFeeResponse__Output } from './routerrpc/RouteFeeResponse';
import type { RouterClient as _routerrpc_RouterClient, RouterDefinition as _routerrpc_RouterDefinition } from './routerrpc/Router';
import type { SendPaymentRequest as _routerrpc_SendPaymentRequest, SendPaymentRequest__Output as _routerrpc_SendPaymentRequest__Output } from './routerrpc/SendPaymentRequest';
import type { SendToRouteRequest as _routerrpc_SendToRouteRequest, SendToRouteRequest__Output as _routerrpc_SendToRouteRequest__Output } from './routerrpc/SendToRouteRequest';
import type { SendToRouteResponse as _routerrpc_SendToRouteResponse, SendToRouteResponse__Output as _routerrpc_SendToRouteResponse__Output } from './routerrpc/SendToRouteResponse';
import type { SetMissionControlConfigRequest as _routerrpc_SetMissionControlConfigRequest, SetMissionControlConfigRequest__Output as _routerrpc_SetMissionControlConfigRequest__Output } from './routerrpc/SetMissionControlConfigRequest';
import type { SetMissionControlConfigResponse as _routerrpc_SetMissionControlConfigResponse, SetMissionControlConfigResponse__Output as _routerrpc_SetMissionControlConfigResponse__Output } from './routerrpc/SetMissionControlConfigResponse';
import type { SettleEvent as _routerrpc_SettleEvent, SettleEvent__Output as _routerrpc_SettleEvent__Output } from './routerrpc/SettleEvent';
import type { SubscribeHtlcEventsRequest as _routerrpc_SubscribeHtlcEventsRequest, SubscribeHtlcEventsRequest__Output as _routerrpc_SubscribeHtlcEventsRequest__Output } from './routerrpc/SubscribeHtlcEventsRequest';
import type { SubscribedEvent as _routerrpc_SubscribedEvent, SubscribedEvent__Output as _routerrpc_SubscribedEvent__Output } from './routerrpc/SubscribedEvent';
import type { TrackPaymentRequest as _routerrpc_TrackPaymentRequest, TrackPaymentRequest__Output as _routerrpc_TrackPaymentRequest__Output } from './routerrpc/TrackPaymentRequest';
import type { TrackPaymentsRequest as _routerrpc_TrackPaymentsRequest, TrackPaymentsRequest__Output as _routerrpc_TrackPaymentsRequest__Output } from './routerrpc/TrackPaymentsRequest';
import type { UpdateChanStatusRequest as _routerrpc_UpdateChanStatusRequest, UpdateChanStatusRequest__Output as _routerrpc_UpdateChanStatusRequest__Output } from './routerrpc/UpdateChanStatusRequest';
import type { UpdateChanStatusResponse as _routerrpc_UpdateChanStatusResponse, UpdateChanStatusResponse__Output as _routerrpc_UpdateChanStatusResponse__Output } from './routerrpc/UpdateChanStatusResponse';
import type { XImportMissionControlRequest as _routerrpc_XImportMissionControlRequest, XImportMissionControlRequest__Output as _routerrpc_XImportMissionControlRequest__Output } from './routerrpc/XImportMissionControlRequest';
import type { XImportMissionControlResponse as _routerrpc_XImportMissionControlResponse, XImportMissionControlResponse__Output as _routerrpc_XImportMissionControlResponse__Output } from './routerrpc/XImportMissionControlResponse';

type SubtypeConstructor<Constructor extends new (...args: any) => any, Subtype> = {
  new(...args: ConstructorParameters<Constructor>): Subtype;
};

export interface ProtoGrpcType {
  lnrpc: {
    AMP: MessageTypeDefinition<_lnrpc_AMP, _lnrpc_AMP__Output>
    AMPInvoiceState: MessageTypeDefinition<_lnrpc_AMPInvoiceState, _lnrpc_AMPInvoiceState__Output>
    AMPRecord: MessageTypeDefinition<_lnrpc_AMPRecord, _lnrpc_AMPRecord__Output>
    AbandonChannelRequest: MessageTypeDefinition<_lnrpc_AbandonChannelRequest, _lnrpc_AbandonChannelRequest__Output>
    AbandonChannelResponse: MessageTypeDefinition<_lnrpc_AbandonChannelResponse, _lnrpc_AbandonChannelResponse__Output>
    AddInvoiceResponse: MessageTypeDefinition<_lnrpc_AddInvoiceResponse, _lnrpc_AddInvoiceResponse__Output>
    AddressType: EnumTypeDefinition
    AliasMap: MessageTypeDefinition<_lnrpc_AliasMap, _lnrpc_AliasMap__Output>
    Amount: MessageTypeDefinition<_lnrpc_Amount, _lnrpc_Amount__Output>
    BakeMacaroonRequest: MessageTypeDefinition<_lnrpc_BakeMacaroonRequest, _lnrpc_BakeMacaroonRequest__Output>
    BakeMacaroonResponse: MessageTypeDefinition<_lnrpc_BakeMacaroonResponse, _lnrpc_BakeMacaroonResponse__Output>
    BatchOpenChannel: MessageTypeDefinition<_lnrpc_BatchOpenChannel, _lnrpc_BatchOpenChannel__Output>
    BatchOpenChannelRequest: MessageTypeDefinition<_lnrpc_BatchOpenChannelRequest, _lnrpc_BatchOpenChannelRequest__Output>
    BatchOpenChannelResponse: MessageTypeDefinition<_lnrpc_BatchOpenChannelResponse, _lnrpc_BatchOpenChannelResponse__Output>
    BlindedHop: MessageTypeDefinition<_lnrpc_BlindedHop, _lnrpc_BlindedHop__Output>
    BlindedPath: MessageTypeDefinition<_lnrpc_BlindedPath, _lnrpc_BlindedPath__Output>
    BlindedPathConfig: MessageTypeDefinition<_lnrpc_BlindedPathConfig, _lnrpc_BlindedPathConfig__Output>
    BlindedPaymentPath: MessageTypeDefinition<_lnrpc_BlindedPaymentPath, _lnrpc_BlindedPaymentPath__Output>
    Chain: MessageTypeDefinition<_lnrpc_Chain, _lnrpc_Chain__Output>
    ChanBackupExportRequest: MessageTypeDefinition<_lnrpc_ChanBackupExportRequest, _lnrpc_ChanBackupExportRequest__Output>
    ChanBackupSnapshot: MessageTypeDefinition<_lnrpc_ChanBackupSnapshot, _lnrpc_ChanBackupSnapshot__Output>
    ChanInfoRequest: MessageTypeDefinition<_lnrpc_ChanInfoRequest, _lnrpc_ChanInfoRequest__Output>
    ChanPointShim: MessageTypeDefinition<_lnrpc_ChanPointShim, _lnrpc_ChanPointShim__Output>
    Channel: MessageTypeDefinition<_lnrpc_Channel, _lnrpc_Channel__Output>
    ChannelAcceptRequest: MessageTypeDefinition<_lnrpc_ChannelAcceptRequest, _lnrpc_ChannelAcceptRequest__Output>
    ChannelAcceptResponse: MessageTypeDefinition<_lnrpc_ChannelAcceptResponse, _lnrpc_ChannelAcceptResponse__Output>
    ChannelBackup: MessageTypeDefinition<_lnrpc_ChannelBackup, _lnrpc_ChannelBackup__Output>
    ChannelBackupSubscription: MessageTypeDefinition<_lnrpc_ChannelBackupSubscription, _lnrpc_ChannelBackupSubscription__Output>
    ChannelBackups: MessageTypeDefinition<_lnrpc_ChannelBackups, _lnrpc_ChannelBackups__Output>
    ChannelBalanceRequest: MessageTypeDefinition<_lnrpc_ChannelBalanceRequest, _lnrpc_ChannelBalanceRequest__Output>
    ChannelBalanceResponse: MessageTypeDefinition<_lnrpc_ChannelBalanceResponse, _lnrpc_ChannelBalanceResponse__Output>
    ChannelCloseSummary: MessageTypeDefinition<_lnrpc_ChannelCloseSummary, _lnrpc_ChannelCloseSummary__Output>
    ChannelCloseUpdate: MessageTypeDefinition<_lnrpc_ChannelCloseUpdate, _lnrpc_ChannelCloseUpdate__Output>
    ChannelConstraints: MessageTypeDefinition<_lnrpc_ChannelConstraints, _lnrpc_ChannelConstraints__Output>
    ChannelEdge: MessageTypeDefinition<_lnrpc_ChannelEdge, _lnrpc_ChannelEdge__Output>
    ChannelEdgeUpdate: MessageTypeDefinition<_lnrpc_ChannelEdgeUpdate, _lnrpc_ChannelEdgeUpdate__Output>
    ChannelEventSubscription: MessageTypeDefinition<_lnrpc_ChannelEventSubscription, _lnrpc_ChannelEventSubscription__Output>
    ChannelEventUpdate: MessageTypeDefinition<_lnrpc_ChannelEventUpdate, _lnrpc_ChannelEventUpdate__Output>
    ChannelFeeReport: MessageTypeDefinition<_lnrpc_ChannelFeeReport, _lnrpc_ChannelFeeReport__Output>
    ChannelGraph: MessageTypeDefinition<_lnrpc_ChannelGraph, _lnrpc_ChannelGraph__Output>
    ChannelGraphRequest: MessageTypeDefinition<_lnrpc_ChannelGraphRequest, _lnrpc_ChannelGraphRequest__Output>
    ChannelOpenUpdate: MessageTypeDefinition<_lnrpc_ChannelOpenUpdate, _lnrpc_ChannelOpenUpdate__Output>
    ChannelPoint: MessageTypeDefinition<_lnrpc_ChannelPoint, _lnrpc_ChannelPoint__Output>
    ChannelUpdate: MessageTypeDefinition<_lnrpc_ChannelUpdate, _lnrpc_ChannelUpdate__Output>
    CheckMacPermRequest: MessageTypeDefinition<_lnrpc_CheckMacPermRequest, _lnrpc_CheckMacPermRequest__Output>
    CheckMacPermResponse: MessageTypeDefinition<_lnrpc_CheckMacPermResponse, _lnrpc_CheckMacPermResponse__Output>
    CloseChannelRequest: MessageTypeDefinition<_lnrpc_CloseChannelRequest, _lnrpc_CloseChannelRequest__Output>
    CloseOutput: MessageTypeDefinition<_lnrpc_CloseOutput, _lnrpc_CloseOutput__Output>
    CloseStatusUpdate: MessageTypeDefinition<_lnrpc_CloseStatusUpdate, _lnrpc_CloseStatusUpdate__Output>
    ClosedChannelUpdate: MessageTypeDefinition<_lnrpc_ClosedChannelUpdate, _lnrpc_ClosedChannelUpdate__Output>
    ClosedChannelsRequest: MessageTypeDefinition<_lnrpc_ClosedChannelsRequest, _lnrpc_ClosedChannelsRequest__Output>
    ClosedChannelsResponse: MessageTypeDefinition<_lnrpc_ClosedChannelsResponse, _lnrpc_ClosedChannelsResponse__Output>
    CoinSelectionStrategy: EnumTypeDefinition
    CommitmentType: EnumTypeDefinition
    ConfirmationUpdate: MessageTypeDefinition<_lnrpc_ConfirmationUpdate, _lnrpc_ConfirmationUpdate__Output>
    ConnectPeerRequest: MessageTypeDefinition<_lnrpc_ConnectPeerRequest, _lnrpc_ConnectPeerRequest__Output>
    ConnectPeerResponse: MessageTypeDefinition<_lnrpc_ConnectPeerResponse, _lnrpc_ConnectPeerResponse__Output>
    CustomMessage: MessageTypeDefinition<_lnrpc_CustomMessage, _lnrpc_CustomMessage__Output>
    DebugLevelRequest: MessageTypeDefinition<_lnrpc_DebugLevelRequest, _lnrpc_DebugLevelRequest__Output>
    DebugLevelResponse: MessageTypeDefinition<_lnrpc_DebugLevelResponse, _lnrpc_DebugLevelResponse__Output>
    DeleteAllPaymentsRequest: MessageTypeDefinition<_lnrpc_DeleteAllPaymentsRequest, _lnrpc_DeleteAllPaymentsRequest__Output>
    DeleteAllPaymentsResponse: MessageTypeDefinition<_lnrpc_DeleteAllPaymentsResponse, _lnrpc_DeleteAllPaymentsResponse__Output>
    DeleteMacaroonIDRequest: MessageTypeDefinition<_lnrpc_DeleteMacaroonIDRequest, _lnrpc_DeleteMacaroonIDRequest__Output>
    DeleteMacaroonIDResponse: MessageTypeDefinition<_lnrpc_DeleteMacaroonIDResponse, _lnrpc_DeleteMacaroonIDResponse__Output>
    DeletePaymentRequest: MessageTypeDefinition<_lnrpc_DeletePaymentRequest, _lnrpc_DeletePaymentRequest__Output>
    DeletePaymentResponse: MessageTypeDefinition<_lnrpc_DeletePaymentResponse, _lnrpc_DeletePaymentResponse__Output>
    DisconnectPeerRequest: MessageTypeDefinition<_lnrpc_DisconnectPeerRequest, _lnrpc_DisconnectPeerRequest__Output>
    DisconnectPeerResponse: MessageTypeDefinition<_lnrpc_DisconnectPeerResponse, _lnrpc_DisconnectPeerResponse__Output>
    EdgeLocator: MessageTypeDefinition<_lnrpc_EdgeLocator, _lnrpc_EdgeLocator__Output>
    EstimateFeeRequest: MessageTypeDefinition<_lnrpc_EstimateFeeRequest, _lnrpc_EstimateFeeRequest__Output>
    EstimateFeeResponse: MessageTypeDefinition<_lnrpc_EstimateFeeResponse, _lnrpc_EstimateFeeResponse__Output>
    ExportChannelBackupRequest: MessageTypeDefinition<_lnrpc_ExportChannelBackupRequest, _lnrpc_ExportChannelBackupRequest__Output>
    FailedUpdate: MessageTypeDefinition<_lnrpc_FailedUpdate, _lnrpc_FailedUpdate__Output>
    Failure: MessageTypeDefinition<_lnrpc_Failure, _lnrpc_Failure__Output>
    Feature: MessageTypeDefinition<_lnrpc_Feature, _lnrpc_Feature__Output>
    FeatureBit: EnumTypeDefinition
    FeeLimit: MessageTypeDefinition<_lnrpc_FeeLimit, _lnrpc_FeeLimit__Output>
    FeeReportRequest: MessageTypeDefinition<_lnrpc_FeeReportRequest, _lnrpc_FeeReportRequest__Output>
    FeeReportResponse: MessageTypeDefinition<_lnrpc_FeeReportResponse, _lnrpc_FeeReportResponse__Output>
    FloatMetric: MessageTypeDefinition<_lnrpc_FloatMetric, _lnrpc_FloatMetric__Output>
    ForwardingEvent: MessageTypeDefinition<_lnrpc_ForwardingEvent, _lnrpc_ForwardingEvent__Output>
    ForwardingHistoryRequest: MessageTypeDefinition<_lnrpc_ForwardingHistoryRequest, _lnrpc_ForwardingHistoryRequest__Output>
    ForwardingHistoryResponse: MessageTypeDefinition<_lnrpc_ForwardingHistoryResponse, _lnrpc_ForwardingHistoryResponse__Output>
    FundingPsbtFinalize: MessageTypeDefinition<_lnrpc_FundingPsbtFinalize, _lnrpc_FundingPsbtFinalize__Output>
    FundingPsbtVerify: MessageTypeDefinition<_lnrpc_FundingPsbtVerify, _lnrpc_FundingPsbtVerify__Output>
    FundingShim: MessageTypeDefinition<_lnrpc_FundingShim, _lnrpc_FundingShim__Output>
    FundingShimCancel: MessageTypeDefinition<_lnrpc_FundingShimCancel, _lnrpc_FundingShimCancel__Output>
    FundingStateStepResp: MessageTypeDefinition<_lnrpc_FundingStateStepResp, _lnrpc_FundingStateStepResp__Output>
    FundingTransitionMsg: MessageTypeDefinition<_lnrpc_FundingTransitionMsg, _lnrpc_FundingTransitionMsg__Output>
    GetDebugInfoRequest: MessageTypeDefinition<_lnrpc_GetDebugInfoRequest, _lnrpc_GetDebugInfoRequest__Output>
    GetDebugInfoResponse: MessageTypeDefinition<_lnrpc_GetDebugInfoResponse, _lnrpc_GetDebugInfoResponse__Output>
    GetInfoRequest: MessageTypeDefinition<_lnrpc_GetInfoRequest, _lnrpc_GetInfoRequest__Output>
    GetInfoResponse: MessageTypeDefinition<_lnrpc_GetInfoResponse, _lnrpc_GetInfoResponse__Output>
    GetRecoveryInfoRequest: MessageTypeDefinition<_lnrpc_GetRecoveryInfoRequest, _lnrpc_GetRecoveryInfoRequest__Output>
    GetRecoveryInfoResponse: MessageTypeDefinition<_lnrpc_GetRecoveryInfoResponse, _lnrpc_GetRecoveryInfoResponse__Output>
    GetTransactionsRequest: MessageTypeDefinition<_lnrpc_GetTransactionsRequest, _lnrpc_GetTransactionsRequest__Output>
    GraphTopologySubscription: MessageTypeDefinition<_lnrpc_GraphTopologySubscription, _lnrpc_GraphTopologySubscription__Output>
    GraphTopologyUpdate: MessageTypeDefinition<_lnrpc_GraphTopologyUpdate, _lnrpc_GraphTopologyUpdate__Output>
    HTLC: MessageTypeDefinition<_lnrpc_HTLC, _lnrpc_HTLC__Output>
    HTLCAttempt: MessageTypeDefinition<_lnrpc_HTLCAttempt, _lnrpc_HTLCAttempt__Output>
    Hop: MessageTypeDefinition<_lnrpc_Hop, _lnrpc_Hop__Output>
    HopHint: MessageTypeDefinition<_lnrpc_HopHint, _lnrpc_HopHint__Output>
    InboundFee: MessageTypeDefinition<_lnrpc_InboundFee, _lnrpc_InboundFee__Output>
    Initiator: EnumTypeDefinition
    InstantUpdate: MessageTypeDefinition<_lnrpc_InstantUpdate, _lnrpc_InstantUpdate__Output>
    InterceptFeedback: MessageTypeDefinition<_lnrpc_InterceptFeedback, _lnrpc_InterceptFeedback__Output>
    Invoice: MessageTypeDefinition<_lnrpc_Invoice, _lnrpc_Invoice__Output>
    InvoiceHTLC: MessageTypeDefinition<_lnrpc_InvoiceHTLC, _lnrpc_InvoiceHTLC__Output>
    InvoiceHTLCState: EnumTypeDefinition
    InvoiceSubscription: MessageTypeDefinition<_lnrpc_InvoiceSubscription, _lnrpc_InvoiceSubscription__Output>
    KeyDescriptor: MessageTypeDefinition<_lnrpc_KeyDescriptor, _lnrpc_KeyDescriptor__Output>
    KeyLocator: MessageTypeDefinition<_lnrpc_KeyLocator, _lnrpc_KeyLocator__Output>
    Lightning: SubtypeConstructor<typeof grpc.Client, _lnrpc_LightningClient> & { service: _lnrpc_LightningDefinition }
    LightningAddress: MessageTypeDefinition<_lnrpc_LightningAddress, _lnrpc_LightningAddress__Output>
    LightningNode: MessageTypeDefinition<_lnrpc_LightningNode, _lnrpc_LightningNode__Output>
    ListAliasesRequest: MessageTypeDefinition<_lnrpc_ListAliasesRequest, _lnrpc_ListAliasesRequest__Output>
    ListAliasesResponse: MessageTypeDefinition<_lnrpc_ListAliasesResponse, _lnrpc_ListAliasesResponse__Output>
    ListChannelsRequest: MessageTypeDefinition<_lnrpc_ListChannelsRequest, _lnrpc_ListChannelsRequest__Output>
    ListChannelsResponse: MessageTypeDefinition<_lnrpc_ListChannelsResponse, _lnrpc_ListChannelsResponse__Output>
    ListInvoiceRequest: MessageTypeDefinition<_lnrpc_ListInvoiceRequest, _lnrpc_ListInvoiceRequest__Output>
    ListInvoiceResponse: MessageTypeDefinition<_lnrpc_ListInvoiceResponse, _lnrpc_ListInvoiceResponse__Output>
    ListMacaroonIDsRequest: MessageTypeDefinition<_lnrpc_ListMacaroonIDsRequest, _lnrpc_ListMacaroonIDsRequest__Output>
    ListMacaroonIDsResponse: MessageTypeDefinition<_lnrpc_ListMacaroonIDsResponse, _lnrpc_ListMacaroonIDsResponse__Output>
    ListPaymentsRequest: MessageTypeDefinition<_lnrpc_ListPaymentsRequest, _lnrpc_ListPaymentsRequest__Output>
    ListPaymentsResponse: MessageTypeDefinition<_lnrpc_ListPaymentsResponse, _lnrpc_ListPaymentsResponse__Output>
    ListPeersRequest: MessageTypeDefinition<_lnrpc_ListPeersRequest, _lnrpc_ListPeersRequest__Output>
    ListPeersResponse: MessageTypeDefinition<_lnrpc_ListPeersResponse, _lnrpc_ListPeersResponse__Output>
    ListPermissionsRequest: MessageTypeDefinition<_lnrpc_ListPermissionsRequest, _lnrpc_ListPermissionsRequest__Output>
    ListPermissionsResponse: MessageTypeDefinition<_lnrpc_ListPermissionsResponse, _lnrpc_ListPermissionsResponse__Output>
    ListUnspentRequest: MessageTypeDefinition<_lnrpc_ListUnspentRequest, _lnrpc_ListUnspentRequest__Output>
    ListUnspentResponse: MessageTypeDefinition<_lnrpc_ListUnspentResponse, _lnrpc_ListUnspentResponse__Output>
    LookupHtlcResolutionRequest: MessageTypeDefinition<_lnrpc_LookupHtlcResolutionRequest, _lnrpc_LookupHtlcResolutionRequest__Output>
    LookupHtlcResolutionResponse: MessageTypeDefinition<_lnrpc_LookupHtlcResolutionResponse, _lnrpc_LookupHtlcResolutionResponse__Output>
    MPPRecord: MessageTypeDefinition<_lnrpc_MPPRecord, _lnrpc_MPPRecord__Output>
    MacaroonId: MessageTypeDefinition<_lnrpc_MacaroonId, _lnrpc_MacaroonId__Output>
    MacaroonPermission: MessageTypeDefinition<_lnrpc_MacaroonPermission, _lnrpc_MacaroonPermission__Output>
    MacaroonPermissionList: MessageTypeDefinition<_lnrpc_MacaroonPermissionList, _lnrpc_MacaroonPermissionList__Output>
    MiddlewareRegistration: MessageTypeDefinition<_lnrpc_MiddlewareRegistration, _lnrpc_MiddlewareRegistration__Output>
    MultiChanBackup: MessageTypeDefinition<_lnrpc_MultiChanBackup, _lnrpc_MultiChanBackup__Output>
    NetworkInfo: MessageTypeDefinition<_lnrpc_NetworkInfo, _lnrpc_NetworkInfo__Output>
    NetworkInfoRequest: MessageTypeDefinition<_lnrpc_NetworkInfoRequest, _lnrpc_NetworkInfoRequest__Output>
    NewAddressRequest: MessageTypeDefinition<_lnrpc_NewAddressRequest, _lnrpc_NewAddressRequest__Output>
    NewAddressResponse: MessageTypeDefinition<_lnrpc_NewAddressResponse, _lnrpc_NewAddressResponse__Output>
    NodeAddress: MessageTypeDefinition<_lnrpc_NodeAddress, _lnrpc_NodeAddress__Output>
    NodeInfo: MessageTypeDefinition<_lnrpc_NodeInfo, _lnrpc_NodeInfo__Output>
    NodeInfoRequest: MessageTypeDefinition<_lnrpc_NodeInfoRequest, _lnrpc_NodeInfoRequest__Output>
    NodeMetricType: EnumTypeDefinition
    NodeMetricsRequest: MessageTypeDefinition<_lnrpc_NodeMetricsRequest, _lnrpc_NodeMetricsRequest__Output>
    NodeMetricsResponse: MessageTypeDefinition<_lnrpc_NodeMetricsResponse, _lnrpc_NodeMetricsResponse__Output>
    NodePair: MessageTypeDefinition<_lnrpc_NodePair, _lnrpc_NodePair__Output>
    NodeUpdate: MessageTypeDefinition<_lnrpc_NodeUpdate, _lnrpc_NodeUpdate__Output>
    Op: MessageTypeDefinition<_lnrpc_Op, _lnrpc_Op__Output>
    OpenChannelRequest: MessageTypeDefinition<_lnrpc_OpenChannelRequest, _lnrpc_OpenChannelRequest__Output>
    OpenStatusUpdate: MessageTypeDefinition<_lnrpc_OpenStatusUpdate, _lnrpc_OpenStatusUpdate__Output>
    OutPoint: MessageTypeDefinition<_lnrpc_OutPoint, _lnrpc_OutPoint__Output>
    OutputDetail: MessageTypeDefinition<_lnrpc_OutputDetail, _lnrpc_OutputDetail__Output>
    OutputScriptType: EnumTypeDefinition
    PayReq: MessageTypeDefinition<_lnrpc_PayReq, _lnrpc_PayReq__Output>
    PayReqString: MessageTypeDefinition<_lnrpc_PayReqString, _lnrpc_PayReqString__Output>
    Payment: MessageTypeDefinition<_lnrpc_Payment, _lnrpc_Payment__Output>
    PaymentFailureReason: EnumTypeDefinition
    PaymentHash: MessageTypeDefinition<_lnrpc_PaymentHash, _lnrpc_PaymentHash__Output>
    Peer: MessageTypeDefinition<_lnrpc_Peer, _lnrpc_Peer__Output>
    PeerEvent: MessageTypeDefinition<_lnrpc_PeerEvent, _lnrpc_PeerEvent__Output>
    PeerEventSubscription: MessageTypeDefinition<_lnrpc_PeerEventSubscription, _lnrpc_PeerEventSubscription__Output>
    PendingChannelsRequest: MessageTypeDefinition<_lnrpc_PendingChannelsRequest, _lnrpc_PendingChannelsRequest__Output>
    PendingChannelsResponse: MessageTypeDefinition<_lnrpc_PendingChannelsResponse, _lnrpc_PendingChannelsResponse__Output>
    PendingHTLC: MessageTypeDefinition<_lnrpc_PendingHTLC, _lnrpc_PendingHTLC__Output>
    PendingUpdate: MessageTypeDefinition<_lnrpc_PendingUpdate, _lnrpc_PendingUpdate__Output>
    PolicyUpdateRequest: MessageTypeDefinition<_lnrpc_PolicyUpdateRequest, _lnrpc_PolicyUpdateRequest__Output>
    PolicyUpdateResponse: MessageTypeDefinition<_lnrpc_PolicyUpdateResponse, _lnrpc_PolicyUpdateResponse__Output>
    PreviousOutPoint: MessageTypeDefinition<_lnrpc_PreviousOutPoint, _lnrpc_PreviousOutPoint__Output>
    PsbtShim: MessageTypeDefinition<_lnrpc_PsbtShim, _lnrpc_PsbtShim__Output>
    QueryRoutesRequest: MessageTypeDefinition<_lnrpc_QueryRoutesRequest, _lnrpc_QueryRoutesRequest__Output>
    QueryRoutesResponse: MessageTypeDefinition<_lnrpc_QueryRoutesResponse, _lnrpc_QueryRoutesResponse__Output>
    RPCMessage: MessageTypeDefinition<_lnrpc_RPCMessage, _lnrpc_RPCMessage__Output>
    RPCMiddlewareRequest: MessageTypeDefinition<_lnrpc_RPCMiddlewareRequest, _lnrpc_RPCMiddlewareRequest__Output>
    RPCMiddlewareResponse: MessageTypeDefinition<_lnrpc_RPCMiddlewareResponse, _lnrpc_RPCMiddlewareResponse__Output>
    ReadyForPsbtFunding: MessageTypeDefinition<_lnrpc_ReadyForPsbtFunding, _lnrpc_ReadyForPsbtFunding__Output>
    Resolution: MessageTypeDefinition<_lnrpc_Resolution, _lnrpc_Resolution__Output>
    ResolutionOutcome: EnumTypeDefinition
    ResolutionType: EnumTypeDefinition
    RestoreBackupResponse: MessageTypeDefinition<_lnrpc_RestoreBackupResponse, _lnrpc_RestoreBackupResponse__Output>
    RestoreChanBackupRequest: MessageTypeDefinition<_lnrpc_RestoreChanBackupRequest, _lnrpc_RestoreChanBackupRequest__Output>
    Route: MessageTypeDefinition<_lnrpc_Route, _lnrpc_Route__Output>
    RouteHint: MessageTypeDefinition<_lnrpc_RouteHint, _lnrpc_RouteHint__Output>
    RoutingPolicy: MessageTypeDefinition<_lnrpc_RoutingPolicy, _lnrpc_RoutingPolicy__Output>
    SendCoinsRequest: MessageTypeDefinition<_lnrpc_SendCoinsRequest, _lnrpc_SendCoinsRequest__Output>
    SendCoinsResponse: MessageTypeDefinition<_lnrpc_SendCoinsResponse, _lnrpc_SendCoinsResponse__Output>
    SendCustomMessageRequest: MessageTypeDefinition<_lnrpc_SendCustomMessageRequest, _lnrpc_SendCustomMessageRequest__Output>
    SendCustomMessageResponse: MessageTypeDefinition<_lnrpc_SendCustomMessageResponse, _lnrpc_SendCustomMessageResponse__Output>
    SendManyRequest: MessageTypeDefinition<_lnrpc_SendManyRequest, _lnrpc_SendManyRequest__Output>
    SendManyResponse: MessageTypeDefinition<_lnrpc_SendManyResponse, _lnrpc_SendManyResponse__Output>
    SendRequest: MessageTypeDefinition<_lnrpc_SendRequest, _lnrpc_SendRequest__Output>
    SendResponse: MessageTypeDefinition<_lnrpc_SendResponse, _lnrpc_SendResponse__Output>
    SendToRouteRequest: MessageTypeDefinition<_lnrpc_SendToRouteRequest, _lnrpc_SendToRouteRequest__Output>
    SetID: MessageTypeDefinition<_lnrpc_SetID, _lnrpc_SetID__Output>
    SignMessageRequest: MessageTypeDefinition<_lnrpc_SignMessageRequest, _lnrpc_SignMessageRequest__Output>
    SignMessageResponse: MessageTypeDefinition<_lnrpc_SignMessageResponse, _lnrpc_SignMessageResponse__Output>
    StopRequest: MessageTypeDefinition<_lnrpc_StopRequest, _lnrpc_StopRequest__Output>
    StopResponse: MessageTypeDefinition<_lnrpc_StopResponse, _lnrpc_StopResponse__Output>
    StreamAuth: MessageTypeDefinition<_lnrpc_StreamAuth, _lnrpc_StreamAuth__Output>
    SubscribeCustomMessagesRequest: MessageTypeDefinition<_lnrpc_SubscribeCustomMessagesRequest, _lnrpc_SubscribeCustomMessagesRequest__Output>
    TimestampedError: MessageTypeDefinition<_lnrpc_TimestampedError, _lnrpc_TimestampedError__Output>
    Transaction: MessageTypeDefinition<_lnrpc_Transaction, _lnrpc_Transaction__Output>
    TransactionDetails: MessageTypeDefinition<_lnrpc_TransactionDetails, _lnrpc_TransactionDetails__Output>
    UpdateFailure: EnumTypeDefinition
    Utxo: MessageTypeDefinition<_lnrpc_Utxo, _lnrpc_Utxo__Output>
    VerifyChanBackupResponse: MessageTypeDefinition<_lnrpc_VerifyChanBackupResponse, _lnrpc_VerifyChanBackupResponse__Output>
    VerifyMessageRequest: MessageTypeDefinition<_lnrpc_VerifyMessageRequest, _lnrpc_VerifyMessageRequest__Output>
    VerifyMessageResponse: MessageTypeDefinition<_lnrpc_VerifyMessageResponse, _lnrpc_VerifyMessageResponse__Output>
    WalletAccountBalance: MessageTypeDefinition<_lnrpc_WalletAccountBalance, _lnrpc_WalletAccountBalance__Output>
    WalletBalanceRequest: MessageTypeDefinition<_lnrpc_WalletBalanceRequest, _lnrpc_WalletBalanceRequest__Output>
    WalletBalanceResponse: MessageTypeDefinition<_lnrpc_WalletBalanceResponse, _lnrpc_WalletBalanceResponse__Output>
  }
  routerrpc: {
    AddAliasesRequest: MessageTypeDefinition<_routerrpc_AddAliasesRequest, _routerrpc_AddAliasesRequest__Output>
    AddAliasesResponse: MessageTypeDefinition<_routerrpc_AddAliasesResponse, _routerrpc_AddAliasesResponse__Output>
    AprioriParameters: MessageTypeDefinition<_routerrpc_AprioriParameters, _routerrpc_AprioriParameters__Output>
    BimodalParameters: MessageTypeDefinition<_routerrpc_BimodalParameters, _routerrpc_BimodalParameters__Output>
    BuildRouteRequest: MessageTypeDefinition<_routerrpc_BuildRouteRequest, _routerrpc_BuildRouteRequest__Output>
    BuildRouteResponse: MessageTypeDefinition<_routerrpc_BuildRouteResponse, _routerrpc_BuildRouteResponse__Output>
    ChanStatusAction: EnumTypeDefinition
    CircuitKey: MessageTypeDefinition<_routerrpc_CircuitKey, _routerrpc_CircuitKey__Output>
    DeleteAliasesRequest: MessageTypeDefinition<_routerrpc_DeleteAliasesRequest, _routerrpc_DeleteAliasesRequest__Output>
    DeleteAliasesResponse: MessageTypeDefinition<_routerrpc_DeleteAliasesResponse, _routerrpc_DeleteAliasesResponse__Output>
    FailureDetail: EnumTypeDefinition
    FinalHtlcEvent: MessageTypeDefinition<_routerrpc_FinalHtlcEvent, _routerrpc_FinalHtlcEvent__Output>
    ForwardEvent: MessageTypeDefinition<_routerrpc_ForwardEvent, _routerrpc_ForwardEvent__Output>
    ForwardFailEvent: MessageTypeDefinition<_routerrpc_ForwardFailEvent, _routerrpc_ForwardFailEvent__Output>
    ForwardHtlcInterceptRequest: MessageTypeDefinition<_routerrpc_ForwardHtlcInterceptRequest, _routerrpc_ForwardHtlcInterceptRequest__Output>
    ForwardHtlcInterceptResponse: MessageTypeDefinition<_routerrpc_ForwardHtlcInterceptResponse, _routerrpc_ForwardHtlcInterceptResponse__Output>
    GetMissionControlConfigRequest: MessageTypeDefinition<_routerrpc_GetMissionControlConfigRequest, _routerrpc_GetMissionControlConfigRequest__Output>
    GetMissionControlConfigResponse: MessageTypeDefinition<_routerrpc_GetMissionControlConfigResponse, _routerrpc_GetMissionControlConfigResponse__Output>
    HtlcEvent: MessageTypeDefinition<_routerrpc_HtlcEvent, _routerrpc_HtlcEvent__Output>
    HtlcInfo: MessageTypeDefinition<_routerrpc_HtlcInfo, _routerrpc_HtlcInfo__Output>
    LinkFailEvent: MessageTypeDefinition<_routerrpc_LinkFailEvent, _routerrpc_LinkFailEvent__Output>
    MissionControlConfig: MessageTypeDefinition<_routerrpc_MissionControlConfig, _routerrpc_MissionControlConfig__Output>
    PairData: MessageTypeDefinition<_routerrpc_PairData, _routerrpc_PairData__Output>
    PairHistory: MessageTypeDefinition<_routerrpc_PairHistory, _routerrpc_PairHistory__Output>
    PaymentState: EnumTypeDefinition
    PaymentStatus: MessageTypeDefinition<_routerrpc_PaymentStatus, _routerrpc_PaymentStatus__Output>
    QueryMissionControlRequest: MessageTypeDefinition<_routerrpc_QueryMissionControlRequest, _routerrpc_QueryMissionControlRequest__Output>
    QueryMissionControlResponse: MessageTypeDefinition<_routerrpc_QueryMissionControlResponse, _routerrpc_QueryMissionControlResponse__Output>
    QueryProbabilityRequest: MessageTypeDefinition<_routerrpc_QueryProbabilityRequest, _routerrpc_QueryProbabilityRequest__Output>
    QueryProbabilityResponse: MessageTypeDefinition<_routerrpc_QueryProbabilityResponse, _routerrpc_QueryProbabilityResponse__Output>
    ResetMissionControlRequest: MessageTypeDefinition<_routerrpc_ResetMissionControlRequest, _routerrpc_ResetMissionControlRequest__Output>
    ResetMissionControlResponse: MessageTypeDefinition<_routerrpc_ResetMissionControlResponse, _routerrpc_ResetMissionControlResponse__Output>
    ResolveHoldForwardAction: EnumTypeDefinition
    RouteFeeRequest: MessageTypeDefinition<_routerrpc_RouteFeeRequest, _routerrpc_RouteFeeRequest__Output>
    RouteFeeResponse: MessageTypeDefinition<_routerrpc_RouteFeeResponse, _routerrpc_RouteFeeResponse__Output>
    Router: SubtypeConstructor<typeof grpc.Client, _routerrpc_RouterClient> & { service: _routerrpc_RouterDefinition }
    SendPaymentRequest: MessageTypeDefinition<_routerrpc_SendPaymentRequest, _routerrpc_SendPaymentRequest__Output>
    SendToRouteRequest: MessageTypeDefinition<_routerrpc_SendToRouteRequest, _routerrpc_SendToRouteRequest__Output>
    SendToRouteResponse: MessageTypeDefinition<_routerrpc_SendToRouteResponse, _routerrpc_SendToRouteResponse__Output>
    SetMissionControlConfigRequest: MessageTypeDefinition<_routerrpc_SetMissionControlConfigRequest, _routerrpc_SetMissionControlConfigRequest__Output>
    SetMissionControlConfigResponse: MessageTypeDefinition<_routerrpc_SetMissionControlConfigResponse, _routerrpc_SetMissionControlConfigResponse__Output>
    SettleEvent: MessageTypeDefinition<_routerrpc_SettleEvent, _routerrpc_SettleEvent__Output>
    SubscribeHtlcEventsRequest: MessageTypeDefinition<_routerrpc_SubscribeHtlcEventsRequest, _routerrpc_SubscribeHtlcEventsRequest__Output>
    SubscribedEvent: MessageTypeDefinition<_routerrpc_SubscribedEvent, _routerrpc_SubscribedEvent__Output>
    TrackPaymentRequest: MessageTypeDefinition<_routerrpc_TrackPaymentRequest, _routerrpc_TrackPaymentRequest__Output>
    TrackPaymentsRequest: MessageTypeDefinition<_routerrpc_TrackPaymentsRequest, _routerrpc_TrackPaymentsRequest__Output>
    UpdateChanStatusRequest: MessageTypeDefinition<_routerrpc_UpdateChanStatusRequest, _routerrpc_UpdateChanStatusRequest__Output>
    UpdateChanStatusResponse: MessageTypeDefinition<_routerrpc_UpdateChanStatusResponse, _routerrpc_UpdateChanStatusResponse__Output>
    XImportMissionControlRequest: MessageTypeDefinition<_routerrpc_XImportMissionControlRequest, _routerrpc_XImportMissionControlRequest__Output>
    XImportMissionControlResponse: MessageTypeDefinition<_routerrpc_XImportMissionControlResponse, _routerrpc_XImportMissionControlResponse__Output>
  }
}

