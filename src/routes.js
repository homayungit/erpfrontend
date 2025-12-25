import { exact } from "prop-types";
import React from "react";

const Dashboard = React.lazy(() => import("../src/views/dashboard/Dashboard"));
const CreateUser = React.lazy(() =>
  import("../src/views/Security/users/CreateUser")
);
const EditUser = React.lazy(() =>
  import("../src/views/Security/users/EditUser")
);
const BuyerwisepRroductionSummery = React.lazy(() =>
  import("../src/reports/Production/BuyerwisepRroductionSummery")
);
const UserList = React.lazy(() =>
  import("../src/views/Security/users/UserList")
);
const UserMenuPermissionList = React.lazy(() =>
  import("../src/views/Security/usermenupermission/UserMenuPermissionList")
);
const CreateMenu = React.lazy(() =>
  import("../src/views/Security/menus/CreateMenu")
);
const EditMenu = React.lazy(() =>
  import("../src/views/Security/menus/EditMenu")
);
const MenuList = React.lazy(() =>
  import("../src/views/Security/menus/MenuList")
);
const CreateRole = React.lazy(() =>
  import("../src/views/Security/roles/CreateRole")
);
const EditRole = React.lazy(() =>
  import("../src/views/Security/roles/EditRole")
);
const RoleList = React.lazy(() =>
  import("../src/views/Security/roles/RoleList")
);
const CreateDepartment = React.lazy(() =>
  import("../src/views/Setup/Department/CreateDepartment")
);
const EditDepartment = React.lazy(() =>
  import("../src/views/Setup/Department/EditDepartment")
);
const DepartmentList = React.lazy(() =>
  import("../src/views/Setup/Department/DepartmentList")
);

//Gmt Type
const CreateGmtType = React.lazy(() =>
  import("../src/views/Setup/GMTType/CreateGmtType")
);
const EditGmtType = React.lazy(() =>
  import("../src/views/Setup/GMTType/EditGmtType")
);
const GmtTypeList = React.lazy(() =>
  import("../src/views/Setup/GMTType/GmtTypeList")
);
//Gmt Sub Type
const CreateGmtSubType = React.lazy(() =>
  import("../src/views/Setup/GMTSubType/CreateGmtSubType")
);
const EditGmtSubType = React.lazy(() =>
  import("../src/views/Setup/GMTSubType/EditGmtSubType")
);
const GmtSubTypeList = React.lazy(() =>
  import("../src/views/Setup/GMTSubType/GmtSubTypeList")
);

const CreateCompany = React.lazy(() =>
  import("../src/views/Setup/Company/CreateCompany")
);
const EditCompany = React.lazy(() =>
  import("../src/views/Setup/Company/EditCompany")
);
const CompanyList = React.lazy(() =>
  import("../src/views/Setup/Company/CompanyList")
);

const CreateUnit = React.lazy(() =>
  import("../src/views/Setup/Unit/CreateUnit")
);
const EditUnit = React.lazy(() => import("../src/views/Setup/Unit/EditUnit"));
const UnitList = React.lazy(() => import("../src/views/Setup/Unit/UnitList"));

const CreateFloor = React.lazy(() =>
  import("../src/views/Setup/Floor/CreateFloor")
);
const EditFloor = React.lazy(() =>
  import("../src/views/Setup/Floor/EditFloor")
);
const FloorList = React.lazy(() =>
  import("../src/views/Setup/Floor/FloorList")
);

const CreateLine = React.lazy(() =>
  import("../src/views/Setup/Line/CreateLine")
);
const EditLine = React.lazy(() => import("../src/views/Setup/Line/EditLine"));
const LineList = React.lazy(() => import("../src/views/Setup/Line/LineList"));

const CreateSize = React.lazy(() =>
  import("../src/views/Setup/Size/CreateSize")
);
const EditSize = React.lazy(() => import("../src/views/Setup/Size/EditSize"));
const SizeList = React.lazy(() => import("../src/views/Setup/Size/SizeList"));

const CreateCalender = React.lazy(() =>
  import("../src/views/Setup/Calender/CreateCalender")
);

const CreateBuyer = React.lazy(() =>
  import("../src/views/ProductionSetup/Buyer/CreateBuyer")
);

const EditBuyer = React.lazy(() =>
  import("../src/views/ProductionSetup/Buyer/EditBuyer")
);
const BuyerList = React.lazy(() =>
  import("../src/views/ProductionSetup/Buyer/BuyerList")
);

const CreateBuyerWiseSeason = React.lazy(() =>
  import("../src/views/ProductionSetup/Buyer/BuyerWiseSeasonCreate")
);

const CreateBuyerWiseSize = React.lazy(() =>
  import("../src/views/ProductionSetup/Buyer/BuyerWiseSizeCreate")
);

const CreateprocessBulletin = React.lazy(() =>
  import("../src/views/IE/Processbulletin/CreateprocessBulletin")
);

const LayoutCheck = React.lazy(() =>
  import("../src/views/IE/LayoutCheck/LayoutCheck")
);
const SampleSmvList = React.lazy(() =>
  import("../src/views/IE/SampleSmv/SampleSmvList")
);
const SampleSmvEdit = React.lazy(() =>
  import("../src/views/IE/SampleSmv/SampleSmvEdit")
);
const BulletinUploadVideo = React.lazy(() =>
  import("../src/views/IE/BulletInVideo/BulletinUploadVideo")
);
const BulletinUploadVideoView = React.lazy(() =>
  import("../src/views/IE/BulletInVideo/BulletinUploadVideoView")
);

const BulletinVideoView = React.lazy(() =>
  import("../src/views/IE/BulletInVideo/BulletinVideoView")
);

const ProcessInnovationVideoUpload = React.lazy(() =>
  import("../src/views/IE/ProcessInnovationVideo/ProcessInnovationVideoUpload")
);

const EditProcessBulletin = React.lazy(() =>
  import("../src/views/IE/Processbulletin/EditProcessBulletin")
);
const ProcessBulletinList = React.lazy(() =>
  import("../src/views/IE/Processbulletin/ProcessBulletinList")
);
const NeedleEntryList = React.lazy(() =>
  import("../src/views/IE/NeedleEntry/NeedleEntryList")
);
const NeedleEntryEdit = React.lazy(() =>
  import("../src/views/IE/NeedleEntry/NeedleEntryEdit")
);
const CreateStyleManagement = React.lazy(() =>
  import("../src/views/IE/StyleManagement/CreateStyleManagement")
);
const EditStyleManagement = React.lazy(() =>
  import("../src/views/IE/StyleManagement/EditStyleManagement")
);
const StyleManagementList = React.lazy(() =>
  import("../src/views/IE/StyleManagement/StyleManagementList")
);
const IeStyleManagementList = React.lazy(() =>
  import("../src/views/IE/StyleManagement/IeStyleManagementList")
);
const CreateProductionOrder = React.lazy(() =>
  import("../src/views/Production/ProductionOrder/CreateProductionOrder")
);
const ProductionOrderUpload = React.lazy(() =>
  import("../src/views/Production/ProductionOrder/ProductionOrderUpload")
);
const ProductionOrderCheck = React.lazy(() =>
  import("../src/views/Production/ProductionOrder/ProductionOrderCheck")
);
const EditProductionOrder = React.lazy(() =>
  import("../src/views/Production/ProductionOrder/EditProductionOrder")
);
const CreateMasterPO = React.lazy(() =>
  import("../src/views/Production/POManagement/CreateMasterPO")
);
const ProductionOrderList = React.lazy(() =>
  import("../src/views/Production/ProductionOrder/ProductionOrderList")
);
const HeadOfficeList = React.lazy(() =>
  import("../src/views/Production/POHeadOffice/HeadOfficeList")
);
const PendingPoList = React.lazy(() =>
  import("../src/views/Production/PendingPo/PendingPoList")
);
const CreateProductionMachine = React.lazy(() =>
  import("../src/views/Setup/ProductionMachine/CreateProductionMachine")
);
const EditProductionMachine = React.lazy(() =>
  import("../src/views/Setup/ProductionMachine/EditProductionMachine")
);
const ProductionMachineList = React.lazy(() =>
  import("../src/views/Setup/ProductionMachine/ProductionMachineList")
);

const CreateBsOperation = React.lazy(() =>
  import("../src/views/Setup/BsOperation/CreateBsOperation")
);
const EditBsOperation = React.lazy(() =>
  import("../src/views/Setup/BsOperation/EditBsOperation")
);
const BsOperationList = React.lazy(() =>
  import("../src/views/Setup/BsOperation/BsOperationList")
);

const CreateItem = React.lazy(() =>
  import("../src/views/Setup/Item/CreateItem")
);
const EditItem = React.lazy(() => import("../src/views/Setup/Item/EditItem"));
const ItemList = React.lazy(() => import("../src/views/Setup/Item/ItemList"));

const CreateSection = React.lazy(() =>
  import("../src/views/Setup/Section/CreateSection")
);
const EditSection = React.lazy(() =>
  import("../src/views/Setup/Section/EditSection")
);
const SectionList = React.lazy(() =>
  import("../src/views/Setup/Section/SectionList")
);
const CreateSubSection = React.lazy(() =>
  import("../src/views/Setup/SubSection/CreateSubSection")
);
const EditSubSection = React.lazy(() =>
  import("../src/views/Setup/SubSection/EditSubSection")
);
const SubSectionList = React.lazy(() =>
  import("../src/views/Setup/SubSection/SubSectionList")
);
const CreateTemplate = React.lazy(() =>
  import("../src/views/Setup/Template/CreateTemplate")
);

const CreateColor = React.lazy(() =>
  import("../src/views/Setup/Color/CreateColor")
);
const EditColor = React.lazy(() =>
  import("../src/views/Setup/Color/EditColor")
);
const ColorList = React.lazy(() =>
  import("../src/views/Setup/Color/ColorList")
);
const CreateSeason = React.lazy(() =>
  import("../src/views/Setup/Season/CreateSeason")
);
const EditSeason = React.lazy(() =>
  import("../src/views/Setup/Season/EditSeason")
);
const SeasonList = React.lazy(() =>
  import("../src/views/Setup/Season/SeasonList")
);
const CreateOrderType = React.lazy(() =>
  import("../src/views/Setup/OrderType/CreateOrderType")
);
const EditOrderType = React.lazy(() =>
  import("../src/views/Setup/OrderType/EditOrderType")
);
const OrderTypeList = React.lazy(() =>
  import("../src/views/Setup/OrderType/OrderTypeList")
);
const CreateCurrency = React.lazy(() =>
  import("../src/views/Setup/Currency/CreateCurrency")
);
const EditCurrency = React.lazy(() =>
  import("../src/views/Setup/Currency/EditCurrency")
);
const CurrencyList = React.lazy(() =>
  import("../src/views/Setup/Currency/CurrencyList")
);
const CreatePaymentMethod = React.lazy(() =>
  import("../src/views/Setup/PaymentMethod/CreatePaymentMethod")
);
const EditPaymentMethod = React.lazy(() =>
  import("../src/views/Setup/PaymentMethod/EditPaymentMethod")
);
const PaymentMethodList = React.lazy(() =>
  import("../src/views/Setup/PaymentMethod/PaymentMethodList")
);
const CreateDestinationPort = React.lazy(() =>
  import("../src/views/Setup/DestinationPort/CreateDestinationPort")
);
const EditDestinationPort = React.lazy(() =>
  import("../src/views/Setup/DestinationPort/EditDestinationPort")
);
const DestinationPortList = React.lazy(() =>
  import("../src/views/Setup/DestinationPort/DestinationPortList")
);
const CreateStore = React.lazy(() =>
  import("../src/views/Setup/Store/CreateStore")
);
const EditStore = React.lazy(() =>
  import("../src/views/Setup/Store/EditStore")
);
const StoreList = React.lazy(() =>
  import("../src/views/Setup/Store/StoreList")
);
const CreateShipmentMode = React.lazy(() =>
  import("../src/views/Setup/ShipmentMode/CreateShipmentMode")
);
const EditShipmentMode = React.lazy(() =>
  import("../src/views/Setup/ShipmentMode/EditShipmentMode")
);
const ShipmentModeList = React.lazy(() =>
  import("../src/views/Setup/ShipmentMode/ShipmentModeList")
);
const CreateDeliveryPort = React.lazy(() =>
  import("../src/views/Setup/DeliveryPort/CreateDeliveryPort")
);
const EditDeliveryPort = React.lazy(() =>
  import("../src/views/Setup/DeliveryPort/EditDeliveryPort")
);
const DeliveryPortList = React.lazy(() =>
  import("../src/views/Setup/DeliveryPort/DeliveryPortList")
);
const CreateLoadingPort = React.lazy(() =>
  import("../src/views/Setup/LoadingPort/CreateLoadingPort")
);
const EditLoadingPort = React.lazy(() =>
  import("../src/views/Setup/LoadingPort/EditLoadingPort")
);
const LoadingPortList = React.lazy(() =>
  import("../src/views/Setup/LoadingPort/LoadingPortList")
);

const CreateSizeGroup = React.lazy(() =>
  import("../src/views/Setup/SizeGroup/CreateSizeGroup")
);
const EditSizeGroup = React.lazy(() =>
  import("../src/views/Setup/SizeGroup/EditSizeGroup")
);
const SizeGroupList = React.lazy(() =>
  import("../src/views/Setup/SizeGroup/SizeGroupList")
);

const ProcessBulletinApprovalList = React.lazy(() =>
  import("../src/views/IE/ProcessbulletinApproval/ProcessBulletinApprovalList")
);

const ProcessBulletinUnapprovalList = React.lazy(() =>
  import(
    "../src/views/IE/ProcessbulletinApproval/ProcessBulletinUnapprovalList"
  )
);

const ProcessBulletinApprovalView = React.lazy(() =>
  import("../src/views/IE/ProcessbulletinApproval/ProcessBulletinApprovalView")
);

const BuyerReports = React.lazy(() => import("../src/reports/buyer/buyer"));

const CreateOperatorProcessTag = React.lazy(() =>
  import("../src/views/IE/Operator&ProcessTag/CreateOperatorProcessTag")
);
const OperatorProcessTagList = React.lazy(() =>
  import("../src/views/IE/Operator&ProcessTag/OperatorProcessTagList")
);
const MasterPaperLayoutCreate = React.lazy(() =>
  import("../src/views/IE/MasterPaperLayout/MasterPaperLayoutCreate")
);
const MasterPaperLayoutList = React.lazy(() =>
  import("../src/views/IE/MasterPaperLayout/MasterPaperLayoutList")
);
const CreatePaperLayout = React.lazy(() =>
  import("../src/views/IE/PaperLayout/CreatePaperLayout2")
);
const CreateDeliveryPlace = React.lazy(() =>
  import("../src/views/Setup/DeliveryPlace/CreateDeliveryPlace")
);
const EditDeliveryPlace = React.lazy(() =>
  import("../src/views/Setup/DeliveryPlace/EditDeliveryPlace")
);
const DeliveryPlaceList = React.lazy(() =>
  import("../src/views/Setup/DeliveryPlace/DeliveryPlaceList")
);

const PaperLayoutPendingList = React.lazy(() =>
  import("../src/views/IE/PaperLayoutApproval/PaperLayoutPendingList")
);

const PaperLayoutUnapproval = React.lazy(() =>
  import("../src/views/IE/PaperLayoutApproval/PaperLayoutUnapproval")
);

const PaperLayoutApprovalView = React.lazy(() =>
  import("../src/views/IE/PaperLayoutApproval/PaperLayoutApprovalView")
);
const PaperLayoutList = React.lazy(() =>
  import("../src/views/IE/PaperLayout/PaperLayoutList2")
);

const MergeProcessList = React.lazy(() =>
  import("../src/views/IE/RpwLayout/MergeProcess/MergeProcessList")
);

const MergeProcessCreate = React.lazy(() =>
  import("../src/views/IE/RpwLayout/MergeProcess/MergeProcessCreate")
);

const MergeProcessEdit = React.lazy(() =>
  import("../src/views/IE/RpwLayout/MergeProcess/MergeProcessEdit")
);

const RPWMethodAdd = React.lazy(() =>
  import("../src/views/IE/RPWMethod/RPWMethodAdd")
);
const RPWMethodEdit = React.lazy(() =>
  import("../src/views/IE/RPWMethod/RPWMethodEdit")
);

const RPWMethodList = React.lazy(() =>
  import("../src/views/IE/RPWMethod/RPWMethodList")
);

const RPWMethodWSNList = React.lazy(() =>
  import("../src/views/IE/RPWMethodWSN/RPWMethodWSNList")
);
const RPWMethodWSNCreate = React.lazy(() =>
  import("../src/views/IE/RPWMethodWSN/RPWMethodWSNCreate")
);
const RPWMethodWSNEdit = React.lazy(() =>
  import("../src/views/IE/RPWMethodWSN/RPWMethodWSNEdit")
);
const CreateDestinationCountry = React.lazy(() =>
  import("../src/views/Setup/DestinationCountry/CreateDestinationCountry")
);
const EditDestinationCountry = React.lazy(() =>
  import("../src/views/Setup/DestinationCountry/EditDestinationCountryList")
);
const DestinationcountryList = React.lazy(() =>
  import("../src/views/Setup/DestinationCountry/DestinationCountryList")
);

const CreateDestinationPlace = React.lazy(() =>
  import("../src/views/Setup/DestinationPlace/CreateDestinationPlace")
);
const EditDestinationPlace = React.lazy(() =>
  import("../src/views/Setup/DestinationPlace/EditDestinationPlaceList")
);
const DestinationPlaceList = React.lazy(() =>
  import("../src/views/Setup/DestinationPlace/DestinationPlaceList")
);

const CreateCaptypeGroup = React.lazy(() =>
  import("../src/views/Setup/CaptypeGroup/CreateCaptypeGroup")
);
const EditCaptypeGroup = React.lazy(() =>
  import("../src/views/Setup/CaptypeGroup/EditCaptypeGroupList")
);
const CaptypeGroupList = React.lazy(() =>
  import("../src/views/Setup/CaptypeGroup/CaptypeGroupList")
);

const CreateShippingStatus = React.lazy(() =>
  import("../src/views/Setup/ShippingStatus/CreateShippingStatus")
);
const EditShippingStatus = React.lazy(() =>
  import("../src/views/Setup/ShippingStatus/EditShippingStatusList")
);
const ShippingStatusList = React.lazy(() =>
  import("../src/views/Setup/ShippingStatus/ShippingStatusList")
);
const Error = React.lazy(() => import("./Login/Error"));

const CreateFloorWiseLine = React.lazy(() =>
  import("../src/views/Setup/FloorWiseLine/CreateFloorWiseLine")
);

const CreateUpdateListBuyerWiseCompany = React.lazy(() =>
  import("../src/views/Setup/BuyerWiseCompany/CreateUpdateListBuyerWiseCompany")
);

const StyleNotBulletinYetManagement = React.lazy(() =>
  import("./views/IE/StyleNotBulletinYet/StyleNotBulletinYetManagement")
);

const LinePaperLayoutPandingList = React.lazy(() =>
  import("./views/IE/LinePaperLayoutApproval/LinePaperLayoutPandingList")
);

const LinePaperLayoutUnapproveList = React.lazy(() =>
  import("./views/IE/LinePaperLayoutApproval/UnapprovedList")
);

const LinePaperLayoutView = React.lazy(() =>
  import("./views/IE/LinePaperLayoutApproval/LinePaperLayoutView")
);
const WeeklyProjectionEntry = React.lazy(() =>
  import("./views/ProductionPlanning/WeeklyProjection/WeeklyProjectionEntry")
);
const MonthlyProjectionEntry = React.lazy(() =>
  import("./views/ProductionPlanning/MonthlyProjection/MonthlyProjectionEntry")
);
const MonthlyProjectionViewEntry = React.lazy(() =>
  import(
    "./views/ProductionPlanning/MonthlyProjectionView/MonthlyProjectionViewEntry"
  )
);

const MonthlyProjectionDownload = React.lazy(() =>
  import(
    "./views/ProductionPlanning/MonthlyProjectionDownload/MonthlyProjectionDownload"
  )
);
const ForecastFakePoGenerate = React.lazy(() =>
  import(
    "./views/ProductionPlanning/ForecastFakePoGenerate/ForecastFakePoGenerate"
  )
);
const ProductionPlanningInitial = React.lazy(() =>
  import(
    "./views/ProductionPlanning/ProductionPlanningInitial/ProductionPlaningInitialCreateUpdate"
  )
);
const PricePerMinute = React.lazy(() =>
  import("./views/ProductionPlanning/PricePerMinute/PricePerMinute")
);
const BWiseFOBCMEntry = React.lazy(() =>
  import("./views/ProductionPlanning/BWiseFOBCMEntry/BWiseFOBCMEntry")
);

const BWiseFOBCMEntryList = React.lazy(() =>
  import("./views/ProductionPlanning/BWiseFOBCMEntry/BWiseFOBCMEntryList")
);

const BWiseFOBCMEntryUpdate = React.lazy(() =>
  import("./views/ProductionPlanning/BWiseFOBCMEntry/BWiseFOBCMEntryUpdate")
);
const CompanyWiseLineCapacity = React.lazy(() =>
  import("./views/ProductionPlanning/CompanyWiseLineCapacity")
);

const CuttingFebricsRequisitionList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingFebricsRequisition/CuttingFebricsRequisitionList"
  )
);

const CuttingFebricsRequisitionCreate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingFebricsRequisition/CuttingFebricsRequisitionCreate"
  )
);
const CuttingFebricsRequisitionUpdate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingFebricsRequisition/CuttingFebricsRequisitionEdit"
  )
);

const CuttingQultingReqList = React.lazy(() =>
  import("./views/CuttingRoomManagement/CuttingQulting/CuttingQultingReqList")
);
const CuttingQultingReqCreate = React.lazy(() =>
  import("./views/CuttingRoomManagement/CuttingQulting/CuttingQultingReqCreate")
);
const CuttingQultingReqEdit = React.lazy(() =>
  import("./views/CuttingRoomManagement/CuttingQulting/CuttingQultingReqEdit")
);

const AccessoriesRequisitionList = React.lazy(() =>
  import(
    "./views/Store/IssueProject/AccessoriesRequisition/AccessoriesRequisitionList"
  )
);

const AccessoriesRequisitionCreate = React.lazy(() =>
  import(
    "./views/Store/IssueProject/AccessoriesRequisition/AccessoriesRequisitionCreate"
  )
);
const AccessoriesRequisitionEdit = React.lazy(() =>
  import(
    "./views/Store/IssueProject/AccessoriesRequisition/AccessoriesRequisitionEdit"
  )
);

const LineAccessoriesRequisitionList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/AccessoriesRequisition/LineAccessoriesRequisitionList"
  )
);

const LineAccessoriesRequisitionCreate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/AccessoriesRequisition/LineAccessoriesRequisitionCreate"
  )
);
const LineAccessoriesRequisitionEdit = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/AccessoriesRequisition/LineAccessoriesRequisitionEdit"
  )
);

const QuiltingRequisitionList = React.lazy(() =>
  import(
    "./views/QuiltingManagement/QuiltingRequisition/QuiltingRequisitionList"
  )
);
const QuiltingRequisitionCreate = React.lazy(() =>
  import(
    "./views/QuiltingManagement/QuiltingRequisition/QuiltingRequisitionCreate"
  )
);
const QuiltingRequisitionEdit = React.lazy(() =>
  import(
    "./views/QuiltingManagement/QuiltingRequisition/QuiltingRequisitionEdit"
  )
);

const QuiltingRequisitionIssueList = React.lazy(() =>
  import(
    "./views/QuiltingManagement/QuiltingRequisitionIssue/QuiltingRequisitionIssueList"
  )
);
const QuiltingRequisitionIssueCreate = React.lazy(() =>
  import(
    "./views/QuiltingManagement/QuiltingRequisitionIssue/QuiltingRequisitionIssueCreate"
  )
);
const QuiltingRequisitionIssueEdit = React.lazy(() =>
  import(
    "./views/QuiltingManagement/QuiltingRequisitionIssue/QuiltingRequisitionIssueEdit"
  )
);

const QuiltingIssueList = React.lazy(() =>
  import("./views/Store/QuiltingIssue/QuiltingIssueList")
);
const QuiltingIssueCreate = React.lazy(() =>
  import("./views/Store/QuiltingIssue/QuiltingIssueCreate")
);
const QuiltingIssueEdit = React.lazy(() =>
  import("./views/Store/QuiltingIssue/QuiltingIssueEdit")
);

const QuiltingProductionList = React.lazy(() =>
  import(
    "./views/QuiltingManagement/QuiltingProductionEntry/QuiltingProductionList"
  )
);
const CreateQuiltingProductionEntry = React.lazy(() =>
  import(
    "./views/QuiltingManagement/QuiltingProductionEntry/CreateQuiltingProductionEntry"
  )
);
const EditQuiltingProductionEntry = React.lazy(() =>
  import(
    "./views/QuiltingManagement/QuiltingProductionEntry/EditQuiltingProductionEntry"
  )
);

const CuttingFebricsRequisitionApprovalList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingFebricsRequisition/CuttingFebricsRequistionApprovalList"
  )
);

const CuttingFebricsIssueList = React.lazy(() =>
  import("./views/FabricsStore/CuttingFebricsIssue/CuttingFebricsIssueList")
);
const CuttingFebricsIssueCreate = React.lazy(() =>
  import("./views/FabricsStore/CuttingFebricsIssue/CuttingFebricsIssueCreate")
);
const CuttingFebricsIssueUpdate = React.lazy(() =>
  import("./views/FabricsStore/CuttingFebricsIssue/CuttingFebricsIssueEdit")
);
const CuttingFebricsIssueRecieveList = React.lazy(() =>
  import("./views/FabricsStore/CuttingFebricsIssue/CuttingFebricsIssueRecieve")
);

const VideoNotUpdatedYet = React.lazy(() =>
  import("../src/reports/IE/VideoNotUpdatedYet")
);
const ProcessVideoSummary = React.lazy(() =>
  import("../src/reports/IE/ProcessVideoSummary")
);
const PaperlayoutReport = React.lazy(() =>
  import("../src/reports/IE/PaperlayoutReport")
);
const PaperlayoutReportVisual = React.lazy(() =>
  import("../src/reports/IE/PaperlayoutReportVisual")
);
const WeeklyShipmentScheduleReport = React.lazy(() =>
  import("./reports/Production/WeeklyShipmentSchedule")
);
const PrintingSummary = React.lazy(() =>
  import("./reports/Production/PrintingSummary")
);
const WeeklyProjectionSummary = React.lazy(() =>
  import("./reports/Production/WeeklyProjectionSummary")
);
const FactoryWiseProjectionSummary = React.lazy(() =>
  import("./reports/Production/FactoryWiseProjectionSummary")
);
const BuyerSeasonWiseTotalOrder = React.lazy(() =>
  import("../src/reports/Production/BuyerSeasonWiseTotalOrder")
);
const BuyerWiseStyleSMV = React.lazy(() =>
  import("../src/reports/IE/BuyerWiseStyleSMV")
);

const WHLineSummary = React.lazy(() =>
  import("../src/reports/PPC/WHLineSummary")
);

const HWIPBalance = React.lazy(() => import("../src/reports/PPC/HWIPBalance"));

const ModelWiseStock = React.lazy(() =>
  import("../src/reports/Finishing/ModelWiseStock")
);
const OrderSum = React.lazy(() => import("./reports/Planning/OrderSum"));

const OTR = React.lazy(() => import("./reports/Planning/OTR"));

const StyleVisualizationReport = React.lazy(() =>
  import("./reports/Planning/StyleVisualizationReport")
);

const CapacityVsLoadingReports = React.lazy(() =>
  import("./reports/Planning/CapacityVsLoadingReports")
); //R new

const ProdSummary = React.lazy(() => import("./reports/Planning/ProdSummary")); //R new

const StyleWiseAddiInfo = React.lazy(() =>
  import("./reports/Planning/StyleWiseAddiInfo")
);
const BookingETD = React.lazy(() => import("./reports/Planning/BookingETD")); //R

const BuyerWiseMLineAllocation = React.lazy(() =>
  import("./reports/Planning/BuyerWiseMLineAllocation")
); //R

const SelectionJobReport = React.lazy(() =>
  import("./reports/Planning/SelectionJobReport")
);
const ThreadConsumption = React.lazy(() =>
  import("./reports/Consumption/ThreadConsumption")
); //R
const HOThreadConsumption = React.lazy(() =>
  import("./reports/Consumption/HOThreadConsumption")
); //R
const ConsumptionVisibility = React.lazy(() =>
  import("./reports/Consumption/ConsumptionVisibility")
);
const ThreadConsumptionApprovalList = React.lazy(() =>
  import(
    "./views/Sample/Consumption/HoThreadConsumptionApproval/HoThreadConsumptionApprovalList"
  )
);
const HoThreadConsumptionView = React.lazy(() =>
  import(
    "./views/Sample/Consumption/HoThreadConsumptionApproval/HoThreadConsumptionView"
  )
);
const HoThreadConsumptionVersion = React.lazy(() =>
  import(
    "./views/Sample/Consumption/HoThreadConsumptionApproval/HoThreadConsumptionVersion"
  )
);
const StyleWiseMaterial = React.lazy(() =>
  import("../src/reports/Merchandising/StyleWiseMaterial")
); //new

const StyleWiseMaterial2 = React.lazy(() =>
  import("../src/reports/Merchandising/StyleWiseMaterial2")
); //new

//#endregion

const BuyerWiseOrderStatus = React.lazy(() =>
  import("../src/reports/Production/BuyerWiseOrderStatus")
);
const ProductionOrderTrackHO = React.lazy(() =>
  import("../src/reports/Production/ProductionOrderTrackHO")
);
const BuyerWiseProductionSummary = React.lazy(() =>
  import("../src/reports/Production/BuyerWiseProductionSummary")
);
const BuyerSeasonWiseOrderSummary = React.lazy(() =>
  import("../src/reports/Production/BuyerSeasonWiseOrderSummary")
);
const LinePaperLayoutReport = React.lazy(() =>
  import("../src/reports/IE/LinePaperLayout")
);
const LineMachineFlowChart = React.lazy(() =>
  import("../src/reports/IE/LineMachineFlowChart")
);
const FloorWiseMachineFind = React.lazy(() =>
  import("../src/reports/IE/FloorWiseMachineFind")
);
const StyleWiseSeasonFind = React.lazy(() =>
  import("../src/reports/IE/StyleWiseSeasonFind")
);
const RunningStyleFound = React.lazy(() =>
  import("../src/reports/IE/RunningStyleFound")
);

const LaywiseCuttingList = React.lazy(() =>
  import("./views/CuttingRoomManagement/LaywiseCutting/LaywiseCuttingList")
);
const LaywiseCuttingCreate = React.lazy(() =>
  import("./views/CuttingRoomManagement/LaywiseCutting/LaywiseCuttingCreate")
);
const LaywiseCuttingEdit = React.lazy(() =>
  import("./views/CuttingRoomManagement/LaywiseCutting/LaywiseCuttingEdit")
);

const ReqularFabricReturnCreate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/ReqularFabricReturnCreate.jsx"
  )
);
const ReqularFabricReturnEdit = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/ReqularFabricReturnEdit.jsx"
  )
);
const ReqularFabricReturnList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/ReqularFabricReturnList.jsx"
  )
);
const ReqularFabricReturnAppList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/ReqularFabricReturnAppList.jsx"
  )
);
const ReqularFabricReturnAppView = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/ReqularFabricReturnAppView.jsx"
  )
);

const StyleClosingCreate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/StyleClosingCreate.jsx"
  )
);
const StyleClosingList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/StyleClosingList.jsx"
  )
);
const StyleClosingEdit = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/StyleClosingEdit.jsx"
  )
);
const StyleClosingViewWithApp = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/StyleClosingViewWithApp.jsx"
  )
);

const StyleClosingAppList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/StyleClosingAppList.jsx"
  )
);

const StyleClosingAppStrList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockClosing/StyleClosingAppStrList.jsx"
  )
);

const MarkerRatioRequisitionList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisition/MarkerRatioRequisitionList"
  )
);
const MarkerRatioRequisitionCreate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisition/MarkerRatioRequisitionCreate"
  )
);
const MarkerRatioRequisitionEdit = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisition/MarkerRatioRequisitionEdit"
  )
);
const MarkerRatioRequisitionNewCut = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisition/MarkerRatioRequisitionNewCut"
  )
);

const PlanningUnitList = React.lazy(() =>
  import("./views/PlanningBoard/PlanningUnit/PlanningUnitList")
);
const PlanningUnitCreate = React.lazy(() =>
  import("./views/PlanningBoard/PlanningUnit/PlanningUnitCreate")
);
const PlanningUnitEdit = React.lazy(() =>
  import("./views/PlanningBoard/PlanningUnit/PlanningUnitEdit")
);

const PlanningDashboard = React.lazy(() =>
  import("./views/PlanningBoard/PlanningDashboard/PlanningDashboard")
);

const CreatePlanJob = React.lazy(() =>
  import("./views/PlanningBoard/PlanJob/CreatePlanJob")
);
const EditPlanJob = React.lazy(() =>
  import("./views/PlanningBoard/PlanJob/EditPlanJob")
);
const PlanJobList = React.lazy(() =>
  import("./views/PlanningBoard/PlanJob/PlanJobList")
);

const CreateStyleWisePrice = React.lazy(() =>
  import("./views/Finishing/StyleWisePrice/CreateStyleWisePrice")
);
const EditStyleWisePrice = React.lazy(() =>
  import("./views/Finishing/StyleWisePrice/EditStyleWisePrice")
);
const StyleWisePriceList = React.lazy(() =>
  import("./views/Finishing/StyleWisePrice/StyleWisePriceList")
);
const WarehouseLineCapacityCreate = React.lazy(() =>
  import(
    "../src/views/Finishing/Setup/WarehouseLineCapacity/WarehouseLineCapacityCreate"
  )
);
const WarehouseLineCapacityReport = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseLineCapacityReport")
);
const WarehouseOpeningStockCreate = React.lazy(() =>
  import("./views/Finishing/WarehouseOpeningStock/WarehouseOpeningStockCreate")
);
const EditWarehouseOpeningStock = React.lazy(() =>
  import("./views/Finishing/WarehouseOpeningStock/EditWarehouseOpeningStock")
);
const WarehouseOpeningStockList = React.lazy(() =>
  import("./views/Finishing/WarehouseOpeningStock/WarehouseOpeningStockList")
);

const LearningCurveCreate = React.lazy(() =>
  import("./views/PlanningBoard/LearningCurve/LearningCurveCreate")
);
const LearningCurveEdit = React.lazy(() =>
  import("./views/PlanningBoard/LearningCurve/LearningCurveEdit")
);
const LearningCurveList = React.lazy(() =>
  import("./views/PlanningBoard/LearningCurve/LearningCurveList")
);

const CreateSewingLineEntry = React.lazy(() =>
  import("./views/PPC/SwingLineEntry/CreateSewingLineEntry")
);
const EditSewingLineEntry = React.lazy(() =>
  import("./views/PPC/SwingLineEntry/EditSewingLineEntry")
);
const SewingLineList = React.lazy(() =>
  import("./views/PPC/SwingLineEntry/SewingLineList")
);

const SewingLineEntry = React.lazy(() =>
  import("./views/PPC/SwingLineEdit/SewingLineEntry")
);
const SewingLineEdit = React.lazy(() =>
  import("./views/PPC/SwingLineEdit/SewingLineEdit")
);
const SewingLine = React.lazy(() =>
  import("./views/PPC/SwingLineEdit/SewingLine")
);

const SwingInputReviseEntry = React.lazy(() =>
  import("./views/PPC/SwingInputRevise/SwingInputReviseEntry")
);
const SwingInputReviseEdit = React.lazy(() =>
  import("./views/PPC/SwingInputRevise/SwingInputReviseEdit")
);
const SwingInputReviseList = React.lazy(() =>
  import("./views/PPC/SwingInputRevise/SwingInputReviseList")
);

const ApproveRevisedSewingInputCreate = React.lazy(() =>
  import(
    "./views/PPC/ApproveRevisedSewingInput/ApproveRevisedSewingInputCreate"
  )
);
const ApproveRevisedSewingInputEdit = React.lazy(() =>
  import("./views/PPC/ApproveRevisedSewingInput/ApproveRevisedSewingInputEdit")
);
const ApproveRevisedSewingInputList = React.lazy(() =>
  import("./views/PPC/ApproveRevisedSewingInput/ApproveRevisedSewingInputList")
);

const CreateSwingpRroductionOutputEntry = React.lazy(() =>
  import(
    "./views/PPC/SwingpRroductionOutputEntry/CreateSwingpRroductionOutputEntry"
  )
);
const EditSwingpRroductionOutputEntry = React.lazy(() =>
  import(
    "./views/PPC/SwingpRroductionOutputEntry/EditSwingpRroductionOutputEntry"
  )
);
const SwingpRroductionOutputEntryList = React.lazy(() =>
  import(
    "./views/PPC/SwingpRroductionOutputEntry/SwingpRroductionOutputEntryList"
  )
);

const HwipApproval = React.lazy(() =>
  import("./views/PPC/SwingpRroductionOutputEntry/HwipApproval")
);

const CreateClosingAndStockBalanceDeclaration = React.lazy(() =>
  import(
    "./views/PPC/ClosingAndStockBalanceDeclaration/CreateClosingAndStockBalanceDeclaration"
  )
);
const ClosingAndStockBalanceDeclarationList = React.lazy(() =>
  import(
    "./views/PPC/ClosingAndStockBalanceDeclaration/ClosingAndStockBalanceDeclarationList"
  )
);
const KillToLeftOver = React.lazy(() =>
  import("./views/PPC/KillToLeftOver/KillToLeftOver")
);
const TransferedList = React.lazy(() =>
  import("./views/PPC/KillToLeftOver/TransferedList")
);
const CreateLeftoverSecondGoodsDeclaration = React.lazy(() =>
  import(
    "./views/PPC/LeftoverSecondGoodsDeclaration/CreateLeftoverSecondGoodsDeclaration"
  )
);
const EditLeftoverSecondGoodsDeclaration = React.lazy(() =>
  import(
    "./views/PPC/LeftoverSecondGoodsDeclaration/EditLeftoverSecondGoodsDeclaration"
  )
);
const ViewLeftoverSecondGoodsDeclaration = React.lazy(() =>
  import(
    "./views/PPC/LeftoverSecondGoodsDeclaration/ViewLeftoverSecondGoodsDeclaration"
  )
);
const LeftoverSecondGoodsDeclarationList = React.lazy(() =>
  import(
    "./views/PPC/LeftoverSecondGoodsDeclaration/LeftoverSecondGoodsDeclarationList"
  )
);

const CreateSecondGoodsToLeftover = React.lazy(() =>
  import(
    "./views/PPC/SecondGoodsToLeftoverDeclaration/CreateSecondGoodsToLeftover"
  )
);
const EditSecondGoodsToLeftover = React.lazy(() =>
  import(
    "./views/PPC/SecondGoodsToLeftoverDeclaration/EditSecondGoodsToLeftover"
  )
);
const SecondGoodsToLeftoverList = React.lazy(() =>
  import(
    "./views/PPC/SecondGoodsToLeftoverDeclaration/SecondGoodsToLeftoverList"
  )
);

const StockToSampleApproval = React.lazy(() =>
  import("./views/PPC/LeftoverSecondGoodsDeclaration/StockToSampleApproval")
);
const SecondGoodsToPoConvertList = React.lazy(() =>
  import("./views/PPC/SecondGoodsToPoConvert/SecondGoodsToPoConvertList")
);
const CreateSecondGoodsToPoConvert = React.lazy(() =>
  import("./views/PPC/SecondGoodsToPoConvert/CreateSecondGoodsToPoConvert")
);
const LeftoverOpeningStockList = React.lazy(() =>
  import("./views/PPC/LeftoverOpeningStock/LeftoverOpeningStockList")
);

const CreateLeftoverToGiftSampleDeclaration = React.lazy(() =>
  import(
    "./views/PPC/LeftoverToGiftSampleDeclaration/CreateLeftoverToGiftSampleDeclaration"
  )
);
const EditLeftoverToGiftSampleDeclaration = React.lazy(() =>
  import(
    "./views/PPC/LeftoverToGiftSampleDeclaration/EditLeftoverToGiftSampleDeclaration"
  )
);
const LeftoverToGiftSampleDeclarationList = React.lazy(() =>
  import(
    "./views/PPC/LeftoverToGiftSampleDeclaration/LeftoverToGiftSampleDeclarationList"
  )
);
const LeftoverToFinishingTransferCreate = React.lazy(() =>
  import(
    "./views/PPC/LeftoverToFinishingTransfer/LeftoverToFinishingTransferCreate"
  )
);
const LeftoverToFinishingTransferList = React.lazy(() =>
  import(
    "./views/PPC/LeftoverToFinishingTransfer/LeftoverToFinishingTransferList"
  )
);
const LeftoverOpeningData = React.lazy(() =>
  import("./views/PPC/LeftoverOpeningData/LeftoverOpeningData")
);
const LeftoverGatePassList = React.lazy(() =>
  import("./views/PPC/LeftoverGatePass/LeftoverGatePassList")
);
const CentranGatepassManagement = React.lazy(() =>
  import("./views/PPC/LeftoverGatePass/LeftoverGatePassList")
);
const CentranGatepassManagementView = React.lazy(() =>
  import("./views/PPC/LeftoverGatePass/LeftoverGatePassListView")
);

const LeftoverGatePassListReturnable = React.lazy(() =>
  import("./views/PPC/LeftoverGatePass/LeftoverGatePassListReturnable")
);

const GatePassReturnList = React.lazy(() =>
  import("./views/PPC/LeftoverGatePass/GatePassReturnList.jsx")
);
const GatePassReturnCreate = React.lazy(() =>
  import("./views/PPC/LeftoverGatePass/GatePassReturnCreate.jsx")
);
const GatePassReturnStockEntry = React.lazy(() =>
  import("./views/PPC/LeftoverGatePass/GatePassReturnStockEntry.jsx")
);
const GatePassReturnStockEntryEdit = React.lazy(() =>
  import("./views/PPC/LeftoverGatePass/GatePassReturnStockEntryEdit.jsx")
);
const GatePassReturnStockList = React.lazy(() =>
  import("./views/PPC/LeftoverGatePass/GatePassReturnStockList.jsx")
);
const HoGatePassStockList = React.lazy(() =>
  import("./views/PPC/LeftoverGatePass/HoGatePassStockList.jsx")
);
const PpcGateUpKillEntry = React.lazy(() =>
  import("./views/PPC/GateUpKill/GateUpKillEntry")
);
const FinishingKillEntry = React.lazy(() =>
  import("./views/PPC/FinishingKill/FinishingKillEntry")
);
const FinishingKillToCut = React.lazy(() =>
  import("./views/PPC/FinishingKill/FinishingKillToCut")
);
const ReviseShipdate = React.lazy(() =>
  import("./views/PPC/ReviseShipdate/ReviseShipdate")
);
const QcList = React.lazy(() => import("./views/PPC/Qc/QcList"));
const QcBulkPatternView = React.lazy(() =>
  import("./views/PPC/Qc/QcBulkPatternView")
);
const ProductionDataUpload = React.lazy(() =>
  import("./views/IE/ProductionDataUpload/ProductionDataUpload")
);
const ProductionDataVisibility = React.lazy(() =>
  import("./views/IE/ProductionDataUpload/ProductionDataVisibility")
);
const MatchStyleList = React.lazy(() =>
  import("./views/HeadOfficeDataManagement/MachStyle/MatchStyleList")
);

const CreateCuttingPlanningEntry = React.lazy(() =>
  import("./views/CuttingPlanning/CreateCuttingPlanningEntry")
);

const EditOperatorProcessTag = React.lazy(() =>
  import("../src/views/IE/Operator&ProcessTag/EditOperatorProcessTag")
);

const PlanningDashboardView = React.lazy(() =>
  import("./views/PlanningBoard/PlanningDashboardView/PlanningDashboardView")
);

const PlanningDashboardViewBuyerWise = React.lazy(() =>
  import(
    "./views/PlanningBoard/PlanningDashboardViewBuyerWise/PlanningDashboardViewBuyerWise"
  )
);
const PlanningDashboardViewHO = React.lazy(() =>
  import(
    "./views/PlanningBoard/PlanningDashboardViewHO/PlanningDashboardViewHO"
  )
);
const PlanningVisualBoardNew = React.lazy(() =>
  import(
    "./views/PlanningBoard/PlanningDashboardViewHO/PlanningVisualBoardNew.jsx"
  )
);
const EtdAtdList = React.lazy(() =>
  import("./views/PlanningBoard/EtdAtdCheck/EtdAtdList")
);
const EtdAtdView = React.lazy(() =>
  import("./views/PlanningBoard/EtdAtdCheck/EtdAtdView")
);
const EtdAtdViewBomWise = React.lazy(() =>
  import("./views/PlanningBoard/EtdAtdCheck/EtdAtdViewBomWise")
);

const BookingList = React.lazy(() =>
  import("./views/PlanningBoard/Booking/BookingList")
);
const BookingView = React.lazy(() =>
  import("./views/PlanningBoard/Booking/BookingView")
);

const PlanningVisualBoard = React.lazy(() =>
  import("./views/PlanningBoard/PlanningVisualBoard/PlanningVisualBoard")
);

const CreateCutBundlePart = React.lazy(() =>
  import("../src/views/Setup/CutBundlePart/CreateCutBundlePart")
);
const EditCutBundlePart = React.lazy(() =>
  import("../src/views/Setup/CutBundlePart/EditCutBundlePart")
);
const CutBundlePartList = React.lazy(() =>
  import("../src/views/Setup/CutBundlePart/CutBundlePartList")
);
const PPCProductionOutputReport = React.lazy(() =>
  import("../src/reports/PPC/PPCProductionOutput")
);
const StyleReconcilitionAfterShipmentReport = React.lazy(() =>
  import("../src/reports/PPC/StyleReconcilitionAfterShipment")
);
const KillTypeWiseFinishingKilledReport = React.lazy(() =>
  import("../src/reports/PPC/KillTypeWiseFinishingKilledReport")
);

const DailyWashReport = React.lazy(() =>
  import("../src/reports/PPC/DailyWashReport")
);

const DailyWashRegisterReport = React.lazy(() =>
  import("../src/reports/PPC/DailyWashRegisterReport")
);

const ClosingAndStockBalanceReport = React.lazy(() =>
  import("../src/reports/PPC/ClosingAndStockBalanceReport")
);
const ClosingGoodsDetailsReport = React.lazy(() =>
  import("../src/reports/PPC/ClosingGoodsDetailsReport")
);
const BuyerWiseOrderQty = React.lazy(() =>
  import("../src/reports/PPC/BuyerWiseOrderQty")
);
const LeftoverSecondGoodsSampleReport = React.lazy(() =>
  import("../src/reports/PPC/LeftoverSecondGoodsSampleReport")
);

const LeftoverSummaryReport = React.lazy(() =>
  import("../src/reports/Finishing/LeftoverSummaryReport")
);

const LeftoverSummaryReportAll = React.lazy(() =>
  import("../src/reports/Finishing/LeftoverSummaryReportAll")
);
const LeftoverTransfer = React.lazy(() =>
  import("../src/reports/Finishing/LeftoverTransfer")
);
const DateWiseProductionOutputReport = React.lazy(() =>
  import("../src/reports/PPC/DateWiseProductionReport")
);
const FloorWiseWorkingHour = React.lazy(() =>
  import("./reports/Planning/FloorWiseWorkingHour")
);

const DailyProductionWipReport = React.lazy(() =>
  import("../src/reports/PPC/DailyProductionWipReport")
);
const DailySizewiseReceivedRegister = React.lazy(() =>
  import("../src/reports/PPC/DailySizewiseReceivedRegister")
);
const DailyLineWiseProductionStatus = React.lazy(() =>
  import("../src/reports/PPC/DailyLineWiseProductionStatus")
);

const PPCProductionReportTrack = React.lazy(() =>
  import("../src/reports/PPC/PPCProductionReportTrack")
);
const PPCPreviousShipdateFind = React.lazy(() =>
  import("../src/reports/PPC/PPCPreviousShipdateFind")
);
const PPCProductionDataCheck = React.lazy(() =>
  import("../src/reports/PPC/PPCProductionDataCheck")
);
const ShipmentScheduleReport = React.lazy(() =>
  import("../src/reports/PPC/ShipmentScheduleReport")
);
const GatePassSummary = React.lazy(() =>
  import("../src/reports/PPC/GatePassSummary")
);
const SizewiseOrderTrackingSummary = React.lazy(() =>
  import("../src/reports/PPC/SizewiseOrderTrackingSummary")
);
// const DailyProductionStatus = React.lazy(() =>
//   import("../src/reports/PPC/DailyProductionStatus")
// );

// cutting report
const CuttingStock = React.lazy(() =>
  import("../src/reports/Cutting/CuttingStock")
);
const ConsignmentCheck = React.lazy(() =>
  import("../src/reports/Cutting/ConsignmentCheck")
);
const JobWiseCutNumberCheck = React.lazy(() =>
  import("../src/reports/Cutting/JobWiseCutNumberCheck")
);
const CuttingStockIssue = React.lazy(() =>
  import("../src/reports/Cutting/CuttingStockIssue")
);

const CutStyleWiseClose = React.lazy(() =>
  import("../src/reports/Cutting/CutStyleWiseClose")
); //R

const CuttingStockReport = React.lazy(() =>
  import("../src/reports/Cutting/CuttingStockReport")
);
const DateWiseFabricCuttingReport = React.lazy(() =>
  import("../src/reports/Cutting/DateWiseFabricCuttingReport")
);
const DateWiseCutPartsSendReceive = React.lazy(() =>
  import("../src/reports/Cutting/DateWiseCutPartsSendReceive")
); //R
const IssueReport = React.lazy(() =>
  import("../src/reports/Cutting/IssueReport")
);
const DailyIssueReport = React.lazy(() =>
  import("../src/reports/Cutting/DailyIssueReport")
);
const DailyPlanVSAchieve = React.lazy(() =>
  import("../src/reports/Planning/DailyPlanVSAchieve")
);
const DailyIssueReportLineWise = React.lazy(() =>
  import("../src/reports/Cutting/DailyIssueReportLineWise")
);
const DailyIssueReportLineWiseM = React.lazy(() =>
  import("../src/reports/Cutting/DailyIssueReportLineWiseM")
);
const StyleWiseSummary = React.lazy(() =>
  import("../src/reports/Cutting/StyleWiseSummary")
);
const BuyerWiseSummary = React.lazy(() =>
  import("../src/reports/Cutting/BuyerWiseSummary")
);

const JobWiseSummary = React.lazy(() =>
  import("../src/reports/Cutting/JobWiseSummary")
);
const FloorWiseSummary = React.lazy(() =>
  import("../src/reports/Cutting/FloorWiseSummary")
);

const DailyCuttingReport = React.lazy(() =>
  import("../src/reports/Cutting/DailyCuttingReport")
);
const StockSummaryReport = React.lazy(() =>
  import("../src/reports/Cutting/StockSummaryReport")
);

const CuttingWIPReport = React.lazy(() =>
  import("../src/reports/Cutting/CuttingWIPReport")
);
const TableBasedSpreadCutUtilization = React.lazy(() =>
  import("../src/reports/Cutting/CutLay/TableBasedSpreadCutUtilization")
);
const FabricRollSpreadingReport = React.lazy(() =>
  import("../src/reports/Cutting/CutLay/FabricRollSpreadingReport")
);
const FabricRelaxationReport = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/FabricRelaxationReport")
);
const LayerSpreadingInspectionReport = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/LayerSpreadingInspectionReport")
);
const BundleStickerIssueList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerIssueList"
  )
);
const BundleStickerIssueCreate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerIssueCreate"
  )
);
const BundleStickerIssueEdit = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerIssueEdit"
  )
);

const BundleStickerIssueGenList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerIssueGenList"
  )
);
const BundleStickerIssueAppView = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerIssueAppView"
  )
);

const BundleStickerDefectAssign = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerDefectAssign"
  )
);

const BundleStickerRedefectAssign = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerRedefectAssign"
  )
);

const LinewiseStyleAllocation = React.lazy(() =>
  import("./reports/Planning/LinewiseStyleAllocation")
);

const LinewiseStyleAllocation2 = React.lazy(() =>
  import("./reports/Planning/LinewiseStyleAllocation2")
);

const MonthlyAvgLine = React.lazy(() =>
  import("./reports/Planning/MonthlyAvgLine")
);
const PlanVSProduction = React.lazy(() =>
  import("./reports/Planning/PlanVSProduction")
);
const StyleLoadingPlan = React.lazy(() =>
  import("./reports/Planning/StyleLoadingPlan")
);
const JobWiseProduction = React.lazy(() =>
  import("./reports/Planning/JobWiseProduction")
);
const OrderVSPlan = React.lazy(() => import("./reports/Planning/OrderVSPlan"));
const StylewiseMachine = React.lazy(() =>
  import("./reports/Planning/StylewiseMachine")
);

const MarkerRatioRequisitionApproval = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisitionApproval/MarkerRatioRequisitionApproval"
  )
);

const MarkerRatioRequisitionAppView = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisitionApproval/MarkerRatioRequisitionAppView"
  )
);

const MarkerRatioList = React.lazy(() =>
  import("./views/CuttingRoomManagement/MarkerRatioEntry/MarkerRatioList")
);
const MarkerRatioCreate = React.lazy(() =>
  import("./views/CuttingRoomManagement/MarkerRatioEntry/MarkerRatioCreate")
);

const MarkerRatioPendingList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioApproval/MarkerRatioPendingList"
  )
);

const BulkMarkerCheckList = React.lazy(() =>
  import("./views/CuttingRoomManagement/BulkMarkerCheck/BulkMarkerCheckList")
);
const BulkMarkerCheckView = React.lazy(() =>
  import("./views/CuttingRoomManagement/BulkMarkerCheck/BulkMarkerCheckView")
);
const MarkerRatioView = React.lazy(() =>
  import("./views/CuttingRoomManagement/MarkerRatioApproval/MarkerRatioView")
);

const CuttingStockEntryList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockEntry/CuttingStockEntryList"
  )
);
const CuttingStockEntry = React.lazy(() =>
  import("./views/CuttingRoomManagement/CuttingStockEntry/CuttingStockEntry")
);
const SewingStockTransferList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/SewingStockTransfer/SewingStockTransferList"
  )
);
const SewingIssueTransferList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/SewingIssueTransfer/SewingIssueTransferList"
  )
);
const PreviousCuttingStockEntry = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/PreviousCuttingStockEntry/PreviousCuttingStockEntry"
  )
);
const PreviousCuttingStockEntryEdit = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/PreviousCuttingStockEntry/PreviousCuttingStockEntryEdit"
  )
);
const PreviousCuttingStockEntryList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/PreviousCuttingStockEntry/PreviousCuttingStockEntryList"
  )
);

const ProductionCuttingReport = React.lazy(() =>
  import("./reports/Cutting/ProductionCuttingReport")
);

// Planning report
const StylePlanningCheck = React.lazy(() =>
  import("../src/reports/Planning/StylePlanningCheck")
);
const ProdLineCalculation = React.lazy(() =>
  import("./views/PlanningBoard/LineCalculation/ProdLineCalculation")
);

// Finishing Route

const PolyWeightMngCreate = React.lazy(() =>
  import("./views/Finishing/PolyEntry/PolyWeightManagement")
);
const PolyWeightMngNewCreate = React.lazy(() =>
  import("./views/Finishing/PolyEntry/PolyWeightManagementNew.jsx")
);
const MsuWeightMngCreate = React.lazy(() =>
  import("./views/Finishing/PolyEntry/MsuWeightMngCreate")
);
const CartonWeightMng = React.lazy(() =>
  import("./views/Finishing/PolyEntry/CartonWeightMng.jsx")
);
const AssortDataList = React.lazy(() =>
  import("./views/Finishing/AssortData/AssortDataList")
);
const AssortDataCreate = React.lazy(() =>
  import("./views/Finishing/AssortData/AssortDataCreate")
);

const AssortDataEdit = React.lazy(() =>
  import("./views/Finishing/AssortData/AssortDataEdit")
);

const AssortNonRatioList = React.lazy(() =>
  import("./views/Finishing/AssortNonRatio/AssortNonRatioList")
);
const AssortNonRatioCreate = React.lazy(() =>
  import("./views/Finishing/AssortNonRatio/AssortNonRatioCreate")
);

const AssortNonRatioEdit = React.lazy(() =>
  import("./views/Finishing/AssortNonRatio/AssortNonRatioEdit")
);

const ShippingMarkList = React.lazy(() =>
  import("./views/Finishing/ShippingMark/ShippingMarkList.jsx")
);
const ShippingMarkCreate = React.lazy(() =>
  import("./views/Finishing/ShippingMark/ShippingMarkCreate.jsx")
);
const ShippingMarkEdit = React.lazy(() =>
  import("./views/Finishing/ShippingMark/ShippingMarkEdit.jsx")
);

const PackingList = React.lazy(() =>
  import("./views/Finishing/Packing/PackingList")
);

const PackingCreate = React.lazy(() =>
  import("./views/Finishing/Packing/PackingCreate")
);

const SendFinishedgoodsEdit = React.lazy(() =>
  import("./views/Finishing/SendFinishedGoods/SendFinishedgoodsEdit")
);

const SendFinishedgoodsList = React.lazy(() =>
  import("./views/Finishing/SendFinishedGoods/SendFinishedgoodsList")
);
// const StockDeliveryList = React.lazy(() =>
//   import("../src/views/Store/ItemRequisitionDelivery/StockDeliveryList")
// );
// const StockDeliveryListView = React.lazy(() =>
//   import("../src/views/Store/ItemRequisitionDelivery/StockDeliveryListView")
// );
const SendFinishedgoodsListPackWise = React.lazy(() =>
  import(
    "./views/Finishing/SendFinishedGoodsPackWise/SendFinishedgoodsListPackWise"
  )
);

const WHStockReceivedListPackWise = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseStockReceivedPackWise/WHStockReceivedListPackWise"
  )
);

const SendFinishedgoodsCreate = React.lazy(() =>
  import("./views/Finishing/SendFinishedGoods/SendFinishedgoodsCreate")
);

const SendFinishedGoodsScanCreate = React.lazy(() =>
  import("./views/Finishing/SendFinishedGoodsScan/SendFinishedGoodsScanCreate")
);

const SendFGCtnMngScanCreate = React.lazy(() =>
  import("./views/Finishing/SendFinishedGoodsScan/SendFGCtnMngScanCreate.jsx")
);
const SendFGCtnMngScanColumbia = React.lazy(() =>
  import("./views/Finishing/SendFinishedGoodsScan/SendFGCtnMngScanColumbia.jsx")
);
const LineManagementCreate_M = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseLineManagementManual/LineManagementCreate_M"
  )
);
const EditLineManagement_Manual = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseLineManagementManual/EditLineManagement_Manual"
  )
);
const LineManagementManualList = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseLineManagementManual/LineManagementManualList"
  )
);

const LineManagementManualRpt = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseLineManagementManual/LineManagementManualRpt"
  )
);
const BuyerWiseWeightList = React.lazy(() =>
  import("./views/Finishing/BuyerWiseWeight/BuyerWiseWeightList")
);
const BuyerWiseWeightCreate = React.lazy(() =>
  import("./views/Finishing/BuyerWiseWeight/BuyerWiseWeightCreate")
);
const BuyerWiseWeightEdit = React.lazy(() =>
  import("./views/Finishing/BuyerWiseWeight/BuyerWiseWeightEdit")
);
const CartonBackProcessList = React.lazy(() =>
  import("./views/Finishing/CartonBackProcess/CartonBackProcessList")
);
const ColCartonBackProcessList = React.lazy(() =>
  import("./views/Finishing/ColCartonBackProcess/ColCartonBackProcessList")
);
const StickerWiseCtnBackProcess = React.lazy(() =>
  import("./views/Finishing/CartonBackProcess/StickerWiseCtnBackProcess")
);
const LineManagementCreate = React.lazy(() =>
  import("./views/Finishing/WarehouseLineManagement/LineManagementCreate")
);

const LineManagementCreateRpt = React.lazy(() =>
  import("./views/Finishing/WarehouseLineManagement/LineManagementCreateRpt")
);

const WarehouseLineTransfer = React.lazy(() =>
  import("./views/Finishing/WarehouseLineManagement/WarehouseLineTransfer")
);

const WarehouseTransfer = React.lazy(() =>
  import("./views/Finishing/WarehouseLineManagement/WarehouseTransfer")
);

const WhTransferRecManual = React.lazy(() =>
  import("./views/Finishing/WarehouseLineManagement/WhTransferRecManual")
);

const RollLocationManagement = React.lazy(() =>
  import("./views/Store/RollAndRackManagement/RollLocationManagement")
);

const RollLocationManagementManual = React.lazy(() =>
  import(
    "./views/Store/RollAndRackManagementManual/RollLocationManagementManual"
  )
);

const GrnIssueByScanCreate = React.lazy(() =>
  import("./views/Store/GrnIssueByScan/GrnIssueByScanCreate")
);

const GrnIssueByScanEdit = React.lazy(() =>
  import("./views/Store/GrnIssueByScan/GrnIssueByScanEdit")
);
const GrnIssueByScanList = React.lazy(() =>
  import("./views/Store/GrnIssueByScan/GrnIssueByScanList")
);
const FabricRelaxationList = React.lazy(() =>
  import("./views/Store/FabricRelaxation/FabricRelaxationList")
);
const FabricRelaxationCreate = React.lazy(() =>
  import("./views/Store/FabricRelaxation/FabricRelaxationCreate")
);
const FabricRelaxationEdit = React.lazy(() =>
  import("./views/Store/FabricRelaxation/FabricRelaxationEdit")
);
const WarehouseStockreceivedList = React.lazy(() =>
  import("./views/Finishing/WarehouseStockReceived/WarehouseStockreceivedList")
);

const WarehouseStockreceivedEdit = React.lazy(() =>
  import("./views/Finishing/WarehouseStockReceived/WarehouseStockreceivedEdit")
);

const WarehouseStockreceivedCreate = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseStockReceived/WarehouseStockreceivedCreate"
  )
);

const WarehouseStockreceivedScanCreate = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseStockReceivedScan/WarehouseStockreceivedScanCreate"
  )
);
// ------------------ Inspection Start
const InspectionList = React.lazy(() =>
  import("./views/Finishing/Inspection/InspectionList")
);

const InspectionCreate = React.lazy(() =>
  import("./views/Finishing/Inspection/InspectionCreate")
);

const PackingEdit = React.lazy(() =>
  import("./views/Finishing/Packing/PackingEdit")
);
const InspectionOfferList = React.lazy(() =>
  import("./views/Finishing/InspectionOffer/InspectionOfferList")
);
const InspectionOfferListNew = React.lazy(() =>
  import("./views/Finishing/InspectionOffer/InspectionOfferListNew")
);
const InspectionOfferCreate = React.lazy(() =>
  import("./views/Finishing/InspectionOffer/InspectionOfferCreate")
);
const InspectionOfferEdit = React.lazy(() =>
  import("./views/Finishing/InspectionOffer/InspectionOfferEdit")
);

const LayerSpreadingInspectionList = React.lazy(() =>
  import(
    "./views/Inspection/LayerSpreadingInspection/LayerSpreadingInspectionList"
  )
);
const LayerSpreadingInspectionCreate = React.lazy(() =>
  import(
    "./views/Inspection/LayerSpreadingInspection/LayerSpreadingInspectionCreate"
  )
);
const LayerSpreadingInspectionEdit = React.lazy(() =>
  import(
    "./views/Inspection/LayerSpreadingInspection/LayerSpreadingInspectionEdit"
  )
);

// ----------------------- Inspection End
const RecheckList = React.lazy(() =>
  import("./views/Finishing/ReCheck/RecheckList")
);
const RecheckCreate = React.lazy(() =>
  import("./views/Finishing/ReCheck/RecheckCreate")
);
const RecheckEdit = React.lazy(() =>
  import("./views/Finishing/ReCheck/RecheckEdit")
);
const RecheckRequisitionList = React.lazy(() =>
  import("./views/Finishing/ReCheck/Requisition/RecheckRequisitionList")
);
const RecheckRequisitionCreate = React.lazy(() =>
  import("./views/Finishing/ReCheck/Requisition/RecheckRequisitionCreate")
);
const RecheckRequisitionEdit = React.lazy(() =>
  import("./views/Finishing/ReCheck/Requisition/RecheckRequisitionEdit")
);
const RecheckRequisitionAppList = React.lazy(() =>
  import("./views/Finishing/ReCheck/Requisition/RecheckRequisitionAppList")
);
const RecheckRequisitionApp = React.lazy(() =>
  import("./views/Finishing/ReCheck/Requisition/RecheckRequisitionApp")
);
const RecheckIssueList = React.lazy(() =>
  import("./views/Finishing/ReCheck/Issue/RecheckIssueList")
);
const RecheckIssueCreate = React.lazy(() =>
  import("./views/Finishing/ReCheck/Issue/RecheckIssueCreate")
);
const RecheckIssueEdit = React.lazy(() =>
  import("./views/Finishing/ReCheck/Issue/RecheckIssueEdit")
);
const ChallanApprovalList = React.lazy(() =>
  import("./views/Finishing/ChallanApproval/ChallanApprovalList")
);
const ChallanEntryList = React.lazy(() =>
  import("./views/Finishing/ChallanEntry/ChallanEntryList")
);
const ChallanEntryCreate = React.lazy(() =>
  import("./views/Finishing/ChallanEntry/ChallanEntryCreate")
);
const ChallanEntryEdit = React.lazy(() =>
  import("./views/Finishing/ChallanEntry/ChallanEntryEdit")
);

const ManualChallanEntryList = React.lazy(() =>
  import("./views/Finishing/ManualChallanEntry/ManualChallanEntryList")
);
const ManualChallanEntryCreate = React.lazy(() =>
  import("./views/Finishing/ManualChallanEntry/ManualChallanEntryCreate")
);
const ManualChallanEntryEdit = React.lazy(() =>
  import("./views/Finishing/ManualChallanEntry/ManualChallanEntryEdit")
);

const ManualChallanEntryNewList = React.lazy(() =>
  import("./views/Finishing/ManualChallanEntryNew/ManualChallanEntryNewList")
);
const ManualChallanEntryNewCreate = React.lazy(() =>
  import("./views/Finishing/ManualChallanEntryNew/ManualChallanEntryNewCreate")
);
const ManualChallanEntryNewEdit = React.lazy(() =>
  import("./views/Finishing/ManualChallanEntryNew/ManualChallanEntryNewEdit")
);

const CreatePolyEntry = React.lazy(() =>
  import("./views/Finishing/PolyEntry/CreatePolyEntry")
);
const EditPolyEntry = React.lazy(() =>
  import("./views/Finishing/PolyEntry/EditPolyEntry")
);
const PloyEntryList = React.lazy(() =>
  import("./views/Finishing/PolyEntry/PloyEntryList")
);
const CreateFullPolyCompletion = React.lazy(() =>
  import("./views/Finishing/FullPolyCompletion/CreateFullPolyCompletion")
);
const EditFullPolyCompletion = React.lazy(() =>
  import("./views/Finishing/FullPolyCompletion/EditFullPolyCompletion")
);
const FullPolyCompletionList = React.lazy(() =>
  import("./views/Finishing/FullPolyCompletion/FullPolyCompletionList")
);
const CreatePackingEntry = React.lazy(() =>
  import("./views/Finishing/PackingList/CreatePackingEntry")
);
const EditPackingEntry = React.lazy(() =>
  import("./views/Finishing/PackingList/EditPackingEntry")
);
const PackingEntryList = React.lazy(() =>
  import("./views/Finishing/PackingList/PackingEntryList")
);
const CreateCustomInformation = React.lazy(() =>
  import(
    "../src/views/Finishing/Setup/CustomInformation/CreateCustomInformation"
  )
);
const StockUpload = React.lazy(() =>
  import("./views/Finishing/DecathlonStock/StockUpload")
);
const StockVisibility = React.lazy(() =>
  import("./views/Finishing/DecathlonStock/StockVisibility")
);
const StockProcess = React.lazy(() =>
  import("./views/Finishing/DecathlonStock/StockProcess")
);
const CustomInformationList = React.lazy(() =>
  import("../src/views/Finishing/Setup/CustomInformation/CustomInformationList")
);

const EditCustomInformation = React.lazy(() =>
  import("../src/views/Finishing/Setup/CustomInformation/EditCustomInformation")
);

const CreateBuyerConProj = React.lazy(() =>
  import("../src/views/Setup/BsBuyerConProj/CreateBuyerConProj")
);
const EditBuyerConProj = React.lazy(() =>
  import("../src/views/Setup/BsBuyerConProj/EditBuyerConProj")
);
const BuyerConProjList = React.lazy(() =>
  import("../src/views/Setup/BsBuyerConProj/BuyerConProjList")
);

const DepotCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/Depot/DepotCreate")
);

const DepotEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/Depot/DepotEdit")
);

const DepotList = React.lazy(() =>
  import("../src/views/Finishing/Setup/Depot/DepotList")
);

const DefectCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/Defect/DefectCreate")
);

const DefectEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/Defect/DefectEdit")
);

const DefectList = React.lazy(() =>
  import("../src/views/Finishing/Setup/Defect/DefectList")
);

const CnfCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/CNF/CnfCreate")
);

const CnfEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/CNF/CnfEdit")
);

const CnfList = React.lazy(() =>
  import("../src/views/Finishing/Setup/CNF/CnfList")
);

const ForwarderCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/Forwarder/ForwarderCreate")
);

const ForwarderEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/Forwarder/ForwarderEdit")
);

const ForwarderList = React.lazy(() =>
  import("../src/views/Finishing/Setup/Forwarder/ForwarderList")
);

const TransportCompanyCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportCompany/TransportCompanyCreate")
);

const TransportCompanyEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportCompany/TransportCompanyEdit")
);

const TransportCompanyList = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportCompany/TransportCompanyList")
);

const TransportLicenseCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportLicense/TransportLicenseCreate")
);

const TransportLicenseEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportLicense/TransportLicenseEdit")
);

const TransportLicenseList = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportLicense/TransportLicenseList")
);

const TransportCoverVanCreate = React.lazy(() =>
  import(
    "../src/views/Finishing/Setup/TransportCoverVan/TransportCoverVanCreate"
  )
);

const TransportCoverVanEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportCoverVan/TransportCoverVanEdit")
);

const TransportCoverVanList = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportCoverVan/TransportCoverVanList")
);

const TransportDriverCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportDriver/TransportDriverCreate")
);

const TransportDriverEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportDriver/TransportDriverEdit")
);

const TransportDriverList = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportDriver/TransportDriverList")
);

const PlanBoardRearrange = React.lazy(() =>
  import("../src/views/PlanningBoard/PlanBoardRearrange/PlanBoardRearranges")
);

const CapPlanBoardRearrange = React.lazy(() =>
  import(
    "../src/views/CapacityPlanning/CapPlanBoardRearrange/CapPlanBoardRearranges"
  )
);

//Finishing Report Route

const PolyDetailsReport = React.lazy(() =>
  import("../src/reports/Finishing/PolyDetailsReport")
);

const FloorWisePolyCartonReport = React.lazy(() =>
  import("../src/reports/Finishing/FloorWisePolyCartonSumReport")
);

const PoWisePolyReport = React.lazy(() =>
  import("../src/reports/Finishing/PoWisePolyReport")
);

const PolySummaryReport = React.lazy(() =>
  import("../src/reports/Finishing/PolySummaryReport")
);
const PolyWipReport = React.lazy(() =>
  import("../src/reports/Finishing/PolyWipReport")
);

const PolyPackingSummary = React.lazy(() =>
  import("../src/reports/Finishing/PolyPackingSummary")
);

const PackingSummary = React.lazy(() =>
  import("../src/reports/Finishing/PackingSummary")
);

const PackingReport = React.lazy(() =>
  import("../src/reports/Finishing/PackingReport")
);

const StickerScanCheck = React.lazy(() =>
  import("../src/reports/Finishing/StickerScanCheck")
);

const DateWisePolyDetailsReport = React.lazy(() =>
  import("../src/reports/Finishing/DateWisePolyDetailsReport")
);

const SendFinishGoodsReport = React.lazy(() =>
  import("../src/reports/Finishing/SendFinishGoodsReport")
);
const SendFgUpcReport = React.lazy(() =>
  import("../src/reports/Finishing/SendFgUpcReport")
);
const SendCTNWTFG = React.lazy(() =>
  import("../src/reports/Finishing/SendCTNWTFG")
);
const PoTransferReport = React.lazy(() =>
  import("../src/reports/Finishing/PoTransferReport")
);
const RealPoConvertReport = React.lazy(() =>
  import("../src/reports/Finishing/RealPoConvertReport")
);
const WarehouseStockReceivedReport = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseStockReceived")
);

const WHStockReceivedSummaryRpt = React.lazy(() =>
  import("../src/reports/Finishing/WHStockReceivedSummary")
);

const DateWisePolyHourlyReport = React.lazy(() =>
  import("../src/reports/Finishing/DateWisePolyHourlyReport")
);

const PoTransfer = React.lazy(() =>
  import("./views/Finishing/PoTransfer/PoTransfer")
);

const PoTransferOrderCreate = React.lazy(() =>
  import("./views/Finishing/PoTransfer/PoTransferOrderCreate")
);

const WHSeasonTransferCreate = React.lazy(() =>
  import("./views/Finishing/WHSeasonTransfer/WHSeasonTransferCreate")
);
const ShipdateUpdate = React.lazy(() =>
  import("./views/Finishing/OrderInfoUpdate/ShipdateUpdate")
);
const PoNameChange = React.lazy(() =>
  import("./views/Finishing/OrderInfoUpdate/PoNameChange")
);
const ColorNameChange = React.lazy(() =>
  import("./views/Finishing/OrderInfoUpdate/ColorNameChange")
);
const InspectionRep = React.lazy(() =>
  import("../src/reports/Finishing/Inspection")
);
const InspectionOqlRep = React.lazy(() =>
  import("../src/reports/Finishing/InspectionOQL")
);
const InspectionBlockingRate = React.lazy(() =>
  import("../src/reports/Finishing/InspectionBlockingRate")
);
const InspectionDefect = React.lazy(() =>
  import("../src/reports/Finishing/InspectionDefect")
);
const InspectionOffer = React.lazy(() =>
  import("../src/reports/Finishing/InspectionOffer")
);

const WarehouseStockBalance = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseStockBalance")
);
const BuyerWiseWHStockBalance = React.lazy(() =>
  import("../src/reports/Finishing/BuyerWiseWHStockBalance")
);
const CartonScanPending = React.lazy(() =>
  import("../src/reports/Finishing/CartonScanPending")
);
const CartonRecheckRequisitionIssue = React.lazy(() =>
  import("../src/reports/Finishing/CartonRecheckRequisitionIssue")
);
const WHShipStokBalance = React.lazy(() =>
  import("../src/reports/Finishing/WHShipStokBalance")
);
const MusokChallan = React.lazy(() =>
  import("../src/reports/Finishing/MusokChallan")
);
const Musok62 = React.lazy(() => import("../src/reports/Finishing/Musok62"));

const GPSTrackerReport = React.lazy(() =>
  import("../src/reports/Finishing/GPSTrackerReport")
);

const CargoDispatchAlterReport = React.lazy(() =>
  import("../src/reports/Finishing/CargoDispatchAlterReport")
);

const CombinedPackingList = React.lazy(() =>
  import("../src/reports/Finishing/CombinedPackingList")
);
const BuerWisePackingList = React.lazy(() =>
  import("../src/reports/Finishing/BuerWisePackingList")
);
const WarehouseLocationCreate = React.lazy(() =>
  import("../src/views/Store/Setup/WarehouseLocation/WarehouseLocationCreate")
);
const WarehouseLocationEdit = React.lazy(() =>
  import("../src/views/Store/Setup/WarehouseLocation/WarehouseLocationEdit")
);
const WarehouseLocationList = React.lazy(() =>
  import("../src/views/Store/Setup/WarehouseLocation/WarehouseLocationList")
);
const WhStockTransfer = React.lazy(() =>
  import("../src/reports/Finishing/WhStockTransfer")
);
const WhTransGatePass = React.lazy(() =>
  import("../src/reports/Finishing/WhTransGatePass")
);

const SampleReqIssueProdDelByDateBetween = React.lazy(() =>
  import("../src/reports/Sample/SampleReqIssueProdDelByDateBetween")
);

const SampleStockBalance = React.lazy(() =>
  import("../src/reports/Sample/SampleStockBalance")
);

const SampleProduction = React.lazy(() =>
  import("../src/reports/Sample/SampleProduction")
);

const InternalMovementReport = React.lazy(() =>
  import("../src/reports/Sample/InternalMovementReport")
);

const PatternMasterDailyWorkingPlan = React.lazy(() =>
  import("../src/reports/Sample/PatternMasterDailyWorkingPlan")
);
const SamplePlanning = React.lazy(() =>
  import("../src/reports/Sample/SamplePlanning")
);

const SamplePlanning2 = React.lazy(() =>
  import("../src/reports/Sample/SamplePlanning2")
);

//Rashel
const SmpDateWiseLineIssue = React.lazy(() =>
  import("../src/reports/Sample/SmpDateWiseLineIssue")
);
const SmpLinewiseStyleAllocation = React.lazy(() =>
  import("../src/reports/Sample/SmpLinewiseStyleAllocation")
);
const SmpGroupwiseStyleAllocation = React.lazy(() =>
  import("../src/reports/Sample/SmpGroupwiseStyleAllocation")
);
const SmpWIP = React.lazy(() => import("../src/reports/Sample/SmpWIP"));
//R
const SAMPLEONTIME = React.lazy(() =>
  import("../src/reports/Sample/SAMPLEONTIME")
);
//R
const SampleStagewiseSample = React.lazy(() =>
  import("../src/reports/Sample/SampleStagewiseSample")
);

// Quilting start
const QuiltingProduction = React.lazy(() =>
  import("../src/reports/Quilting/QuiltingProduction")
); //R

// Opex start
const SampleData = React.lazy(() => import("../src/reports/Sample/SampleData"));

const OpxBoardMgt = React.lazy(() =>
  import("./views/Opex/OpxBoardMgt/OpxBoardMgt")
);
const OpxBoard = React.lazy(() => import("./views/Opex/OpxBoard/OpxBoard"));

const ProblemTypeCrete = React.lazy(() =>
  import("./views/Opex/OpexSetup/ProblemTypeCrete")
);
const DeptDeptHeadCreate = React.lazy(() =>
  import("./views/Opex/OpexSetup/DeptDeptHead/DeptDeptHeadCreate")
);

const ProblemTypeEdit = React.lazy(() =>
  import("./views/Opex/OpexSetup/ProblemTypeEdit")
);

const ProblemTypeList = React.lazy(() =>
  import("./views/Opex/OpexSetup/ProblemTypeList")
);

const ProblemCollectionCreate = React.lazy(() =>
  import(
    "./views/Opex/ProblemCollection&Solution/Problem/ProblemCollectionCreate"
  )
);
const ProblemCollectionEdit = React.lazy(() =>
  import(
    "./views/Opex/ProblemCollection&Solution/Problem/ProblemCollectionEdit"
  )
);
const ProblemCollectionList = React.lazy(() =>
  import(
    "./views/Opex/ProblemCollection&Solution/Problem/ProblemCollectionList"
  )
);
const Solution = React.lazy(() =>
  import("./views/Opex/ProblemCollection&Solution/Solution/Solution")
);
const OpxReport = React.lazy(() => import("./views/Opex/OpxReport/OpxReport"));

// Opex End

const ShipmentDetailsReport = React.lazy(() =>
  import("../src/reports/Finishing/ShipmentDetails")
);

const DateWiseChallanReport = React.lazy(() =>
  import("../src/reports/Finishing/DateWiseChallanReport")
);
const WareHouseLinePrintReport = React.lazy(() =>
  import("../src/reports/Finishing/WareHouseLinePrintReport")
);
const WarehouseLineSummary = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseLineSummary")
);
const WarehouseLineSummaryAudit = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseLineSummaryAudit")
);
const ChallanTrackReport = React.lazy(() =>
  import("../src/reports/Finishing/ChallanTrackReport")
);

const ShipmentDetailsManualReport = React.lazy(() =>
  import("../src/reports/Finishing/ShipmentDetailsManual")
);

const SOSLCustomSampleReport = React.lazy(() =>
  import("../src/reports/Finishing/SOSLCustomSampleReport")
);

const ShipmentByDateReport = React.lazy(() =>
  import("../src/reports/Finishing/ShipmentByDate")
);

const ShipmentViberReport = React.lazy(() =>
  import("../src/reports/Finishing/ShipmentViberReport")
);

const ViberPhotoReport = React.lazy(() =>
  import("../src/reports/Finishing/ViberPhotoReport")
);

const DateWisePolyEfficiencyReport = React.lazy(() =>
  import("../src/reports/Finishing/DateWisePolyEfficiency")
);

/******************************************************************/
/******************************************************************/
/**********************Store Const Start***************************/
/******************************************************************/
/******************************************************************/
const MeasurementUnitCreate = React.lazy(() =>
  import("../src/views/Store/Setup/MeasurementUnit/MeasurementUnitCreate")
);
const MeasurementUnitEdit = React.lazy(() =>
  import("../src/views/Store/Setup/MeasurementUnit/MeasurementUnitEdit")
);
const MeasurementUnitList = React.lazy(() =>
  import("../src/views/Store/Setup/MeasurementUnit/MeasurementUnitList")
);

const TransportTypeCreate = React.lazy(() =>
  import("../src/views/Store/Setup/TransportType/TransportTypeCreate")
);
const TransportTypeEdit = React.lazy(() =>
  import("../src/views/Store/Setup/TransportType/TransportTypeEdit")
);
const TransportTypeList = React.lazy(() =>
  import("../src/views/Store/Setup/TransportType/TransportTypeList")
);

const WashTypeCreate = React.lazy(() =>
  import("../src/views/Store/Setup/WashType/WashTypeCreate")
);
const WashTypeEdit = React.lazy(() =>
  import("../src/views/Store/Setup/WashType/WashTypeEdit")
);
const WashTypeList = React.lazy(() =>
  import("../src/views/Store/Setup/WashType/WashTypeList")
);

const BrandCreate = React.lazy(() =>
  import("../src/views/Store/Setup/Brand/BrandCreate")
);
const BrandEdit = React.lazy(() =>
  import("../src/views/Store/Setup/Brand/BrandEdit")
);
const BrandList = React.lazy(() =>
  import("../src/views/Store/Setup/Brand/BrandList")
);

const SupplierCreate = React.lazy(() =>
  import("../src/views/Store/Setup/Supplier/SupplierCreate")
);
const SupplierEdit = React.lazy(() =>
  import("../src/views/Store/Setup/Supplier/SupplierEdit")
);
const SupplierList = React.lazy(() =>
  import("../src/views/Store/Setup/Supplier/SupplierList")
);

const StoreTypeCreate = React.lazy(() =>
  import("../src/views/Store/Setup/StoreType/StoreTypeCreate")
);
const StoreTypeEdit = React.lazy(() =>
  import("../src/views/Store/Setup/StoreType/StoreTypeEdit")
);
const StoreTypeList = React.lazy(() =>
  import("../src/views/Store/Setup/StoreType/StoreTypeList")
);

const StoreCreate = React.lazy(() =>
  import("../src/views/Store/Setup/Store/StoreCreate")
);
const StoreEdit = React.lazy(() =>
  import("../src/views/Store/Setup/Store/StoreEdit")
);
const StoreMainList = React.lazy(() =>
  import("../src/views/Store/Setup/Store/StoreList")
);

const WarehouseCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/WarehouseSetup/WarehouseCreate")
);
const WarehouseEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/WarehouseSetup/WarehouseEdit")
);
const WarehouseList = React.lazy(() =>
  import("../src/views/Finishing/Setup/WarehouseSetup/WarehouseList")
);

const ItemGroupCreate = React.lazy(() =>
  import("../src/views/Store/Setup/ItemGroup/ItemGroupCreate")
);
const ItemGroupEdit = React.lazy(() =>
  import("../src/views/Store/Setup/ItemGroup/ItemGroupEdit")
);
const ItemGroupList = React.lazy(() =>
  import("../src/views/Store/Setup/ItemGroup/ItemGroupList")
);

const ItemCategoryCreate = React.lazy(() =>
  import("../src/views/Store/Setup/ItemCategory/ItemCategoryCreate")
);
const ItemCategoryEdit = React.lazy(() =>
  import("../src/views/Store/Setup/ItemCategory/ItemCategoryEdit")
);
const ItemCategoryList = React.lazy(() =>
  import("../src/views/Store/Setup/ItemCategory/ItemCategoryList")
);

const ItemCreate = React.lazy(() =>
  import("../src/views/Store/Setup/Item/ItemCreate")
);
const ItemEdit = React.lazy(() =>
  import("../src/views/Store/Setup/Item/ItemEdit")
);
const ItemMainList = React.lazy(() =>
  import("../src/views/Store/Setup/Item/ItemList")
);

const ItemColorCreate = React.lazy(() =>
  import("../src/views/Store/Setup/Color/ColorCreate")
);
const ItemColorEdit = React.lazy(() =>
  import("../src/views/Store/Setup/Color/ColorEdit")
);
const ItemColorList = React.lazy(() =>
  import("../src/views/Store/Setup/Color/ColorList")
);

const RequirementSheetCreate = React.lazy(() =>
  import("../src/views/Store/RequirementSheet/RequirementSheetCreate")
);
const RequirementSheetEdit = React.lazy(() =>
  import("../src/views/Store/RequirementSheet/RequirementSheetEdit")
);
const BinManagement = React.lazy(() =>
  import("../src/views/Store/BinManagement/BinManagement")
);
const RequirementSheetList = React.lazy(() =>
  import("../src/views/Store/RequirementSheet/RequirementSheetList")
);

const MaterialCollectionCreate = React.lazy(() =>
  import(
    "../src/views/Store/FabricLibrary/MaterialCollectionSheet/MaterialCollectionCreate"
  )
);
const MaterialCollectionEdit = React.lazy(() =>
  import(
    "../src/views/Store/FabricLibrary/MaterialCollectionSheet/MaterialCollectionEdit"
  )
);
const MaterialCollectionList = React.lazy(() =>
  import(
    "../src/views/Store/FabricLibrary/MaterialCollectionSheet/MaterialCollectionList"
  )
);

const CompositionCreate = React.lazy(() =>
  import(
    "../src/views/Store/FabricLibrary/CompositionGenerate/CompositionCreate"
  )
);
const CompositionEdit = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/CompositionGenerate/CompositionEdit")
);
const CompositionList = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/CompositionGenerate/CompositionList")
);

const StCodeCreate = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/StCodeGenerate/StCodeCreate")
);

const StCodeEdit = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/StCodeGenerate/StCodeEdit")
);

const StCodeList = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/StCodeGenerate/StCodeList")
);

const LibraryCreate = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Library/LibraryCreate")
);
const LibraryEdit = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Library/LibraryEdit")
);
const LibraryCreateFromDevelopment = React.lazy(() =>
  import(
    "../src/views/Store/FabricLibrary/Library/LibraryCreateFromDevelopment"
  )
);
const LibraryList = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Library/LibraryList")
);

const MaterialCreate = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Material/MaterialCreate")
);
const MaterialEdit = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Material/MaterialEdit")
);
const MaterialList = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Material/MaterialList")
);

const CreateFabricSubType = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/FabricSubType/CreateFabricSubType")
);
const EditFabricSubType = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/FabricSubType/EditFabricSubType")
);
const FabricSubTypeList = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/FabricSubType/FabricSubTypeList")
);

const DailyIssueLineWise = React.lazy(() =>
  import("../src/views/Store/ItemListByDailyIssue/DailyIssueLineWise")
);

const TransferRequisitionCreate = React.lazy(() =>
  import(
    "../src/views/Store/OutOfFactoryTransfer/TransferRequisition/TransferRequisitionCreate"
  )
);

const TransferRequisitionEdit = React.lazy(() =>
  import(
    "../src/views/Store/OutOfFactoryTransfer/TransferRequisition/TransferRequisitionEdit"
  )
);

const TransferRequisitionList = React.lazy(() =>
  import(
    "../src/views/Store/OutOfFactoryTransfer/TransferRequisition/TransferRequisitionList"
  )
);

//===============Library==================||
const CreateAccessoriesType = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/AccessoriesSetup/AccessoriesType/CreateAccessoriesType"
  )
);
const EditAccessoriesType = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/AccessoriesSetup/AccessoriesType/EditAccessoriesType"
  )
);
const AccessoriesTypeList = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/AccessoriesSetup/AccessoriesType/AccessoriesTypeList"
  )
);
const CreateDropDownValueAssign = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/AccessoriesSetup/DropDownValueAssign/CreateDropDownValueAssign"
  )
);
const EditDropDownValueAssign = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/AccessoriesSetup/DropDownValueAssign/EditDropDownValueAssign"
  )
);
const DropDownValueAssignList = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/AccessoriesSetup/DropDownValueAssign/DropDownValueAssignList"
  )
);

const AttributeTagCreate = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/AccessoriesSetup/AttributeTag/AttributeTagCreate"
  )
);
const AttributeTagEdit = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/AccessoriesSetup/AttributeTag/AttributeTagEdit"
  )
);
const AttributeTagList = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/AccessoriesSetup/AttributeTag/AttributeTagList"
  )
);

const AccessoriesCodeCreate = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/GenerateAccessoriesCode/AccessoriesCodeCreate"
  )
);
const AccessoriesCodeEdit = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/GenerateAccessoriesCode/AccessoriesCodeEdit"
  )
);
const AccessoriesCodeList = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/GenerateAccessoriesCode/AccessoriesCodeList"
  )
);

//===============End Library==================||
const MaterialCategoryCreate = React.lazy(() =>
  import(
    "../src/views/Store/FabricLibrary/MaterialCategory/MaterialCategoryCreate"
  )
);
const MaterialCategoryEdit = React.lazy(() =>
  import(
    "../src/views/Store/FabricLibrary/MaterialCategory/MaterialCategoryEdit"
  )
);
const MaterialCategoryList = React.lazy(() =>
  import(
    "../src/views/Store/FabricLibrary/MaterialCategory/MaterialCategoryList"
  )
);

const LinkStCodeCreate = React.lazy(() =>
  import("../src/views/Library/Accessories/LinkStCode/LinkStCodeCreate")
);
const LinkStCodeEdit = React.lazy(() =>
  import("../src/views/Library/Accessories/LinkStCode/LinkStCodeEdit")
);
const LinkStCodeList = React.lazy(() =>
  import("../src/views/Library/Accessories/LinkStCode/LinkStCodeList")
);

const LinkStCodeFromDevelopment = React.lazy(() =>
  import(
    "../src/views/Library/Accessories/LinkStCode/LinkStCodeFromDevelopment"
  )
);

const DesignCreate = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Design/DesignCreate")
);
const DesignEdit = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Design/DesignEdit")
);
const DesignList = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Design/DesignList")
);

const DyeingCreate = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Dyeing/DyeingCreate")
);
const DyeingEdit = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Dyeing/DyeingEdit")
);
const DyeingList = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Dyeing/DyeingList")
);

const FinishingCreate = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Finishing/FinishingCreate")
);
const FinishingEdit = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Finishing/FinishingEdit")
);
const FinishingList = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Finishing/FinishingList")
);

const CertificationCreate = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Certification/CertificationCreate")
);
const CertificationEdit = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Certification/CertificationEdit")
);
const CertificationList = React.lazy(() =>
  import("../src/views/Store/FabricLibrary/Certification/CertificationList")
);

const PPMeetingStatusCreate = React.lazy(() =>
  import("../src/views/Store/PPMeetingStatus/PPMeetingStatusCreate")
);

const PPMeetingStatusEdit = React.lazy(() =>
  import("../src/views/Store/PPMeetingStatus/PPMeetingStatusEdit")
);
const PPMeetingStatusList = React.lazy(() =>
  import("../src/views/Store/PPMeetingStatus/PPMeetingStatusList")
);

//------------------Factory Consumption Reqs

const GpPpcSmpReturnCreate = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/GatePassPpcSmpReturn/GpPpcSmpReturnCreate.jsx"
  )
);
const GpPpcSmpReturnEdit = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/GatePassPpcSmpReturn/GpPpcSmpReturnEdit.jsx"
  )
);
const GpPpcSmpReturnList = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/GatePassPpcSmpReturn/GpPpcSmpReturnList.jsx"
  )
);
const MPpcSmpReturnList = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/MerchanPpcSmpReturn/MPpcSmpReturnList.jsx"
  )
);
const MPpcSmpReturnEdit = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/MerchanPpcSmpReturn/MPpcSmpReturnEdit.jsx"
  )
);
const FCostingConsumptionReqCreate = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/FactoryConsumptionReq/FCostingConsumptionReq/FCostingConsumptionReqCreate"
  )
);
const FCostingConsumptionReqEdit = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/FactoryConsumptionReq/FCostingConsumptionReq/FCostingConsumptionReqEdit"
  )
);

const FCostingConsumptionReqView = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/FactoryConsumptionReq/FCostingConsumptionReq/FCostingConsumptionReqView"
  )
);
const FCostingConsumptionReqList = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/FactoryConsumptionReq/FCostingConsumptionReq/FCostingConsumptionReqList"
  )
);
const ViewFCostingConsumptionReqList = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/FactoryConsumptionReq/FCostingConsumptionReq/ViewFCostingConsumptionReqList"
  )
);
//----------------------End Factory Consumption Req

//------------------Accessories Gatepass
const AccessoriesGatepassCreate = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/AccessoriesGatepass/AccessoriesGatepassCreate"
  )
);
const AccessoriesGatepassEdit = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/AccessoriesGatepass/AccessoriesGatepassEdit"
  )
);
const AccessoriesGatepassList = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/AccessoriesGatepass/AccessoriesGatepassList"
  )
);

//----------------------End Accessories Gatepass
//------------------------- Factory Merchandising Start
const MerchantSampleRequisitionCreate = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantSampleRequisiton/MerchantSampleRequisitionCreate"
  )
);
const MerchantSampleRequisitionEdit = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantSampleRequisiton/MerchantSampleRequisitionEdit"
  )
);
const MerchantSampleRequisitionView = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantSampleRequisiton/MerchantSampleRequisitionView"
  )
);

const MerchantDisburseView = React.lazy(() =>
  import(
    "../src/views/FactoryMerchandising/Prouction/MerchantSampleRequisitionDisburse/MerchantDisburseView"
  )
);
const MerchantSampleReturnEntry = React.lazy(() =>
  import(
    "../src/views/FactoryMerchandising/Prouction/MerchantSampleReturn/MerchantSampleReturnEntry"
  )
);
const MerchantSampleRequisitionList = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantSampleRequisiton/MerchantsampleRequisitionList"
  )
);
const MerchantOrderStatus = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantOrderStatus/MerchantOrderStatus"
  )
); //R
const MerchantSampleRequisitionSeniorApproval = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantSampleRequisitionSeniorApproval/MerchantSampleRequisitionSeniorApproval"
  )
);
const MerchantDisburseApprovalList = React.lazy(() =>
  import(
    "../src/views/FactoryMerchandising/Prouction/MerchantApproval/MerchantDisburseApprovalList"
  )
);
const MerchantDisburseApprovalView = React.lazy(() =>
  import(
    "../src/views/FactoryMerchandising/Prouction/MerchantApproval/MerchantDisburseApprovalView"
  )
);

const MerchantSampleRequisitionAccept = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantSampleRequisitionAccept/MerchantSampleRequisitionAccept"
  )
);

const MerchantAccessoriesRequisitionAccept = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantAccessoriesRequisitionAccept/MerchantAccessoriesRequisitionAccept"
  )
);

const MerchantAccessoriesRequisitionView = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantAccessoriesRequisitionAccept/MerchantAccessoriesRequisitionView"
  )
);

const AccessoriesDisburseView = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantAccessoriesRequisitionDisburse/AccessoriesDisburseView"
  )
);
const MerchantAccessoriesRequisitionDisburse = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantAccessoriesRequisitionDisburse/MerchantAccessoriesRequisitionDisburse"
  )
);
const MerchantSampleRequisitionDisburse = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantSampleRequisitionDisburse/MerchantSampleRequisitionDisburse"
  )
);
const MerchantSampleReturnList = React.lazy(() =>
  import(
    "./views/FactoryMerchandising/Prouction/MerchantSampleReturn/MerchantSampleReturnList"
  )
);

//------------------------- Factory Merchandising End

const RequirementSheetRpt = React.lazy(() =>
  import("../src/reports/Store/RequirementSheetListRpt")
);
const GoodsReceivedReport = React.lazy(() =>
  import("../src/reports/Store/GoodsReceivedReport")
);
const RequisionListReport = React.lazy(() =>
  import("../src/reports/Store/RequisionListReport")
);
const MrcntMaterialStatus = React.lazy(() =>
  import("../src/reports/Store/MrcntMaterialStatus")
);

const RackBinDetails = React.lazy(() =>
  import("../src/reports/Store/RackBinDetails")
);

const RequirementSheetDetailRpt = React.lazy(() =>
  import("../src/reports/Store/RequirementSheetDetailRpt")
);

const GrnReport = React.lazy(() => import("../src/reports/Store/GrnReport"));
const GrnReportPOWise = React.lazy(() =>
  import("../src/reports/Store/GrnReportPOWise")
);

const FabricIssueDetails = React.lazy(() =>
  import("../src/reports/Store/FabricIssueDetails")
);

const StoreWarehouseStatus = React.lazy(() =>
  import("../src/reports/Store/StoreWarehouseStatus")
);

const AccessoriesIssue = React.lazy(() =>
  import("../src/reports/Store/AccessoriesIssue")
);

const Commonitemrcv = React.lazy(() =>
  import("../src/reports/Store/Commonitemrcv")
);
const CommonItemBalance = React.lazy(() =>
  import("../src/reports/Store/CommonItemBalance")
);
const InspectionFailReport = React.lazy(() =>
  import("../src/reports/Store/InspectionFailReport")
);

const StoreStockBalance = React.lazy(() =>
  import("../src/reports/Store/StoreStockBalance")
);

const StoreAgeingReport = React.lazy(() =>
  import("../src/reports/Store/StoreAgeingReport")
);

const CheckBalanceWithOrder = React.lazy(() =>
  import("../src/reports/Store/CheckBalanceWithOrder")
);

const MaterialTracking = React.lazy(() =>
  import("../src/reports/Planning/MaterialTracking")
);

const WarehouseItemCheck = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseItemCheck")
);

const QualityAssurance = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/QualityAssurance")
);
const AccessoriesAndTrimsInspection = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/AccessoriesAndTrims")
);

const MillPerformance = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/MillPerformance")
);

const QualityOfFabric = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/QualityOfFabric")
);

const GsmAndShrinkageReport = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/GsmAndShrinkage")
);

const ShrinkageReport = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/ShrinkageReport")
);

const CsvAndShadeReport = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/CsvAndShade")
);

const CsvReport = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/CsvReport")
);

const InsClaimReports = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/InsClaimReports")
); //R New
const CutPanelInspectionReport = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/CutPanelInspectionReport")
); //R New

const GrnCreate = React.lazy(() => import("../src/views/Store/GRN/GrnCreate"));
const GrnEdit = React.lazy(() => import("../src/views/Store/GRN/GrnEdit"));
const GrnList = React.lazy(() => import("../src/views/Store/GRN/GrnList"));

const AccessoriesIssueCreate = React.lazy(() =>
  import("../src/views/Store/AccessoriesIssue/AccessoriesIssueCreate")
);
const AccessoriesIssueEdit = React.lazy(() =>
  import("../src/views/Store/AccessoriesIssue/AccessoriesIssueEdit")
);
const AccessoriesIssueList = React.lazy(() =>
  import("../src/views/Store/AccessoriesIssue/AccessoriesIssueList")
);
const ApprovalUserSetupCreate = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/ApprovalUserSetup/ApprovalUserSetupCreate"
  )
);
const ApprovalUserSetupEdit = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/ApprovalUserSetup/ApprovalUserSetupEdit"
  )
);
const ApprovalUserSetupList = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/ApprovalUserSetup/ApprovalUserSetupList"
  )
);
const GeneralItemAppList = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/GeneralItemApprove/GeneralItemAppList"
  )
);
const StockDeliveryReqApproval = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/GeneralItemApprove/GeneralItemApproval"
  )
);

const StoreItemAppList = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/StoreItemApprove/StoreItemAppList"
  )
);
const StoreItemApproval = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/StoreItemApprove/StoreItemApproval"
  )
);

const StoreItemDisburseList = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/StoreItemDisburse/StoreItemDisburseList"
  )
);
const StoreItemDisburse = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/StoreItemDisburse/StoreItemDisburse"
  )
);

const StockDeliveryReqList = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/ItemRequisition/StockDeliveryReqList"
  )
);
const StockDeliveryReqEdit = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/ItemRequisition/StockDeliveryReqEdit"
  )
);
const StockDeliveryReqCreate = React.lazy(() =>
  import(
    "../src/views/Store/ItemRequisitionDelivery/ItemRequisition/StockDeliveryReqCreate"
  )
);
const StoreMaterialSummaryStatus = React.lazy(() =>
  import("../src/views/Store/MaterialView/MaterialStatus.jsx")
);
const GrnIssueCreate = React.lazy(() =>
  import("../src/views/Store/GrnIssue/GrnIssueCreate")
);
const GrnIssueEdit = React.lazy(() =>
  import("../src/views/Store/GrnIssue/GrnIssueEdit")
);
const GrnIssueList = React.lazy(() =>
  import("../src/views/Store/GrnIssue/GrnIssueList")
);

const QuiltingReqIssue = React.lazy(() =>
  import("../src/views/Store/Quilting/QuiltingReqIssue")
);
const QuiltingReqIssueList = React.lazy(() =>
  import("../src/views/Store/Quilting/QuiltingReqIssueList")
);

const SampleGrnIssueCreate = React.lazy(() =>
  import("../src/views/Store/SampleGrnIssue/SampleGrnIssueCreate")
);
const SampleGrnIssueEdit = React.lazy(() =>
  import("../src/views/Store/SampleGrnIssue/SampleGrnIssueEdit")
);
const SampleGrnMaterialIssueList = React.lazy(() =>
  import("../src/views/Store/SampleGrnIssue/SampleGrnIssueList")
);

const SmpMaterialIssueRecList = React.lazy(() =>
  import("../src/views/Store/SampleGrnIssue/SmpMaterialIssueRecList.jsx")
);

const SmpMaterialIssueReceived = React.lazy(() =>
  import("../src/views/Store/SampleGrnIssue/SmpMaterialIssueReceived.jsx")
);

const BuyerWiseFactoryCreate = React.lazy(() =>
  import("../src/views/PPC/Wash/BuyerWiseFactory/BuyerWiseFactoryCreate")
);
const BuyerWiseFactoryEdit = React.lazy(() =>
  import("../src/views/PPC/Wash/BuyerWiseFactory/BuyerWiseFactoryEdit")
);
const BuyerWiseFactoryList = React.lazy(() =>
  import("../src/views/PPC/Wash/BuyerWiseFactory/BuyerWiseFactoryList")
);

const StyleWiseBillCreate = React.lazy(() =>
  import("../src/views/PPC/Wash/WashBillSetup/StyleWiseBillCreate")
);
const StyleWiseBillEdit = React.lazy(() =>
  import("../src/views/PPC/Wash/WashBillSetup/StyleWiseBillEdit")
);
const StyleWiseBillList = React.lazy(() =>
  import("../src/views/PPC/Wash/WashBillSetup/StyleWiseBillList")
);

const SendToWashCreate = React.lazy(() =>
  import("../src/views/PPC/Wash/SendToWash/SendToWashCreate")
);
const SendToWashEdit = React.lazy(() =>
  import("../src/views/PPC/Wash/SendToWash/SendToWashEdit")
);
const SendToWashList = React.lazy(() =>
  import("../src/views/PPC/Wash/SendToWash/SendToWashList")
);

const GatepassListList = React.lazy(() =>
  import("./views/PPC/Wash/GatepassCheck/GatepassListList")
);

const WashReceiveSummaryCreate = React.lazy(() =>
  import("../src/views/PPC/Wash/WashReceiveSummary/WashReceiveSummaryCreate")
);
const WashReceiveSummaryEdit = React.lazy(() =>
  import("../src/views/PPC/Wash/WashReceiveSummary/WashReceiveSummaryEdit")
);
const WashReceiveSummaryList = React.lazy(() =>
  import("../src/views/PPC/Wash/WashReceiveSummary/WashReceiveSummaryList")
);

// const WashTypeCreate = React.lazy(() =>
//   import("../src/views/PPC/Wash/WashType/WashTypeCreate")
// );
// const WashTypeEdit = React.lazy(() =>
//   import("../src/views/PPC/Wash/WashType/WashTypeEdit")
// );
// const WashTypeList = React.lazy(() =>
//   import("../src/views/PPC/Wash/WashType/WashTypeList")
// );

const StylewiseWashDeclareCreate = React.lazy(() =>
  import(
    "../src/views/PPC/Wash/StylewiseWashDeclare/StylewiseWashDeclareCreate"
  )
);
const StylewiseWashDeclareEdit = React.lazy(() =>
  import("../src/views/PPC/Wash/StylewiseWashDeclare/StylewiseWashDeclareEdit")
);
const StylewiseWashDeclareList = React.lazy(() =>
  import("../src/views/PPC/Wash/StylewiseWashDeclare/StylewiseWashDeclareList")
);

const GoodsReceiveWithDate = React.lazy(() =>
  import("../src/reports/Store/GoodsReceiveWithDate")
);

const FabricStockTransferCreate = React.lazy(() =>
  import("../src/views/Store/FabricStockTransfer/FabricStockTransferCreate")
);
const FabricStockTransferEdit = React.lazy(() =>
  import("../src/views/Store/FabricStockTransfer/FabricStockTransferEdit")
);
const FabricStockTransferList = React.lazy(() =>
  import("../src/views/Store/FabricStockTransfer/FabricStockTransferList")
);

const RollCreate = React.lazy(() =>
  import("../src/views/Store/Roll/RollCreate")
);
const RollEdit = React.lazy(() => import("../src/views/Store/Roll/RollEdit"));
const RollList = React.lazy(() => import("../src/views/Store/Roll/RollList"));

const GrnInspectionCreate = React.lazy(() =>
  import("../src/views/Store/GrnInspection/GrnInspectionCreate")
);
const GrnInspectionEdit = React.lazy(() =>
  import("../src/views/Store/GrnInspection/GrnInspectionEdit")
);
const GrnInspectionList = React.lazy(() =>
  import("../src/views/Store/GrnInspection/GrnInspectionList")
);

const FabricDefectPareto = React.lazy(() =>
  import("../src/views/Store/GrnInspection/FabricDefectPareto")
);

const InspectionByScanCreate = React.lazy(() =>
  import("../src/views/Store/InspectionByScan/InspectionByScanCreate")
);
const InspectionByScanEdit = React.lazy(() =>
  import("../src/views/Store/InspectionByScan/InspectionByScanEdit")
);
const InspectionByScanList = React.lazy(() =>
  import("../src/views/Store/InspectionByScan/InspectionByScanList")
);

const CommonItemCreate = React.lazy(() =>
  import("./views/Store/CommonItemReceive/CommonItemReceiveCreate")
);
const CommonItemEdit = React.lazy(() =>
  import("./views/Store/CommonItemReceive/CommonItemReceiveEdit")
);
const CommonItemList = React.lazy(() =>
  import("./views/Store/CommonItemReceive/CommonItemReceiveList")
);

const CommonItemIssueCreate = React.lazy(() =>
  import("./views/Store/CommonItemIssue/CommonItemIssueCreate")
);
const CommonItemIssueEdit = React.lazy(() =>
  import("./views/Store/CommonItemIssue/CommonItemIssueEdit")
);
const CommonItemIssueList = React.lazy(() =>
  import("./views/Store/CommonItemIssue/CommonItemIssueList")
);

const GsmAndShrinkageCreate = React.lazy(() =>
  import("../src/views/Store/GsmAndShrinkage/GsmAndShrinkageCreate")
);
const GsmAndShrinkageEdit = React.lazy(() =>
  import("../src/views/Store/GsmAndShrinkage/GsmAndShrinkageEdit")
);
const GsmAndShrinkageList = React.lazy(() =>
  import("../src/views/Store/GsmAndShrinkage/GsmAndShrinkageList")
);

const InspectionEdit = React.lazy(() =>
  import("../src/views/Store/InspectionStatusUpdate/InspectionEdit")
);
const Inspection = React.lazy(() =>
  import("../src/views/Store/InspectionStatusUpdate/InspectionList")
);

const StoreGoodsReceivedCreate = React.lazy(() =>
  import("../src/views/Store/StoreGoodsReceived/StoreGoodsReceivedCreate")
);
const StoreScan = React.lazy(() =>
  import("../src/views/Store/StoreScan/StoreScan.jsx")
);
const StoreGoodsReceivedEdit = React.lazy(() =>
  import("../src/views/Store/StoreGoodsReceived/StoreGoodsReceivedEdit")
);
const StoreGoodsReceivedList = React.lazy(() =>
  import("../src/views/Store/StoreGoodsReceived/StoreGoodsReceivedList")
);

const RealPoList = React.lazy(() =>
  import("./views/Finishing/RealPoConvert/RealPoList")
);
const AssortRealPoConvert = React.lazy(() =>
  import("./views/Finishing/RealPoConvert/AssortRealPoConvert")
);

const RealPoConvertBack = React.lazy(() =>
  import("./views/Finishing/RealPoConvertBack/RealPoConvertBackProcess")
);

const MGMTReport = React.lazy(() =>
  import("../src/reports/MGMTReport/MGMTReport")
);

const CutToShip = React.lazy(() =>
  import("../src/reports/MGMTReport/CutToShip")
);

const CutToShipDetails = React.lazy(() =>
  import("../src/reports/MGMTReport/CutToShipDetails")
);

const CutToShipDetailsView = React.lazy(() =>
  import("../src/reports/MGMTReport/CutToShipDetailsView")
);

const UpComingShipStatus = React.lazy(() =>
  import("../src/reports/MGMTReport/UpComingShipStatus")
);

const EffiDapProcess = React.lazy(() =>
  import("./views/IE/EFFIDAP/EffiDapProcess")
);

const HODataProess = React.lazy(() =>
  import("./views/Production/ProductionOrder/HO_PO_Mgmt/Ho_data_process")
);
const HO_Po_Received = React.lazy(() =>
  import("./views/Production/ProductionOrder/HO_PO_Mgmt/HO_Po_Received")
);

//------------------- Ho Data Connection -----------
const Ho_style_data_process = React.lazy(() =>
  import(
    "./views/Production/ProductionOrder/HO_STYLE_Mgmt/Ho_style_data_process"
  )
);
const HO_Style_Received = React.lazy(() =>
  import("./views/Production/ProductionOrder/HO_STYLE_Mgmt/HO_Style_Received")
);
const HO_Style_Received_By_ID = React.lazy(() =>
  import(
    "./views/Production/ProductionOrder/HO_STYLE_Mgmt/HO_Style_Received_By_ID"
  )
);

const Ho_smp_requisition_data_process = React.lazy(() =>
  import(
    "./views/HeadOfficeDataManagement/HoSmpRequisition/Ho_smp_requisition_data_process"
  )
);

const Ho_smp_requisition_data_received = React.lazy(() =>
  import(
    "./views/HeadOfficeDataManagement/HoSmpRequisition/Ho_smp_requisition_data_received"
  )
);
const Ho_smp_requisition_data_received_By_Id = React.lazy(() =>
  import(
    "./views/HeadOfficeDataManagement/HoSmpRequisition/Ho_smp_requisition_data_received_By_Id"
  )
);

const Ho_Bom_data_process = React.lazy(() =>
  import("./views/HeadOfficeDataManagement/HoBom/Ho_Bom_data_process")
);

const Ho_Booking_data_process = React.lazy(() =>
  import("./views/HeadOfficeDataManagement/HoBom/Ho_Booking_data_process")
);
const Ho_Bom_data_list = React.lazy(() =>
  import("./views/HeadOfficeDataManagement/HoBom/Ho_Bom_data_list")
);
const Ho_Bom_Req_data_received = React.lazy(() =>
  import("./views/HeadOfficeDataManagement/HoBom/Ho_Bom_data_received")
);
const Ho_Booking_data_received = React.lazy(() =>
  import("./views/HeadOfficeDataManagement/HoBom/Ho_Booking_data_received")
);

const Ho_Requirement_Booking_data_process = React.lazy(() =>
  import(
    "./views/HeadOfficeDataManagement/HoBom/Ho_Requirement_Booking_data_process"
  )
);

//------------------- Ho Data Connection -----------

const InvoiceReceivedCreate = React.lazy(() =>
  import("../src/views/Store/Setup/InvoiceReceived/InvoiceReceivedCreate")
);
const InvoiceReceivedEdit = React.lazy(() =>
  import("../src/views/Store/Setup/InvoiceReceived/InvoiceReceivedEdit")
);
const InvoiceReceivedList = React.lazy(() =>
  import("../src/views/Store/Setup/InvoiceReceived/InvoiceReceivedList")
);

const RollStatusCheckByScan = React.lazy(() =>
  import("../src/views/Store/RollStatusCheckByMobile/RollStatusCheckByScan")
);

const OpeningStockStoreCreate = React.lazy(() =>
  import("./views/Store/StrOpeningStock/OpeningStockStoreCreate")
);
const OpeningStockStoreEdit = React.lazy(() =>
  import("./views/Store/StrOpeningStock/OpeningStockStoreEdit")
);
const OpeningStockStoreList = React.lazy(() =>
  import("./views/Store/StrOpeningStock/OpeningStockStoreList")
);

const AccessoriesAndTrims = React.lazy(() =>
  import("./views/Store/InspectionAccessoriesAndTrim/AccessoriesAndTrims")
);
// **********************************************Sample Start**********************************************

const SmpRequisitionView = React.lazy(() =>
  import("./views/Sample/SampleRequisitionView/RequisitionView")
);
const SmpRequisitionViewList = React.lazy(() =>
  import("./views/Sample/SampleRequisitionView/RequisitionViewList")
);
const SampleRequisitionsList = React.lazy(() =>
  import("./views/Sample/SampleRequisitions/SampleRequisitionsList")
);
const RequisitionViewDetails = React.lazy(() =>
  import("./views/Sample/SampleRequisitionView/RequisitionViewDetails")
);

const SmpProjectionView = React.lazy(() =>
  import("./views/Sample/Projection/ProjectionView")
);

const RequisitionStyleSizeImage = React.lazy(() =>
  import("./views/Sample/SampleStyleSizeImage/RequisitionStyleSizeImage")
);
const RequisitionList = React.lazy(() =>
  import("./views/Sample/SampleStyleSizeImage/RequisitionList")
);
const PAFinalProdEntry = React.lazy(() =>
  import("./views/Sample/SamplePAFinalProdEntry/PAFinalProdEntry")
);
const SampleFinalDeliveryReqView = React.lazy(() =>
  import("./views/Sample/SamplePAFinalProdEntry/SampleFinalDeliveryReqView")
);
const SampleDeliveryReqView = React.lazy(() =>
  import("./views/Sample/SampleDeliveryReq/SampleDeliveryReqView")
);
const SampleDeliveryReqList = React.lazy(() =>
  import("./views/Sample/SampleDeliveryReq/SampleDeliveryReqList")
);

const SampleDeliveryReqOpeningList = React.lazy(() =>
  import("./views/Sample/SampleDeliveryReqOpening/SampleDeliveryReqOpeningList")
);
const SampleDeliveryReqOpeningCreate = React.lazy(() =>
  import(
    "./views/Sample/SampleDeliveryReqOpening/SampleDeliveryReqOpeningCreate"
  )
);
const SampleDeliveryReqOpeningEdit = React.lazy(() =>
  import("./views/Sample/SampleDeliveryReqOpening/SampleDeliveryReqOpeningEdit")
);

const SampleStockToLeftoverList = React.lazy(() =>
  import(
    "./views/Sample/SampleStockToLeftoverDeclaration/SampleStockToLeftoverList"
  )
);
const CreateSampleStockToLeftover = React.lazy(() =>
  import(
    "./views/Sample/SampleStockToLeftoverDeclaration/CreateSampleStockToLeftover"
  )
);
const EditSampleStockToLeftover = React.lazy(() =>
  import(
    "./views/Sample/SampleStockToLeftoverDeclaration/EditSampleStockToLeftover"
  )
);

const StockProcessList = React.lazy(() =>
  import("./views/Sample/ProcessStock/StockProcessList")
);
const StockProcessCreate = React.lazy(() =>
  import("./views/Sample/ProcessStock/StockProcessCreate")
);

const SampleRequisitionCreate = React.lazy(() =>
  import("./views/Sample/SampleRequisition/SampleRequisitionCreate")
);

const SampleRequisitionEdit = React.lazy(() =>
  import("./views/Sample/SampleRequisition/SampleRequisitionEdit")
);

const SampleRequisitionCopy = React.lazy(() =>
  import("./views/Sample/SampleRequisition/SampleRequisitionCopy")
);

const SampleRequisitionList = React.lazy(() =>
  import("./views/Sample/SampleRequisition/SampleRequisitionList")
);

const MockupRequisitionCreate = React.lazy(() =>
  import("./views/Sample/MockupRequisition/MockupRequisitionCreate")
);
const MockupRequisitionEdit = React.lazy(() =>
  import("./views/Sample/MockupRequisition/MockupRequisitionEdit")
);
const MockupRequisitionList = React.lazy(() =>
  import("./views/Sample/MockupRequisition/MockupRequisitionList")
);

const MockupRequisitionViewAll = React.lazy(() =>
  import("./views/Sample/MockupRequisitionView/MockupRequisitionView")
);
const MockupRequisitionViewList = React.lazy(() =>
  import("./views/Sample/MockupRequisitionView/MockupRequisitionViewList")
);

const MockupRequisitionView = React.lazy(() =>
  import("./views/Sample/MockupRequisitionApproval/MockupRequisitionView")
);
const MockupRequisitionApprovalList = React.lazy(() =>
  import(
    "./views/Sample/MockupRequisitionApproval/MockupRequisitionApprovalList"
  )
);

const TeamSetupCreate = React.lazy(() =>
  import("../src/views/Sample/TeamSetup/TeamSetupCreate")
);
const TeamSetupEdit = React.lazy(() =>
  import("../src/views/Sample/TeamSetup/TeamSetupEdit")
);
const TeamSetupList = React.lazy(() =>
  import("../src/views/Sample/TeamSetup/TeamSetupList")
);

const TeamWiseBuyerCreate = React.lazy(() =>
  import("../src/views/Sample/TeamWiseBuyerAssign/TeamWiseBuyerCreate")
);
const TeamWiseBuyerEdit = React.lazy(() =>
  import("../src/views/Sample/TeamWiseBuyerAssign/TeamWiseBuyerEdit")
);
const TeamWiseBuyerList = React.lazy(() =>
  import("../src/views/Sample/TeamWiseBuyerAssign/TeamWiseBuyerList")
);

const SampleWashSendCreate = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashSendCreate.jsx")
);
const SampleWashSendEdit = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashSendEdit.jsx")
);
const SampleWashSendList = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashSendList.jsx")
);

const SampleWashSendReceivedCreate = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashSendReceivedCreate.jsx")
);
const SampleWashSendReceivedEdit = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashSendReceivedEdit.jsx")
);
const SampleWashSendReceivedList = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashSendReceivedList.jsx")
);

const SampleWashCutPartsSendCreate = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashCutPartsSendCreate.jsx")
);
const SampleWashCutPartsSendEdit = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashCutPartsSendEdit.jsx")
);
const SampleWashCutPartsSendList = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashCutPartsSendList.jsx")
);

const SampleWashCutPartsReceivedCreate = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashCutPartsReceivedCreate.jsx")
);
const SampleWashCutPartsReceivedEdit = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashCutPartsReceivedEdit.jsx")
);
const SampleWashCutPartsReceivedList = React.lazy(() =>
  import("../src/views/Sample/Wash/SampleWashCutPartsReceivedList.jsx")
);

const LeaderSetupCreate = React.lazy(() =>
  import("../src/views/Sample/LeaderSetup/LeaderSetupCreate")
);
const LeaderSetupEdit = React.lazy(() =>
  import("../src/views/Sample/LeaderSetup/LeaderSetupEdit")
);
const LeaderSetupList = React.lazy(() =>
  import("../src/views/Sample/LeaderSetup/LeaderSetupList")
);

const CheckListSetupCreate = React.lazy(() =>
  import("../src/views/Sample/SampleSetup/ChecklistSetup/CheckListSetupCreate")
);
const EditCheckListSetup = React.lazy(() =>
  import("../src/views/Sample/SampleSetup/ChecklistSetup/EditCheckListSetup")
);
const CheckListSetupList = React.lazy(() =>
  import("../src/views/Sample/SampleSetup/ChecklistSetup/CheckListSetupList")
);

const TeamMemberCreate = React.lazy(() =>
  import("../src/views/Sample/TeamMemberSetup/TeamMemberCreate")
);
const TeamMemberEdit = React.lazy(() =>
  import("../src/views/Sample/TeamMemberSetup/TeamMemberEdit")
);
const TeamMemberList = React.lazy(() =>
  import("../src/views/Sample/TeamMemberSetup/TeamMemberList")
);

const SampleMaterialsRequisitionList = React.lazy(() =>
  import(
    "./views/Sample/SampleMaterialsRequisition/SampleMaterialsRequisitionList"
  )
);
const SampleMaterialsRequisitionCreate = React.lazy(() =>
  import(
    "./views/Sample/SampleMaterialsRequisition/SampleMaterialsRequisitionCreate"
  )
);
const SampleMaterialsRequisitionEdit = React.lazy(() =>
  import(
    "./views/Sample/SampleMaterialsRequisition/SampleMaterialsRequisitionEdit"
  )
);

const SampleApprovalView = React.lazy(() =>
  import("../src/views/Sample/SampleRequisitionApproval/SampleApprovalView")
);
const SampleApprovalList = React.lazy(() =>
  import("../src/views/Sample/SampleRequisitionApproval/SampleApprovalList")
);

const MaterialsReqAcceptList = React.lazy(() =>
  import("./views/Sample/MaterialsReqAccept/MaterialsReqAcceptList")
);

const ScanSampleRequisition = React.lazy(() =>
  import("./views/Sample/ScanSampleRequisition/ScanSampleRequisition")
);

const MaterialsRequisitionAccept = React.lazy(() =>
  import("./views/Sample/MaterialsReqAccept/MaterialsRequisitionAccept")
);

const TaskForRequisitionkList = React.lazy(() =>
  import("./views/Sample/TaskForRequisition/TaskForRequisitionkList")
);

const TaskAssignRequisition = React.lazy(() =>
  import("./views/Sample/TaskForRequisition/TaskAssignRequisition")
);

const WorkFlowList = React.lazy(() =>
  import("./views/Sample/WorkFlow/WorkFlowList")
);
const WorkFlowCreate = React.lazy(() =>
  import("./views/Sample/WorkFlow/WorkFlowCreate")
);
const WorkFlowEdit = React.lazy(() =>
  import("./views/Sample/WorkFlow/WorkFlowEdit")
);

// Sample Stage and Expiry
const SampleStageExpiryList = React.lazy(() =>
  import("./views/Sample/SampleStageExpiry/SampleStageExpiryList")
);
const SampleStageExpiryCreate = React.lazy(() =>
  import("./views/Sample/SampleStageExpiry/SampleStageExpiryCreate")
);
const SampleStageExpiryEdit = React.lazy(() =>
  import("./views/Sample/SampleStageExpiry/SampleStageExpiryEdit")
);

const CommoninfoList = React.lazy(() =>
  import("./views/Sample/Commoninfo/CommoninfoList")
);
const StyleTechPackList = React.lazy(() =>
  import("./views/Sample/StyleTechPack/StyleTechPackList")
);
const CommoninfoCreate = React.lazy(() =>
  import("./views/Sample/Commoninfo/CommoninfoCreate")
);
const CommoninfoEdit = React.lazy(() =>
  import("./views/Sample/Commoninfo/CommoninfoEdit")
);

const PatternCheck = React.lazy(() =>
  import("./views/Sample/PatternCheck/PatternCheck")
);
const CostingPatternCheck = React.lazy(() =>
  import("./views/Sample/PatternCheck/CostingPatternCheck")
);
const PatternCheckGrid = React.lazy(() =>
  import("./views/Sample/PatternCheck/PatternCheckGrid")
);
const MarkerVerify = React.lazy(() =>
  import("./views/Sample/PatternAndMarkerVerify/MarkerVerify")
);
const MarkerVerifyCosting = React.lazy(() =>
  import("./views/Sample/PatternAndMarkerVerify/MarkerVerifyCosting")
);

const MarkerVerifyGrid = React.lazy(() =>
  import("./views/Sample/PatternAndMarkerVerify/MarkerVerifyGrid")
);
const CheckAndVerifyPrintedMarkerAndHardPattern = React.lazy(() =>
  import(
    "./views/Sample/CheckAndVerifyPrintedMarkerAndHardPattern/CheckAndVerifyPrintedMarkerAndHardPattern"
  )
);
const CheckAndVerifyPrintedMarkerAndHardPatternGrid = React.lazy(() =>
  import(
    "./views/Sample/CheckAndVerifyPrintedMarkerAndHardPattern/CheckAndVerifyPrintedMarkerAndHardPatternGrid"
  )
);
const ReceivedMarkerByCuttingGrid = React.lazy(() =>
  import("./views/Sample/ReceivedMarkerByCutting/ReceivedMarkerByCuttingGrid")
);
const CuttingProcess = React.lazy(() =>
  import("./views/Sample/CuttingProcess/CuttingProcess")
);
const CuttingPartsCheck = React.lazy(() =>
  import("./views/Sample/CuttingPartsCheck/CuttingPartsCheck")
);
const SewingInLineQcCommentsGrid = React.lazy(() =>
  import("./views/Sample/SewingInLineQcComments/SewingInLineQcCommentsGrid")
);
const SewingInLineQcComments = React.lazy(() =>
  import("./views/Sample/SewingInLineQcComments/SewingInLineQcComments")
);
const FinalQcGrid = React.lazy(() =>
  import("./views/Sample/FinalQc/FinalQcGrid")
);

const SampleReviewCommnets = React.lazy(() =>
  import("./views/Sample/SampleIE/SampleReviewCommnets")
);
const DeliveryGrid = React.lazy(() =>
  import("./views/Sample/Delivery/DeliveryGrid")
);
const MultiDeliveryGrid = React.lazy(() =>
  import("./views/Sample/Delivery/MultiDeliveryGrid")
);

const StockDeliveryGrid = React.lazy(() =>
  import("./views/Sample/DeliveryStock/StockDeliveryGrid")
);
const StockMultiDeliveryGrid = React.lazy(() =>
  import("./views/Sample/DeliveryStock/StockMultiDeliveryGrid")
);
const SampleReqDelivery = React.lazy(() =>
  import("./views/Sample/Delivery/SampleReqDelivery")
);
const SampleReqDeliveryView = React.lazy(() =>
  import("./views/Sample/Delivery/SampleReqDeliveryView")
);

const SampleReqDeliveryStock = React.lazy(() =>
  import("./views/Sample/DeliveryStock/SampleReqDeliveryStock")
);
const SampleReqDeliveryStockView = React.lazy(() =>
  import("./views/Sample/DeliveryStock/SampleReqDeliveryStockView")
);

const SampleDeliveryReturnManual = React.lazy(() =>
  import("./views/Sample/Delivery/SampleDeliveryReturnManual")
);

const SampleDeliveryReturnScan = React.lazy(() =>
  import("./views/Sample/Delivery/SampleDeliveryReturnScan")
);

const RfidRelease = React.lazy(() =>
  import("./views/Sample/Delivery/RfidRelease")
);
const BuyerCommentsGrid = React.lazy(() =>
  import("./views/Sample/BuyerComments/BuyerCommentsGrid")
);

const BuyerIeSmvCreate = React.lazy(() =>
  import("./views/Sample/BuyerComments/BuyerIeSmvCreate.jsx")
);
const BuyerIeSmvEdit = React.lazy(() =>
  import("./views/Sample/BuyerComments/BuyerIeSmvEdit.jsx")
);
const BuyerIeSmvList = React.lazy(() =>
  import("./views/Sample/BuyerComments/BuyerIeSmvList.jsx")
);
const SMPBuyerIeSmvCreate = React.lazy(() =>
  import("./views/Sample/BuyerSmvCreate/SMPBuyerIeSmvCreate.jsx")
);
const SMPBuyerIeSmvEdit = React.lazy(() =>
  import("./views/Sample/BuyerSmvCreate/SMPBuyerIeSmvEdit.jsx")
);
const SMPBuyerIeSmvList = React.lazy(() =>
  import("./views/Sample/BuyerSmvCreate/SMPBuyerIeSmvList.jsx")
);

const FinalQc = React.lazy(() => import("./views/Sample/FinalQc/FinalQc"));
const UploadSampleOpeningStock = React.lazy(() =>
  import("./views/Sample/SampleOpeningStock/UploadSampleOpeningStock")
);
const SampleOpeningStockGenerateSticker = React.lazy(() =>
  import("./views/Sample/SampleOpeningStock/SampleOpeningStockGenerateSticker")
);

const SampleFlashMeetingList = React.lazy(() =>
  import("./views/Sample/SampleFlashMeeting/SampleFlashMeetingList")
);
const SampleDiscrepancyList = React.lazy(() =>
  import("./views/Sample/SampleDiscrepancy/SampleDiscrepancyList")
);
const MarkerPrintGrid = React.lazy(() =>
  import("./views/Sample/MarkerPrint/MarkerPrintGrid")
);
const PatternReCheckGrid = React.lazy(() =>
  import("./views/Sample/PatternReCheckApproved/PatternReCheckGrid")
);
const SampleDFXList = React.lazy(() =>
  import("./views/Sample/SampleDFX/SampleDFXList")
);
const SampleDownArea = React.lazy(() =>
  import("./views/Sample/SampleDownArea/SampleDownAreaList")
);
const SamplePatternList = React.lazy(() =>
  import("./views/Sample/SamplePattern/SamplePatternList")
);

const BulkPatternMakeAddEdit = React.lazy(() =>
  import("./views/Sample/SamplePattern/SampleComponents/BulkPatternMakeAddEdit")
);

const BulkPatternCheckAddEdit = React.lazy(() =>
  import("./views/Sample/PatternCheck/SampleComponents/BulkPatternCheckAddEdit")
);

const SamplePatternDetails = React.lazy(() =>
  import("./views/Sample/SamplePattern/SamplePatternDetails")
);

const PatternCostingCreate = React.lazy(() =>
  import("./views/Sample/SamplePattern/PatternCostingCreate")
);

const MarkerCostingCreate = React.lazy(() =>
  import("./views/Sample/MarkerRatio/MarkerCostingCreate")
);

const PatternPlanList = React.lazy(() =>
  import("./views/Sample/SampleCad/PatternPlan/PatternPlanList")
);
const ThreadConsumptionCreate = React.lazy(() =>
  import(
    "./views/Sample/Consumption/ThreadConsumption/ThreadConsumptionCreate.jsx"
  )
);
const ThreadConsumptionEdit = React.lazy(() =>
  import(
    "./views/Sample/Consumption/ThreadConsumption/ThreadConsumptionEdit.jsx"
  )
);
const ThreadConsumptionList = React.lazy(() =>
  import(
    "./views/Sample/Consumption/ThreadConsumption/ThreadConsumptionList.jsx"
  )
);
const HoThreadConsumptionCreate = React.lazy(() =>
  import(
    "./views/Sample/Consumption/HoThreadConsumption/HoThreadConsumptionCreate.jsx"
  )
);
const HoThreadConsumptionEdit = React.lazy(() =>
  import(
    "./views/Sample/Consumption/HoThreadConsumption/HoThreadConsumptionEdit.jsx"
  )
);
const HoThreadConsumptionList = React.lazy(() =>
  import(
    "./views/Sample/Consumption/HoThreadConsumption/HoThreadConsumptionList.jsx"
  )
);

const CuttingConsumptionCreate = React.lazy(() =>
  import("./views/Consumption/Fabric/Cutting/CuttingConsumptionCreate.jsx")
);
const CuttingConsumptionEdit = React.lazy(() =>
  import("./views/Consumption/Fabric/Cutting/CuttingConsumptionEdit.jsx")
);
const CuttingConsumptionList = React.lazy(() =>
  import("./views/Consumption/Fabric/Cutting/CuttingConsumptionList.jsx")
);


const CuttingConsumptionListNew = React.lazy(() =>
  import("./views/Consumption/Fabric/CuttingConsumption/CuttingConsumptionListNew.jsx")
);

const CuttingConsumptionCreateNew = React.lazy(() =>
  import("./views/Consumption/Fabric/CuttingConsumption/CuttingConsumptionCreateNew.jsx")
);
const CuttingConsumptionEditNew = React.lazy(() =>
  import("./views/Consumption/Fabric/CuttingConsumption/CuttingConsumptionEditNew.jsx")
);

// CuttConsSizeGroup
const CuttConsSizeGroupList = React.lazy(() =>
  import("./views/Consumption/Fabric/CuttConsSizeGroup/CuttConsSizeGroupList.js")
);
const CreateCuttConsSizeGroup = React.lazy(() =>
  import("./views/Consumption/Fabric/CuttConsSizeGroup/CreateCuttConsSizeGroup.js")
);
const EditCuttConsSizeGroup = React.lazy(() =>
  import("./views/Consumption/Fabric/CuttConsSizeGroup/EditCuttConsSizeGroup.js")
);

const ThreadSupplierBrandCreate = React.lazy(() =>
  import(
    "./views/Sample/Consumption/ThreadSupplierBrand/ThreadSupplierBrandCreate.jsx"
  )
);
const ThreadSupplierBrandEdit = React.lazy(() =>
  import(
    "./views/Sample/Consumption/ThreadSupplierBrand/ThreadSupplierBrandEdit.jsx"
  )
);
const ThreadSupplierBrandList = React.lazy(() =>
  import(
    "./views/Sample/Consumption/ThreadSupplierBrand/ThreadSupplierBrandList.jsx"
  )
);

const ThreadColorCreate = React.lazy(() =>
  import("./views/Sample/Consumption/ThreadColor/ThreadColorCreate.jsx")
);
const ThreadColorEdit = React.lazy(() =>
  import("./views/Sample/Consumption/ThreadColor/ThreadColorEdit.jsx")
);
const ThreadColorList = React.lazy(() =>
  import("./views/Sample/Consumption/ThreadColor/ThreadColorList.jsx")
);

const ThreadTexPlyCreate = React.lazy(() =>
  import("./views/Sample/Consumption/ThreadTexPly/ThreadTexPlyCreate.jsx")
);
const ThreadTexPlyEdit = React.lazy(() =>
  import("./views/Sample/Consumption/ThreadTexPly/ThreadTexPlyEdit.jsx")
);
const ThreadTexPlyList = React.lazy(() =>
  import("./views/Sample/Consumption/ThreadTexPly/ThreadTexPlyList.jsx")
);

const SampleGRNList = React.lazy(() =>
  import("./views/Store/SampleGRN/SampleGRNList")
);

const SampleGRNCreate = React.lazy(() =>
  import("./views/Store/SampleGRN/SampleGRNCreate")
);
const SampleGRNEdit = React.lazy(() =>
  import("./views/Store/SampleGRN/SampleGRNEdit")
);

const SampleMarkerRatioList = React.lazy(() =>
  import("./views/Sample/MarkerRatio/MarkerRatioList")
);

const SampleMarkerRatioDetails = React.lazy(() =>
  import("./views/Sample/MarkerRatio/MarkerRatioDetails")
);

const MaterialsColorGroupList = React.lazy(() =>
  import("./views/Sample/MaterialsColorGroup/MaterialsColorGroupList")
);

const MaterialsColorGroupDetails = React.lazy(() =>
  import("./views/Sample/MaterialsColorGroup/MaterialsColorGroupDetails")
);

const MerchantRequisitionCreate = React.lazy(() =>
  import("./views/Sample/MerchantMaterialRequisition/MerchantRequisitionCreate")
);

const MerchantRequisitionEdit = React.lazy(() =>
  import("./views/Sample/MerchantMaterialRequisition/MerchantRequisitionEdit")
);

const MerchantRequisitionList = React.lazy(() =>
  import("./views/Sample/MerchantMaterialRequisition/MerchantRequisitionList")
);

const MaterialIssueCreate = React.lazy(() =>
  import("./views/Sample/MaterialIssue/MaterialIssueCreate")
);
const MaterialIssueEdit = React.lazy(() =>
  import("./views/Sample/MaterialIssue/MaterialIssueEdit")
);
const MaterialIssueList = React.lazy(() =>
  import("./views/Sample/MaterialIssue/MaterialIssueList")
);

const MaterialTransferRequisitionCreate = React.lazy(() =>
  import(
    "./views/Store/SampleStore/MaterialTransferRequisition/MaterialTransferRequisitionCreate"
  )
);
const MaterialTransferRequisitionEdit = React.lazy(() =>
  import(
    "./views/Store/SampleStore/MaterialTransferRequisition/MaterialTransferRequisitionEdit"
  )
);
const MaterialTransferRequisitionList = React.lazy(() =>
  import(
    "./views/Store/SampleStore/MaterialTransferRequisition/MaterialTransferRequisitionList"
  )
);

const SampleSewingList = React.lazy(() =>
  import("./views/Sample/SampleSewingInput/SampleSewingList")
);

const SampleSewingEntry = React.lazy(() =>
  import("./views/Sample/SampleSewingInput/SampleSewingEntry")
);

const SampleSewingEdit = React.lazy(() =>
  import("./views/Sample/SampleSewingInput/SampleSewingEdit")
);

const SampleOutputList = React.lazy(() =>
  import("./views/Sample/SampleSewingOutput/SampleOutputList")
);

const SampleOutputEntry = React.lazy(() =>
  import("./views/Sample/SampleSewingOutput/SampleOutputEntry")
);

const SampleOutputEdit = React.lazy(() =>
  import("./views/Sample/SampleSewingOutput/SampleOutputEdit")
);

const MaterialTransferList = React.lazy(() =>
  import("./views/Sample/MaterialTransfer/MaterialTransferList")
);

const MaterialTransferCreate = React.lazy(() =>
  import("./views/Sample/MaterialTransfer/MaterialTransferCreate")
);

const MaterialTransferEdit = React.lazy(() =>
  import("./views/Sample/MaterialTransfer/MaterialTransferEdit")
);
const PPMeetingReport = React.lazy(() =>
  import("../src/reports/Merchandising/PPMeeting/PPMeetingReport")
);

const SampleLineList = React.lazy(() =>
  import("./views/Sample/Planning/SampleLine/LineList")
);
const SampleLineCreate = React.lazy(() =>
  import("./views/Sample/Planning/SampleLine/LineCreate")
);
const SampleLineEdit = React.lazy(() =>
  import("./views/Sample/Planning/SampleLine/LineEdit")
);

const SampleDefaultCapacityList = React.lazy(() =>
  import("./views/Sample/Planning/SampleCapacity/DefaultCapacityList.jsx")
);
const SampleDefaultCapacityEdit = React.lazy(() =>
  import("./views/Sample/Planning/SampleCapacity/DefaultCapacityEdit.jsx")
);
const SampleDefaultCapacityCreate = React.lazy(() =>
  import("./views/Sample/Planning/SampleCapacity/DefaultCapacityCreate.jsx")
);

const WorkingHouseList = React.lazy(() =>
  import("./views/Sample/Planning/WorkingHour/WorkingHouseList")
);
const WorkingHouseCreate = React.lazy(() =>
  import("./views/Sample/Planning/WorkingHour/WorkingHouseCreate")
);
const WorkingHouseEdit = React.lazy(() =>
  import("./views/Sample/Planning/WorkingHour/WorkingHouseEdit")
);

const SmpPlanningDashboard = React.lazy(() =>
  import("./views/Sample/Planning/SmpPlanningBoard/PlanningDashboard")
);

const SmpPlanningDashboardView = React.lazy(() =>
  import("./views/Sample/Planning/SmpPlanningBoardView/SmpPlanningBoardView")
);
const TrimCardRecieve = React.lazy(() =>
  import("./views/Sample/Planning/TrimCardRecieve/TrimCardRecieve")
);
const TnaPatternList = React.lazy(() =>
  import("./views/Sample/TNA/TnaPatternList")
);
const TnaPatternRecheckList = React.lazy(() =>
  import("./views/Sample/TNA/TnaPatternRecheckList")
);
const TnaMarkerList = React.lazy(() =>
  import("./views/Sample/TNA/TnaMarkerList")
);
const TnaSampleList = React.lazy(() =>
  import("./views/Sample/TNA/TnaSampleList")
);
const TnaCreates = React.lazy(() => import("./views/Sample/TNA/TnaCreates"));

const TnaCreatesBulk = React.lazy(() =>
  import("./views/Sample/TNA/TnaCreatesBulk")
);
const SampleJobList = React.lazy(() =>
  import("./views/Sample/Planning/SampleJob/SampleJobList")
);
const SampleJobMPPendingList = React.lazy(() =>
  import("./views/Sample/Planning/SampleJob/SampleJobMPPendingList")
);
const SampleJobCreate = React.lazy(() =>
  import("./views/Sample/Planning/SampleJob/SampleJobCreate")
);
const SampleJobEdit = React.lazy(() =>
  import("./views/Sample/Planning/SampleJob/SampleJobEdit")
);

const SampleJobMPPendingEdit = React.lazy(() =>
  import("./views/Sample/Planning/SampleJob/SampleJobMPPendingEdit")
);
const TnaRoleList = React.lazy(() =>
  import("./views/Sample/TNA/TnaRole/TnaRoleList")
);
const TnaRoleCreate = React.lazy(() =>
  import("./views/Sample/TNA/TnaRole/TnaRoleCreate")
);
const TnaRoleEdit = React.lazy(() =>
  import("./views/Sample/TNA/TnaRole/TnaRoleEdit")
);

const BomList = React.lazy(() => import("./views/Sample/BOM/BomList"));
const BomCreate = React.lazy(() => import("./views/Sample/BOM/BomCreate"));
const BomEdit = React.lazy(() => import("./views/Sample/BOM/BomEdit"));
//Internal Movement Created by Homayun Start
const InternalMovementList = React.lazy(() =>
  import("./views/Sample/InternalMovement/InternalMovementList")
);
const InternalMovementCreate = React.lazy(() =>
  import("./views/Sample/InternalMovement/InternalMovementCreate")
);
const InternalMovementEdit = React.lazy(() =>
  import("./views/Sample/InternalMovement/InternalMovementEdit")
);

const SampleDisverse = React.lazy(() =>
  import("./views/PPC/SampleDisverse/SampleDisverseList")
);
const SampleDisverseEdit = React.lazy(() =>
  import("./views/PPC/SampleDisverse/SampleDisverseEdit")
);
//End
const MaterialStatus = React.lazy(() =>
  import("./views/PlanningBoard/MaterialStatus/MaterialStatus")
);
const MaterialAllocation = React.lazy(() =>
  import("./views/PlanningBoard/MaterialStatus/MaterialAllocation")
);

const BuyerWiseCapacityDeclare = React.lazy(() =>
  import("./views/CapacityPlanning/BuyerWiseCapacity/BuyerWiseCapacityDeclare")
);
const CapacityPlanningBoard = React.lazy(() =>
  import("./views/CapacityPlanning/CapacityPlanningBoard/CapacityPlanningBoard")
);
const SelectionJobCreate = React.lazy(() =>
  import("./views/SelectionPlan/SelectionJobCreate/SelectionJobCreate")
);
const SelectionJobEdit = React.lazy(() =>
  import("./views/SelectionPlan/SelectionJobCreate/SelectionJobEdit")
);
const SelectionJobList = React.lazy(() =>
  import("./views/SelectionPlan/SelectionJobCreate/SelectionJobList")
);
const SelectionPlanCreate = React.lazy(() =>
  import("./views/SelectionPlan/SelectionPlanCreate/SelectionPlanCreate")
);
const SelectionPlanningBoard = React.lazy(() =>
  import("./views/SelectionPlan/SelectionPlanningBoard/SelectionPlanningBoard")
);
const SelectionPlanRearrange = React.lazy(() =>
  import("./views/SelectionPlan/SelectionPlanRearrange/SelectionPlanRearrange")
);
const GrnAccessoriesIssueCreate = React.lazy(() =>
  import(
    "../src/views/Store/IssueProject/AccessoriesIssue/AccessoriesIssueCreate"
  )
);
const GrnAccessoriesIssueEdit = React.lazy(() =>
  import(
    "../src/views/Store/IssueProject/AccessoriesIssue/AccessoriesIssueEdit"
  )
);
const GrnAccessoriesIssueList = React.lazy(() =>
  import(
    "../src/views/Store/IssueProject/AccessoriesIssue/AccessoriesIssueList"
  )
);

const HoSampleBom = React.lazy(() =>
  import("./views/Sample/HoSampleBom/HoSampleBomCreate")
);
const HoSampleBomList = React.lazy(() =>
  import("./views/Sample/HoSampleBom/HoSampleBomList")
);
const HoSampleBomView = React.lazy(() =>
  import("./views/Sample/HoSampleBom/HoSampleBomView")
);
const HoSampleBomHistList = React.lazy(() =>
  import("./views/Sample/HoSampleBom/HoSampleBomHistList.jsx")
);

const HoSampleRequisitionUpdate = React.lazy(() =>
  import("./views/Sample/HoSampleBom/Ho_smp_requisition_update.jsx")
);
const HoSampleBomHistEdit = React.lazy(() =>
  import("./views/Sample/HoSampleBom/HoSampleBomHistEdit.jsx")
);

const BulkStockItemSearch = React.lazy(() =>
  import("./views/Sample/ItemSearch/BulkStockItemSearch.jsx")
);
const SampleCancel = React.lazy(() =>
  import("./views/Sample/SampleCancel/SampleCancel.js")
);
const SampleBulkDataCollectList = React.lazy(() =>
  import("./views/Sample/SampleBulkDataCollect/SampleBulkDataCollectList.js")
);
const SampleBulkDataToReqCreate = React.lazy(() =>
  import("./views/Sample/SampleBulkDataCollect/SampleBulkDataToReqCreate.js")
);
const SampleCancelPlanningApprove = React.lazy(() =>
  import("./views/Sample/SampleCancel/SampleCancelPlanningApprove.js")
);
const SampleCancelPPCApprove = React.lazy(() =>
  import("./views/Sample/SampleCancel/SampleCancelPPCApprove.js")
);
const SampleCancelToLeftoverList = React.lazy(() =>
  import("./views/Sample/SampleCancelToLeftover/SampleCancelToLeftoverList.js")
);
const SampleCancelToLeftoverCreate = React.lazy(() =>
  import(
    "./views/Sample/SampleCancelToLeftover/SampleCancelToLeftoverCreate.js"
  )
);
const SampleCancelToLeftoverEdit = React.lazy(() =>
  import("./views/Sample/SampleCancelToLeftover/SampleCancelToLeftoverEdit.js")
);
// ********************************************** Style Additional Info **********************************************

const UserPermissionForAdditionalInfo = React.lazy(() =>
  import(
    "./views/StyleAdditional/Setup/CreateUpdateUserPermissionForAdditionalInfo"
  )
);

const StyleVisualization = React.lazy(() =>
  import("./views/StyleAdditional/Visualization/StyleVisualization")
);

const DailyStyleVisualization = React.lazy(() =>
  import("./views/StyleAdditional/Visualization/DailyStyleVisualization")
);
const CuttingToSectionList = React.lazy(() =>
  import("./views/StyleAdditional/CuttingToSection/CuttingToSectionList")
);
const CreateCuttingToSection = React.lazy(() =>
  import("./views/StyleAdditional/CuttingToSection/CreateCuttingToSection")
);
const SendCuttingByScanList = React.lazy(() =>
  import("./views/StyleAdditional/SendCuttingByScan/SendCuttingByScanList")
);
const SendCuttingByScanCreate = React.lazy(() =>
  import("./views/StyleAdditional/SendCuttingByScan/SendCuttingByScanCreate")
);

const CutPartsReceiveList = React.lazy(() =>
  import("./views/StyleAdditional/CutPartsReceive/CutPartsReceiveList")
);
const CutPartsReceiveCreate = React.lazy(() =>
  import("./views/StyleAdditional/CutPartsReceive/CutPartsReceiveCreate")
);
const WeeklyLineVisualization = React.lazy(() =>
  import("./views/PlanningBoard/BuyerwiseWeeklyLine/WeeklyLineVisualization")
);
const MonthlyLineVisualization = React.lazy(() =>
  import("./views/PlanningBoard/BuyerwiseMonthlyLine/MonthlyLineVisualization")
);
const PlanningBoardOverall = React.lazy(() =>
  import("./views/PlanningBoard/PlanningBoardOverall/PlanningBoardOverall")
);
/******************************************************************/
/******************************************************************/
/***********************Store Const End****************************/
/************************ Capacity Plan   ******************************************/
const CompanyDefaultCapacity = React.lazy(() =>
  import("./views/PlanningBoard/CompanyDefaultCapacity/DefaultCapacity")
);
const DefaultCapacityEdit = React.lazy(() =>
  import("./views/PlanningBoard/CompanyDefaultCapacity/DefaultCapacityEdit")
);
const DefaultCapacityList = React.lazy(() =>
  import("./views/PlanningBoard/CompanyDefaultCapacity/DefaultCapacityList")
);
const KafkaLog = React.lazy(() =>
  import("./views/KafkaMonitoring/KafkaLog/KafkaLog")
);

const TraceabilityList = React.lazy(() =>
  import("./views/PPC/Traceability/TraceabilityList")
);
const TraceabilityEntry = React.lazy(() =>
  import("./views/PPC/Traceability/TraceabilityEntry")
);
const GrnWithBookingCreate = React.lazy(() =>
  import("../src/views/Store/GrnWithBooking/GrnWithBookingCreate")
);
const GrnWithBookingEdit = React.lazy(() =>
  import("../src/views/Store/GrnWithBooking/GrnWithBookingEdit")
);
const GrnWithBookingList = React.lazy(() =>
  import("../src/views/Store/GrnWithBooking/GrnWithBookingList")
);
const SmpDailyWashReport = React.lazy(() =>
  import("../src/reports/Sample/SmpDailyWashReport")
);
/******************************************************************/

// routes
const routes = [
  //{ path: '/', exact: true, name: "Home"  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: Dashboard,
    isPermission: "Dashboard",
  },
  {
    path: "/Error",
    name: "Error",
    component: Error,
    isPermission: "Error",
  },
  {
    path: "/security/usermanagement/user-list",
    exact: true,
    name: "Users List",
    component: UserList,
    isPermission: "UserList",
  },
  {
    path: "/security/usermanagement/create-user",
    exact: true,
    name: "Create User",
    component: CreateUser,
    isPermission: "CreateUser",
  },
  {
    path: "/security/usermanagement/edit-user/:Id",
    exact: true,
    name: "Edit User",
    component: EditUser,
    isPermission: "EditUser",
  },

  {
    path: "/security/menu/menu-list",
    exact: true,
    name: "MenuList",
    component: MenuList,
    isPermission: "MenuList",
  },
  {
    path: "/security/menu/create-menu",
    exact: true,
    name: "Create Menu",
    component: CreateMenu,
    isPermission: "CreateMenu",
  },
  {
    path: "/security/menu/edit-menu/:Id",
    exact: true,
    name: "Edit Menu",
    component: EditMenu,
    isPermission: "EditMenu",
  },

  {
    path: "/security/role/role-list",
    exact: true,
    name: "RoleList",
    component: RoleList,
    isPermission: "RoleList",
  },
  {
    path: "/security/role/create-role",
    exact: true,
    name: "Create Role",
    component: CreateRole,
    isPermission: "CreateRole",
  },
  {
    path: "/security/role/edit-role/:Id",
    exact: true,
    name: "Edit Role",
    component: EditRole,
    isPermission: "EditRole",
  },

  {
    path: "/security/usermenupermission/user-menupermission",
    exact: true,
    name: "User Menu Permission",
    component: UserMenuPermissionList,
    isPermission: "UserMenuPermissionList",
  },

  {
    path: "/setup/department/department-list",
    exact: true,
    name: "Department List",
    component: DepartmentList,
    isPermission: "DepartmentList",
  },
  {
    path: "/setup/department/create-department",
    exact: true,
    name: "Create Department",
    component: CreateDepartment,
    isPermission: "CreateDepartment",
  },
  {
    path: "/setup/department/edit-department/:Id",
    exact: true,
    name: "Edit Department",
    component: EditDepartment,
    isPermission: "EditDepartment",
  },

  //gmt type
  {
    path: "/setup/gmt-type/type-list",
    exact: true,
    name: "GMT Type List",
    component: GmtTypeList,
    isPermission: "GmtTypeList",
  },
  {
    path: "/setup/gmt-type/create-gmt-type",
    exact: true,
    name: "Create GMT Type",
    component: CreateGmtType,
    isPermission: "CreateGmtType",
  },
  {
    path: "/setup/gmt-type/edit-gmt-type/:Id",
    exact: true,
    name: "Edit GMT Type",
    component: EditGmtType,
    isPermission: "EditGmtType",
  },
  //gmt sub type
  {
    path: "/setup/gmt-sub-type/sub-type-list",
    exact: true,
    name: "GMT Sub Type List",
    component: GmtSubTypeList,
    isPermission: "GmtSubTypeList",
  },
  {
    path: "/setup/gmt-sub-type/create-gmt-sub-type",
    exact: true,
    name: "Create GMT Sub Type",
    component: CreateGmtSubType,
    isPermission: "CreateGmtSubType",
  },
  {
    path: "/setup/gmt-sub-type/edit-gmt-sub-type/:Id",
    exact: true,
    name: "Edit GMT Sub Type",
    component: EditGmtSubType,
    isPermission: "EditGmtSubType",
  },

  {
    path: "/setup/company/company-list",
    exact: true,
    name: "Company List",
    component: CompanyList,
    isPermission: "CompanyList",
  },
  {
    path: "/setup/company/create-company",
    exact: true,
    name: "Create Company",
    component: CreateCompany,
    isPermission: "CreateCompany",
  },
  {
    path: "/setup/company/edit-company/:Id",
    exact: true,
    name: "Edit Company",
    component: EditCompany,
    isPermission: "EditCompany",
  },

  {
    path: "/setup/unit/unit-list",
    exact: true,
    name: "Unit List",
    component: UnitList,
    isPermission: "UnitList",
  },
  {
    path: "/setup/unit/create-unit",
    exact: true,
    name: "Create Unit",
    component: CreateUnit,
    isPermission: "CreateUnit",
  },
  {
    path: "/setup/unit/edit-unit/:Id",
    exact: true,
    name: "Edit Unit",
    component: EditUnit,
    isPermission: "EditUnit",
  },

  {
    path: "/setup/floor/floor-list",
    exact: true,
    name: "Floor List",
    component: FloorList,
    isPermission: "FloorList",
  },
  {
    path: "/setup/floor/create-floor",
    exact: true,
    name: "Create Floor",
    component: CreateFloor,
    isPermission: "CreateFloor",
  },
  {
    path: "/setup/floor/edit-floor/:Id",
    exact: true,
    name: "Edit Floor",
    component: EditFloor,
    isPermission: "EditFloor",
  },

  {
    path: "/setup/line/line-list",
    exact: true,
    name: "Line List",
    component: LineList,
    isPermission: "LineList",
  },
  {
    path: "/setup/line/create-line",
    exact: true,
    name: "Create Line",
    component: CreateLine,
    isPermission: "CreateLine",
  },
  {
    path: "/setup/line/edit-line/:Id",
    exact: true,
    name: "Edit Line",
    component: EditLine,
    isPermission: "EditLine",
  },

  {
    path: "/setup/buyer/buyer-list",
    exact: true,
    name: "Buyer List",
    component: BuyerList,
    isPermission: "BuyerList",
  },
  {
    path: "/setup/buyer/create-buyer",
    exact: true,
    name: "Create Buyer",
    component: CreateBuyer,
    isPermission: "CreateBuyer",
  },
  {
    path: "/setup/buyer/edit-buyer/:Id",
    exact: true,
    name: "Edit Buyer",
    component: EditBuyer,
    isPermission: "EditBuyer",
  },
  {
    path: "/setup/buyer-wise-season-create",
    exact: true,
    name: "Buyer Wise Season Create",
    component: CreateBuyerWiseSeason,
    isPermission: "CreateBuyerWiseSeason",
  },
  {
    path: "/setup/buyer-wise-size-create",
    exact: true,
    name: "Buyer Wise Size Create",
    component: CreateBuyerWiseSize,
    isPermission: "CreateBuyerWiseSize",
  },
  {
    path: "/setup/size/size-list",
    exact: true,
    name: "Size List",
    component: SizeList,
    isPermission: "SizeList",
  },
  {
    path: "/setup/size/create-size",
    exact: true,
    name: "Create Size",
    component: CreateSize,
    isPermission: "CreateSize",
  },
  {
    path: "/setup/size/edit-size/:Id",
    exact: true,
    name: "Edit Size",
    component: EditSize,
    isPermission: "EditSize",
  },

  {
    path: "/setup/calender/create-calender",
    exact: true,
    name: "Create Calender",
    component: CreateCalender,
    isPermission: "CreateCalender",
  },

  {
    path: "/setup/productionmachine/productionmachine-list",
    exact: true,
    name: "Production Machine List",
    component: ProductionMachineList,
    isPermission: "ProductionMachineList",
  },
  {
    path: "/setup/productionmachine/create-productionmachine",
    exact: true,
    name: "Create Production Machine",
    component: CreateProductionMachine,
    isPermission: "CreateProductionMachine",
  },
  {
    path: "/setup/productionmachine/edit-productionmachine/:Id",
    exact: true,
    name: "Edit Production Machine",
    component: EditProductionMachine,
    isPermission: "EditProductionMachine",
  },

  {
    path: "/setup/bsoperation/bsoperation-list",
    exact: true,
    name: "Basic Operation List",
    component: BsOperationList,
    isPermission: "BsOperationList",
  },
  {
    path: "/setup/bsoperation/create-bsoperation",
    exact: true,
    name: "Create Operation",
    component: CreateBsOperation,
    isPermission: "CreateBsOperation",
  },
  {
    path: "/setup/bsoperation/edit-bsoperation/:Id",
    exact: true,
    name: "Edit Operation",
    component: EditBsOperation,
    isPermission: "EditBsOperation",
  },

  {
    path: "/setup/item/item-list",
    exact: true,
    name: "Item List",
    component: ItemList,
    isPermission: "ItemList",
  },
  {
    path: "/setup/item/create-item",
    exact: true,
    name: "Create Item",
    component: CreateItem,
    isPermission: "CreateItem",
  },
  {
    path: "/setup/item/edit-item/:Id",
    exact: true,
    name: "Edit Item",
    component: EditItem,
    isPermission: "EditItem",
  },
  {
    path: "/setup/section/section-list",
    exact: true,
    name: "Section List",
    component: SectionList,
    isPermission: "SectionList",
  },
  {
    path: "/setup/section/create-section",
    exact: true,
    name: "Create Section",
    component: CreateSection,
    isPermission: "CreateSection",
  },
  {
    path: "/setup/section/edit-section/:Id",
    exact: true,
    name: "Edit Section",
    component: EditSection,
    isPermission: "EditSection",
  },
  {
    path: "/setup/subsection/subsection-list",
    exact: true,
    name: "SubSection List",
    component: SubSectionList,
    isPermission: "SubSectionList",
  },
  {
    path: "/setup/subsection/create-subsection",
    exact: true,
    name: "Create SubSection",
    component: CreateSubSection,
    isPermission: "CreateSubSection",
  },
  {
    path: "/setup/subsection/edit-subsection/:Id",
    exact: true,
    name: "Edit SubSection",
    component: EditSubSection,
    isPermission: "EditSubSection",
  },

  {
    path: "/setup/template/create-template",
    exact: true,
    name: "Create Template",
    component: CreateTemplate,
    isPermission: "CreateTemplate",
  },
  {
    path: "/ie/stylebulletin/stylebulletin-list",
    exact: true,
    name: "StyleBulletin List",
    component: ProcessBulletinList,
    isPermission: "ProcessBulletinList",
  },
  {
    path: "/ie/stylebulletin/needle-entry-list",
    exact: true,
    name: "Needle Entry",
    component: NeedleEntryList,
    isPermission: "NeedleEntryList",
  },
  {
    path: "/ie/stylebulletin/needle-entry-edit/:Id",
    exact: true,
    name: "Edit Needle Entry",
    component: NeedleEntryEdit,
    isPermission: "NeedleEntryEdit",
  },
  {
    path: "/ie/stylebulletin/create-stylebulletin",
    exact: true,
    name: "Create StyleBulletin",
    component: CreateprocessBulletin,
    isPermission: "CreateprocessBulletin",
  },
  {
    path: "/ie/stylebulletinupload/bulletin-upload-video",
    exact: true,
    name: "Upload Video",
    component: BulletinUploadVideo,
    isPermission: "BulletinUploadVideo",
  },
  {
    path: "/ie/process-innovation-video/video-upload",
    exact: true,
    name: "Process Innovation Video",
    component: ProcessInnovationVideoUpload,
    isPermission: "ProcessInnovationVideoUpload",
  },
  {
    path: "/ie/layout-style-check/stylecheck",
    exact: true,
    name: "Layout Style Check",
    component: LayoutCheck,
    isPermission: "LayoutCheck",
  },
  {
    path: "/ie/sample-smv-list",
    exact: true,
    name: "Sample Smv",
    component: SampleSmvList,
    isPermission: "SampleSmvList",
  },
  {
    path: "/sample/sample-smv-edit/:Id",
    exact: true,
    name: "Sample Smv Edit",
    component: SampleSmvEdit,
    isPermission: "SampleSmvEdit",
  },
  {
    path: "/ie/stylebulletinupload/bulletin-upload-video-view",
    exact: true,
    name: "Upload Video View",
    component: BulletinUploadVideoView,
    isPermission: "BulletinUploadVideoView",
  },
  {
    path: "/ie/stylebulletin/video-view",
    exact: true,
    name: "Video View",
    component: BulletinVideoView,
    isPermission: "BulletinVideoView",
  },

  {
    path: "/ie/stylebulletin/edit-stylebulletin/:Id",
    exact: true,
    name: "Edit StyleBulletin",
    component: EditProcessBulletin,
    isPermission: "EditProcessBulletin",
  },
  {
    path: "/ie/stylebulletinapproval/stylebulletinapproval-list",
    exact: true,
    name: "StyleBulletin Approval List",
    component: ProcessBulletinApprovalList,
    isPermission: "ProcessBulletinApprovalList",
  },
  {
    path: "/ie/stylebulletinapproval/style-bulletin-unapproval-list",
    exact: true,
    name: "StyleBulletin Unapproval List",
    component: ProcessBulletinUnapprovalList,
    isPermission: "ProcessBulletinUnapprovalList",
  },
  {
    path: "/ie/stylebulletinapproval/view-stylebulletinapproval/:Id",
    exact: true,
    name: "StyleBulletin Approval View",
    component: ProcessBulletinApprovalView,
    isPermission: "ProcessBulletinApprovalView",
  },

  {
    path: "/ie/line-paper-layout/create-line-paper-layout",
    exact: true,
    name: "Create Line Paper Layout",
    component: CreateOperatorProcessTag,
    isPermission: "CreateOperatorProcessTag",
  },

  {
    path: "/ie/line-paper-layout/line-paper-layout-list",
    exact: true,
    name: "Line Paper Layout List",
    component: OperatorProcessTagList,
    isPermission: "OperatorProcessTagList",
  },
  {
    path: "/ie/stylemanagement/stylemanagement-list",
    exact: true,
    name: "Style",
    component: StyleManagementList,
    isPermission: "StyleManagementList",
  },
  {
    path: "/stylemanagement/ie-stylemanagement-list",
    exact: true,
    name: "Style",
    component: IeStyleManagementList,
    isPermission: "IeStyleManagementList",
  },
  {
    path: "/ie/stylemanagement/create-stylemanagement",
    exact: true,
    name: "Create Style Management",
    component: CreateStyleManagement,
    isPermission: "CreateStyleManagement",
  },
  {
    path: "/ie/stylemanagement/edit-stylemanagement/:Id",
    exact: true,
    name: "Edit Style Management",
    component: EditStyleManagement,
    isPermission: "EditStyleManagement",
  },

  {
    path: "/production/production-order/production-order-list",
    exact: true,
    name: "Production Order List",
    component: ProductionOrderList,
    isPermission: "ProductionOrderList",
  },
  {
    path: "/production/production-order/create-production-order",
    exact: true,
    name: "Create Production-Order",
    component: CreateProductionOrder,
    isPermission: "CreateProductionOrder",
  },
  {
    path: "/production/production-order/upload-production-order",
    exact: true,
    name: "Upload Production-Order",
    component: ProductionOrderUpload,
    isPermission: "ProductionOrderUpload",
  },

  {
    path: "/production/production-order/production_order_Check",
    exact: true,
    name: "Check Production-Order",
    component: ProductionOrderCheck,
    isPermission: "ProductionOrderCheck",
  },
  {
    path: "/production/production-order/edit-production-order/:Id",
    exact: true,
    name: "Edit Production Order",
    component: EditProductionOrder,
    isPermission: "EditProductionOrder",
  },
  {
    path: "/production/head-office/head-office-list",
    exact: true,
    name: "Head Office PO List",
    component: HeadOfficeList,
    isPermission: "HeadOfficeList",
  },
  {
    path: "/production/head-office/pending-po",
    exact: true,
    name: "Pending Po",
    component: PendingPoList,
    isPermission: "PendingPoList",
  },
  {
    path: "/production/managepo/masterpomgt",
    exact: true,
    name: "Extraction or Master or Forecast PO Management",
    component: CreateMasterPO,
    isPermission: "CreateMasterPO",
  },
  {
    path: "/setup/color/color-list",
    exact: true,
    name: "Color List",
    component: ColorList,
    isPermission: "ColorList",
  },
  {
    path: "/setup/color/create-color",
    exact: true,
    name: "Create Color",
    component: CreateColor,
    isPermission: "CreateColor",
  },
  {
    path: "/setup/color/edit-color/:Id",
    exact: true,
    name: "Edit Color",
    component: EditColor,
    isPermission: "EditColor",
  },
  {
    path: "/setup/season/season-list",
    exact: true,
    name: "Season List",
    component: SeasonList,
    isPermission: "SeasonList",
  },
  {
    path: "/setup/season/create-season",
    exact: true,
    name: "Create Season",
    component: CreateSeason,
    isPermission: "CreateSeason",
  },
  {
    path: "/setup/season/edit-season/:Id",
    exact: true,
    name: "Edit Season",
    component: EditSeason,
    isPermission: "EditSeason",
  },
  {
    path: "/setup/ordertype/ordertype-list",
    exact: true,
    name: "OrderType List",
    component: OrderTypeList,
    isPermission: "OrderTypeList",
  },
  {
    path: "/setup/ordertype/create-ordertype",
    exact: true,
    name: "Create OrderType",
    component: CreateOrderType,
    isPermission: "CreateOrderType",
  },
  {
    path: "/setup/ordertype/edit-ordertype/:Id",
    exact: true,
    name: "Edit OrderType",
    component: EditOrderType,
    isPermission: "EditOrderType",
  },
  {
    path: "/setup/currency/currency-list",
    exact: true,
    name: "Currency List",
    component: CurrencyList,
    isPermission: "CurrencyList",
  },
  {
    path: "/setup/currency/create-currency",
    exact: true,
    name: "Create Currency",
    component: CreateCurrency,
    isPermission: "CreateCurrency",
  },
  {
    path: "/setup/currency/edit-currency/:Id",
    exact: true,
    name: "Edit Currency",
    component: EditCurrency,
    isPermission: "EditCurrency",
  },

  {
    path: "/setup/paymentmethod/paymentmethod-list",
    exact: true,
    name: "PaymentMethod List",
    component: PaymentMethodList,
    isPermission: "PaymentMethodList",
  },
  {
    path: "/setup/paymentmethod/create-paymentmethod",
    exact: true,
    name: "Create PaymentMethod",
    component: CreatePaymentMethod,
    isPermission: "CreatePaymentMethod",
  },
  {
    path: "/setup/paymentmethod/edit-paymentmethod/:Id",
    exact: true,
    name: "Edit PaymentMethod",
    component: EditPaymentMethod,
    isPermission: "EditPaymentMethod",
  },
  {
    path: "/setup/destinationport/destinationport-list",
    exact: true,
    name: "DestinationPort List",
    component: DestinationPortList,
    isPermission: "DestinationPortList",
  },
  {
    path: "/setup/destinationport/create-destinationport",
    exact: true,
    name: "Create DestinationPort",
    component: CreateDestinationPort,
    isPermission: "CreateDestinationPort",
  },
  {
    path: "/setup/destinationport/edit-destinationport/:Id",
    exact: true,
    name: "Edit DestinationPort",
    component: EditDestinationPort,
    isPermission: "EditDestinationPort",
  },
  {
    path: "/setup/store/store-list",
    exact: true,
    name: "Store List",
    component: StoreList,
    isPermission: "StoreList",
  },
  {
    path: "/setup/store/create-store",
    exact: true,
    name: "Create Store",
    component: CreateStore,
    isPermission: "CreateStore",
  },
  {
    path: "/setup/store/edit-store/:Id",
    exact: true,
    name: "Edit Store",
    component: EditStore,
    isPermission: "EditStore",
  },
  {
    path: "/setup/shipmentmode/shipmentmode-list",
    exact: true,
    name: "ShipmentMode List",
    component: ShipmentModeList,
    isPermission: "ShipmentModeList",
  },
  {
    path: "/setup/shipmentmode/create-shipmentmode",
    exact: true,
    name: "Create ShipmentMode",
    component: CreateShipmentMode,
    isPermission: "CreateShipmentMode",
  },
  {
    path: "/setup/shipmentmode/edit-shipmentmode/:Id",
    exact: true,
    name: "Edit ShipmentMode",
    component: EditShipmentMode,
    isPermission: "EditShipmentMode",
  },
  {
    path: "/setup/deliveryport/deliveryport-list",
    exact: true,
    name: "DeliveryPort List",
    component: DeliveryPortList,
    isPermission: "DeliveryPortList",
  },
  {
    path: "/setup/deliveryport/create-deliveryport",
    exact: true,
    name: "Create DeliveryPort",
    component: CreateDeliveryPort,
    isPermission: "CreateDeliveryPort",
  },
  {
    path: "/setup/deliveryport/edit-deliveryport/:Id",
    exact: true,
    name: "Edit DeliveryPort",
    component: EditDeliveryPort,
    isPermission: "EditDeliveryPort",
  },
  {
    path: "/setup/loadingport/loadingport-list",
    exact: true,
    name: "Loading Port List",
    component: LoadingPortList,
    isPermission: "LoadingPortList",
  },
  {
    path: "/setup/loadingport/create-loadingport",
    exact: true,
    name: "Create LoadingPort",
    component: CreateLoadingPort,
    isPermission: "CreateLoadingPort",
  },
  {
    path: "/setup/sizegroup/size-group-list",
    exact: true,
    name: "Size Group List",
    component: SizeGroupList,
    isPermission: "SizeGroupList",
  },
  {
    path: "/setup/sizegroup/create-size-group",
    exact: true,
    name: "Create Size Group",
    component: CreateSizeGroup,
    isPermission: "CreateSizeGroup",
  },
  {
    path: "/setup/sizegroup/edit-edit-size-group/:Id",
    exact: true,
    name: "Edit Size Group",
    component: EditSizeGroup,
    isPermission: "EditSizeGroup",
  },
  {
    path: "/reports/pp/production_planning_summery",
    exact: true,
    name: "B.Wise Production Summary Report",
    component: BuyerwisepRroductionSummery,
    isPermission: "BuyerwisepRroductionSummery",
  },
  {
    path: "/setup/loadingport/edit-loadingport/:Id",
    exact: true,
    name: "Edit LoadingPort",
    component: EditLoadingPort,
    isPermission: "EditLoadingPort",
  },
  {
    path: "/reports/buyerreport/buyer-report",
    exact: true,
    name: "Paper Layout",
    component: BuyerReports,
    isPermission: "BuyerReports",
  },
  {
    path: "/setup/deliveryplace/deliveryplace-list",
    exact: true,
    name: "Delivery Place List",
    component: DeliveryPlaceList,
    isPermission: "DeliveryPlaceList",
  },
  {
    path: "/setup/deliveryplace/create-deliveryplace",
    exact: true,
    name: "Create Delivery Place",
    component: CreateDeliveryPlace,
    isPermission: "CreateDeliveryPlace",
  },
  {
    path: "/setup/deliveryplace/edit-deliveryplace/:Id",
    exact: true,
    name: "Edit Delivery Place",
    component: EditDeliveryPlace,
    isPermission: "EditDeliveryPlace",
  },
  {
    path: "/ie/paperlayout/create-paperlayout",
    exact: true,
    name: "Create Paper Layout",
    component: CreatePaperLayout,
    isPermission: "CreatePaperLayout",
  },
  {
    path: "/ie/paperlayout/create-master-paper-layout",
    exact: true,
    name: "Create Master Paper Layout",
    component: MasterPaperLayoutCreate,
    isPermission: "MasterPaperLayoutCreate",
  },
  {
    path: "/ie/paperlayout/master-paper-layout-list",
    exact: true,
    name: "Master Paper Layout",
    component: MasterPaperLayoutList,
    isPermission: "MasterPaperLayoutList",
  },
  {
    path: "/ie/paperlayout/paperlayout-list",
    exact: true,
    name: "PaperLayout List",
    component: PaperLayoutList,
    isPermission: "PaperLayoutList",
  },
  {
    path: "/ie/paperlayoutapproval/paperlayoutpending-list",
    exact: true,
    name: "PaperLayout Pending List",
    component: PaperLayoutPendingList,
    isPermission: "PaperLayoutPendingList",
  },

  {
    path: "/ie/paperlayoutapproval/paperlayout-unapproval-list",
    exact: true,
    name: "PaperLayout Unapproval List",
    component: PaperLayoutUnapproval,
    isPermission: "PaperLayoutUnapproval",
  },
  {
    path: "/ie/paperlayoutapproval/view-paperlayoutapproval/:Id",
    exact: true,
    name: "PaperLayout Approval View",
    component: PaperLayoutApprovalView,
    isPermission: "PaperLayoutApprovalView",
  },
  {
    path: "/ie/mergeProcess/mergeProcess-list",
    exact: true,
    name: "Merge Process",
    component: MergeProcessList,
    isPermission: "MergeProcessList",
  },
  {
    path: "/ie/mergeProcess/mergeProcess-create/:Id/:BulletinId",
    exact: true,
    name: "Merge Process Create",
    component: MergeProcessCreate,
    isPermission: "MergeProcessCreate",
  },
  {
    path: "/ie/mergeProcess/mergeProcess-edit/:Id/:BulletinId",
    exact: true,
    name: "Merge Process Edit",
    component: MergeProcessEdit,
    isPermission: "MergeProcessEdit",
  },
  {
    path: "/ie/rpwmethod/rpwmethod-add/:MergeId/:MasterId",
    exact: true,
    name: "Add RPW Method",
    component: RPWMethodAdd,
    isPermission: "RPWMethodAdd",
  },
  {
    path: "/ie/rpwmethod/rpwmethod-edit/:MergeId/:MasterId",
    exact: true,
    name: "Edit RPW Method",
    component: RPWMethodEdit,
    isPermission: "RPWMethodEdit",
  },
  {
    path: "/ie/rpwmethod/rpwmethod-list",
    exact: true,
    name: "RPW Method List",
    component: RPWMethodList,
    isPermission: "RPWMethodList",
  },
  {
    path: "/ie/rpwmethod/rpwmethodwsn-list",
    exact: true,
    name: "RPW Method-WSN List",
    component: RPWMethodWSNList,
    isPermission: "RPWMethodWSNList",
  },
  {
    path: "/ie/rpwmethod/rpwmethodwsn-create/:Id/:WsnMasterId",
    exact: true,
    name: "RPW Method-WSN Create",
    component: RPWMethodWSNCreate,
    isPermission: "RPWMethodWSNCreate",
  },
  {
    path: "/ie/rpwmethod/rpwmethodwsn-edit/:Id/:WsnMasterId",
    exact: true,
    name: "RPW Method-WSN Edit",
    component: RPWMethodWSNEdit,
    isPermission: "RPWMethodWSNEdit",
  },
  {
    path: "/setup/destinationcountry/destinationcountry-list",
    exact: true,
    name: "DestinationCountry List",
    component: DestinationcountryList,
    isPermission: "DestinationcountryList",
  },
  {
    path: "/setup/destinationcountry/create-destinationcountry",
    exact: true,
    name: "Create DestinationCountry",
    component: CreateDestinationCountry,
    isPermission: "CreateDestinationCountry",
  },
  {
    path: "/setup/destinationcountry/edit-destinationcountry/:Id",
    exact: true,
    name: "Edit DestinationCountry",
    component: EditDestinationCountry,
    isPermission: "EditDestinationCountry",
  },

  {
    path: "/setup/destinationplace/destinationplace-list",
    exact: true,
    name: "DestinationPlace List",
    component: DestinationPlaceList,
    isPermission: "DestinationPlaceList",
  },
  {
    path: "/setup/destinationplace/create-destinationplace",
    exact: true,
    name: "Create DestinationPlace",
    component: CreateDestinationPlace,
    isPermission: "CreateDestinationPlace",
  },
  {
    path: "/setup/destinationplace/edit-destinationplace/:Id",
    exact: true,
    name: "Edit DestinationPlace",
    component: EditDestinationPlace,
    isPermission: "EditDestinationPlace",
  },

  {
    path: "/setup/captypegroup/captypegroup-list",
    exact: true,
    name: "Cap Type Group List",
    component: CaptypeGroupList,
    isPermission: "CaptypeGroupList",
  },
  {
    path: "/setup/captypegroup/create-captypegroup",
    exact: true,
    name: "Create Cap Type Group",
    component: CreateCaptypeGroup,
    isPermission: "CreateCaptypeGroup",
  },
  {
    path: "/setup/captypegroup/edit-captypegroup/:Id",
    exact: true,
    name: "Edit Cap Type Group",
    component: EditCaptypeGroup,
    isPermission: "EditCaptypeGroup",
  },

  {
    path: "/setup/shippingstatus/shippingstatus-list",
    exact: true,
    name: "Shipping Status List",
    component: ShippingStatusList,
    isPermission: "ShippingStatusList",
  },
  {
    path: "/setup/shippingstatus/create-shippingstatus",
    exact: true,
    name: "Create Shipping Status",
    component: CreateShippingStatus,
    isPermission: "CreateShippingStatus",
  },
  {
    path: "/setup/shippingstatus/edit-shippingstatus/:Id",
    exact: true,
    name: "Edit Shipping Status",
    component: EditShippingStatus,
    isPermission: "EditShippingStatus",
  },
  {
    path: "/setup/FloorWiseLine/create-floorwiseline",
    exact: true,
    name: "Create Floor Wise Line",
    component: CreateFloorWiseLine,
    isPermission: "CreateFloorWiseLine",
  },

  {
    path: "/setup/BuyerWiseCompany/create-buyerwisecompany",
    exact: true,
    name: "Create Buyer Wise Company",
    component: CreateUpdateListBuyerWiseCompany,
    isPermission: "CreateFloorWiseLine",
  },

  {
    path: "/IE/StyleNotBulletinYet/Style-NotBulletinYetList",
    exact: true,
    name: "Style Not Bulletin Yet",
    component: StyleNotBulletinYetManagement,
    isPermission: "CreateFloorWiseLine",
  },
  {
    path: "/IE/LinePaperLayoutApproval/line-paper-layout-approval-list",
    exact: true,
    name: "Line Paper Layout Approval",
    component: LinePaperLayoutPandingList,
    isPermission: "LinePaperLayoutPandingList",
  },
  {
    path: "/IE/LinePaperLayoutApproval/line-paper-layout-unapproval-list",
    exact: true,
    name: "Line Paper Layout Unapproval",
    component: LinePaperLayoutUnapproveList,
    isPermission: "LinePaperLayoutUnapproveList",
  },

  {
    path: "/IE/LinePaperLayoutApproval/line-paper-layout-view/:Id",
    exact: true,
    name: "Line Paper Layout View",
    component: LinePaperLayoutView,
    isPermission: "LinePaperLayoutView",
  },
  {
    path: "/Productionlanning/weeklyprojectionentry",
    exact: true,
    name: "Weekly Projection Entry",
    component: WeeklyProjectionEntry,
    isPermission: "WeeklyProjectionEntry",
  },
  {
    path: "/Productionlanning/monthlyprojectionEntry",
    exact: true,
    name: "Monthly Projection Entry",
    component: MonthlyProjectionEntry,
    isPermission: "MonthlyProjectionEntry",
  },
  {
    path: "/Productionlanning/monthlyprojection-download",
    exact: true,
    name: "Monthly Projection Download",
    component: MonthlyProjectionDownload,
    isPermission: "MonthlyProjectionDownload",
  },
  {
    path: "/Productionlanning/forecast-fake-po-generate",
    exact: true,
    name: "Forecast Fake Po Generate",
    component: ForecastFakePoGenerate,
    isPermission: "ForecastFakePoGenerate",
  },
  {
    path: "/Productionlanning/monthlyprojectionviewentry",
    exact: true,
    name: "Monthly Projection View",
    component: MonthlyProjectionViewEntry,
    isPermission: "MonthlyProjectionViewEntry",
  },
  {
    path: "/reports/ie/paperlayout-report/:Id",
    exact: true,
    name: "Paper Layout Report",
    component: PaperlayoutReport,
    isPermission: "PaperlayoutReport",
  },
  {
    path: "/reports/ie/paperlayout-report-visual",
    exact: true,
    name: "Paper Layout Report Visual",
    component: PaperlayoutReportVisual,
    isPermission: "PaperlayoutReportVisual",
  },
  {
    path: "/Productionlanning/ProductionPlanningInitial",
    exact: true,
    name: "Production Planning Initial",
    component: ProductionPlanningInitial,
    isPermission: "ProductionPlanningInitial",
  },
  {
    path: "/reports/pp/order_summary",
    exact: true,
    name: "Order Summary Report",
    component: BuyerSeasonWiseTotalOrder,
    isPermission: "BuyerSeasonWiseTotalOrder",
  },
  {
    path: "/reports/IE/BuyerWiseStyleSMV",
    exact: true,
    name: "Buyer Wise Style SMV",
    component: BuyerWiseStyleSMV,
    isPermission: "BuyerWiseStyleSMV",
  },
  {
    path: "/PPC/WH-line-summary-report",
    exact: true,
    name: "WH Line Summary",
    component: WHLineSummary,
    isPermission: "WHLineSummary",
  },
  {
    path: "/PPC/hwip_balance-report",
    exact: true,
    name: "HWIP Balance",
    component: HWIPBalance,
    isPermission: "HWIPBalance",
  },
  {
    path: "/Finishing/model-wise-stock",
    exact: true,
    name: "Model Wise Stock",
    component: ModelWiseStock,
    isPermission: "ModelWiseStock",
  },
  {
    path: "/reports/planning/OrderSum",
    exact: true,
    name: "OrderSum",
    component: OrderSum,
    isPermission: "OrderSum",
  },
  {
    path: "/reports/Planning/OTR",
    exact: true,
    name: "Order Tracking Report (OTR)",
    component: OTR,
    isPermission: "OTR",
  },
  {
    path: "/reports/Planning/Style-Visualization-Report",
    exact: true,
    name: "Style Visualization Report",
    component: StyleVisualizationReport,
    isPermission: "StyleVisualizationReport",
  },
  {
    path: "/reports/Planning/Capacity-Vs-Loading-Reports",
    exact: true,
    name: "Capacity Vs Loading Reports",
    component: CapacityVsLoadingReports,
    isPermission: "CapacityVsLoadingReports",
  },
  {
    path: "/reports/Planning/Prod-Summary",
    exact: true,
    name: "Prod Summary",
    component: ProdSummary,
    isPermission: "ProdSummary",
  },
  {
    path: "/reports/planning/StyleWiseAddiInfo",
    exact: true,
    name: "Style Wise Addi Info",
    component: StyleWiseAddiInfo,
    isPermission: "StyleWiseAddiInfo",
  },
  {
    path: "/reports/planning/BookingETD",
    exact: true,
    name: "Booking ETD",
    component: BookingETD,
    isPermission: "BookingETD",
  }, //R
  {
    path: "/reports/planning/BuyerWiseMLineAllocation",
    exact: true,
    name: "Buyer Wise Monthly Line Allocation",
    component: BuyerWiseMLineAllocation,
    isPermission: "BuyerWiseMLineAllocation",
  }, //R
  {
    path: "/reports/planning/SelectionJobReport",
    exact: true,
    name: "Selection Job",
    component: SelectionJobReport,
    isPermission: "SelectionJobReport",
  },
  {
    path: "/reports/Consumption/ThreadConsumption",
    exact: true,
    name: "Thread Consumption",
    component: ThreadConsumption,
    isPermission: "ThreadConsumption",
  }, //R
  {
    path: "/reports/Consumption/HOThreadConsumption",
    exact: true,
    name: "HO Thread Consumption",
    component: HOThreadConsumption,
    isPermission: "HOThreadConsumption",
  }, //R
  {
    path: "/reports/Consumption/consumption-visibility",
    exact: true,
    name: "Consumption Visibility",
    component: ConsumptionVisibility,
    isPermission: "ConsumptionVisibility",
  },
  {
    path: "/merchandising/Style-Wise-Material",
    exact: true,
    name: "Style Wise Material",
    component: StyleWiseMaterial,
    isPermission: "StyleWiseMaterial",
  },
  {
    path: "/merchandising/Style-Wise-Material2",
    exact: true,
    name: "Style Wise Material 2",
    component: StyleWiseMaterial2,
    isPermission: "StyleWiseMaterial2",
  },
  {
    path: "/consumption/thread-consumption-approval-list",
    exact: true,
    name: "Thread Consumption Approval",
    component: ThreadConsumptionApprovalList,
    isPermission: "ThreadConsumptionApprovalList",
  },
  {
    path: "/consumption/thread-consumption-approval-view/:Id/:Status/:Hoversion/:Fcversion",
    exact: true,
    name: "Thread Consumption View",
    component: HoThreadConsumptionView,
    isPermission: "HoThreadConsumptionView",
  },
  {
    path: "/consumption/ho-thread-consumption-version/:Id/:Hoversion/:Fcversion",
    exact: true,
    name: "Thread Consumption Version",
    component: HoThreadConsumptionVersion,
    isPermission: "HoThreadConsumptionVersion",
  },

  //#endregion

  {
    path: "/reports/pp/production_order_status",
    exact: true,
    name: "Production Order Status",
    component: BuyerWiseOrderStatus,
    isPermission: "BuyerWiseOrderStatus",
  },
  {
    path: "/reports/pp/production_order_track_ho",
    exact: true,
    name: "Buyer Wise Production Report",
    component: ProductionOrderTrackHO,
    isPermission: "ProductionOrderTrackHO",
  },
  {
    path: "/reports/pp/production_summary",
    exact: true,
    name: "Buyer Wise Production Summary",
    component: BuyerWiseProductionSummary,
    isPermission: "BuyerWiseProductionSummary",
  },
  {
    path: "/reports/pp/buyer_season_order_summary",
    exact: true,
    name: "Buyer and Season Wise Order Summary",
    component: BuyerSeasonWiseOrderSummary,
    isPermission: "BuyerSeasonWiseOrderSummary",
  },
  {
    path: "/reports/IE/LinePaperLayout",
    exact: true,
    name: "Line Paper Layout",
    component: LinePaperLayoutReport,
    isPermission: "LinePaperLayoutReport",
  },
  {
    path: "/reports/IE/video-not-uploaded-yet",
    exact: true,
    name: "Video Uploaded Report",
    component: VideoNotUpdatedYet,
    isPermission: "VideoNotUpdatedYet",
  },
  {
    path: "/reports/IE/process-video-summary",
    exact: true,
    name: "Process Video Summary",
    component: ProcessVideoSummary,
    isPermission: "ProcessVideoSummary",
  },
  {
    path: "/reports/IE/LineMachineFlowChart",
    exact: true,
    name: "Line Machine Flow Chart",
    component: LineMachineFlowChart,
    isPermission: "LineMachineFlowChart",
  },
  {
    path: "/reports/IE/FloorWiseMachineFind",
    exact: true,
    name: "Floor Wise Machine Find",
    component: FloorWiseMachineFind,
    isPermission: "FloorWiseMachineFind",
  },
  {
    path: "/reports/IE/style-wise-season-find",
    exact: true,
    name: "Style Wise Season Find",
    component: StyleWiseSeasonFind,
    isPermission: "StyleWiseSeasonFind",
  },
  {
    path: "/reports/IE/running-style-found",
    exact: true,
    name: "Running Style Found",
    component: RunningStyleFound,
    isPermission: "RunningStyleFound",
  },
  {
    path: "/Productionlanning/PricePerMinute",
    exact: true,
    name: "Price Per Minute",
    component: PricePerMinute,
    isPermission: "PricePerMinute",
  },
  {
    path: "/Productionlanning/BWiseFOBCMEntry",
    exact: true,
    name: "Buyer Wise FOB & CM Entry",
    component: BWiseFOBCMEntry,
    isPermission: "BWiseFOBCMEntry",
  },
  {
    path: "/Productionlanning/BWiseFOBCMEntryList",
    exact: true,
    name: "Buyer Wise FOB & CM Entry List",
    component: BWiseFOBCMEntryList,
    isPermission: "BWiseFOBCMEntryList",
  },
  {
    path: "/Productionlanning/BWiseFOBCMEntryUpdate/:Id",
    exact: true,
    name: "Buyer Wise FOB & CM Entry Update",
    component: BWiseFOBCMEntryUpdate,
    isPermission: "BWiseFOBCMEntryUpdate",
  },
  {
    path: "/reports/ie/WeeklyShipmentSchedule",
    exact: true,
    name: "Weekly Shipment Schedule",
    component: WeeklyShipmentScheduleReport,
    isPermission: "WeeklyShipmentScheduleReport",
  },
  {
    path: "/reports/production/PrintingSummary",
    exact: true,
    name: "Printing Summary",
    component: PrintingSummary,
    isPermission: "PrintingSummary",
  },

  {
    path: "/ie/linepaper/edit-line-paperlayout/:Id",
    exact: true,
    name: "Edit Linepaperlayout",
    component: EditOperatorProcessTag,
    isPermission: "EditOperatorProcessTag",
  },

  {
    path: "/reports/ie/WeeklyProjectionSummery",
    exact: true,
    name: "Weekly Projection Summary",
    component: WeeklyProjectionSummary,
    isPermission: "WeeklyProjectionSummary",
  },

  {
    path: "/reports/production/FactoryWiseProjectionSummary",
    exact: true,
    name: "Factorywise Projection Summary",
    component: FactoryWiseProjectionSummary,
    isPermission: "FactoryWiseProjectionSummary",
  },

  {
    path: "/Productionlanning/CompanyWiseLineCapacity",
    exact: true,
    name: "Company Wise Line Capacity",
    component: CompanyWiseLineCapacity,
    isPermission: "CompanyWiseLineCapacity",
  },
  {
    path: "/CuttingRoomManagement/CuttingFabricsRequisitionList",
    exact: true,
    name: "Cutting Fabrics Requisition",
    component: CuttingFebricsRequisitionList,
    isPermission: "CuttingFebricsRequisitionList",
  },
  {
    path: "/CuttingRoomManagement/CuttingFabricsRequisitionCreate",
    exact: true,
    name: "Cutting Fabrics Requisition Create",
    component: CuttingFebricsRequisitionCreate,
    isPermission: "CuttingFebricsRequisitionCreate",
  },

  {
    path: "/LaywiseCutting/LaywiseCuttingCreate",
    exact: true,
    name: "Laywise Cutting Create",
    component: LaywiseCuttingCreate,
    isPermission: "LaywiseCuttingCreate",
  },
  {
    path: "/LaywiseCutting/LaywiseCuttingEdit/:Id",
    exact: true,
    name: "Laywise Cutting Details Input",
    component: LaywiseCuttingEdit,
    isPermission: "LaywiseCuttingEdit",
  },
  {
    path: "/LaywiseCutting/LaywiseCuttingList",
    exact: true,
    name: "Laywise Cutting List",
    component: LaywiseCuttingList,
    isPermission: "LaywiseCuttingList",
  },
  {
    path: "/cutting-reqular-fabric-return-create",
    exact: true,
    name: "Fabric Return Create",
    component: ReqularFabricReturnCreate,
    isPermission: "ReqularFabricReturnCreate",
  },
  {
    path: "/cutting-reqular-fabric-return-edit/:Id",
    exact: true,
    name: "Fabric Return Edit",
    component: ReqularFabricReturnEdit,
    isPermission: "ReqularFabricReturnEdit",
  },
  {
    path: "/cutting-reqular-fabric-return-list",
    exact: true,
    name: "Fabric Return List",
    component: ReqularFabricReturnList,
    isPermission: "ReqularFabricReturnList",
  },
  {
    path: "/cutting-reqular-fabric-return-app-list",
    exact: true,
    name: "Fabric Return Approve List",
    component: ReqularFabricReturnAppList,
    isPermission: "ReqularFabricReturnAppList",
  },
  {
    path: "/cutting-reqular-fabric-rtn-app-view/:Id",
    exact: true,
    name: "Fabric Return Approve",
    component: ReqularFabricReturnAppView,
    isPermission: "ReqularFabricReturnAppView",
  },
  {
    path: "/cutting-stock-style-closing-create",
    exact: true,
    name: "Cutting Style Closing Create",
    component: StyleClosingCreate,
    isPermission: "StyleClosingCreate",
  },
  {
    path: "/cutting-stock-style-closing-list",
    exact: true,
    name: "Cutting Style Closing List",
    component: StyleClosingList,
    isPermission: "StyleClosingList",
  },
  {
    path: "/cutting-stock-style-closing-edit/:Id",
    exact: true,
    name: "Cutting Style Closing Edit",
    component: StyleClosingEdit,
    isPermission: "StyleClosingEdit",
  },
  {
    path: "/cutting-stock-style-closing-app/:Id/:AppType",
    exact: true,
    name: "Cutting Style Closing Approve",
    component: StyleClosingViewWithApp,
    isPermission: "StyleClosingViewWithApp",
  },
  {
    path: "/cutting-stock-style-closing-approve",
    exact: true,
    name: "Cutting Style Closing Approve Ppc List",
    component: StyleClosingAppList,
    isPermission: "StyleClosingAppList",
  },
  {
    path: "/cutting-stock-style-closing-app-str",
    exact: true,
    name: "Cutting Style Closing Approve Store List",
    component: StyleClosingAppStrList,
    isPermission: "StyleClosingAppStrList",
  },
  {
    path: "/CuttingRoomManagement/CuttingFebricsRequisitionUpdate/:Id",
    exact: true,
    name: "Cutting Fabrics Requisition Update",
    component: CuttingFebricsRequisitionUpdate,
    isPermission: "CuttingFebricsRequisitionUpdate",
  },
  {
    path: "/CuttingRoomManagement/CuttingFebricsRequisitionApprovalList",
    exact: true,
    name: "Cutting Fabrics Requisition Approval",
    component: CuttingFebricsRequisitionApprovalList,
    isPermission: "CuttingFebricsRequisitionApprovalList",
  },
  {
    path: "/planning-board/PlanningUnitCreate",
    exact: true,
    name: "Planning Unit Create",
    component: PlanningUnitCreate,
    isPermission: "PlanningUnitCreate",
  },
  {
    path: "/planning-board/PlanningUnitEdit/:Id",
    exact: true,
    name: "Planning Unit Edit",
    component: PlanningUnitEdit,
    isPermission: "PlanningUnitEdit",
  },
  {
    path: "/planning-board/PlanningUnitList",
    exact: true,
    name: "Planning Unit List",
    component: PlanningUnitList,
    isPermission: "PlanningUnitList",
  },
  {
    path: "/cutting-quiling-req-list",
    exact: true,
    name: "Cutting Quilting Requisition List",
    component: CuttingQultingReqList,
    isPermission: "CuttingQultingReqList",
  },
  {
    path: "/cutting-quiling-req-create",
    exact: true,
    name: "Cutting Quilting Requisition Create",
    component: CuttingQultingReqCreate,
    isPermission: "CuttingQultingReqCreate",
  },
  {
    path: "/cutting-quiling-req-edit/:Id",
    exact: true,
    name: "Cutting Quilting Requisition Edit",
    component: CuttingQultingReqEdit,
    isPermission: "CuttingQultingReqEdit",
  },
  {
    path: "/planning-board/Planningdashboard",
    exact: true,
    name: "Planning Board",
    component: PlanningDashboard,
    isPermission: "PlanningDashboard",
  },
  {
    path: "/CuttingStore/CuttingFebricsIssueCreate",
    exact: true,
    name: "Cutting Febrics Issue Create",
    component: CuttingFebricsIssueCreate,
    isPermission: "CuttingFebricsIssueCreate",
  },
  {
    path: "/CuttingStore/CuttingFebricsIssueList",
    exact: true,
    name: "Cutting Febrics Issue List",
    component: CuttingFebricsIssueList,
    isPermission: "CuttingFebricsIssueList",
  },
  {
    path: "/CuttingStore/CuttingFebricsIssueUpdate/:Id",
    exact: true,
    name: "Cutting Febrics Issue Update",
    component: CuttingFebricsIssueUpdate,
    isPermission: "CuttingFebricsIssueUpdate",
  },
  {
    path: "/planning/create-job",
    exact: true,
    name: "Create Job",
    component: CreatePlanJob,
    isPermission: "CreatePlanJob",
  },
  {
    path: "/planning/edit-job/:Id",
    exact: true,
    name: "Edit Job",
    component: EditPlanJob,
    isPermission: "EditPlanJob",
  },
  {
    path: "/planning/job-list",
    exact: true,
    name: "Job List",
    component: PlanJobList,
    isPermission: "PlanJobList",
  },
  {
    path: "/planning/create-learning-curve",
    exact: true,
    name: "Create Learning Curve",
    component: LearningCurveCreate,
    isPermission: "LearningCurveCreate",
  },
  {
    path: "/planning/edit-learning-curve/:Id",
    exact: true,
    name: "Edit Learning Curve",
    component: LearningCurveEdit,
    isPermission: "LearningCurveEdit",
  },
  {
    path: "/planning/learning-curve-list",
    exact: true,
    name: "Learning Curve List",
    component: LearningCurveList,
    isPermission: "LearningCurveList",
  },

  {
    path: "/planning/create-sewing-entry",
    exact: true,
    name: "Create Sewing Line Entry",
    component: CreateSewingLineEntry,
    isPermission: "CreateSewingLineEntry",
  },
  {
    path: "/planning/edit-sewing-entry/:Id",
    exact: true,
    name: "Edit Sewing Entry",
    component: EditSewingLineEntry,
    isPermission: "EditSewingLineEntry",
  },
  {
    path: "/planning/sewing-entry-list",
    exact: true,
    name: "Sewing Input",
    component: SewingLineList,
    isPermission: "SewingLineList",
  },

  {
    path: "/sewing/revise-sewing-entry",
    exact: true,
    name: "Create Revise Sewing Line Entry",
    component: SwingInputReviseEntry,
    isPermission: "SwingInputReviseEntry",
  },
  {
    path: "/sewing/edit-revise-sewing-entry/:Id",
    exact: true,
    name: "Edit Revise Sewing Entry",
    component: SwingInputReviseEdit,
    isPermission: "SwingInputReviseEdit",
  },
  {
    path: "/sewing/revise-sewing-entry-list",
    exact: true,
    name: "Revise Sewing Input",
    component: SwingInputReviseList,
    isPermission: "SwingInputReviseList",
  },

  {
    path: "/sewing/approve-revise-sewing",
    exact: true,
    name: "Approve Revise Sewing",
    component: ApproveRevisedSewingInputCreate,
    isPermission: "ApproveRevisedSewingInputCreate",
  },
  {
    path: "/sewing/view-revise-sewing/:Id",
    exact: true,
    name: "View Revise Sewing",
    component: ApproveRevisedSewingInputEdit,
    isPermission: "ApproveRevisedSewingInputEdit",
  },
  {
    path: "/sewing/revise-sewing-list",
    exact: true,
    name: "Revise Sewing List",
    component: ApproveRevisedSewingInputList,
    isPermission: "ApproveRevisedSewingInputList",
  },

  {
    path: "/sewing/sewing-edit",
    exact: true,
    name: "edit Sewing Line",
    component: SewingLineEntry,
    isPermission: "SewingLineEntry",
  },
  {
    path: "/sewing/edit-sewing-entry/:Id",
    exact: true,
    name: "Edit Sewing Entry",
    component: SewingLineEdit,
    isPermission: "SewingLineEdit",
  },
  {
    path: "/sewing/edit-sewing",
    exact: true,
    name: "Sewing list",
    component: SewingLine,
    isPermission: "SewingLine",
  },
  {
    path: "/ppc/production-output-entry",
    exact: true,
    name: "Production Output Entry",
    component: CreateSwingpRroductionOutputEntry,
    isPermission: "CreateSwingpRroductionOutputEntry",
  },
  {
    path: "/ppc/edit-production-output/:Id",
    exact: true,
    name: "Edit Production Output",
    component: EditSwingpRroductionOutputEntry,
    isPermission: "EditSwingpRroductionOutputEntry",
  },
  {
    path: "/ppc/production-output-list",
    exact: true,
    name: "Production Output Entry",
    component: SwingpRroductionOutputEntryList,
    isPermission: "SwingpRroductionOutputEntryList",
  },
  {
    path: "/ppc/production-hwip-approval",
    exact: true,
    name: "Production Hwip Approval",
    component: HwipApproval,
    isPermission: "HwipApproval",
  },
  {
    path: "/ppc/closing-&-stock-balance-declaration-entry",
    exact: true,
    name: "Closing & Stock Balance Declaration Entry",
    component: CreateClosingAndStockBalanceDeclaration,
    isPermission: "CreateClosingAndStockBalanceDeclaration",
  },
  {
    path: "/ppc/closing-&-stock-balance-declaration-list",
    exact: true,
    name: "Closing & Stock Balance Declaration",
    component: ClosingAndStockBalanceDeclarationList,
    isPermission: "ClosingAndStockBalanceDeclarationList",
  },
  {
    path: "/ppc/kill-to-leftover",
    exact: true,
    name: "Kill To LeftOver",
    component: KillToLeftOver,
    isPermission: "KillToLeftOver",
  },
  {
    path: "/ppc/leftover-transfered-list",
    exact: true,
    name: "LeftOver Transfered List",
    component: TransferedList,
    isPermission: "TransferedList",
  },
  {
    path: "/ppc/create-leftover-second-goods-declaration",
    exact: true,
    name: "Create Leftover & Second Goods Declaration",
    component: CreateLeftoverSecondGoodsDeclaration,
    isPermission: "CreateLeftoverSecondGoodsDeclaration",
  },
  {
    path: "/ppc/edit-leftover-second-goods-declaration/:Id",
    exact: true,
    name: "Edit Leftover & Second Goods Declaration",
    component: EditLeftoverSecondGoodsDeclaration,
    isPermission: "EditLeftoverSecondGoodsDeclaration",
  },
  {
    path: "/ppc/view-leftover-second-goods-declaration/:Id",
    exact: true,
    name: "View Leftover & Second Goods Declaration",
    component: ViewLeftoverSecondGoodsDeclaration,
    isPermission: "ViewLeftoverSecondGoodsDeclaration",
  },
  {
    path: "/ppc/leftover-second-goods-declaration-list",
    exact: true,
    name: "Leftover & Second Goods Declaration",
    component: LeftoverSecondGoodsDeclarationList,
    isPermission: "LeftoverSecondGoodsDeclarationList",
  },

  {
    path: "/ppc/create-second-goods-to-leftover",
    exact: true,
    name: "Create Second Goods To Leftover",
    component: CreateSecondGoodsToLeftover,
    isPermission: "CreateSecondGoodsToLeftover",
  },
  {
    path: "/ppc/edit-second-goods-to-leftover/:Id",
    exact: true,
    name: "Edit Second Goods To Leftover",
    component: EditSecondGoodsToLeftover,
    isPermission: "EditSecondGoodsToLeftover",
  },
  {
    path: "/ppc/second-goods-to-leftover-list",
    exact: true,
    name: "Second Goods To Leftover",
    component: SecondGoodsToLeftoverList,
    isPermission: "SecondGoodsToLeftoverList",
  },
  {
    path: "/ppc/stock-to-sample-approval",
    exact: true,
    name: "Stock To Sample Approval",
    component: StockToSampleApproval,
    isPermission: "StockToSampleApproval",
  },
  {
    path: "/ppc/second-goods-to-po-convert-list",
    exact: true,
    name: "Second Goods To Po Convert",
    component: SecondGoodsToPoConvertList,
    isPermission: "SecondGoodsToPoConvertList",
  },
  {
    path: "/ppc/create-second-goods-to-po-convert",
    exact: true,
    name: "Create Second Goods To Po Convert",
    component: CreateSecondGoodsToPoConvert,
    isPermission: "CreateSecondGoodsToPoConvert",
  },
  {
    path: "/ppc/leftover-opening-stock-list",
    exact: true,
    name: "Leftover Opening Stock",
    component: LeftoverOpeningStockList,
    isPermission: "LeftoverOpeningStockList",
  },
  {
    path: "/ppc/create-leftover-to-gift-sample-declaration",
    exact: true,
    name: "Create Leftover To Gift Sample Declaration",
    component: CreateLeftoverToGiftSampleDeclaration,
    isPermission: "CreateLeftoverToGiftSampleDeclaration",
  },
  {
    path: "/ppc/edit-leftover-to-gift-sample-declaration/:gatePassId",
    exact: true,
    name: "Edit Leftover To Gift Sample Declaration",
    component: EditLeftoverToGiftSampleDeclaration,
    isPermission: "EditLeftoverToGiftSampleDeclaration",
  },
  {
    path: "/ppc/leftover-to-gift-sample-declaration-list",
    exact: true,
    name: "Leftover To Gift Sample Declaration",
    component: LeftoverToGiftSampleDeclarationList,
    isPermission: "LeftoverToGiftSampleDeclarationList",
  },
  {
    path: "/ppc/create-leftover-to-finishing-transfer",
    exact: true,
    name: "Leftover To Finishing Transfer Create",
    component: LeftoverToFinishingTransferCreate,
    isPermission: "LeftoverToFinishingTransferCreate",
  },
  {
    path: "/ppc/list-leftover-to-finishing-transfer",
    exact: true,
    name: "Leftover To Finishing Transfer List",
    component: LeftoverToFinishingTransferList,
    isPermission: "LeftoverToFinishingTransferList",
  },
  {
    path: "/ppc/leftover-opening-data",
    exact: true,
    name: "Leftover Opening Data",
    component: LeftoverOpeningData,
    isPermission: "LeftoverOpeningData",
  },
  {
    path: "/ppc/leftover-gift-sample-gatepass-list",
    exact: true,
    name: "Gift Sample GatePass",
    component: LeftoverGatePassList,
    isPermission: "LeftoverGatePassList",
  },
  {
    path: "/central-gate-management/gatepass",
    exact: true,
    name: "Gate Pass",
    component: CentranGatepassManagement,
    isPermission: "CentranGatepassManagement",
  },
  {
    path: "/central-gate-management/gatepass-view",
    exact: true,
    name: "Gate Pass View",
    component: CentranGatepassManagementView,
    isPermission: "CentranGatepassManagementView",
  },
  {
    path: "/central-gate-management-returnable",
    exact: true,
    name: "Gate Pass Returnable List",
    component: LeftoverGatePassListReturnable,
    isPermission: "LeftoverGatePassListReturnable",
  },
  {
    path: "/central-gate-pass-return-list",
    exact: true,
    name: "Gate Pass Return List",
    component: GatePassReturnList,
    isPermission: "GatePassReturnList",
  },
  {
    path: "/central-gate-pass-return-create",
    exact: true,
    name: "Gate Pass Return Create",
    component: GatePassReturnCreate,
    isPermission: "GatePassReturnCreate",
  },
  {
    path: "/central-gate-pass-return-stock-entry/:Id/:CompanyType",
    exact: true,
    name: "Gate Pass Return Stock Entry",
    component: GatePassReturnStockEntry,
    isPermission: "GatePassReturnStockEntry",
  },
  {
    path: "/central-gate-pass-return-stock-edit/:Id",
    exact: true,
    name: "Gate Pass Return Stock Edit",
    component: GatePassReturnStockEntryEdit,
    isPermission: "GatePassReturnStockEntryEdit",
  },
  {
    path: "/central-gate-pass-return-stock-list",
    exact: true,
    name: "Gate Pass Return List",
    component: GatePassReturnStockList,
    isPermission: "GatePassReturnStockList",
  },
  {
    path: "/ho-gatepass-mgmt-list",
    exact: true,
    name: "Head Office Gate Pass Management List",
    component: HoGatePassStockList,
    isPermission: "HoGatePassStockList",
  },
  {
    path: "/ppc/ppc-gateup-kill-entry",
    exact: true,
    name: "PPC GATE UP KILL ENTRY",
    component: PpcGateUpKillEntry,
    isPermission: "PpcGateUpKillEntry",
  },
  {
    path: "/ppc/finishing-kill-entry",
    exact: true,
    name: "Finishing Kill Entry",
    component: FinishingKillEntry,
    isPermission: "FinishingKillEntry",
  },
  {
    path: "/planning/finishing-kill-to-cut",
    exact: true,
    name: "Finishing Kill To Cut",
    component: FinishingKillToCut,
    isPermission: "FinishingKillToCut",
  },
  {
    path: "/ProductionPlanning/Cutting-Planning",
    exact: true,
    name: "Cutting Plan",
    component: CreateCuttingPlanningEntry,
    isPermission: "CreateCuttingPlanningEntry",
  },
  {
    path: "/PPC/revise-shipdate",
    exact: true,
    name: "Revise Shipdate",
    component: ReviseShipdate,
    isPermission: "ReviseShipdate",
  },
  {
    path: "/PPC/quality-control",
    exact: true,
    name: "Quality Control",
    component: QcList,
    isPermission: "QcList",
  },
  {
    path: "/PPC/quality-control-bulk-pattern/:Id/:Version",
    exact: true,
    name: "Bulk Patterns",
    component: QcBulkPatternView,
    isPermission: "QcBulkPatternView",
  },
  {
    path: "/IE/production-data-upload",
    exact: true,
    name: "Production Data Upload",
    component: ProductionDataUpload,
    isPermission: "ProductionDataUpload",
  },
  {
    path: "/IE/production-data-visibility",
    exact: true,
    name: "Production Data Visibility",
    component: ProductionDataVisibility,
    isPermission: "ProductionDataVisibility",
  },
  {
    path: "/headoffice/headoffice-style-list",
    exact: true,
    name: "style List",
    component: MatchStyleList,
    isPermission: "MatchStyleList",
  },
  {
    path: "/planning-board-view/Planningdashboardview",
    exact: true,
    name: "Planning Dashboard View",
    component: PlanningDashboardView,
    isPermission: "PlanningDashboardView",
  },
  {
    path: "/planning-board-view/Planningdashboardparamsview/:LineName/:StartDate/:Style",
    exact: true,
    name: "Planning Dashboard View-Line",
    component: PlanningDashboardViewHO,
    isPermission: "PlanningDashboardViewHO",
  },
  {
    path: "/planning-visual-board-view-new/:StartDate/:EndDate",
    exact: true,
    name: "Planning Visual Board View New",
    component: PlanningVisualBoardNew,
    //isPermission: "PlanningVisualBoardNew",
  },
  {
    path: "/setup/CutBundlePart/cut-bundle-part-list",
    exact: true,
    name: "Cutting Bundle Part List",
    component: CutBundlePartList,
    isPermission: "CutBundlePartList",
  },
  {
    path: "/setup/CutBundlePart/create-cut-bundle-part",
    exact: true,
    name: "Create Cutting Bundle Part",
    component: CreateCutBundlePart,
    isPermission: "CreateCutBundlePart",
  },
  {
    path: "/setup/CutBundlePart/edit-cut-bundle-part/:Id",
    exact: true,
    name: "Edit Cutting Bundle Part",
    component: EditCutBundlePart,
    isPermission: "EditCutBundlePart",
  },
  {
    path: "/BundleStickerIssue/BundleStickerIssueCreate",
    exact: true,
    name: "Cutting Bundle Sticker Requisition Create",
    component: BundleStickerIssueCreate,
    isPermission: "BundleStickerIssueCreate",
  },
  {
    path: "/BundleStickerIssue/BundleStickerIssueEdit/:Id",
    exact: true,
    name: "Cutting Bundle Sticker Requisition Edit",
    component: BundleStickerIssueEdit,
    isPermission: "BundleStickerIssueEdit",
  },
  {
    path: "/BundleStickerIssue/BundleStickerIssueList",
    exact: true,
    name: "Cutting Bundle Sticker Requisition List",
    component: BundleStickerIssueList,
    isPermission: "BundleStickerIssueList",
  },
  {
    path: "/BundleStickerIssue/BundleStickerIssueGenList",
    exact: true,
    name: "Cutting Bundle Sticker Requisition Create List",
    component: BundleStickerIssueGenList,
    isPermission: "BundleStickerIssueGenList",
  },
  {
    path: "/BundleStickerIssue/BundleStickerIssueAppView/:Id",
    exact: true,
    name: "Cutting Bundle Sticker Requisition Approval Detail",
    component: BundleStickerIssueAppView,
    isPermission: "BundleStickerIssueAppView",
  },
  {
    path: "/BundleSticker/cutting-Pannel-inspection",
    exact: true,
    name: "Cutting Pannel Inspection",
    component: BundleStickerDefectAssign,
    isPermission: "BundleStickerDefectAssign",
  },
  {
    path: "/BundleSticker/recutting-Pannel-inspection",
    exact: true,
    name: "Recutting Pannel Inspection",
    component: BundleStickerRedefectAssign,
    isPermission: "BundleStickerRedefectAssign",
  },
  {
    path: "/ppc/ppcproduction_Output_report",
    exact: true,
    name: "PPC Production Output Report",
    component: PPCProductionOutputReport,
    isPermission: "PPCProductionOutputReport",
  },
  {
    path: "/ppc/style_reconcilition_after_shipment_report",
    exact: true,
    name: "Style Reconcilition After Shipment Report",
    component: StyleReconcilitionAfterShipmentReport,
    isPermission: "StyleReconcilitionAfterShipmentReport",
  },
  {
    path: "/ppc/kill_type_wise_finishing_killed_report",
    exact: true,
    name: "Finishing Killed Report /Gateup Kill/Sewing Kill Report",
    component: KillTypeWiseFinishingKilledReport,
    isPermission: "KillTypeWiseFinishingKilledReport",
  },
  {
    path: "/ppc/daily-wash-report",
    exact: true,
    name: "PPC Daily Wash Report",
    component: DailyWashReport,
    isPermission: "DailyWashReport",
  },
  {
    path: "/ppc/daily-wash-register-report",
    exact: true,
    name: "PPC Daily Wash Register Report",
    component: DailyWashRegisterReport,
    isPermission: "DailyWashRegisterReport",
  },
  {
    path: "/ppc/closing_and_stock_balance_report",
    exact: true,
    name: "Closing & Stock Balance Report",
    component: ClosingAndStockBalanceReport,
    isPermission: "ClosingAndStockBalanceReport",
  },
  {
    path: "/ppc/closing_goods_details_report",
    exact: true,
    name: "Closing Goods Details",
    component: ClosingGoodsDetailsReport,
    isPermission: "ClosingGoodsDetailsReport",
  },
  {
    path: "/ppc/buyer_wise_order_qty",
    exact: true,
    name: "Buyer Wise Order Qty",
    component: BuyerWiseOrderQty,
    isPermission: "BuyerWiseOrderQty",
  },
  {
    path: "/ppc/leftover-secondgoods-dample-report",
    exact: true,
    name: "Leftover Second Goods & Sample Report",
    component: LeftoverSecondGoodsSampleReport,
    isPermission: "LeftoverSecondGoodsSampleReport",
  },
  {
    path: "/finishing/leftover-summary-report",
    exact: true,
    name: "Leftover Summary Report",
    component: LeftoverSummaryReport,
    isPermission: "LeftoverSummaryReport",
  },
  {
    path: "/finishing/all_leftover-summary-report",
    exact: true,
    name: "All Leftover Summary Report",
    component: LeftoverSummaryReportAll,
    isPermission: "LeftoverSummaryReportAll",
  },
  {
    path: "/finishing/leftover-transfer-report",
    exact: true,
    name: "Leftover Transfer Report",
    component: LeftoverTransfer,
    isPermission: "LeftoverTransfer",
  },
  {
    path: "/ppc/date_wise_production_Output_report",
    exact: true,
    name: "Daily Line Wise Production Report",
    component: DateWiseProductionOutputReport,
    isPermission: "DateWiseProductionOutputReport",
  },

  {
    path: "/ppc/daily_production_wip_report",
    exact: true,
    name: "Floor Wise Line WIP Report",
    component: DailyProductionWipReport,
    isPermission: "DailyProductionWipReport",
  },
  {
    path: "/ppc/daily_sizewise_received_register_report",
    exact: true,
    name: "Daily Sizewise Received Register",
    component: DailySizewiseReceivedRegister,
    isPermission: "DailySizewiseReceivedRegister",
  },
  {
    path: "/ppc/daily_line_wise_production_status",
    exact: true,
    name: "Daily Line Wise Production Status",
    component: DailyLineWiseProductionStatus,
    isPermission: "DailyLineWiseProductionStatus",
  },
  {
    path: "/ppc/ppcproduction_Report_Track",
    exact: true,
    name: "Production Tracking Report",
    component: PPCProductionReportTrack,
    isPermission: "PPCProductionReportTrack",
  },
  {
    path: "/ppc/previous-shipdate-find",
    exact: true,
    name: "Previous Shipdate Find",
    component: PPCPreviousShipdateFind,
    isPermission: "PPCPreviousShipdateFind",
  },
  {
    path: "/ppc/ppcproduction_data_check",
    exact: true,
    name: "PPC Production Data Check",
    component: PPCProductionDataCheck,
    isPermission: "PPCProductionDataCheck",
  },
  {
    path: "/ppc/shipment-schedule-report",
    exact: true,
    name: "Shipment Schedule Report",
    component: ShipmentScheduleReport,
    isPermission: "ShipmentScheduleReport",
  },
  {
    path: "/ppc/gate-pass-summary-report",
    exact: true,
    name: "Gate Pass Summary",
    component: GatePassSummary,
    isPermission: "GatePassSummary",
  },
  {
    path: "/ppc/sizewise-order-tracking-summary",
    exact: true,
    name: "SizeWise Order Tracking Summary",
    component: SizewiseOrderTrackingSummary,
    isPermission: "SizewiseOrderTrackingSummary",
  },
  // {
  //   path: "/ppc/daily-shipment-status",
  //   exact: true,
  //   name: "Daily Production Status",
  //   component: DailyProductionStatus,
  //   isPermission: "DailyProductionStatus",
  // },
  //cutting report
  {
    path: "/cutting/CuttingStock",
    exact: true,
    name: "Cutting Stock",
    component: CuttingStock,
    isPermission: "CuttingStock",
  },
  {
    path: "/cutting/ConsignmentCheck",
    exact: true,
    name: "Cutting Consignment Check",
    component: ConsignmentCheck,
    isPermission: "ConsignmentCheck",
  },
  {
    path: "/cutting/job-wise-cutnumber/cutnumber-check",
    exact: true,
    name: "Job Wise Cut Number Check",
    component: JobWiseCutNumberCheck,
    isPermission: "JobWiseCutNumberCheck",
  },
  {
    path: "/cutting/CuttingStock&Issue",
    exact: true,
    name: "Cutting Stock And Issue",
    component: CuttingStockIssue,
    isPermission: "CuttingStockIssue",
  },
  {
    path: "/cutting/Cut-Style-Wise-Close",
    exact: true,
    name: "Cutting Style Wise Close",
    component: CutStyleWiseClose,
    isPermission: "CutStyleWiseClose",
  }, //R
  {
    path: "/cutting/CuttingStockReport",
    exact: true,
    name: "Cutting Stock - Fabric Wise",
    component: CuttingStockReport,
    isPermission: "CuttingStockReport",
  },

  {
    path: "/cutting/Date-Wise-Cut-Parts-Send-Receive",
    exact: true,
    name: "Date Wise Cut Parts Send Receive",
    component: DateWiseCutPartsSendReceive,
    isPermission: "DateWiseCutPartsSendReceive",
  },
  {
    path: "/cutting/IssueReport",
    exact: true,
    name: "Cutting Issue Report",
    component: IssueReport,
    isPermission: "IssueReport",
  },
  {
    path: "/cutting/DailyIssueReport",
    exact: true,
    name: "Daily Issue Report",
    component: DailyIssueReport,
    isPermission: "DailyIssueReport",
  },
  {
    path: "/cutting/DailyIssueReportLineWise",
    exact: true,
    name: "Daily Issue Report Line Wise",
    component: DailyIssueReportLineWise,
    isPermission: "DailyIssueReportLineWise",
  },
  {
    path: "/Planning/DailyPlanVSAchieve",
    exact: true,
    name: "Daily Plan VS Achieve",
    component: DailyPlanVSAchieve,
    isPermission: "DailyPlanVSAchieve",
  },
  {
    path: "/cutting/DailyIssueReportLineWiseM",
    exact: true,
    name: "Daily Issue Report Line Wise-M",
    component: DailyIssueReportLineWiseM,
    isPermission: "DailyIssueReportLineWiseM",
  },
  {
    path: "/cutting/CuttingFloorWiseSummary",
    exact: true,
    name: "Cutting Floor Wise Summary",
    component: FloorWiseSummary,
    isPermission: "FloorWiseSummary",
  },
  {
    path: "/cutting/CuttingBuyerWiseSummary",
    exact: true,
    name: "Cutting Buyer Wise Summary",
    component: BuyerWiseSummary,
    isPermission: "BuyerWiseSummary",
  },
  {
    path: "/cutting/JobWiseSummary",
    exact: true,
    name: "Job Wise Summary",
    component: JobWiseSummary,
    isPermission: "JobWiseSummary",
  },

  {
    path: "/cutting/CuttingStyleWiseSummary",
    exact: true,
    name: "Cutting Style Wise Summary",
    component: StyleWiseSummary,
    isPermission: "StyleWiseSummary",
  },
  {
    path: "/cutting/DailyCuttingReport",
    exact: true,
    name: "Daily Cutting Report",
    component: DailyCuttingReport,
    isPermission: "DailyCuttingReport",
  },
  {
    path: "/cutting/StockSummaryReport",
    exact: true,
    name: "Stock Summary Report",
    component: StockSummaryReport,
    isPermission: "StockSummaryReport",
  },
  {
    path: "/cutting/cutting-wip",
    exact: true,
    name: "Cutting WIP Report",
    component: CuttingWIPReport,
    isPermission: "CuttingWIPReport",
  },
  {
    path: "/SpreadingCutting/Table-Utilization",
    exact: true,
    name: "Table Utilization Report",
    component: TableBasedSpreadCutUtilization,
    isPermission: "TableBasedSpreadCutUtilization",
  }, //Cut Lay Report
  {
    path: "/SpreadingCutting/FabricRollSpreading",
    exact: true,
    name: "Fabric Roll Spreading Report",
    component: FabricRollSpreadingReport,
    isPermission: "FabricRollSpreadingReport",
  }, //Cut Lay Report
  {
    path: "/qa/FabricRelaxation",
    exact: true,
    name: "Fabric Relaxation Report",
    component: FabricRelaxationReport,
    isPermission: "FabricRelaxationReport",
  }, //Fabric Relaxation Report
  {
    path: "/qa/LayerSpreadingInspection",
    exact: true,
    name: "Layer Spreading Inspection",
    component: LayerSpreadingInspectionReport,
    isPermission: "LayerSpreadingInspectionReport",
  }, //Layer Spreading Inspection Report

  {
    path: "/reports/planning/linewise-style-allocation",
    exact: true,
    name: "Linewise Style Allocation",
    component: LinewiseStyleAllocation,
    isPermission: "LinewiseStyleAllocation",
  },

  {
    path: "/reports/planning/linewise-style-allocation-2",
    exact: true,
    name: "Linewise Style Allocation Details",
    component: LinewiseStyleAllocation2,
    isPermission: "LinewiseStyleAllocation2",
  },
  {
    path: "/reports/planning/monthly-avg-line",
    exact: true,
    name: "Monthly Avg Line",
    component: MonthlyAvgLine,
    isPermission: "MonthlyAvgLine",
  },
  {
    path: "/reports/planning/planvsorder",
    exact: true,
    name: "Plan VS Production",
    component: PlanVSProduction,
    isPermission: "PlanVSProduction",
  },
  {
    path: "/reports/planning/style-loading-plan",
    exact: true,
    name: "Style Loading Plan",
    component: StyleLoadingPlan,
    isPermission: "StyleLoadingPlan",
  },
  {
    path: "/reports/planning/job-wise-production",
    exact: true,
    name: "Job Wise Production",
    component: JobWiseProduction,
    isPermission: "JobWiseProduction",
  },
  {
    path: "/reports/planning/order-vs-plan",
    exact: true,
    name: "Order VS. Plan",
    component: OrderVSPlan,
    isPermission: "OrderVSPlan",
  },
  {
    path: "/reports/planning/stylewise-machine",
    exact: true,
    name: "Stylewise Machine",
    component: StylewiseMachine,
    isPermission: "StylewiseMachine",
  },
  {
    path: "/reports/planning/floor_wise_working_hour_report",
    exact: true,
    name: "FloorWise Working Hour",
    component: FloorWiseWorkingHour,
    isPermission: "FloorWiseWorkingHour",
  },
  {
    path: "/MarkerRatioEntry/MarkerRatioCreate/:Id",
    exact: true,
    name: "Marker Info Entry",
    component: MarkerRatioCreate,
    isPermission: "MarkerRatioCreate",
  },
  {
    path: "/MarkerRatioEntry/MarkerRatioList",
    exact: true,
    name: "Pending Marker List",
    component: MarkerRatioList,
    isPermission: "MarkerRatioList",
  },
  {
    path: "/MarkerRatioApproval/MarkerRatioView/:Id",
    exact: true,
    name: "Marker Approval Pending List",
    component: MarkerRatioView,
    isPermission: "MarkerRatioView",
  },
  {
    path: "/MarkerRatioApproval/MarkerRatioPendingList",
    exact: true,
    name: "Marker Approval",
    component: MarkerRatioPendingList,
    isPermission: "MarkerRatioPendingList",
  },
  {
    path: "/marker-check/marker-check-list",
    exact: true,
    name: "Marker Check List",
    component: BulkMarkerCheckList,
    isPermission: "BulkMarkerCheckList",
  },
  {
    path: "/marker-check/marker-check-view/:Id",
    exact: true,
    name: "Marker Check View",
    component: BulkMarkerCheckView,
    isPermission: "BulkMarkerCheckView",
  },
  {
    path: "/marker-ratio/requisition-create",
    exact: true,
    name: "Marker Ratio Requistion Create",
    component: MarkerRatioRequisitionCreate,
    isPermission: "MarkerRatioRequisitionCreate",
  },
  {
    path: "/marker-ratio/requisition-edit/:Id",
    exact: true,
    name: "Market Ratio Requistion Edit",
    component: MarkerRatioRequisitionEdit,
    isPermission: "MarkerRatioRequisitionEdit",
  },

  {
    path: "/marker-ratio/requisition-newcut/:Id",
    exact: true,
    name: "Marker Ratio Requistion New Cut",
    component: MarkerRatioRequisitionNewCut,
    isPermission: "MarkerRatioRequisitionNewCut",
  },

  {
    path: "/marker-ratio/requisition-list",
    exact: true,
    name: "Marker Ratio Requistion List",
    component: MarkerRatioRequisitionList,
    isPermission: "MarkerRatioRequisitionList",
  },

  {
    path: "/marker-ratio/requisition/approval-list",
    exact: true,
    name: "Marker Ratio Requisition Approval",
    component: MarkerRatioRequisitionApproval,
    isPermission: "MarkerRatioRequisitionApproval",
  },

  {
    path: "/MarkerRatioRequisitionApproval/MarkerRatioRequisitionAppView/:Id",
    exact: true,
    name: "Marker Ratio Requisition Approval View",
    component: MarkerRatioRequisitionAppView,
    isPermission: "MarkerRatioRequisitionAppView",
  },

  {
    path: "/LaywiseCutting/cutting-stock-entry/:Id",
    exact: true,
    name: "Cutting Stock Entry",
    component: CuttingStockEntry,
    isPermission: "CuttingStockEntry",
  },

  {
    path: "/SewingStock/StockTransfer",
    exact: true,
    name: "Sewing Stock Transfer",
    component: SewingStockTransferList,
    isPermission: "SewingStockTransferList",
  },
  {
    path: "/SewingIssue/IssueTransfer",
    exact: true,
    name: "Sewing Issue Transfer",
    component: SewingIssueTransferList,
    isPermission: "SewingIssueTransferList",
  },
  {
    path: "/LaywiseCutting/cutting-stock-entry-list",
    exact: true,
    name: "Laywise Cutting List",
    component: CuttingStockEntryList,
    isPermission: "CuttingStockEntryList",
  },
  {
    path: "/PreviousCutting/previous-cutting-stock-entry",
    exact: true,
    name: "Previous Cutting Stock Entry",
    component: PreviousCuttingStockEntry,
    isPermission: "PreviousCuttingStockEntry",
  },
  {
    path: "/PreviousCutting/previous-cutting-stock-entry-edit/:Id",
    exact: true,
    name: "Previous Cutting Stock Entry Edit",
    component: PreviousCuttingStockEntryEdit,
    isPermission: "PreviousCuttingStockEntryEdit",
  },
  {
    path: "/PreviousCutting/previous-cutting-stock-entry-list",
    exact: true,
    name: "Previous Cutting Stock List",
    component: PreviousCuttingStockEntryList,
    isPermission: "PreviousCuttingStockEntryList",
  },

  {
    path: "/reports/cutting/ProductionCuttingReport",
    exact: true,
    name: "Cutting Report",
    component: ProductionCuttingReport,
    isPermission: "ProductionCuttingReport",
  },
  //Planning report
  {
    path: "/reports/planning/StylePlanningCheck",
    exact: true,
    name: "Style Details Check",
    component: StylePlanningCheck,
    isPermission: "StylePlanningCheck",
  },
  {
    path: "/ProductionPlanning/prod_line_calculation",
    exact: true,
    name: "Line Calculation",
    component: ProdLineCalculation,
    isPermission: "ProdLineCalculation",
  },
  {
    path: "/planning-board-view/planning-board-buyerwise",
    exact: true,
    name: "Planning Board View Buyerwise",
    component: PlanningDashboardViewBuyerWise,
    isPermission: "PlanningDashboardViewBuyerWise",
  },
  {
    path: "/planning/etd-atd-check",
    exact: true,
    name: "ETD AND ATD Check",
    component: EtdAtdList,
    isPermission: "EtdAtdList",
  },
  {
    path: "/planning/etd-atd-view/:Id/:Color/:Buydate",
    exact: true,
    name: "ETD AND ATD View",
    component: EtdAtdView,
    isPermission: "EtdAtdView",
  },
  {
    path: "/planning/bom-view-etd-atd/:Id",
    exact: true,
    name: "BOM View With ETD ETA",
    component: EtdAtdViewBomWise,
    isPermission: "EtdAtdViewBomWise",
  },
  {
    path: "/planning/material-booking-list",
    exact: true,
    name: "Material Booking List",
    component: BookingList,
    isPermission: "BookingList",
  },
  {
    path: "/planning/material-booking-details/:Id",
    exact: true,
    name: "Material Booking Details",
    component: BookingView,
    isPermission: "BookingView",
  },

  {
    path: "/planning/planning-visual-board",
    exact: true,
    name: "Planning Visual Board",
    component: PlanningVisualBoard,
    isPermission: "PlanningVisualBoard",
  },

  // Finishing Route
  {
    path: "/poly/poly-weight-mangement",
    exact: true,
    name: "Poly Weight Management",
    component: PolyWeightMngCreate,
    isPermission: "PolyWeightMngCreate",
  },
  {
    path: "/poly/poly-weight-mangement-new",
    exact: true,
    name: "Poly Weight Management",
    component: PolyWeightMngNewCreate,
    isPermission: "PolyWeightMngNewCreate",
  },
  {
    path: "/msu/msu-weight-mangement",
    exact: true,
    name: "Measurement Weight Management",
    component: MsuWeightMngCreate,
    isPermission: "MsuWeightMngCreate",
  },
  {
    path: "/carton-weight-mangement",
    exact: true,
    name: "Carton Weight Management",
    component: CartonWeightMng,
    isPermission: "CartonWeightMng",
  },
  {
    path: "/AssortData/AssortDataList",
    exact: true,
    name: "Assort Data List",
    component: AssortDataList,
    isPermission: "AssortDataList",
  },
  {
    path: "/AssortData/AssortDataCreate",
    exact: true,
    name: "Assort Data Create",
    component: AssortDataCreate,
    isPermission: "AssortDataCreate",
  },
  {
    path: "/AssortData/AssortDataEdit/:Id",
    exact: true,
    name: "Assort Data Edit",
    component: AssortDataEdit,
    isPermission: "AssortDataEdit",
  },
  {
    path: "/assort-non-ratio/non-ratio-list",
    exact: true,
    name: "Assort Non Ratio Entry",
    component: AssortNonRatioList,
    isPermission: "AssortNonRatioList",
  },
  {
    path: "/assort-non-ratio/non-ratio-create",
    exact: true,
    name: "Assort Non Ratio Create",
    component: AssortNonRatioCreate,
    isPermission: "AssortNonRatioCreate",
  },

  {
    path: "/finishing/shippingmark-edit/:Id",
    exact: true,
    name: "Shipping Mark Edit",
    component: ShippingMarkEdit,
    isPermission: "ShippingMarkEdit",
  },
  {
    path: "/finishing/shippingmark-list",
    exact: true,
    name: "Shipping Mark Entry",
    component: ShippingMarkList,
    isPermission: "ShippingMarkList",
  },
  {
    path: "/finishing/shippingmark-create",
    exact: true,
    name: "Shipping Mark Create",
    component: ShippingMarkCreate,
    isPermission: "ShippingMarkCreate",
  },

  {
    path: "/assort-non-ratio/non-ratio-edit/:Id",
    exact: true,
    name: "Assort Non Ratio Edit",
    component: AssortNonRatioEdit,
    isPermission: "AssortNonRatioEdit",
  },
  {
    path: "/Packing/PackingList",
    exact: true,
    name: "Solid Packing List",
    component: PackingList,
    isPermission: "PackingList",
  },
  {
    path: "/Packing/PackingCreate",
    exact: true,
    name: "Solid Packing Create",
    component: PackingCreate,
    isPermission: "PackingCreate",
  },
  {
    path: "/Packing/PackingEdit/:Id",
    exact: true,
    name: "Solid Packing Edit",
    component: PackingEdit,
    isPermission: "PackingEdit",
  },
  {
    path: "/Finishing/SendFinishedgoodsEdit/:Id",
    exact: true,
    name: "Send Finished Goods Edit",
    component: SendFinishedgoodsEdit,
    isPermission: "SendFinishedgoodsEdit",
  },
  {
    path: "/Finishing/SendFinishedgoodsList",
    exact: true,
    name: "Send Finished Goods List",
    component: SendFinishedgoodsList,
    isPermission: "SendFinishedgoodsList",
  },
  {
    path: "/Finishing/SendFinishedgoodsListPackWise",
    exact: true,
    name: "Manual Send Finished Goods List",
    component: SendFinishedgoodsListPackWise,
    isPermission: "SendFinishedgoodsListPackWise",
  },
  {
    path: "/Finishing/WHStockReceivedListPackWise",
    exact: true,
    name: "Manual Warehouse Stock Received List",
    component: WHStockReceivedListPackWise,
    isPermission: "WHStockReceivedListPackWise",
  },
  {
    path: "/Finishing/SendFinishedgoodsCreate",
    exact: true,
    name: "Send Finished Goods Create",
    component: SendFinishedgoodsCreate,
    isPermission: "SendFinishedgoodsCreate",
  },
  {
    path: "/Finishing/send-finished-goods-scan-create",
    exact: true,
    name: "Send Finished Goods Scan Create",
    component: SendFinishedGoodsScanCreate,
    isPermission: "SendFinishedGoodsScanCreate",
  },
  {
    path: "/carton-weight-and-send-scan",
    exact: true,
    name: "Carton Weight add and Finished Goods Scan",
    component: SendFGCtnMngScanCreate,
    isPermission: "SendFGCtnMngScanCreate",
  },
  {
    path: "/col-carton-weight-and-send-scan",
    exact: true,
    name: "Carton Weight add and Finished Goods Scan",
    component: SendFGCtnMngScanColumbia,
    isPermission: "SendFGCtnMngScanColumbia",
  },
  {
    path: "/Finishing/carton-back-process",
    exact: true,
    name: "Carton Back Process",
    component: CartonBackProcessList,
    isPermission: "CartonBackProcessList",
  },
  {
    path: "/Finishing/col-carton-back-process",
    exact: true,
    name: "Col Carton Back Process",
    component: ColCartonBackProcessList,
    isPermission: "ColCartonBackProcessList",
  },
  {
    path: "/Finishing/sticker-wise-ctn-back-process",
    exact: true,
    name: "Sticker wise Carton Back Process",
    component: StickerWiseCtnBackProcess,
    isPermission: "StickerWiseCtnBackProcess",
  },
  {
    path: "/Finishing/fg-line-management",
    exact: true,
    name: "FG Line Management",
    component: LineManagementCreate,
    isPermission: "LineManagementCreate",
  },
  {
    path: "/Finishing/fg-line-management-rpt",
    exact: true,
    name: "FG Line Management",
    component: LineManagementCreateRpt,
    isPermission: "LineManagementCreateRpt",
  },
  {
    path: "/Finishing/transfer-receive",
    exact: true,
    name: "FG Receive",
    component: WarehouseLineTransfer,
    isPermission: "WarehouseLineTransfer",
  },
  {
    path: "/Finishing/warehouse-transfer",
    exact: true,
    name: "FG  Transfer",
    component: WarehouseTransfer,
    isPermission: "WarehouseTransfer",
  },
  {
    path: "/Finishing/wh-transfer-received-manual",
    exact: true,
    name: "FG Received Manual",
    component: WhTransferRecManual,
    isPermission: "WhTransferRecManual",
  },
  {
    path: "/Finishing/line-management-create-manual",
    exact: true,
    name: "Line Management-M",
    component: LineManagementCreate_M,
    isPermission: "LineManagementCreate_M",
  },
  {
    path: `/Finishing/edit-line-management-manual/:companyid/:fglineid`,
    // path: `/Finishing/edit-line-management-manual/:companyid/:buyerId/:seasonId/:styleName/:color`,
    exact: true,
    name: "Edit Line Management Manual",
    component: EditLineManagement_Manual,
    isPermission: "EditLineManagement_Manual",
  },
  {
    path: "/Finishing/line-management-manual_list",
    exact: true,
    name: "Line Management Manual",
    component: LineManagementManualList,
    isPermission: "LineManagementManualList",
  },
  {
    path: "/Finishing/line-management-manual-rpt",
    exact: true,
    name: "Line Management Manual",
    component: LineManagementManualRpt,
    isPermission: "LineManagementManualRpt",
  },
  {
    path: "/Finishing/buyer-wise-weight-list",
    exact: true,
    name: "Buyer Wise Weight List",
    component: BuyerWiseWeightList,
    isPermission: "BuyerWiseWeightList",
  },
  {
    path: "/Finishing/buyer-wise-weight-create",
    exact: true,
    name: "Buyer Wise Weight Create",
    component: BuyerWiseWeightCreate,
    isPermission: "BuyerWiseWeightCreate",
  },
  {
    path: "/Finishing/buyer-wise-weight-edit/:Id",
    exact: true,
    name: "Buyer Wise Weight Edit",
    component: BuyerWiseWeightEdit,
    isPermission: "BuyerWiseWeightEdit",
  },
  {
    path: "/WarehouseStockReceived/WarehouseStockreceivedEdit/:Id",
    exact: true,
    name: "Warehouse Stock Received Edit",
    component: WarehouseStockreceivedEdit,
    isPermission: "WarehouseStockreceivedEdit",
  },
  {
    path: "/WarehouseStockReceived/WarehouseStockreceivedList",
    exact: true,
    name: "Warehouse Stock Received List",
    component: WarehouseStockreceivedList,
    isPermission: "WarehouseStockreceivedList",
  },
  {
    path: "/WarehouseStockReceived/WarehouseStockreceivedCreate",
    exact: true,
    name: "Warehouse Stock Received",
    component: WarehouseStockreceivedCreate,
    isPermission: "WarehouseStockreceivedCreate",
  },
  {
    path: "/WarehouseStockReceived/WarehouseStockreceivedScanCreate",
    exact: true,
    name: "Warehouse Stock Received Scan",
    component: WarehouseStockreceivedScanCreate,
    isPermission: "WarehouseStockreceivedScanCreate",
  },

  //------------------ Inspection Start
  {
    path: "/inspection/inspection-create/:Id",
    exact: true,
    name: "Inspection Create",
    component: InspectionCreate,
    isPermission: "InspectionCreate",
  },
  {
    path: "/inspection/inspection-list",
    exact: true,
    name: "Inspection List",
    component: InspectionList,
    isPermission: "InspectionList",
  },
  {
    path: "/inspection-offer/inspection-offer-list",
    exact: true,
    name: "Inspection Offer",
    component: InspectionOfferList,
    isPermission: "InspectionOfferList",
  },
  {
    path: "/inspection-offer-new/inspection-offer-list",
    exact: true,
    name: "Inspection Offer",
    component: InspectionOfferListNew,
    isPermission: "InspectionOfferListNew",
  },
  {
    path: "/inspection-offer/inspection-offer-create",
    exact: true,
    name: "Create Inspection Offer",
    component: InspectionOfferCreate,
    isPermission: "InspectionOfferCreate",
  },
  {
    path: "/inspection-offer/inspection-offer-edit/:Id",
    exact: true,
    name: "Edit Inspection Offer",
    component: InspectionOfferEdit,
    isPermission: "InspectionOfferEdit",
  },

  {
    path: "/Inspection/layer-spreading-inspection/:Id",
    exact: true,
    name: "Layer Spreading Inspection",
    component: LayerSpreadingInspectionEdit,
    isPermission: "LayerSpreadingInspectionEdit",
  },
  {
    path: "/Inspection/layer-spreading-inspection",
    exact: true,
    name: "Layer Spreading Inspection",
    component: LayerSpreadingInspectionCreate,
    isPermission: "LayerSpreadingInspectionCreate",
  },
  {
    path: "/Inspection/layer-spreading-inspection-list",
    exact: true,
    name: "Layer Spreading Inspection List",
    component: LayerSpreadingInspectionList,
    isPermission: "LayerSpreadingInspectionList",
  },

  //------------------ Inspection End

  {
    path: "/recheck/recheck-list",
    exact: true,
    name: "Recheck List",
    component: RecheckList,
    isPermission: "RecheckList",
  },
  {
    path: "/recheck/recheck-create",
    exact: true,
    name: "Create Recheck",
    component: RecheckCreate,
    isPermission: "RecheckCreate",
  },
  {
    path: "/recheck/recheck-edit/:Id",
    exact: true,
    name: "Edit Recheck",
    component: RecheckEdit,
    isPermission: "RecheckEdit",
  },
  {
    path: "/recheck/recheck-requisition-list",
    exact: true,
    name: "Recheck Requisition List",
    component: RecheckRequisitionList,
    isPermission: "RecheckRequisitionList",
  },
  {
    path: "/recheck/recheck-requisition-create",
    exact: true,
    name: "Create Recheck Requisition",
    component: RecheckRequisitionCreate,
    isPermission: "RecheckRequisitionCreate",
  },
  {
    path: "/recheck/recheck-Requisition-edit/:Id",
    exact: true,
    name: "Edit Recheck Requisition",
    component: RecheckRequisitionEdit,
    isPermission: "RecheckRequisitionEdit",
  },
  {
    path: "/recheck/recheck-requisition-app-list",
    exact: true,
    name: "Recheck Requisition Approve List",
    component: RecheckRequisitionAppList,
    isPermission: "RecheckRequisitionAppList",
  },
  {
    path: "/recheck/recheck-requisition-approval/:Id",
    exact: true,
    name: "Recheck Requisition Approval",
    component: RecheckRequisitionApp,
    isPermission: "RecheckRequisitionApp",
  },
  {
    path: "/recheck/recheck-req-issue-list",
    exact: true,
    name: "Recheck Requisition Issue List",
    component: RecheckIssueList,
    isPermission: "RecheckIssueList",
  },
  {
    path: "/recheck/recheck-req-issue-create/:Id",
    exact: true,
    name: "Recheck Requisition Issue Create",
    component: RecheckIssueCreate,
    isPermission: "RecheckIssueCreate",
  },
  {
    path: "/recheck/recheck-req-issue-edit/:Id",
    exact: true,
    name: "Recheck Requisition Issue Edit",
    component: RecheckIssueEdit,
    isPermission: "RecheckIssueEdit",
  },
  {
    path: "/challan/challan-approval-list",
    exact: true,
    name: "Challan Approval",
    component: ChallanApprovalList,
    isPermission: "ChallanApprovalList",
  },
  {
    path: "/challan/challan-list",
    exact: true,
    name: "Challan Entry List",
    component: ChallanEntryList,
    isPermission: "ChallanEntryList",
  },
  {
    path: "/challan/challan-create",
    exact: true,
    name: "Create Challan",
    component: ChallanEntryCreate,
    isPermission: "ChallanEntryCreate",
  },
  {
    path: "/challan/challan-edit/:Id",
    exact: true,
    name: "Edit Challan",
    component: ChallanEntryEdit,
    isPermission: "ChallanEntryEdit",
  },
  {
    path: "/challan/manual-challan-list",
    exact: true,
    name: "Manual Challan Entry List",
    component: ManualChallanEntryList,
    isPermission: "ManualChallanEntryList",
  },
  {
    path: "/challan/manual-challan-create",
    exact: true,
    name: "Manual Challan Create",
    component: ManualChallanEntryCreate,
    isPermission: "ManualChallanEntryCreate",
  },
  {
    path: "/challan/manual-challan-edit/:Id",
    exact: true,
    name: "Manual Challan Edit",
    component: ManualChallanEntryEdit,
    isPermission: "ManualChallanEntryEdit",
  },

  {
    path: "/challan/manual-challan-new-list",
    exact: true,
    name: "Manual Challan Entry List",
    component: ManualChallanEntryNewList,
    isPermission: "ManualChallanEntryNewList",
  },
  {
    path: "/challan/manual-challan-new-create",
    exact: true,
    name: "Manual Challan Create",
    component: ManualChallanEntryNewCreate,
    isPermission: "ManualChallanEntryNewCreate",
  },
  {
    path: "/challan/manual-challan-new-edit/:Id",
    exact: true,
    name: "Manual Challan Edit",
    component: ManualChallanEntryNewEdit,
    isPermission: "ManualChallanEntryNewEdit",
  },
  {
    path: "/poly/poly-list",
    exact: true,
    name: "poly entry",
    component: PloyEntryList,
    isPermission: "PloyEntryList",
  },
  {
    path: "/poly/ploy-create",
    exact: true,
    name: "Poly Create",
    component: CreatePolyEntry,
    isPermission: "CreatePolyEntry",
  },
  {
    path: "/poly/poly-edit/:Id",
    exact: true,
    name: "Edit poly",
    component: EditPolyEntry,
    isPermission: "EditPolyEntry",
  },
  {
    path: "/full-poly/poly-completion-list",
    exact: true,
    name: "Full Poly Completion",
    component: FullPolyCompletionList,
    isPermission: "FullPolyCompletionList",
  },
  {
    path: "/full-poly/poly-completion-create",
    exact: true,
    name: "Full Poly Completion Create",
    component: CreateFullPolyCompletion,
    isPermission: "CreateFullPolyCompletion",
  },
  {
    path: "/full-poly/poly-completion-edit/:Id",
    exact: true,
    name: "Edit Full Poly Completion",
    component: EditFullPolyCompletion,
    isPermission: "EditFullPolyCompletion",
  },
  {
    path: "/packing/packing-list",
    exact: true,
    name: "Packing List",
    component: PackingEntryList,
    isPermission: "PackingEntryList",
  },
  {
    path: "/packing/packing-create",
    exact: true,
    name: "Packing Create",
    component: CreatePackingEntry,
    isPermission: "CreatePackingEntry",
  },
  {
    path: "/packing/packing-edit/:Id",
    exact: true,
    name: "Edit Packing",
    component: EditPackingEntry,
    isPermission: "EditPackingEntry",
  },
  {
    path: "/finishing/setup/custom-information/information-list",
    exact: true,
    name: "Custom Information",
    component: CustomInformationList,
    isPermission: "CustomInformationList",
  },

  {
    path: "/finishing/setup/custom-information/information-create",
    exact: true,
    name: "Create Custom Information",
    component: CreateCustomInformation,
    isPermission: "CreateCustomInformation",
  },

  {
    path: "/finishing/setup/custom-information/information-edit/:Id",
    exact: true,
    name: "Edit Custom Information",
    component: EditCustomInformation,
    isPermission: "EditCustomInformation",
  },

  {
    path: "/finishing/decathlon-stock/stock-upload",
    exact: true,
    name: "Stock Upload",
    component: StockUpload,
    isPermission: "StockUpload",
  },
  {
    path: "/finishing/decathlon-stock/stock-visibility",
    exact: true,
    name: "Stock Visibility",
    component: StockVisibility,
    isPermission: "StockVisibility",
  },
  {
    path: "/finishing/decathlon-stock/stock-process",
    exact: true,
    name: "Stock Process",
    component: StockProcess,
    isPermission: "StockProcess",
  },

  {
    path: "/setup/buyer-con-proj/buyer-con-proj-list",
    exact: true,
    name: "Buyer Confirm/Projection List",
    component: BuyerConProjList,
    isPermission: "BuyerConProjList",
  },
  {
    path: "/setup/buyer-con-proj/create-buyer-con-proj",
    exact: true,
    name: "Create Buyer Con. Proj.",
    component: CreateBuyerConProj,
    isPermission: "CreateBuyerConProj",
  },
  {
    path: "/setup/buyer-con-proj/edit-buyer-con-proj/:Id",
    exact: true,
    name: "Edit Buyer Con. Proj.",
    component: EditBuyerConProj,
    isPermission: "EditBuyerConProj",
  },
  {
    path: "/finishing/setup/depot/depot-create",
    exact: true,
    name: "Create Depot",
    component: DepotCreate,
    isPermission: "DepotCreate",
  },
  {
    path: "/finishing/setup/depot/depot-edit/:Id",
    exact: true,
    name: "Edit Depot",
    component: DepotEdit,
    isPermission: "DepotEdit",
  },
  {
    path: "/finishing/setup/depot/depot-list",
    exact: true,
    name: "Depot List",
    component: DepotList,
    isPermission: "DepotList",
  },

  {
    path: "/finishing/setup/defect/defect-create",
    exact: true,
    name: "Create Defect",
    component: DefectCreate,
    isPermission: "DefectCreate",
  },
  {
    path: "/finishing/setup/defect/defect-edit/:Id",
    exact: true,
    name: "Edit Defect",
    component: DefectEdit,
    isPermission: "DefectEdit",
  },
  {
    path: "/finishing/setup/defect/defect-list",
    exact: true,
    name: "Defect List",
    component: DefectList,
    isPermission: "DefectList",
  },
  // {
  //   path: "/store/bwh/stock-delivery-list",
  //   exact: true,
  //   name: "Stock Delivery List",
  //   component: StockDeliveryList,
  //   isPermission: "StockDeliveryList",
  // },
  // {
  //   path: "/store/bwh/stock-delivery-view/:Id",
  //   exact: true,
  //   name: "Stock Delivery Requisiton View",
  //   component: StockDeliveryListView,
  //   isPermission: "StockDeliveryListView",
  // },
  {
    path: "/finishing/setup/cnf/cnf-create",
    exact: true,
    name: "Create CNF",
    component: CnfCreate,
    isPermission: "CnfCreate",
  },
  {
    path: "/finishing/setup/cnf/cnf-edit/:Id",
    exact: true,
    name: "Edit CNF",
    component: CnfEdit,
    isPermission: "CnfEdit",
  },
  {
    path: "/finishing/setup/cnf/cnf-list",
    exact: true,
    name: "CNF List",
    component: CnfList,
    isPermission: "CnfList",
  },
  {
    path: "/finishing/setup/forwarder/forwarder-create",
    exact: true,
    name: "Create Forwarder",
    component: ForwarderCreate,
    isPermission: "ForwarderCreate",
  },
  {
    path: "/finishing/setup/forwarder/forwarder-edit/:Id",
    exact: true,
    name: "Edit Forwarder",
    component: ForwarderEdit,
    isPermission: "ForwarderEdit",
  },
  {
    path: "/finishing/setup/forwarder/forwarder-list",
    exact: true,
    name: "Forwarder List",
    component: ForwarderList,
    isPermission: "ForwarderList",
  },
  {
    path: "/finishing/setup/transport/transport-company-create",
    exact: true,
    name: "Create Transport Company",
    component: TransportCompanyCreate,
    isPermission: "TransportCompanyCreate",
  },
  {
    path: "/finishing/setup/transport/transport-company-edit/:Id",
    exact: true,
    name: "Edit Transport Company",
    component: TransportCompanyEdit,
    isPermission: "TransportCompanyEdit",
  },
  {
    path: "/finishing/setup/transport/transport-company-list",
    exact: true,
    name: "Transport Company List",
    component: TransportCompanyList,
    isPermission: "TransportCompanyList",
  },
  {
    path: "/finishing/setup/transport/transport-company-license-create",
    exact: true,
    name: "Create Transport Company License",
    component: TransportLicenseCreate,
    isPermission: "TransportLicenseCreate",
  },
  {
    path: "/finishing/setup/transport/transport-company-license-edit/:Id",
    exact: true,
    name: "Edit Transport Company License",
    component: TransportLicenseEdit,
    isPermission: "TransportLicenseEdit",
  },
  {
    path: "/finishing/setup/transport/transport-company-license-list",
    exact: true,
    name: "Transport Company License List",
    component: TransportLicenseList,
    isPermission: "TransportLicenseList",
  },
  {
    path: "/finishing/setup/transport/transport-company-cover-van-create",
    exact: true,
    name: "Create Transport Company Cover Van",
    component: TransportCoverVanCreate,
    isPermission: "TransportCoverVanCreate",
  },
  {
    path: "/finishing/setup/transport/transport-company-cover-van-edit/:Id",
    exact: true,
    name: "Edit Transport Company Cover Van",
    component: TransportCoverVanEdit,
    isPermission: "TransportCoverVanEdit",
  },
  {
    path: "/finishing/setup/transport/transport-company-cover-van-list",
    exact: true,
    name: "Transport Company Cover Van List",
    component: TransportCoverVanList,
    isPermission: "TransportCoverVanList",
  },
  {
    path: "/finishing/setup/transport/cover-van-driver-create",
    exact: true,
    name: "Create Transport Company Cover Van Driver",
    component: TransportDriverCreate,
    isPermission: "TransportDriverCreate",
  },
  {
    path: "/finishing/setup/transport/cover-van-driver-edit/:Id",
    exact: true,
    name: "Edit Transport Company Cover Van Driver",
    component: TransportDriverEdit,
    isPermission: "TransportDriverEdit",
  },
  {
    path: "/finishing/setup/transport/cover-van-driver-list",
    exact: true,
    name: "Transport Company Cover Van Driver List",
    component: TransportDriverList,
    isPermission: "TransportDriverList",
  },
  {
    path: "/planningboard/planning-board-rearrange",
    exact: true,
    name: "Plan Board Rearrange",
    component: PlanBoardRearrange,
    isPermission: "PlanBoardRearrange",
  },
  {
    path: "/capplanningboard/cap_planning-board-rearrange",
    exact: true,
    name: "Capacity Plan Board Rearrange",
    component: CapPlanBoardRearrange,
    isPermission: "CapPlanBoardRearrange",
  },
  {
    path: "/finishing/poly-details-report",
    exact: true,
    name: "Poly Details Report",
    component: PolyDetailsReport,
    isPermission: "PolyDetailsReport",
  },
  {
    path: "/finishing/floor-wise-poly-carton-report",
    exact: true,
    name: "Floor Wise Poly Carton Summary",
    component: FloorWisePolyCartonReport,
    isPermission: "FloorWisePolyCartonReport",
  },
  {
    path: "/finishing/po-wise-poly-report",
    exact: true,
    name: "Po Wise Poly Report",
    component: PoWisePolyReport,
    isPermission: "PoWisePolyReport",
  },
  {
    path: "/finishing/poly-summary-report",
    exact: true,
    name: "Poly Summary Report",
    component: PolySummaryReport,
    isPermission: "PolySummaryReport",
  },
  {
    path: "/finishing/poly-wip-report",
    exact: true,
    name: "Poly Wip Report",
    component: PolyWipReport,
    isPermission: "PolyWipReport",
  },
  {
    path: "/finishing/poly-packing-summary-report",
    exact: true,
    name: "Poly Packing Summary Report",
    component: PolyPackingSummary,
    isPermission: "PolyPackingSummary",
  },
  {
    path: "/finishing/packing-summary-report",
    exact: true,
    name: "Packing Summary Report",
    component: PackingSummary,
    isPermission: "PackingSummary",
  },
  {
    path: "/finishing/packing-report",
    exact: true,
    name: "Packing Report",
    component: PackingReport,
    isPermission: "PackingReport",
  },
  {
    path: "/finishing/packing-sticker-scan-check",
    exact: true,
    name: "Packing Sticker Scan Check",
    component: StickerScanCheck,
    isPermission: "StickerScanCheck",
  },
  {
    path: "/finishing/date-wise-poly-details-report",
    exact: true,
    name: "Date Wise Poly Details Report",
    component: DateWisePolyDetailsReport,
    isPermission: "DateWisePolyDetailsReport",
  },
  {
    path: "/finishing/shipment-details-report",
    exact: true,
    name: "Shipment Details Report",
    component: ShipmentDetailsReport,
    isPermission: "ShipmentDetailsReport",
  },
  {
    path: "/finishing/date-wise-challan-report",
    exact: true,
    name: "Date Wise Challan Report",
    component: DateWiseChallanReport,
    isPermission: "DateWiseChallanReport",
  },
  {
    path: "/finishing/Warehouse-line-print-report",
    exact: true,
    name: "Warehouse Line Print",
    component: WareHouseLinePrintReport,
    isPermission: "WareHouseLinePrintReport",
  },
  {
    path: "/finishing/Warehouse-line-summary-report",
    exact: true,
    name: "Warehouse Line Summary",
    component: WarehouseLineSummary,
    isPermission: "WarehouseLineSummary",
  },
  {
    path: "/finishing/Warehouse-line-summary-arpt",
    exact: true,
    name: "Warehouse Line Summary Report",
    component: WarehouseLineSummaryAudit,
    isPermission: "WarehouseLineSummaryAudit",
  },
  {
    path: "/finishing/challan-track-report",
    exact: true,
    name: "Challan Track Report",
    component: ChallanTrackReport,
    isPermission: "ChallanTrackReport",
  },
  {
    path: "/finishing/shipment-details-manual-report",
    exact: true,
    name: "Shipment Details Manual Report",
    component: ShipmentDetailsManualReport,
    isPermission: "ShipmentDetailsManualReport",
  },
  {
    path: "/finishing/custom-sample-report",
    exact: true,
    name: "Custom Sample Report",
    component: SOSLCustomSampleReport,
    isPermission: "SOSLCustomSampleReport",
  },
  {
    path: "/finishing/shipment-report-by-date",
    exact: true,
    name: "Shipment Report By Date",
    component: ShipmentByDateReport,
    isPermission: "ShipmentByDateReport",
  },

  {
    path: "/finishing/shipment-viber-report",
    exact: true,
    name: "Shipment Viber Report",
    component: ShipmentViberReport,
    isPermission: "ShipmentViberReport",
  },

  {
    path: "/finishing/date-wise-efficiency-report",
    exact: true,
    name: "Date Wise Poly Efficiency Report",
    component: DateWisePolyEfficiencyReport,
    isPermission: "DateWisePolyEfficiencyReport",
  },
  {
    path: "/finishing/send-finish-goods-report",
    exact: true,
    name: "Send Finish Goods Report",
    component: SendFinishGoodsReport,
    isPermission: "SendFinishGoodsReport",
  },
  {
    path: "/finishing/send-fg-upc-report",
    exact: true,
    name: "Packing Accuracy Report",
    component: SendFgUpcReport,
    isPermission: "SendFgUpcReport",
  },
  {
    path: "/finishing/send-ct-nwt-fg",
    exact: true,
    name: "Send CTN WT FG Report",
    component: SendCTNWTFG,
    isPermission: "SendCTNWTFG",
  },
  {
    path: "/finishing/po-transfer-report",
    exact: true,
    name: "Po Transfer Report",
    component: PoTransferReport,
    isPermission: "PoTransferReport",
  },
  {
    path: "/finishing/real-po-convert-report",
    exact: true,
    name: "Real Po Convert Report",
    component: RealPoConvertReport,
    isPermission: "RealPoConvertReport",
  },
  {
    path: "/finishing/warehouse-stock-received-report",
    exact: true,
    name: "Warehouse Stock Received Report",
    component: WarehouseStockReceivedReport,
    isPermission: "WarehouseStockReceivedReport",
  },
  {
    path: "/finishing/wh-stock-received-summary-report",
    exact: true,
    name: "Date Wise Warehouse Stock Received",
    component: WHStockReceivedSummaryRpt,
    isPermission: "WHStockReceivedSummaryRpt",
  },
  {
    path: "/finishing/date-wise-poly-hourly-report",
    exact: true,
    name: "Date Wise Poly Hourly Report",
    component: DateWisePolyHourlyReport,
    isPermission: "DateWisePolyHourlyReport",
  },
  {
    path: "/finishing/po-transfer",
    exact: true,
    name: "po transfer",
    component: PoTransfer,
    isPermission: "PoTransfer",
  },
  {
    path: "/finishing/po-transfer-order-create",
    exact: true,
    name: "po transfer order create",
    component: PoTransferOrderCreate,
    isPermission: "PoTransferOrderCreate",
  },
  {
    path: "/finishing/warehouse-season-transfer",
    exact: true,
    name: "warehouse season transfer",
    component: WHSeasonTransferCreate,
    isPermission: "WHSeasonTransferCreate",
  },
  {
    path: "/finishing/shipdateupdate",
    exact: true,
    name: "Shipdate Update",
    component: ShipdateUpdate,
    isPermission: "ShipdateUpdate",
  },
  {
    path: "/finishing/PoNameChange",
    exact: true,
    name: "Po Name Change",
    component: PoNameChange,
    isPermission: "PoNameChange",
  },
  {
    path: "/finishing/ColorNameChange",
    exact: true,
    name: "Color Name Change",
    component: ColorNameChange,
    isPermission: "ColorNameChange",
  },
  {
    path: "/finishing/inspection-report",
    exact: true,
    name: "Inspection Report",
    component: InspectionRep,
    isPermission: "InspectionRep",
  },
  {
    path: "/finishing/inspection-oql-report",
    exact: true,
    name: "Inspection OQL Report",
    component: InspectionOqlRep,
    isPermission: "InspectionOqlRep",
  },
  {
    path: "/finishing/inspection-blocking-rate-rep",
    exact: true,
    name: "Inspection Blocking Rate Report",
    component: InspectionBlockingRate,
    isPermission: "InspectionBlockingRate",
  },
  {
    path: "/finishing/inspection-defect-rep",
    exact: true,
    name: "Inspection Defect Report",
    component: InspectionDefect,
    isPermission: "InspectionDefect",
  },
  {
    path: "/finishing/inspection-offer-report",
    exact: true,
    name: "Inspection Offer",
    component: InspectionOffer,
    isPermission: "InspectionOffer",
  },
  {
    path: "/finishing/warehouse-stock-balance-report",
    exact: true,
    name: "Warehouse Stock Balance",
    component: WarehouseStockBalance,
    isPermission: "WarehouseStockBalance",
  },
  {
    path: "/finishing/buyer-wise-warehouse-stock-balance",
    exact: true,
    name: "Buyer Wise Warehouse Stock Balance",
    component: BuyerWiseWHStockBalance,
    isPermission: "BuyerWiseWHStockBalance",
  },
  {
    path: "/finishing/carton-scan-pending",
    exact: true,
    name: "Packing Carton Scan Pending",
    component: CartonScanPending,
    isPermission: "CartonScanPending",
  },
  {
    path: "/finishing/carton-recheck-requisition-issue",
    exact: true,
    name: "Carton Recheck Requisition Issue",
    component: CartonRecheckRequisitionIssue,
    isPermission: "CartonRecheckRequisitionIssue",
  },
  {
    path: "/finishing/wh-ship-stock-balance-rpt",
    exact: true,
    name: "Warehouse Previous Shipment & Stock Balance",
    component: WHShipStokBalance,
    isPermission: "WHShipStokBalance",
  },
  {
    path: "/finishing/warehouse-line-capacity/capacity-report",
    exact: true,
    name: "Warehouse Line Capacity Report",
    component: WarehouseLineCapacityReport,
    isPermission: "WarehouseLineCapacityReport",
  },
  {
    path: "/finishing/musok-challan-report",
    exact: true,
    name: "Musok Challan",
    component: MusokChallan,
    isPermission: "MusokChallan",
  },
  {
    path: "/finishing/musok-challan-6-2",
    exact: true,
    name: "Musok Challan 6-2",
    component: Musok62,
    isPermission: "Musok62",
  },

  {
    path: "/finishing/gps-tracker-report",
    exact: true,
    name: "GPS Tracker Report",
    component: GPSTrackerReport,
    isPermission: "GPSTrackerReport",
  },
  {
    path: "/finishing/cargo-dispatch-alter-report",
    exact: true,
    name: "Cargo Dispatch Alter Report",
    component: CargoDispatchAlterReport,
    isPermission: "CargoDispatchAlterReport",
  },
  {
    path: "/finishing/combined-packing-list-report",
    exact: true,
    name: "Combined Packing List Report",
    component: CombinedPackingList,
    isPermission: "CombinedPackingList",
  },
  {
    path: "/finishing/buyer-wise-packing-list-report",
    exact: true,
    name: "Buyer Wise Packing List Report",
    component: BuerWisePackingList,
    isPermission: "BuerWisePackingList",
  },
  {
    path: "/finishing/wh-stock-transfer-report",
    exact: true,
    name: "Warehouse Stock Transfer Report",
    component: WhStockTransfer,
    isPermission: "WhStockTransfer",
  },
  {
    path: "/finishing/wh-stock-trans-gatepass",
    exact: true,
    name: "Warehouse Stock Transfer Gate Pass",
    component: WhTransGatePass,
    isPermission: "WhTransGatePass",
  },
  {
    path: "/sample/req-issue-prod-del-by-date-between",
    exact: true,
    name: "Sample Req By Date Between",
    component: SampleReqIssueProdDelByDateBetween,
    isPermission: "SampleReqIssueProdDelByDateBetween",
  },

  {
    path: "/sample/sample-stock-balance",
    exact: true,
    name: "Sample Stock Balance",
    component: SampleStockBalance,
    isPermission: "SampleStockBalance",
  },
  {
    path: "/sample/sample-production-report",
    exact: true,
    name: "Sample Production",
    component: SampleProduction,
    isPermission: "SampleProduction",
  },
  {
    path: "/sample/internal-movement-report",
    exact: true,
    name: "Internal Movement Report",
    component: InternalMovementReport,
    isPermission: "InternalMovementReport",
  },
  {
    path: "/sample/pattern-master-daily-wrking-plan",
    exact: true,
    name: "Pattern Master Daily Working Plan",
    component: PatternMasterDailyWorkingPlan,
    isPermission: "PatternMasterDailyWorkingPlan",
  },
  {
    path: "/sample/sample-planning-report",
    exact: true,
    name: "Sample Planning",
    component: SamplePlanning,
    isPermission: "SamplePlanning",
  },
  {
    path: "/sample/sample-planning-2nd-report",
    exact: true,
    name: "Sample Planning 2",
    component: SamplePlanning2,
    isPermission: "SamplePlanning2",
  },
  {
    path: "/sample/SmpDateWiseLineIssue",
    exact: true,
    name: "Smp Date Wise Line Issue",
    component: SmpDateWiseLineIssue,
    isPermission: "SmpDateWiseLineIssue",
  },
  {
    path: "/sample/LinewiseStyleAllocation",
    exact: true,
    name: "Smp Line Wise Style Allocation",
    component: SmpLinewiseStyleAllocation,
    isPermission: "SmpLinewiseStyleAllocation",
  }, //R
  {
    path: "/sample/SmpGroupwiseStyleAllocation",
    exact: true,
    name: "Smp Group Wise Style Allocation",
    component: SmpGroupwiseStyleAllocation,
    isPermission: "SmpGroupwiseStyleAllocation",
  }, //R
  {
    path: "/sample/Smp-WIP",
    exact: true,
    name: "Sample WIP",
    component: SmpWIP,
    isPermission: "SmpWIP",
  }, //R
  {
    path: "/sample/SAMPLE-ON-TIME",
    exact: true,
    name: "SAMPLE ON TIME REPORT",
    component: SAMPLEONTIME,
    isPermission: "SAMPLEONTIME",
  }, //R

  {
    path: "/Quilting/Quilting-Production",
    exact: true,
    name: "Quilting Production",
    component: QuiltingProduction,
    isPermission: "QuiltingProduction",
  }, //R

  {
    path: "/sample/sample-stage-wise-sample-report",
    exact: true,
    name: "Stage Wise Sample",
    component: SampleStagewiseSample,
    isPermission: "SampleStagewiseSample",
  },
  {
    path: "/sample/sample-tracking-report",
    exact: true,
    name: "Sample Tracking",
    component: SampleData,
    isPermission: "SampleData",
  },
  /********************************************/
  /********************************************/
  /****************Store Start*****************/
  /********************************************/
  /********************************************/
  {
    path: "/store/setup/measurementunit/measurementunit-create",
    exact: true,
    name: "Create Measurement Unit",
    component: MeasurementUnitCreate,
    isPermission: "MeasurementUnitCreate",
  },
  {
    path: "/store/setup/measurementunit/measurementunit-edit/:Id",
    exact: true,
    name: "Edit Measurement Unit",
    component: MeasurementUnitEdit,
    isPermission: "MeasurementUnitEdit",
  },
  {
    path: "/store/setup/measurementunit/measurementunit-list",
    exact: true,
    name: "Measurement Unit List",
    component: MeasurementUnitList,
    isPermission: "MeasurementUnitList",
  },
  {
    path: "/store/setup/brand/brand-create",
    exact: true,
    name: "Create Brand",
    component: BrandCreate,
    isPermission: "BrandCreate",
  },
  {
    path: "/store/setup/brand/brand-edit/:Id",
    exact: true,
    name: "Edit Brand",
    component: BrandEdit,
    isPermission: "BrandEdit",
  },
  {
    path: "/store/setup/brand/brand-list",
    exact: true,
    name: "Brand List",
    component: BrandList,
    isPermission: "BrandList",
  },
  {
    path: "/store/setup/transporttype/transporttype-create",
    exact: true,
    name: "Create Transport Type",
    component: TransportTypeCreate,
    isPermission: "TransportTypeCreate",
  },
  {
    path: "/store/setup/transporttype/transporttype-edit/:Id",
    exact: true,
    name: "Edit Transport Type",
    component: TransportTypeEdit,
    isPermission: "TransportTypeEdit",
  },
  {
    path: "/store/setup/transporttype/transporttype-list",
    exact: true,
    name: "Transport Type List",
    component: TransportTypeList,
    isPermission: "TransportTypeList",
  },
  {
    path: "/store/setup/washtype/washtype-create",
    exact: true,
    name: "Create Wash Type",
    component: WashTypeCreate,
    isPermission: "WashTypeCreate",
  },
  {
    path: "/store/setup/washtype/washtype-edit/:Id",
    exact: true,
    name: "Edit Wash Type",
    component: WashTypeEdit,
    isPermission: "WashTypeEdit",
  },
  {
    path: "/store/setup/washtype/washtype-list",
    exact: true,
    name: "Wash Type List",
    component: WashTypeList,
    isPermission: "WashTypeList",
  },
  {
    path: "/store/setup/supplier/supplier-create",
    exact: true,
    name: "Create Supplier",
    component: SupplierCreate,
    isPermission: "SupplierCreate",
  },
  {
    path: "/store/setup/supplier/supplier-edit/:Id",
    exact: true,
    name: "Edit Supplier",
    component: SupplierEdit,
    isPermission: "SupplierEdit",
  },
  {
    path: "/store/setup/supplier/supplier-list",
    exact: true,
    name: "Supplier List",
    component: SupplierList,
    isPermission: "SupplierList",
  },
  {
    path: "/store/setup/storetype/storetype-create",
    exact: true,
    name: "Create StoreType",
    component: StoreTypeCreate,
    isPermission: "StoreTypeCreate",
  },
  {
    path: "/store/setup/storetype/storetype-edit/:Id",
    exact: true,
    name: "Edit StoreType",
    component: StoreTypeEdit,
    isPermission: "StoreTypeEdit",
  },
  {
    path: "/store/setup/storetype/storetype-list",
    exact: true,
    name: "StoreType List",
    component: StoreTypeList,
    isPermission: "StoreTypeList",
  },
  {
    path: "/store/setup/store/store-create",
    exact: true,
    name: "Create Store",
    component: StoreCreate,
    isPermission: "StoreCreate",
  },
  {
    path: "/store/setup/store/store-edit/:Id",
    exact: true,
    name: "Edit Store",
    component: StoreEdit,
    isPermission: "StoreEdit",
  },
  {
    path: "/store/setup/store/store-list",
    exact: true,
    name: "Store List",
    component: StoreMainList,
    isPermission: "StoreMainList",
  },

  {
    path: "/finishing/setup/warehouse-create",
    exact: true,
    name: "Create Warehouse",
    component: WarehouseCreate,
    isPermission: "WarehouseCreate",
  },
  {
    path: "/finishing/setup/warehouse-edit/:Id",
    exact: true,
    name: "Edit Warehouse",
    component: WarehouseEdit,
    isPermission: "WarehouseEdit",
  },
  {
    path: "/finishing/setup/warehouse-list",
    exact: true,
    name: "Warehouse List",
    component: WarehouseList,
    isPermission: "WarehouseList",
  },

  {
    path: "/store/setup/itemgroup/itemgroup-create",
    exact: true,
    name: "Create Item Group",
    component: ItemGroupCreate,
    isPermission: "ItemGroupCreate",
  },
  {
    path: "/store/setup/itemgroup/itemgroup-edit/:Id",
    exact: true,
    name: "Edit Item Group",
    component: ItemGroupEdit,
    isPermission: "ItemGroupEdit",
  },
  {
    path: "/store/setup/itemgroup/itemgroup-list",
    exact: true,
    name: "Item Group List",
    component: ItemGroupList,
    isPermission: "ItemGroupList",
  },

  {
    path: "/store/setup/itemcategory/itemcategory-create",
    exact: true,
    name: "Create Item Category",
    component: ItemCategoryCreate,
    isPermission: "ItemCategoryCreate",
  },
  {
    path: "/store/setup/itemcategory/itemcategory-edit/:Id",
    exact: true,
    name: "Edit Item Category",
    component: ItemCategoryEdit,
    isPermission: "ItemCategoryEdit",
  },
  {
    path: "/store/setup/itemcategory/itemcategory-list",
    exact: true,
    name: "Item Category List",
    component: ItemCategoryList,
    isPermission: "ItemCategoryList",
  },

  {
    path: "/store/setup/item/item-create",
    exact: true,
    name: "Create Item",
    component: ItemCreate,
    isPermission: "ItemCreate",
  },
  {
    path: "/store/setup/item/item-edit/:Id",
    exact: true,
    name: "Edit Item",
    component: ItemEdit,
    isPermission: "ItemEdit",
  },
  {
    path: "/store/setup/item/item-list",
    exact: true,
    name: "Item List",
    component: ItemMainList,
    isPermission: "ItemMainList",
  },

  {
    path: "/store/setup/color/color-create",
    exact: true,
    name: "Create Item Color",
    component: ItemColorCreate,
    isPermission: "ItemColorCreate",
  },
  {
    path: "/store/setup/color/color-edit/:Id",
    exact: true,
    name: "Edit Item Color",
    component: ItemColorEdit,
    isPermission: "ItemColorEdit",
  },
  {
    path: "/store/setup/color/color-list",
    exact: true,
    name: "Item  Color List",
    component: ItemColorList,
    isPermission: "ItemColorList",
  },

  {
    path: "/store/requirement-sheet/requirement-sheet-create",
    exact: true,
    name: "Create Requirement Sheet",
    component: RequirementSheetCreate,
    isPermission: "RequirementSheetCreate",
  },
  {
    path: "/store/requirement-sheet/requirement-sheet-edit/:Id",
    exact: true,
    name: "Edit Requirement Sheet",
    component: RequirementSheetEdit,
    isPermission: "RequirementSheetEdit",
  },
  {
    path: "/store/bin-management-list",
    exact: true,
    name: "Bin Management",
    component: BinManagement,
    isPermission: "BinManagement",
  },
  {
    path: "/store/requirement-sheet/requirement-sheet-list",
    exact: true,
    name: "Requirement Sheet List",
    component: RequirementSheetList,
    isPermission: "RequirementSheetList",
  },

  {
    path: "/fabric-library/material-collection/create",
    exact: true,
    name: "Create Material Collection",
    component: MaterialCollectionCreate,
    isPermission: "MaterialCollectionCreate",
  },
  {
    path: "/fabric-library/material-collection/edit/:Id",
    exact: true,
    name: "Edit Material Collection",
    component: MaterialCollectionEdit,
    isPermission: "MaterialCollectionEdit",
  },
  {
    path: "/fabric-library/material-collection/list",
    exact: true,
    name: "Material Collection List",
    component: MaterialCollectionList,
    isPermission: "MaterialCollectionList",
  },

  {
    path: "/fabric-library/composition/create",
    exact: true,
    name: "Create Composition",
    component: CompositionCreate,
    isPermission: "CompositionCreate",
  },
  {
    path: "/fabric-library/composition/edit/:Id",
    exact: true,
    name: "Edit Composition",
    component: CompositionEdit,
    isPermission: "CompositionEdit",
  },
  {
    path: "/fabric-library/composition/list",
    exact: true,
    name: "Composition List",
    component: CompositionList,
    isPermission: "CompositionList",
  },
  {
    path: "/fabric-library/st-code/generate",
    exact: true,
    name: "Generate ST CODE",
    component: StCodeCreate,
    isPermission: "StCodeCreate",
  },
  {
    path: "/fabric-library/st-code/edit/:Id",
    exact: true,
    name: "Edit ST CODE",
    component: StCodeEdit,
    isPermission: "StCodeEdit",
  },
  {
    path: "/fabric-library/st-code/list",
    exact: true,
    name: "ST CODE List",
    component: StCodeList,
    isPermission: "StCodeList",
  },
  {
    path: "/fabric/library/generate",
    exact: true,
    name: "Create Fabric Library",
    component: LibraryCreate,
    isPermission: "LibraryCreate",
  },
  {
    path: "/fabric/library/edit/:Id",
    exact: true,
    name: "Edit Fabric Library",
    component: LibraryEdit,
    isPermission: "LibraryEdit",
  },
  {
    path: "/fabric/library/LibraryCreateFromDevelopment/:buyer/:season/:style/:r3code/:color",
    exact: true,
    name: "Create Fabric Library",
    component: LibraryCreateFromDevelopment,
    isPermission: "LibraryCreateFromDevelopment",
  },
  {
    path: "/fabric/library/list",
    exact: true,
    name: "Fabric Library List",
    component: LibraryList,
    isPermission: "LibraryList",
  },

  {
    path: "/fabric-library/material/create",
    exact: true,
    name: "Create Material",
    component: MaterialCreate,
    isPermission: "MaterialCreate",
  },
  {
    path: "/fabric-library/material/edit/:Id",
    exact: true,
    name: "Edit Material",
    component: MaterialEdit,
    isPermission: "MaterialEdit",
  },
  {
    path: "/fabric-library/material/list",
    exact: true,
    name: "Material List",
    component: MaterialList,
    isPermission: "MaterialList",
  },
  {
    path: "/fabric-library/fabric-subtype/create",
    exact: true,
    name: "Create Fabric SubType",
    component: CreateFabricSubType,
    isPermission: "CreateFabricSubType",
  },
  {
    path: "/fabric-library/fabric-subtype/edit/:Id",
    exact: true,
    name: "Edit Fabric SubType",
    component: EditFabricSubType,
    isPermission: "EditFabricSubType",
  },
  {
    path: "/fabric-library/fabric-subtype/list",
    exact: true,
    name: "Fabric SubType List",
    component: FabricSubTypeList,
    isPermission: "FabricSubTypeList",
  },
  {
    path: "/store/itemlist/dailyissue",
    exact: true,
    name: "Item List By Daily Issue",
    component: DailyIssueLineWise,
    isPermission: "DailyIssueLineWise",
  },

  {
    path: "/store/out-of-factory-transfer/requisition/list",
    exact: true,
    name: "Transfer Requisition List",
    component: TransferRequisitionList,
    isPermission: "TransferRequisitionList",
  },

  {
    path: "/store/out-of-factory-transfer/requisition/create",
    exact: true,
    name: "Create Transfer Requisition",
    component: TransferRequisitionCreate,
    isPermission: "TransferRequisitionCreate",
  },
  {
    path: "/store/out-of-factory-transfer/requisition/edit/:Id",
    exact: true,
    name: "Edit  Transfer Requisition",
    component: TransferRequisitionEdit,
    isPermission: "TransferRequisitionEdit",
  },
  //===============Library==================||

  {
    path: "/library/accessories/link-stcode",
    exact: true,
    name: "Link St Code",
    component: LinkStCodeCreate,
    isPermission: "LinkStCodeCreate",
  },
  {
    path: "/library/accessories/edit-link-stcode/:Id",
    exact: true,
    name: "Edit Linked St Code",
    component: LinkStCodeEdit,
    isPermission: "LinkStCodeEdit",
  },
  {
    path: "/library/accessories/LinkStCodeFromDevelopment/:buyer/:season/:style/:r3code/:color",
    exact: true,
    name: "Link Library",
    component: LinkStCodeFromDevelopment,
    isPermission: "LinkStCodeFromDevelopment",
  },
  {
    path: "/library/accessories/stcode-link-list",
    exact: true,
    name: "Material List",
    component: LinkStCodeList,
    isPermission: "LinkStCodeList",
  },

  {
    path: "/library/accessories-setup/create-type",
    exact: true,
    name: "Create Accessories Type",
    component: CreateAccessoriesType,
    isPermission: "CreateAccessoriesType",
  },
  {
    path: "/library/accessories-setup/edit-type/:Id",
    exact: true,
    name: "Edit Accessories Type",
    component: EditAccessoriesType,
    isPermission: "EditAccessoriesType",
  },
  {
    path: "/library/accessories-setup/type-list",
    exact: true,
    name: "Accessories Type List",
    component: AccessoriesTypeList,
    isPermission: "AccessoriesTypeList",
  },
  {
    path: "/library/accessories-setup/create-dropdown-value",
    exact: true,
    name: "Create Dropdown Value Assign",
    component: CreateDropDownValueAssign,
    isPermission: "CreateDropDownValueAssign",
  },
  {
    path: "/library/accessories-setup/edit-dropdown-value/:Id",
    exact: true,
    name: "Edit Dropdown Value Assign",
    component: EditDropDownValueAssign,
    isPermission: "EditDropDownValueAssign",
  },
  {
    path: "/library/accessories-setup/dropdown-value-list",
    exact: true,
    name: "Dropdown Value Assign List",
    component: DropDownValueAssignList,
    isPermission: "DropDownValueAssignList",
  },
  {
    path: "/library/accessories-setup/attribute-tag",
    exact: true,
    name: "Create Attribute Tag",
    component: AttributeTagCreate,
    isPermission: "AttributeTagCreate",
  },
  {
    path: "/library/accessories-setup/edit-attribute-tag/:Id",
    exact: true,
    name: "Edit Create Attribute Tag",
    component: AttributeTagEdit,
    isPermission: "AttributeTagEdit",
  },
  {
    path: "/library/accessories-setup/attribute-tag-list",
    exact: true,
    name: "Attribute Tag List",
    component: AttributeTagList,
    isPermission: "AttributeTagList",
  },
  {
    path: "/library/accessories/generate-code",
    exact: true,
    name: "Generate Accessories Code",
    component: AccessoriesCodeCreate,
    isPermission: "AccessoriesCodeCreate",
  },
  {
    path: "/library/accessories/edit-code/:Id",
    exact: true,
    name: "Edit Accessories Code",
    component: AccessoriesCodeEdit,
    isPermission: "AccessoriesCodeEdit",
  },
  {
    path: "/library/accessories/code-list",
    exact: true,
    name: "Accessories Code List",
    component: AccessoriesCodeList,
    isPermission: "AccessoriesCodeList",
  },
  //===============End Library==================||
  {
    path: "/fabric-library/material-category/create",
    exact: true,
    name: "Create Material Category",
    component: MaterialCategoryCreate,
    isPermission: "MaterialCategoryCreate",
  },
  {
    path: "/fabric-library/material-category/edit/:Id",
    exact: true,
    name: "Edit Material Category",
    component: MaterialCategoryEdit,
    isPermission: "MaterialCategoryEdit",
  },
  {
    path: "/fabric-library/material-category/list",
    exact: true,
    name: "Material Category List",
    component: MaterialCategoryList,
    isPermission: "MaterialCategoryList",
  },
  {
    path: "/fabric-library/design/create",
    exact: true,
    name: "Create Design / Structure",
    component: DesignCreate,
    isPermission: "DesignCreate",
  },
  {
    path: "/fabric-library/design/edit/:Id",
    exact: true,
    name: "Edit Design / Structure",
    component: DesignEdit,
    isPermission: "DesignEdit",
  },
  {
    path: "/fabric-library/design/list",
    exact: true,
    name: "Design / Structure List",
    component: DesignList,
    isPermission: "DesignList",
  },
  {
    path: "/fabric-library/Dyeing/create",
    exact: true,
    name: "Create Dyeing",
    component: DyeingCreate,
    isPermission: "DyeingCreate",
  },
  {
    path: "/fabric-library/Dyeing/edit/:Id",
    exact: true,
    name: "Edit Dyeing",
    component: DyeingEdit,
    isPermission: "DyeingEdit",
  },
  {
    path: "/fabric-library/Dyeing/list",
    exact: true,
    name: "Dyeing List",
    component: DyeingList,
    isPermission: "DyeingList",
  },

  {
    path: "/fabric-library/Finishing/create",
    exact: true,
    name: "Create Finishing",
    component: FinishingCreate,
    isPermission: "FinishingCreate",
  },
  {
    path: "/fabric-library/Finishing/edit/:Id",
    exact: true,
    name: "Finishing Edit",
    component: FinishingEdit,
    isPermission: "FinishingEdit",
  },
  {
    path: "/fabric-library/Finishing/list",
    exact: true,
    name: "Finishing List",
    component: FinishingList,
    isPermission: "FinishingList",
  },

  {
    path: "/fabric-library/Certification/create",
    exact: true,
    name: "Create Certification",
    component: CertificationCreate,
    isPermission: "CertificationCreate",
  },
  {
    path: "/fabric-library/Certification/edit/:Id",
    exact: true,
    name: "Certification Edit",
    component: CertificationEdit,
    isPermission: "CertificationEdit",
  },
  {
    path: "/fabric-library/Certification/list",
    exact: true,
    name: "Certification List",
    component: CertificationList,
    isPermission: "CertificationList",
  },

  {
    path: "/store/pp-meeting-status/meeting-status-create",
    exact: true,
    name: "Create PP Meeting Status",
    component: PPMeetingStatusCreate,
    isPermission: "PPMeetingStatusCreate",
  },
  {
    path: "/store/pp-meeting-status/meeting-status-edit/:Id",
    exact: true,
    name: "Edit PP Meeting Status",
    component: PPMeetingStatusEdit,
    isPermission: "PPMeetingStatusEdit",
  },
  {
    path: "/store/pp-meeting-status/meeting-status-list",
    exact: true,
    name: "PP Meeting Status List",
    component: PPMeetingStatusList,
    isPermission: "PPMeetingStatusList",
  },

  //--------------Factory Consumption Req
  {
    path: "/gatepass/ppc-msample-return-create",
    exact: true,
    name: "Merchant Production Sample Return Create",
    component: GpPpcSmpReturnCreate,
    isPermission: "GpPpcSmpReturnCreate",
  },
  {
    path: "/gatepass/ppc-msample-return-edit/:Id",
    exact: true,
    name: "Merchant Production Sample Return Edit",
    component: GpPpcSmpReturnEdit,
    isPermission: "GpPpcSmpReturnEdit",
  },
  {
    path: "/gatepass/ppc-msample-return-list",
    exact: true,
    name: "Merchant Production Sample Return List",
    component: GpPpcSmpReturnList,
    isPermission: "GpPpcSmpReturnList",
  },
  {
    path: "/gatepass/ppc-marchan-smp-return-list",
    exact: true,
    name: "Merchant Production Sample Return List",
    component: MPpcSmpReturnList,
    isPermission: "MPpcSmpReturnList",
  },
  {
    path: "/gatepass/ppc-marchan-smp-return/:Id",
    exact: true,
    name: "Merchant Production Sample Return",
    component: MPpcSmpReturnEdit,
    isPermission: "MPpcSmpReturnEdit",
  },
  {
    path: "/merchandising/factory-consumption/costing-req-create",
    exact: true,
    name: "Create F.Costing Consumption Req",
    component: FCostingConsumptionReqCreate,
    isPermission: "FCostingConsumptionReqCreate",
  },
  {
    path: "/merchandising/factory-consumption/costing-req-edit/:Id",
    exact: true,
    name: "Edit F.Costing Consumption Req",
    component: FCostingConsumptionReqEdit,
    isPermission: "FCostingConsumptionReqEdit",
  },
  {
    path: "/merchandising/factory-consumption/costing-req-view/:Id",
    exact: true,
    name: "View F.Costing Consumption Req",
    component: FCostingConsumptionReqView,
    isPermission: "FCostingConsumptionReqView",
  },
  {
    path: "/merchandising/factory-consumption/costing-req-list",
    exact: true,
    name: "F.Costing Consumption Req List",
    component: FCostingConsumptionReqList,
    isPermission: "FCostingConsumptionReqList",
  },
  {
    path: "/merchandising/factory-consumption/view-costing-req-list",
    exact: true,
    name: "View F.Costing Consumption Req List",
    component: ViewFCostingConsumptionReqList,
    isPermission: "ViewFCostingConsumptionReqList",
  },
  //--------------End Factory Consumption Req

  //--------------Accessories Gatepass
  {
    path: "/factory-merchandising/prouction/accessories-requisition-create",
    exact: true,
    name: "Create Accessories Requisition",
    component: AccessoriesGatepassCreate,
    isPermission: "AccessoriesGatepassCreate",
  },
  {
    path: "/factory-merchandising/prouction/accessories-requisition-edit/:Id",
    exact: true,
    name: "Edit Accessories Requisition",
    component: AccessoriesGatepassEdit,
    isPermission: "AccessoriesGatepassEdit",
  },
  {
    path: "/factory-merchandising/prouction/accessories-requisition-list",
    exact: true,
    name: "Accessories Requisition List",
    component: AccessoriesGatepassList,
    isPermission: "AccessoriesGatepassList",
  },
  //--------------End Accessories Gatepass
  {
    path: "/factory-merchandising/prouction/sample-requisition-create",
    exact: true,
    name: "Create Production Sample Requisition",
    component: MerchantSampleRequisitionCreate,
    isPermission: "MerchantSampleRequisitionCreate",
  },
  {
    path: "/factory-merchandising/prouction/sample-requisition-edit/:Id",
    exact: true,
    name: "Edit Production Sample Requisition",
    component: MerchantSampleRequisitionEdit,
    isPermission: "MerchantSampleRequisitionEdit",
  },
  {
    path: "/factory-merchandising/prouction/sample-requisition-view/:Id/:IsApproved/:IsDeclined",
    exact: true,
    name: "View Production Sample Requisition",
    component: MerchantSampleRequisitionView,
    isPermission: "MerchantSampleRequisitionView",
  },
  {
    path: "/ppc/production-sample-disburse-view/:Id/:IsApproved/:IsDeclined",
    exact: true,
    name: "View Production Sample Disburse",
    component: MerchantDisburseView,
    isPermission: "MerchantDisburseView",
  },
  {
    path: "/ppc/merchant-sample-return/:Id/:IsApproved/:IsDeclined",
    exact: true,
    name: "Merchant Sample Return Entry",
    component: MerchantSampleReturnEntry,
    isPermission: "MerchantSampleReturnEntry",
  },
  {
    path: "/factory-merchandising/prouction/sample-requisition-list",
    exact: true,
    name: "Production Sample Requisition List",
    component: MerchantSampleRequisitionList,
    isPermission: "MerchantSampleRequisitionList",
  },
  {
    path: "/factory-merchandising/prouction/sample-requisition-approval-list",
    exact: true,
    name: "Production Sample Requisition Apporval List",
    component: MerchantSampleRequisitionSeniorApproval,
    isPermission: "MerchantSampleRequisitionSeniorApproval",
  },

  {
    path: "/factory-merchandising/smpl-disburse-approval-list",
    exact: true,
    name: "Sample Received List",
    component: MerchantDisburseApprovalList,
    isPermission: "MerchantDisburseApprovalList",
  },
  {
    path: "/ppc/sample-disburse-approval-view/:Id/:IsApproved/:IsDeclined",
    exact: true,
    name: "View SMPL Disburse Approval",
    component: MerchantDisburseApprovalView,
    isPermission: "MerchantDisburseApprovalView",
  },
  {
    path: "/factory-merchandising/prouction/sample-requisition-accept",
    exact: true,
    name: "Production Sample Requisition Accept",
    component: MerchantSampleRequisitionAccept,
    isPermission: "MerchantSampleRequisitionAccept",
  },
  {
    path: "/factory-merchandising/prouction/merchant-accessories-requisition-accept",
    exact: true,
    name: "Merchant Accessories Requisition Accept",
    component: MerchantAccessoriesRequisitionAccept,
    isPermission: "MerchantAccessoriesRequisitionAccept",
  },
  {
    path: "/factory-merchandising/prouction/MerchantOrderStatus/Merchant-Order-Status",
    exact: true,
    name: "Merchant Order Status",
    component: MerchantOrderStatus,
    isPermission: "MerchantOrderStatus",
  }, //R
  {
    path: "/ppc/accessories-disburse-approval-view/:Id/:IsApproved/:IsDeclined",
    exact: true,
    name: "View Accessories Approval",
    component: MerchantAccessoriesRequisitionView,
    isPermission: "MerchantAccessoriesRequisitionView",
  },
  {
    path: "/ppc/accessories-disburse-view/:Id/:IsApproved/:IsDeclined",
    exact: true,
    name: "View Accessories Disburse",
    component: AccessoriesDisburseView,
    isPermission: "AccessoriesDisburseView",
  },
  {
    path: "/factory-merchandising/prouction/merchant-accessories-requisition-disburse",
    exact: true,
    name: "Merchant Accessories Requisition Disburse",
    component: MerchantAccessoriesRequisitionDisburse,
    isPermission: "MerchantAccessoriesRequisitionDisburse",
  },
  {
    path: "/factory-merchandising/prouction/sample/requisition-disburse",
    exact: true,
    name: "Prod Sample Requisition Disburse",
    component: MerchantSampleRequisitionDisburse,
    isPermission: "MerchantSampleRequisitionDisburse",
  },
  {
    path: "/factory-merchandising/prouction/merchant-sample/return",
    exact: true,
    name: "Merchant Sample Return",
    component: MerchantSampleReturnList,
    isPermission: "MerchantSampleReturnList",
  },
  {
    path: "/store/requirement-sheet-list",
    exact: true,
    name: "Requirement Sheet List Report",
    component: RequirementSheetRpt,
    isPermission: "RequirementSheetRpt",
  },
  {
    path: "/store/goods-received-report",
    exact: true,
    name: "Goods Received Report",
    component: GoodsReceivedReport,
    isPermission: "GoodsReceivedReport",
  },
  {
    path: "/store/requision-list-report",
    exact: true,
    name: "Requision List Report",
    component: RequisionListReport,
    isPermission: "RequisionListReport",
  },
  {
    path: "/store/merchant-material-status",
    exact: true,
    name: "Material Tracking Status",
    component: MrcntMaterialStatus,
    isPermission: "MrcntMaterialStatus",
  },
  {
    path: "/store/rack-bin-scan",
    exact: true,
    name: "Rack Bin Scan",
    component: RackBinDetails,
    isPermission: "RackBinDetails",
  },
  {
    path: "/store/requirement-sheet-details",
    exact: true,
    name: "Requirement Sheet Number Wise Details Report",
    component: RequirementSheetDetailRpt,
    isPermission: "RequirementSheetDetailRpt",
  },
  {
    path: "/store/grn-report",
    exact: true,
    name: "GRN Report",
    component: GrnReport,
    isPermission: "GrnReport",
  },
  {
    path: "/store/Grn-Report-PO-Wise",
    exact: true,
    name: "GRN Report PO Wise",
    component: GrnReportPOWise,
    isPermission: "GrnReportPOWise",
  },
  {
    path: "/store/fabric-issue-details",
    exact: true,
    name: "Fabric Issue Details",
    component: FabricIssueDetails,
    isPermission: "FabricIssueDetails",
  },
  {
    path: "/store/accessories-issue",
    exact: true,
    name: "Accessories Issue",
    component: AccessoriesIssue,
    isPermission: "AccessoriesIssue",
  },
  {
    path: "/store/common-item-receive",
    exact: true,
    name: "Common Item Report",
    component: Commonitemrcv,
    isPermission: "Commonitemrcv",
  },
  {
    path: "/store/common-item-balance",
    exact: true,
    name: "Common Item Balance",
    component: CommonItemBalance,
    isPermission: "CommonItemBalance",
  },
  {
    path: "/store/inspection-fail-report",
    exact: true,
    name: "Inspection Fail Report",
    component: InspectionFailReport,
    isPermission: "InspectionFailReport",
  },
  {
    path: "/fg/itemcheck-report",
    exact: true,
    name: "FG Item Position Check",
    component: WarehouseItemCheck,
    isPermission: "WarehouseItemCheck",
  },

  {
    path: "/store/stock-balance",
    exact: true,
    name: "Store Balance",
    component: StoreStockBalance,
    isPermission: "StoreStockBalance",
  },
  {
    path: "/store/stock-ageing-report",
    exact: true,
    name: "Store Ageing  Report",
    component: StoreAgeingReport,
    isPermission: "StoreAgeingReport",
  },

  {
    path: "/store/stock-balance-with-order",
    exact: true,
    name: "Store Balance With Order",
    component: CheckBalanceWithOrder,
    isPermission: "CheckBalanceWithOrder",
  },

  {
    path: "/reports/planning/material-tracking",
    exact: true,
    name: "Material Tracking",
    component: MaterialTracking,
    isPermission: "MaterialTracking",
  },

  // {
  //   path: "/store/grn/grn-create/:Invoice/:BuyerId/:SeasonId/:BomId",
  //   exact: true,
  //   name: "Create GRN",
  //   component: GrnCreate,
  //   isPermission: "GrnCreate",
  // },
  {
    path: "/store/grn/grn-list-edit/:Id",
    exact: true,
    name: "Create GRN",
    component: GrnCreate,
    isPermission: "GrnCreate",
  },

  {
    path: "/store/grn/Grn-entry",
    exact: true,
    name: "Create GRN",
    component: GrnEdit,
    isPermission: "GrnEdit",
  },
  {
    path: "/store/grn/grn-list",
    exact: true,
    name: "GRN List",
    component: GrnList,
    isPermission: "GrnList",
  },

  {
    path: "/store/grn-issue/issue-edit/:Id",
    exact: true,
    name: "Fabric Issue Edit",
    component: GrnIssueCreate,
    isPermission: "GrnIssueCreate",
  },
  {
    path: "/store/grn-issue/issue/:Id",
    exact: true,
    name: " Fabric Issue",
    component: GrnIssueEdit,
    isPermission: "GrnIssueEdit",
  },
  {
    path: "/store/grn-issue/issue-list",
    exact: true,
    name: "Grn Issue List",
    component: GrnIssueList,
    isPermission: "GrnIssueList",
  },

  {
    path: "/store/quilting-req-issue/:Id",
    exact: true,
    name: "Qualting Requsition Issue",
    component: QuiltingReqIssue,
    isPermission: "QuiltingReqIssue",
  },
  {
    path: "/store/quilting-req-issue-list",
    exact: true,
    name: "Qualting Requsition Issue List",
    component: QuiltingReqIssueList,
    isPermission: "QuiltingReqIssueList",
  },

  {
    path: "/store/material-summary-status",
    exact: true,
    name: "Material Summary Status",
    component: StoreMaterialSummaryStatus,
    isPermission: "StoreMaterialSummaryStatus",
  },
  {
    path: "/store/accessories/req-create",
    exact: true,
    name: "Requisition  Create",
    component: AccessoriesRequisitionCreate,
    isPermission: "AccessoriesRequisitionCreate",
  },
  {
    path: "/store/accessories/requisition/:Id",
    exact: true,
    name: "Requisition Edit",
    component: AccessoriesRequisitionEdit,
    isPermission: "AccessoriesRequisitionEdit",
  },
  {
    path: "/store/accessories/requisition-list",
    exact: true,
    name: "Requisition List",
    component: AccessoriesRequisitionList,
    isPermission: "AccessoriesRequisitionList",
  },

  {
    path: "/cutting/accessories/line-req-create",
    exact: true,
    name: "Accessories Requisition  Create",
    component: LineAccessoriesRequisitionCreate,
    isPermission: "LineAccessoriesRequisitionCreate",
  },

  {
    path: "/cutting/accessories/line-requisition/:Id",
    exact: true,
    name: "Accessories Requisition Edit",
    component: LineAccessoriesRequisitionEdit,
    isPermission: "LineAccessoriesRequisitionEdit",
  },
  {
    path: "/cutting/accessories/line-requisition-list",
    exact: true,
    name: "Accessories Requisition List",
    component: LineAccessoriesRequisitionList,
    isPermission: "LineAccessoriesRequisitionList",
  },

  {
    path: "/store/sample-grn-issue/:Id",
    exact: true,
    name: "Sample Material Issue",
    component: SampleGrnIssueCreate,
    isPermission: "SampleGrnIssueCreate",
  },
  {
    path: "/store/sample-grn-issue-edit/:SampleRequisitionId/:MaterialRequisitionId",
    exact: true,
    name: "Sample Material Issue Edit",
    component: SampleGrnIssueEdit,
    isPermission: "SampleGrnIssueEdit",
  },
  {
    path: "/store/sample-material-issue-list",
    exact: true,
    name: "Sample Material Issue List",
    component: SampleGrnMaterialIssueList,
    isPermission: "SampleGrnMaterialIssueList",
  },
  {
    path: "/store/sample-material-issue-rec-list",
    exact: true,
    name: "Sample Material Issue Received List",
    component: SmpMaterialIssueRecList,
    isPermission: "SmpMaterialIssueRecList",
  },
  {
    path: "/store/sample-material-issue-received/:Id",
    exact: true,
    name: "Sample Material Issue Received",
    component: SmpMaterialIssueReceived,
    isPermission: "SmpMaterialIssueReceived",
  },
  {
    path: "/store/fabric/fabric-transfer",
    exact: true,
    name: "Fabric Transfer",
    component: FabricStockTransferCreate,
    isPermission: "FabricStockTransferCreate",
  },

  {
    path: "/store/fabric/transfer-edit/:Id",
    exact: true,
    name: " Fabric Transfer Edit",
    component: FabricStockTransferEdit,
    isPermission: "FabricStockTransferEdit",
  },
  {
    path: "/store/fabric-transfer/list",
    exact: true,
    name: "fabric transfer List",
    component: FabricStockTransferList,
    isPermission: "FabricStockTransferList",
  },

  {
    path: "/store/roll/create-roll",
    exact: true,
    name: "Create Roll",
    component: RollCreate,
    isPermission: "RollCreate",
  },
  {
    path: "/store/roll/edit/:buyerid/:seasonid/:invoiceno",
    exact: true,
    name: "Edit Roll",
    component: RollEdit,
    isPermission: "RollEdit",
  },
  {
    path: "/store/roll/roll-list",
    exact: true,
    name: "Roll List",
    component: RollList,
    isPermission: "RollList",
  },
  {
    path: "/store/inspection/inspection-create",
    exact: true,
    name: "Create Inspection",
    component: GrnInspectionCreate,
    isPermission: "GrnInspectionCreate",
  },
  {
    path: "/store/inspection/inspection/:Id",
    exact: true,
    name: "Edit Inspection",
    component: GrnInspectionEdit,
    isPermission: "GrnInspectionEdit",
  },
  {
    path: "/store/inspection/inspection-list",
    exact: true,
    name: "Inspection List",
    component: GrnInspectionList,
    isPermission: "GrnInspectionList",
  },
  {
    path: "/store/fabric-defect-pareto-chart",
    exact: true,
    name: "Fabric Defect Pareto Chart",
    component: FabricDefectPareto,
    isPermission: "FabricDefectPareto",
  },
  {
    path: "/store/inspection-scan/inspection-scan-create",
    exact: true,
    name: "Create Inspection By Scan",
    component: InspectionByScanCreate,
    isPermission: "InspectionByScanCreate",
  },
  {
    path: "/store/inspection-scan/inspection-scan/:Id",
    exact: true,
    name: "Edit Inspection By Scan",
    component: InspectionByScanEdit,
    isPermission: "InspectionByScanEdit",
  },
  {
    path: "/store/inspection-scan/inspection-scan-list",
    exact: true,
    name: "Inspection By Scan List",
    component: InspectionByScanList,
    isPermission: "InspectionByScanList",
  },

  {
    path: "/store/inspection/gsm-shrinkage",
    exact: true,
    name: "gsm shrinkage",
    component: GsmAndShrinkageCreate,
    isPermission: "GsmAndShrinkageCreate",
  },
  {
    path: "/store/inspection/gsm-shrinkage/:Id",
    exact: true,
    name: "Edit gsm shrinkage",
    component: GsmAndShrinkageEdit,
    isPermission: "GsmAndShrinkageEdit",
  },
  {
    path: "/store/inspection/gsm-shrinkage-list",
    exact: true,
    name: "Gsm And Shrinkage",
    component: GsmAndShrinkageList,
    isPermission: "GsmAndShrinkageList",
  },
  {
    path: "/store/inspection/:Id",
    exact: true,
    name: "Edit Inspection",
    component: InspectionEdit,
    isPermission: "InspectionEdit",
  },
  {
    path: "/store/inspection-list",
    exact: true,
    name: "Inspection List",
    component: Inspection,
    isPermission: "Inspection",
  },
  {
    path: "/store/goods-received/goods-received-create",
    exact: true,
    name: "Create Goods Received",
    component: StoreGoodsReceivedCreate,
    isPermission: "StoreGoodsReceivedCreate",
  },
  {
    path: "/store/store-scan",
    exact: true,
    name: "Store Scan",
    component: StoreScan,
    isPermission: "StoreScan",
  },
  {
    path: "/store/goods-received/goods-received-edit/:Id",
    exact: true,
    name: "Edit Goods Received",
    component: StoreGoodsReceivedEdit,
    isPermission: "StoreGoodsReceivedEdit",
  },
  {
    path: "/store/goods-received/goods-received-list",
    exact: true,
    name: "Goods Received List",
    component: StoreGoodsReceivedList,
    isPermission: "StoreGoodsReceivedList",
  },
  {
    path: "/store/setup/warehouse-location/location-create",
    exact: true,
    name: "Create Warehouse Location",
    component: WarehouseLocationCreate,
    isPermission: "WarehouseLocationCreate",
  },
  {
    path: "/store/setup/warehouse-location/location-edit/:Id",
    exact: true,
    name: "Edit Warehouse Location",
    component: WarehouseLocationEdit,
    isPermission: "WarehouseLocationEdit",
  },
  {
    path: "/store/setup/warehouse-location/location-list",
    exact: true,
    name: "Warehouse Location List",
    component: WarehouseLocationList,
    isPermission: "WarehouseLocationList",
  },
  {
    path: "/store/setup/invoicereceived/invoice-received-create",
    exact: true,
    name: "Create Invoice Received",
    component: InvoiceReceivedCreate,
    isPermission: "InvoiceReceivedCreate",
  },
  {
    path: "/store/setup/invoicereceived/invoice-received-edit/:Id",
    exact: true,
    name: "Edit Invoice Received",
    component: InvoiceReceivedEdit,
    isPermission: "InvoiceReceivedEdit",
  },
  {
    path: "/store/setup/invoicereceived/invoice-received-list",
    exact: true,
    name: "Invoice Received List",
    component: InvoiceReceivedList,
    isPermission: "InvoiceReceivedList",
  },
  {
    path: "/store/warehouse-status",
    exact: true,
    name: "Warehouse Report",
    component: StoreWarehouseStatus,
    isPermission: "StoreWarehouseStatus",
  },

  {
    path: "/store/accessories/issue-create/:Id",
    exact: true,
    name: "Accessories Issue",
    component: GrnAccessoriesIssueCreate,
    isPermission: "GrnAccessoriesIssueCreate",
  },

  {
    path: "/store/accessories/issue-edit/:Id",
    exact: true,
    name: " Accessories Issue Edit",
    component: GrnAccessoriesIssueEdit,
    isPermission: "GrnAccessoriesIssueEdit",
  },
  {
    path: "/store/issue-project/accessories/issue-list",
    exact: true,
    name: "Accessories Issue List",
    component: GrnAccessoriesIssueList,
    isPermission: "GrnAccessoriesIssueList",
  },

  /********************************************/
  /********************************************/
  /*****************Store end******************/
  /********************************************/
  /********************************************/

  //opex start
  {
    path: "/opx/board",
    exact: true,
    name: "Opx Board",
    component: OpxBoard,
    isPermission: "OpxBoard",
  },
  {
    path: "/opex/board-mgt",
    exact: true,
    name: "Opx Board Mgt",
    component: OpxBoardMgt,
    isPermission: "OpxBoardMgt",
  },
  {
    path: "/opex/setup/problem-type-create",
    exact: true,
    name: "Create Problem Type",
    component: ProblemTypeCrete,
    isPermission: "ProblemTypeCrete",
  },
  {
    path: "/opex/setup/dept-depthead/depthead-create",
    exact: true,
    name: "Create Dept DeptHead",
    component: DeptDeptHeadCreate,
    isPermission: "DeptDeptHeadCreate",
  },
  {
    path: "/opex/setup/problem-type-edit/:Id",
    exact: true,
    name: "Edit Problem Type",
    component: ProblemTypeEdit,
    isPermission: "ProblemTypeEdit",
  },
  {
    path: "/opex/setup/problem-type-list",
    exact: true,
    name: "Problem Type List",
    component: ProblemTypeList,
    isPermission: "ProblemTypeList",
  },
  {
    path: "/opex/problem_collection_and_solution/problem_collection_create",
    exact: true,
    name: "Problem Collection Create",
    component: ProblemCollectionCreate,
    isPermission: "ProblemCollectionCreate",
  },
  {
    path: "/opex/problem_collection_and_solution/problem_collection_edit/:Id",
    exact: true,
    name: "Edit Problem Collection",
    component: ProblemCollectionEdit,
    isPermission: "ProblemCollectionEdit",
  },
  {
    path: "/opex/problem_collection_and_solution/problem_collection_list",
    exact: true,
    name: "Problem Collection List",
    component: ProblemCollectionList,
    isPermission: "ProblemCollectionList",
  },
  {
    path: "/opex/problem_collection_and_solution/solution",
    exact: true,
    name: "Solution",
    component: Solution,
    isPermission: "Solution",
  },
  {
    path: "/Opx/OpxReport",
    exact: true,
    name: "Opex Report",
    component: OpxReport,
    isPermission: "OpxReport",
  },

  // opex end

  {
    path: "/fin/create-price",
    exact: true,
    name: "Create price",
    component: CreateStyleWisePrice,
    isPermission: "CreateStyleWisePrice",
  },
  {
    path: "/fin/edit-price/:Id",
    exact: true,
    name: "Edit price",
    component: EditStyleWisePrice,
    isPermission: "EditStyleWisePrice",
  },
  {
    path: "/fin/price-list",
    exact: true,
    name: "price List",
    component: StyleWisePriceList,
    isPermission: "StyleWisePriceList",
  },
  {
    path: "/fin/warehoure-line-capacity-create",
    exact: true,
    name: "Create Warehoure Line Capacity",
    component: WarehouseLineCapacityCreate,
    isPermission: "WarehouseLineCapacityCreate",
  },

  {
    path: "/fin/create-opening-stock",
    exact: true,
    name: "Create Opening Stock",
    component: WarehouseOpeningStockCreate,
    isPermission: "WarehouseOpeningStockCreate",
  },
  {
    path: "/fin/edit-opening-stock/:Id",
    exact: true,
    name: "Edit Opening Stock",
    component: EditWarehouseOpeningStock,
    isPermission: "EditWarehouseOpeningStock",
  },
  {
    path: "/fin/opening-stock-list",
    exact: true,
    name: "Opening Stock List",
    component: WarehouseOpeningStockList,
    isPermission: "WarehouseOpeningStockList",
  },
  {
    path: "/realpo/po-list",
    exact: true,
    name: "Real Po Convert",
    component: RealPoList,
    isPermission: "RealPoList",
  },

  {
    path: "/assort-real-po-convert",
    exact: true,
    name: "Assort Real Po Convert",
    component: AssortRealPoConvert,
    isPermission: "AssortRealPoConvert",
  },
  {
    path: "/realpo/real-po-carton-Back",
    exact: true,
    name: "Real Po Carton Back",
    component: RealPoConvertBack,
    isPermission: "RealPoConvertBack",
  },
  {
    path: "/store/accessories/issue",
    exact: true,
    name: "Accessories Issue",
    component: AccessoriesIssueCreate,
    isPermission: "AccessoriesIssueCreate",
  },
  {
    path: "/store/accessories/issue/:Id",
    exact: true,
    name: "Accessories Issue Edit",
    component: AccessoriesIssueEdit,
    isPermission: "AccessoriesIssueEdit",
  },
  {
    path: "/store/accessories/issue-list",
    exact: true,
    name: "Accessories Issue List",
    component: AccessoriesIssueList,
    isPermission: "AccessoriesIssueList",
  },
  {
    path: "/store/approval-user-setup-create",
    exact: true,
    name: "Approval User Setup",
    component: ApprovalUserSetupCreate,
    isPermission: "ApprovalUserSetupCreate",
  },
  {
    path: "/store/approval-user-setup-edit/:Id",
    exact: true,
    name: "Approval User Edit",
    component: ApprovalUserSetupEdit,
    isPermission: "ApprovalUserSetupEdit",
  },
  {
    path: "/store/approval-user-setup-list",
    exact: true,
    name: "Approval UserSetup List",
    component: ApprovalUserSetupList,
    isPermission: "ApprovalUserSetupList",
  },

  {
    path: "/store/stock-general-item-approve-list",
    exact: true,
    name: "Stock General Item Requisition Approve List",
    component: GeneralItemAppList,
    isPermission: "GeneralItemAppList",
  },

  {
    path: "/store/stock-general-item-approval/:Id",
    exact: true,
    name: "Stock General Item Requisition Approval",
    component: StockDeliveryReqApproval,
    isPermission: "StockDeliveryReqApproval",
  },
  {
    path: "/store/stock-storeitem-approval/:Id",
    exact: true,
    name: "Store and General Item Requsition Approve",
    component: StoreItemApproval,
    isPermission: "StoreItemApproval",
  },
  {
    path: "/store/stock-store-item-approval-list",
    exact: true,
    name: "Store and general Item Requsition Approve List",
    component: StoreItemAppList,
    isPermission: "StoreItemAppList",
  },

  {
    path: "/store/store-item-disburse/:Id",
    exact: true,
    name: "Store and general Item Requisition Disburse",
    component: StoreItemDisburse,
    isPermission: "StoreItemDisburse",
  },
  {
    path: "/store/store-item-disburse-list",
    exact: true,
    name: "Store and general Item Requisition Disburse List",
    component: StoreItemDisburseList,
    isPermission: "StoreItemDisburseList",
  },
  {
    path: "/store/stock-item-delivery-req-create",
    exact: true,
    name: "Stock Item Delivery Requisition Create",
    component: StockDeliveryReqCreate,
    isPermission: "StockDeliveryReqCreate",
  },
  {
    path: "/store/stock-item-delivery-req-edit/:Id",
    exact: true,
    name: "Stock Item Delivery Requisition Edit",
    component: StockDeliveryReqEdit,
    isPermission: "StockDeliveryReqEdit",
  },
  {
    path: "/store/stock-item-delivery-req-list",
    exact: true,
    name: "Stock Item Delivery Requisition List",
    component: StockDeliveryReqList,
    isPermission: "StockDeliveryReqList",
  },
  {
    path: "/finishing/viber-photo-report",
    exact: true,
    name: "Viber Photo Report",
    component: ViberPhotoReport,
    isPermission: "ViberPhotoReport",
  },
  {
    path: "/qa/inspection-details",
    exact: true,
    name: "Inspection Details Report",
    component: QualityAssurance,
    isPermission: "QualityAssurance",
  },
  {
    path: "/qa/accessories-trims",
    exact: true,
    name: "Accessories and Trims Inspection Report",
    component: AccessoriesAndTrimsInspection,
    isPermission: "AccessoriesAndTrimsInspection",
  },

  {
    path: "/qa/iquality-of-fabric",
    exact: true,
    name: "Quality Of Fabric",
    component: QualityOfFabric,
    isPermission: "QualityOfFabric",
  },
  {
    path: "/qa/report/gsm-shrinkage",
    exact: true,
    name: "Gsm and Shrinkage Report",
    component: GsmAndShrinkageReport,
    isPermission: "GsmAndShrinkageReport",
  },
  {
    path: "/qa/report/shrinkage",
    exact: true,
    name: "Shrinkage Report",
    component: ShrinkageReport,
    isPermission: "ShrinkageReport",
  },
  {
    path: "/qa/report/csv-shade",
    exact: true,
    name: "csv and shade Report",
    component: CsvAndShadeReport,
    isPermission: "CsvAndShadeReport",
  },
  {
    path: "/qa/report/csv-report",
    exact: true,
    name: "csv Report",
    component: CsvReport,
    isPermission: "CsvReport",
  },
  {
    path: "/qa/report/Ins-Claim-Reports",
    exact: true,
    name: "Ins Claim Reports",
    component: InsClaimReports,
    isPermission: "InsClaimReports",
  }, //R
  {
    path: "/qa/report/Cut-Panel-Inspection-Report",
    exact: true,
    name: "Cut Panel Inspection Report",
    component: CutPanelInspectionReport,
    isPermission: "CutPanelInspectionReport",
  }, //R
  {
    path: "/reports/mgmt-report",
    exact: true,
    name: "MGMT Report",
    component: MGMTReport,
    isPermission: "MGMTReport",
  },
  {
    path: "/reports/mgmt-cutToShip",
    exact: true,
    name: "Cut To Ship",
    component: CutToShip,
    isPermission: "CutToShip",
  },
  {
    path: "/reports/mgmt-cutToShip-details",
    exact: true,
    name: "Cut To Ship Details",
    component: CutToShipDetails,
    isPermission: "CutToShipDetails",
  },
  {
    path: "/reports/mgmt-cutToShip-details-view",
    exact: true,
    name: "Cut To Ship Details view",
    component: CutToShipDetailsView,
    isPermission: "CutToShipDetailsView",
  },
  {
    path: "/reports/mgmt-upcoming-ship-status",
    exact: true,
    name: "Up Coming Ship Status",
    component: UpComingShipStatus,
    isPermission: "UpComingShipStatus",
  },
  {
    path: "/ppc/wash/buyer-factory",
    exact: true,
    name: "Buyer Recommended Factory Setup",
    component: BuyerWiseFactoryCreate,
    isPermission: "BuyerWiseFactoryCreate",
  },
  {
    path: "/ppc/wash/buyer-factory-edit/:Id",
    exact: true,
    name: "Buyer Recommended Factory Edit",
    component: BuyerWiseFactoryEdit,
    isPermission: "BuyerWiseFactoryEdit",
  },
  {
    path: "/ppc/wash/buyer/factory-list",
    exact: true,
    name: "Buyer Recommended Factory List",
    component: BuyerWiseFactoryList,
    isPermission: "BuyerWiseFactoryList",
  },

  {
    path: "/ppc/wash/style-declare",
    exact: true,
    name: "Style Declare",
    component: StylewiseWashDeclareCreate,
    isPermission: "StylewiseWashDeclareCreate",
  },
  {
    path: "/ppc/wash/style-declare-edit/:Id",
    exact: true,
    name: "Style Declare Edit",
    component: StylewiseWashDeclareEdit,
    isPermission: "StylewiseWashDeclareEdit",
  },
  {
    path: "/ppc/wash/style-declare-list",
    exact: true,
    name: "Style Declare List",
    component: StylewiseWashDeclareList,
    isPermission: "StylewiseWashDeclareList",
  },

  {
    path: "/store/material-inventory-handover",
    exact: true,
    name: "Inventory Status",
    component: GoodsReceiveWithDate,
    isPermission: "GoodsReceiveWithDate",
  },
  {
    path: "/ppc/wash/send-to-wash",
    exact: true,
    name: "Send To Wash",
    component: SendToWashCreate,
    isPermission: "SendToWashCreate",
  },

  {
    path: "/ppc/wash/send-to-wash-edit/:Id",
    exact: true,
    name: "Edit Wash Sent",
    component: SendToWashEdit,
    isPermission: "SendToWashEdit",
  },
  {
    path: "/ppc/wash/send-to-wash-list",
    exact: true,
    name: "Wash Sent List",
    component: SendToWashList,
    isPermission: "SendToWashList",
  },

  {
    path: "/ppc/wash/wash-receive",
    exact: true,
    name: "Wash Receive",
    component: WashReceiveSummaryCreate,
    isPermission: "WashReceiveSummaryCreate",
  },
  {
    path: "/ppc/wash/wash-receive-edit/:Id",
    exact: true,
    name: "Edit Wash Receive",
    component: WashReceiveSummaryEdit,
    isPermission: "WashReceiveSummaryEdit",
  },
  {
    path: "/ppc/wash/wash-receive-list",
    exact: true,
    name: "Wash Receive List",
    component: WashReceiveSummaryList,
    isPermission: "WashReceiveSummaryList",
  },
  {
    path: "/qa/mill-performance",
    exact: true,
    name: "Mill Performance Report",
    component: MillPerformance,
    isPermission: "MillPerformance",
  },
  {
    path: "/ie/effidap/production_process",
    exact: true,
    name: "EFFIDAP Data Process",
    component: EffiDapProcess,
    isPermission: "EffiDapProcess",
  },
  {
    path: "/productionorder/hodatamgmt/dataprocess",
    exact: true,
    name: "Head Office PO Process",
    component: HODataProess,
    isPermission: "HODataProess",
  },
  {
    path: "/productionorder/hodatamgmt/po_received",
    exact: true,
    name: "Head Office PO Process ",
    component: HO_Po_Received,
    isPermission: "HO_Po_Received",
  },

  //---------------- Ho Data Connection ------------------
  {
    path: "/productionorder/ho-style-mgmt/style-dataprocess",
    exact: true,
    name: "Head Office Style Process",
    component: Ho_style_data_process,
    isPermission: "Ho_style_data_process",
  },
  {
    path: "/productionorder/ho-style-mgmt/style_received",
    exact: true,
    name: "HO STYLE Received",
    component: HO_Style_Received,
    isPermission: "HO_Style_Received",
  },
  {
    path: "/productionorder/ho-style-mgmt/style-receive/:Id",
    exact: true,
    name: "Head Office Style Receive",
    component: HO_Style_Received_By_ID,
    isPermission: "HO_Style_Received_By_ID",
  },
  {
    path: "/ho-data-connection/smp-requisition/dataprocess",
    exact: true,
    name: "Head Office Sample Requisition Process",
    component: Ho_smp_requisition_data_process,
    isPermission: "Ho_smp_requisition_data_process",
  },
  {
    path: "/ho-data-connection/smp-requisition/receive",
    exact: true,
    name: "Head Office Sample Requisition Receive",
    component: Ho_smp_requisition_data_received,
    isPermission: "Ho_smp_requisition_data_received",
  },
  {
    path: "/ho-data-connection/smp-requisition/receivebyId/:Id/:ColorName",
    exact: true,
    name: "Head Office Sample Requisition Receive",
    component: Ho_smp_requisition_data_received_By_Id,
    isPermission: "Ho_smp_requisition_data_received_By_Id",
  },
  {
    path: "/ho-data-connection/bom-data-process",
    exact: true,
    name: "Head Office Bom Data Process",
    component: Ho_Bom_data_process,
    isPermission: "Ho_Bom_data_process",
  },
  {
    path: "/ho-data-connection/booking-data-process",
    exact: true,
    name: "Head Office Booking Data Process",
    component: Ho_Booking_data_process,
    isPermission: "Ho_Booking_data_process",
  },

  {
    path: "/ho-data-connection/bom-data-list",
    exact: true,
    name: "Head Office Bom Data List",
    component: Ho_Bom_data_list,
    isPermission: "Ho_Bom_data_list",
  },
  {
    path: "/ho-data-connection/bom-data-received/:Id/:R3Code/:Color",
    exact: true,
    name: "Head Office Bom Data Received",
    component: Ho_Bom_Req_data_received,
    isPermission: "Ho_Bom_Req_data_received",
  },
  {
    path: "/ho-data-connection/booking-data-received/:Id",
    exact: true,
    name: "Head Office Booking Data Received",
    component: Ho_Booking_data_received,
    isPermission: "Ho_Booking_data_received",
  },

  {
    path: "/ho-data-connection/requirement-booking-data-process",
    exact: true,
    name: "Head Office Requirement and  Booking Data Process",
    component: Ho_Requirement_Booking_data_process,
    isPermission: "Ho_Requirement_Booking_data_process",
  },

  //---------------- Ho Data Connection ------------------

  {
    path: "/ppc/wash/gatepass-list",
    exact: true,
    name: "Gatepass List",
    component: GatepassListList,
    isPermission: "GatepassListList",
  },

  {
    path: "/store/common-item/create",
    exact: true,
    name: "Create Common-item ",
    component: CommonItemCreate,
    isPermission: "CommonItemCreate",
  },
  {
    path: "/store/common-item/edit/:Id",
    exact: true,
    name: "Edit Common-item",
    component: CommonItemEdit,
    isPermission: "CommonItemEdit",
  },
  {
    path: "/store/common-item/list",
    exact: true,
    name: "Common-item List",
    component: CommonItemList,
    isPermission: "CommonItemList",
  },

  {
    path: "/store/common-item-issue/create",
    exact: true,
    name: "Create Common-item-issue",
    component: CommonItemIssueCreate,
    isPermission: "CommonItemIssueCreate",
  },
  {
    path: "/store/common-item-issue/edit/:Id",
    exact: true,
    name: "Edit Common-item-issue",
    component: CommonItemIssueEdit,
    isPermission: "CommonItemIssueEdit",
  },
  {
    path: "/store/common-item-issue/list",
    exact: true,
    name: "Common-item-issue List",
    component: CommonItemIssueList,
    isPermission: "CommonItemIssueList",
  },
  {
    path: "/store/roll-rack-management",
    exact: true,
    name: "Store Roll and Rack Management",
    component: RollLocationManagement,
    isPermission: "RollLocationManagement",
  },
  {
    path: "/store/grn-issue-by-scan/:Id",
    exact: true,
    name: "Grn Issue By Scan",
    component: GrnIssueByScanCreate,
    isPermission: "GrnIssueByScanCreate",
  },
  {
    path: "/store/grn-issue-by-scan-edit/:Id",
    exact: true,
    name: "Grn Issue By Scan",
    component: GrnIssueByScanEdit,
    isPermission: "GrnIssueByScanEdit",
  },
  {
    path: "/store/grn-issue-by-scan-list",
    exact: true,
    name: "Grn Issue By Scan List",
    component: GrnIssueByScanList,
    isPermission: "GrnIssueByScanList",
  },
  {
    path: "/store/mobile/roll-status-check",
    exact: true,
    name: "Scan by Mobile",
    component: RollStatusCheckByScan,
    isPermission: "RollStatusCheckByScan",
  },

  {
    path: "/store/opening-stock",
    exact: true,
    name: "Opening Stock Create",
    component: OpeningStockStoreCreate,
    isPermission: "OpeningStockStoreCreate",
  },
  {
    path: "/store/opening-stock/:buyerId/:seasonId/:style/:receiveDate",
    exact: true,
    name: "Edit Opening Stock",
    component: OpeningStockStoreEdit,
    isPermission: "OpeningStockStoreEdit",
  },
  {
    path: "/store/opening-stock-list",
    exact: true,
    name: "opening-stock List",
    component: OpeningStockStoreList,
    isPermission: "OpeningStockStoreList",
  },
  {
    path: "/store/roll-rack-management-manual",
    exact: true,
    name: "Store Roll and Rack Management Manually",
    component: RollLocationManagementManual,
    isPermission: "RollLocationManagementManual",
  },
  {
    path: "/store/accessories-trim/inspection",
    exact: true,
    name: "Accessories and Trims",
    component: AccessoriesAndTrims,
    isPermission: "AccessoriesAndTrims",
  },
  {
    path: "/store/fabric-relaxation-list",
    exact: true,
    name: "Fabric Relaxation",
    component: FabricRelaxationList,
    isPermission: "FabricRelaxationList",
  },
  {
    path: "/store/fabric-relaxation-create",
    exact: true,
    name: "Fabric Relaxation Create",
    component: FabricRelaxationCreate,
    isPermission: "FabricRelaxationCreate",
  },
  {
    path: "/store/fabric-relaxation-edit/:buyerId/:seasonId/:buyDate/:styleId",
    exact: true,
    name: "Fabric Relaxation Edit",
    component: FabricRelaxationEdit,
    isPermission: "FabricRelaxationEdit",
  },
  // **********************************************Sample Start**********************************************
  {
    path: "/sample/sample-requisition-list",
    exact: true,
    name: "Sample requisition List",
    component: SampleRequisitionList,
    isPermission: "SampleRequisitionList",
  },

  {
    path: "/sample/sample-requisition",
    exact: true,
    name: "Sample Requisition",
    component: SampleRequisitionCreate,
    isPermission: "SampleRequisitionCreate",
  },
  {
    path: "/sample/sample-requisition-edit/:Id",
    exact: true,
    name: "Sample Requisition Edit",
    component: SampleRequisitionEdit,
    isPermission: "SampleRequisitionEdit",
  },
  {
    path: "/sample/sample-requisition-copy/:Id",
    exact: true,
    name: "Sample Requisition Copy",
    component: SampleRequisitionCopy,
    isPermission: "SampleRequisitionCopy",
  },
  {
    path: "/sample/mockup-requisition-list",
    exact: true,
    name: "Mockup Requisition",
    component: MockupRequisitionList,
    isPermission: "MockupRequisitionList",
  },
  {
    path: "/sample/mockup-requisition-create",
    exact: true,
    name: "Create Mockup Requisition",
    component: MockupRequisitionCreate,
    isPermission: "MockupRequisitionCreate",
  },
  {
    path: "/sample/mockup-requisition-edit/:Id",
    exact: true,
    name: "Mockup Requisition Edit",
    component: MockupRequisitionEdit,
    isPermission: "MockupRequisitionEdit",
  },

  {
    path: "/sample/mockup-requisition-list-View",
    exact: true,
    name: "Mockup Requisition List",
    component: MockupRequisitionViewList,
    isPermission: "MockupRequisitionViewList",
  },

  {
    path: "/sample/mockup-requisition-View/:Id",
    exact: true,
    name: "Mockup Requisition view",
    component: MockupRequisitionViewAll,
    isPermission: "MockupRequisitionViewAll",
  },

  {
    path: "/sample/mockup-requisition-status",
    exact: true,
    name: "Mockup Requisition Status",
    component: MockupRequisitionApprovalList,
    isPermission: "MockupRequisitionApprovalList",
  },
  {
    path: "/sample/mockup-requisition-view/:Id",
    exact: true,
    name: "Mockup Requisition View",
    component: MockupRequisitionView,
    isPermission: "MockupRequisitionView",
  },
  {
    path: "/sample/sample-delivery-req-List",
    exact: true,
    name: "Sample Delivery Requisition List",
    component: SampleDeliveryReqList,
    isPermission: "SampleDeliveryReqList",
  },
  {
    path: "/sample/sample-delivery-req-view/:Id",
    exact: true,
    name: "Sample Delivery Requisition",
    component: SampleDeliveryReqView,
    isPermission: "SampleDeliveryReqView",
  },

  {
    path: "/sample/sample-stock-delivery-requisition-List",
    exact: true,
    name: "Sample Stock Delivery Requisition List ",
    component: SampleDeliveryReqOpeningList,
    isPermission: "SampleDeliveryReqOpeningList",
  },

  {
    path: "/sample/sample-stock-delivery-requisition-create",
    exact: true,
    name: "Sample Stock Delivery Requisition  Create ",
    component: SampleDeliveryReqOpeningCreate,
    isPermission: "SampleDeliveryReqOpeningCreate",
  },

  {
    path: "/sample/sample-stock-delivery-requisition-edit/:Id",
    exact: true,
    name: "Sample Stock Delivery Requisition Edit ",
    component: SampleDeliveryReqOpeningEdit,
    isPermission: "SampleDeliveryReqOpeningEdit",
  },

  {
    path: "/sample/process-stock",
    exact: true,
    name: "Process Stock ",
    component: StockProcessList,
    isPermission: "StockProcessList",
  },
  {
    path: "/sample/process-stock-opening",
    exact: true,
    name: "Process Stock Opening ",
    component: StockProcessCreate,
    isPermission: "StockProcessCreate",
  },
  {
    path: "/sample/sample-requisition-list-view",
    exact: true,
    name: "Sample requisition List",
    component: SmpRequisitionViewList,
    isPermission: "SmpRequisitionViewList",
  },
  {
    path: "/sample/sample-projection-view",
    exact: true,
    name: "Sample Projection View",
    component: SmpProjectionView,
    isPermission: "SmpProjectionView",
  },
  //in (sample Management -> Color Group) Menu
  {
    path: "/sample/smp-requisition-details-view/:Id/:ColorName",
    exact: true,
    name: "Sample Requisition Details",
    component: RequisitionViewDetails,
    isPermission: "RequisitionViewDetails",
  },

  {
    path: "/sample/smp-requisition-view/:Id",
    exact: true,
    name: "Sample Requisition View",
    component: SmpRequisitionView,
    isPermission: "SmpRequisitionView",
  },

  {
    path: "/sample/sample-requisition-list-styleimage",
    exact: true,
    name: "Sample requisition List",
    component: RequisitionList,
    isPermission: "RequisitionList",
  },
  {
    path: "/sample/sample-cad-job-list",
    exact: true,
    name: "Cad Job List",
    component: SampleRequisitionsList,
    isPermission: "SampleRequisitionsList",
  },
  {
    path: "/sample/pa-final-prod-entry",
    exact: true,
    name: "PPC Final Prod Entry",
    component: PAFinalProdEntry,
    isPermission: "PAFinalProdEntry",
  },
  {
    path: "/sample/smp-final-delivery-requisition-view/:Id",
    exact: true,
    name: "Sample Final Delivery Requisition",
    component: SampleFinalDeliveryReqView,
    isPermission: "SampleFinalDeliveryReqView",
  },
  {
    path: "/sample/smp-requisition-styleimage/:Id",
    exact: true,
    name: "Sample Requisition Style Size Image",
    component: RequisitionStyleSizeImage,
    isPermission: "RequisitionStyleSizeImage",
  },

  {
    path: "/sample/sample-materials-requisition-list",
    exact: true,
    name: "Sample Materials Requisition List",
    component: SampleMaterialsRequisitionList,
    isPermission: "SampleMaterialsRequisitionList",
  },
  {
    path: "/sample/sample-materials-requisition-create",
    exact: true,
    name: "Sample Materials Requisition Create",
    component: SampleMaterialsRequisitionCreate,
    isPermission: "SampleMaterialsRequisitionCreate",
  },
  {
    path: "/sample/sample-materials-requisition-edit/:Id",
    exact: true,
    name: "Sample Materials Requisition Edit",
    component: SampleMaterialsRequisitionEdit,
    isPermission: "SampleMaterialsRequisitionEdit",
  },

  {
    path: "/sample/sample-received-list",
    exact: true,
    name: "Sample Received List",
    component: MaterialsReqAcceptList,
    isPermission: "MaterialsReqAcceptList",
  },
  {
    path: "/sample/scan-sample-requisition",
    exact: true,
    name: "Scan Sample Requisition",
    component: ScanSampleRequisition,
    isPermission: "ScanSampleRequisition",
  },
  {
    path: "/sample/sample-received/:Id",
    exact: true,
    name: "Sample Received",
    component: MaterialsRequisitionAccept,
    isPermission: "MaterialsRequisitionAccept",
  },
  {
    path: "/sample/sample-task-list",
    exact: true,
    name: "Sample Task List",
    component: WorkFlowList,
    isPermission: "WorkFlowList",
  },
  {
    path: "/sample/sample-task-create",
    exact: true,
    name: "Sample Task Create",
    component: WorkFlowCreate,
    isPermission: "WorkFlowCreate",
  },
  {
    path: "/sample/sample-task-edit/:Id",
    exact: true,
    name: "Sample Task Edit",
    component: WorkFlowEdit,
    isPermission: "WorkFlowEdit",
  },
  // Here is Sample Stage and Expiry
  {
    path: "/sample/sample-stage-expiry-list",
    exact: true,
    name: "Sample Stage And Expiry List",
    component: SampleStageExpiryList,
    isPermission: "SampleStageExpiryList",
  },
  {
    path: "/sample/sample-stage-expiry-create",
    exact: true,
    name: "Sample Stage And Expiry Create",
    component: SampleStageExpiryCreate,
    isPermission: "SampleStageExpiryCreate",
  },
  {
    path: "/sample/sample-stage-expiry-edit/:Id",
    exact: true,
    name: "Sample Stage And Expiry Edit",
    component: SampleStageExpiryEdit,
    isPermission: "SampleStageExpiryEdit",
  },

  {
    path: "/sample/sample-commoninfo-list",
    exact: true,
    name: "Commoninfo List",
    component: CommoninfoList,
    isPermission: "CommoninfoList",
  },
  {
    path: "/sample/sample-style-techpack-list",
    exact: true,
    name: "Style Techpack List",
    component: StyleTechPackList,
    isPermission: "StyleTechPackList",
  },
  {
    path: "/sample/sample-commoninfo-create",
    exact: true,
    name: "Commoninfo Create",
    component: CommoninfoCreate,
    isPermission: "CommoninfoCreate",
  },
  {
    path: "/sample/sample-commoninfo-edit/:Id",
    exact: true,
    name: "Commoninfo Edit",
    component: CommoninfoEdit,
    isPermission: "CommoninfoEdit",
  },

  {
    path: "/sample/pattern-check/:Id",
    exact: true,
    name: "Pattern Check",
    component: PatternCheck,
    isPermission: "PatternCheck",
  },
  {
    path: "/sample/costing-pattern-check/:Id",
    exact: true,
    name: "Costing Pattern Check",
    component: CostingPatternCheck,
    isPermission: "CostingPatternCheck",
  },

  {
    path: "/sample/pattern-check-list",
    exact: true,
    name: "Pattern Check List",
    component: PatternCheckGrid,
    isPermission: "PatternCheckGrid",
  },
  {
    path: "/sample/marker-verify/:Id",
    exact: true,
    name: "Marker Verify",
    component: MarkerVerify,
    isPermission: "MarkerVerify",
  },
  {
    path: "/sample/marker-verify-costing/:Id",
    exact: true,
    name: "Marker Costing Verify",
    component: MarkerVerifyCosting,
    isPermission: "MarkerVerifyCosting",
  },
  {
    path: "/sample/marker-verify-list",
    exact: true,
    name: "Marker Verify List",
    component: MarkerVerifyGrid,
    isPermission: "MarkerVerifyGrid",
  },
  {
    path: "/sample/flash-meeting-list",
    exact: true,
    name: "Review Meeting",
    component: SampleFlashMeetingList,
    isPermission: "SampleFlashMeetingList",
  },
  {
    path: "/sample/discrepancy-list",
    exact: true,
    name: "Discrepancy",
    component: SampleDiscrepancyList,
    isPermission: "SampleDiscrepancyList",
  },
  {
    path: "/sample/marker-print-list",
    exact: true,
    name: "Marker Print List",
    component: MarkerPrintGrid,
    isPermission: "MarkerPrintGrid",
  },
  {
    path: "/sample/check-and-verify-printed-marker-and-hard-pattern/:Id",
    exact: true,
    name: "Printed Marker & Hard Pattern",
    component: CheckAndVerifyPrintedMarkerAndHardPattern,
    isPermission: "CheckAndVerifyPrintedMarkerAndHardPattern",
  },
  {
    path: "/sample/check-and-verify-printed-marker-and-hard-pattern-list",
    exact: true,
    name: "Printed Marker & Hard Pattern List",
    component: CheckAndVerifyPrintedMarkerAndHardPatternGrid,
    isPermission: "CheckAndVerifyPrintedMarkerAndHardPatternGrid",
  },
  {
    path: "/sample/sewing-inline-qc-comments/:Id",
    exact: true,
    name: "Sewing InLine Qc Comments",
    component: SewingInLineQcComments,
    isPermission: "SewingInLineQcComments",
  },
  {
    path: "/sample/inline-qc-comments-list",
    exact: true,
    name: "Sample Inline QC Comments List",
    component: SewingInLineQcCommentsGrid,
    isPermission: "SewingInLineQcCommentsGrid",
  },
  {
    path: "/sample/final-qc/:Id",
    exact: true,
    name: "Final Qc",
    component: FinalQc,
    isPermission: "FinalQc",
  },
  {
    path: "/sample/final-qc-list",
    exact: true,
    name: "Final Qc List",
    component: FinalQcGrid,
    isPermission: "FinalQcGrid",
  },
  {
    path: "/sample/sample-review-commnets-list",
    exact: true,
    name: "Sample Review Commnets",
    component: SampleReviewCommnets,
    isPermission: "SampleReviewCommnets",
  },
  {
    path: "/sample/delivery-list",
    exact: true,
    name: "Delivery List Single",
    component: DeliveryGrid,
    isPermission: "DeliveryGrid",
  },
  {
    path: "/sample/delivery-list-multi",
    exact: true,
    name: "Delivery List Multi",
    component: MultiDeliveryGrid,
    isPermission: "MultiDeliveryGrid",
  },
  {
    path: "/sample/stock-delivery-list",
    exact: true,
    name: "Delivery List",
    component: StockDeliveryGrid,
    isPermission: "StockDeliveryGrid",
  },
  {
    path: "/sample/stock-multi-delivery-list",
    exact: true,
    name: "Stock Multi Delivery",
    component: StockMultiDeliveryGrid,
    isPermission: "StockMultiDeliveryGrid",
  },
  {
    path: "/sample/sample-requisiton-delivery-list",
    exact: true,
    name: "Sample Requisiton Delivery List",
    component: SampleReqDelivery,
    isPermission: "SampleReqDelivery",
  },
  {
    path: "/sample/sample-requisiton-delivery-view/:Id/:DeliveryNo",
    exact: true,
    name: "Sample Requisiton Delivery View",
    component: SampleReqDeliveryView,
    isPermission: "SampleReqDeliveryView",
  },

  {
    path: "/sample/sample-requisiton-delivery-stock-list",
    exact: true,
    name: "Sample Requisiton Delivery Stock List",
    component: SampleReqDeliveryStock,
    isPermission: "SampleReqDeliveryStock",
  },
  {
    path: "/sample/sample-requisiton-delivery-stock-view/:Id",
    exact: true,
    name: "Sample Requisiton Delivery Stock View",
    component: SampleReqDeliveryStockView,
    isPermission: "SampleReqDeliveryStockView",
  },
  {
    path: "/sample/delivery-return-manual",
    exact: true,
    name: "Sample Delivery Return Manual",
    component: SampleDeliveryReturnManual,
    isPermission: "SampleDeliveryReturnManual",
  },
  {
    path: "/sample/delivery-return-scan",
    exact: true,
    name: "Sample Delivery Return Scan",
    component: SampleDeliveryReturnScan,
    isPermission: "SampleDeliveryReturnScan",
  },
  {
    path: "/sample/sample-delivery-rfid-release",
    exact: true,
    name: "Sample Delivery RFID Release",
    component: RfidRelease,
    isPermission: "RfidRelease",
  },
  {
    path: "/sample/buyer-comments-list",
    exact: true,
    name: "Buyer Comments List",
    component: BuyerCommentsGrid,
    isPermission: "BuyerCommentsGrid",
  },

  {
    path: "/sample/buyer-ie-smv-create",
    exact: true,
    name: "IE Buyer SMV Create",
    component: BuyerIeSmvCreate,
    isPermission: "BuyerIeSmvCreate",
  },
  {
    path: "/sample/buyer-ie-smv-edit/:Id/:Version",
    exact: true,
    name: "Ie Buyer SMV Edit",
    component: BuyerIeSmvEdit,
    isPermission: "BuyerIeSmvEdit",
  },
  {
    path: "/sample/buyer-ie-smv-list",
    exact: true,
    name: "Ie Buyer SMV List",
    component: BuyerIeSmvList,
    isPermission: "BuyerIeSmvList",
  },
  {
    path: "/sample/smp-buyer-ie-smv-create",
    exact: true,
    name: "IE Buyer SMV Create",
    component: SMPBuyerIeSmvCreate,
    isPermission: "SMPBuyerIeSmvCreate",
  },
  {
    path: "/sample/smp-buyer-ie-smv-edit/:Id/:Version",
    exact: true,
    name: "Ie Buyer SMV Edit",
    component: SMPBuyerIeSmvEdit,
    isPermission: "SMPBuyerIeSmvEdit",
  },
  {
    path: "/sample/smp-buyer-ie-smv-list",
    exact: true,
    name: "Ie Buyer SMV List",
    component: SMPBuyerIeSmvList,
    isPermission: "SMPBuyerIeSmvList",
  },
  {
    path: "/sample/received-marker-by-cutting-list",
    exact: true,
    name: "Recieved Marker By Cutting List",
    component: ReceivedMarkerByCuttingGrid,
    isPermission: "ReceivedMarkerByCuttingGrid",
  },
  {
    path: "/sample/cutting-process-list",
    exact: true,
    name: "Cutting Process List",
    component: CuttingProcess,
    isPermission: "CuttingProcess",
  },
  {
    path: "/sample/cutting-parts-check-list",
    exact: true,
    name: "Cutting parts Check",
    component: CuttingPartsCheck,
    isPermission: "CuttingPartsCheck",
  },
  {
    path: "/sample/upload-sample-opening-stock",
    exact: true,
    name: "Upload Sample Opening Stock",
    component: UploadSampleOpeningStock,
    isPermission: "UploadSampleOpeningStock",
  },
  {
    path: "/sample/generate-sample-opening-stock-sticker",
    exact: true,
    name: "Generate Opening Stock Sticker",
    component: SampleOpeningStockGenerateSticker,
    isPermission: "SampleOpeningStockGenerateSticker",
  },
  {
    path: "/sample/pattern-re-check-approval",
    exact: true,
    name: "Pattern Re-Check & Approval",
    component: PatternReCheckGrid,
    isPermission: "PatternReCheckGrid",
  },
  {
    path: "/sample/pattern-dfx",
    exact: true,
    name: "DXF",
    component: SampleDFXList,
    isPermission: "SampleDFXList",
  },
  {
    path: "/sample/pattern-down-area",
    exact: true,
    name: "Down Area",
    component: SampleDownArea,
    isPermission: "SampleDownArea",
  },
  {
    path: "/sample/pattern-make",
    exact: true,
    name: "Pattern Make",
    component: SamplePatternList,
    isPermission: "SamplePatternList",
  },
  {
    path: "/sample/bulk-pattern-make-edit/:Id/:Version",
    exact: true,
    name: "Bulk Pattern Edit",
    component: BulkPatternMakeAddEdit,
    //isPermission: "BulkPatternMakeAddEdit",
  },
  {
    path: "/sample/bulk-pattern-check-edit/:Id/:Version",
    exact: true,
    name: "Bulk Pattern Check Edit",
    component: BulkPatternCheckAddEdit,
    //isPermission: "BulkPatternCheckAddEdit",
  },
  {
    path: "/sample/pattern-costing-create/:Id",
    exact: true,
    name: "Pattern Costing Create",
    component: PatternCostingCreate,
    isPermission: "PatternCostingCreate",
  },
  {
    path: "/sample/marker-costing-create/:Id",
    exact: true,
    name: "Marker Costing Create",
    component: MarkerCostingCreate,
    isPermission: "MarkerCostingCreate",
  },
  {
    path: "/sample/sample-pattern-requsition/:Id",
    exact: true,
    name: "Sample Pattern Requisition Details",
    component: SamplePatternDetails,
    isPermission: "SamplePatternDetails",
  },

  {
    path: "/sample/sample-pattern-plan",
    exact: true,
    name: "Pattern Plan",
    component: PatternPlanList,
    isPermission: "PatternPlanList",
  },
  {
    path: "/sample/thread-consumption-create",
    exact: true,
    name: "Thread Consumption Create",
    component: ThreadConsumptionCreate,
    isPermission: "ThreadConsumptionCreate",
  },
  {
    path: "/sample/thread-consumption-edit/:Id",
    exact: true,
    name: "Thread Consumption Edit",
    component: ThreadConsumptionEdit,
    isPermission: "ThreadConsumptionEdit",
  },
  {
    path: "/sample/thread-consumption-list",
    exact: true,
    name: "Thread Consumption List",
    component: ThreadConsumptionList,
    isPermission: "ThreadConsumptionList",
  },
  {
    path: "/sample/ho-thread-consumption-create",
    exact: true,
    name: "HO Thread Consumption Create",
    component: HoThreadConsumptionCreate,
    isPermission: "HoThreadConsumptionCreate",
  },
  {
    path: "/sample/ho-thread-consumption-edit/:Id/:Hoversion/:Fcversion",
    exact: true,
    name: "HO Thread Consumption Edit",
    component: HoThreadConsumptionEdit,
    isPermission: "HoThreadConsumptionEdit",
  },

  {
    path: "/consumption/Cutting-consumption-list",
    exact: true,
    name: "Cutting Consumption List",
    component: CuttingConsumptionList,
    isPermission: "CuttingConsumptionList",
  },
  {
    path: "/consumption/Cutting-consumption-create",
    exact: true,
    name: "Cutting Consumption",
    component: CuttingConsumptionCreate,
    isPermission: "CuttingConsumptionCreate",
  },
  {
    path: "/consumption/Cutting-consumption-edit/:Id",
    exact: true,
    name: "Cutting Consumption Edit",
    component: CuttingConsumptionEdit,
    isPermission: "CuttingConsumptionEdit",
  },

  {
    path: "/consumption/CuttingConsumption/Cutting-consumption-list-new",
    exact: true,
    name: "Cutting Consumption New",
    component: CuttingConsumptionListNew,
    isPermission: "CuttingConsumptionListNew",
  },

  {
    path: "/consumption/CuttingConsumption/Cutting-consumption-create-new",
    exact: true,
    name: "Cutting Consumption Create New",
    component: CuttingConsumptionCreateNew,
    isPermission: "CuttingConsumptionCreateNew",
  },

  {
    path: "/consumption/CuttingConsumption/Cutting-consumption-edit-new",
    exact: true,
    name: "Cutting Consumption Edit New",
    component: CuttingConsumptionEditNew,
    isPermission: "CuttingConsumptionEditNew",
  },

  // CuttConsSizeGroup Routes
  {
    path: "/consumption/fabric/cutt-cons-size-group/list",
    exact: true,
    name: "Cutting Consumption Size Group List",
    component: CuttConsSizeGroupList,
    isPermission: "CuttConsSizeGroupList",
  },
  {
    path: "/consumption/fabric/cutt-cons-size-group/create",
    exact: true,
    name: "Create Cutting Consumption Size Group",
    component: CreateCuttConsSizeGroup,
    isPermission: "CreateCuttConsSizeGroup",
  },
  {
    path: "/consumption/fabric/cutt-cons-size-group/edit/:id",
    exact: true,
    name: "Edit Cutting Consumption Size Group",
    component: EditCuttConsSizeGroup,
    isPermission: "EditCuttConsSizeGroup",
  },

  {
    path: "/sample/ho-thread-consumption-list",
    exact: true,
    name: "HO Thread Consumption List",
    component: HoThreadConsumptionList,
    isPermission: "HoThreadConsumptionList",
  },
  {
    path: "/consumption-supplier-brand-create",
    exact: true,
    name: "Thread Supplier and Brand Create",
    component: ThreadSupplierBrandCreate,
    isPermission: "ThreadSupplierBrandCreate",
  },
  {
    path: "/sample/ho-sample-bom-create",
    exact: true,
    name: "Ho Sample Bom Create",
    component: HoSampleBom,
    isPermission: "HoSampleBom",
  },
  {
    path: "/sample/ho-sample-bom/:Id/:Status",
    exact: true,
    name: "HO Sample Bom",
    component: HoSampleBomView,
    isPermission: "HoSampleBomView",
  },
  {
    path: "/sample/ho-sample-bom-list",
    exact: true,
    name: "HO Sample Bom List",
    component: HoSampleBomList,
    isPermission: "HoSampleBomList",
  },
  {
    path: "/sample/ho-sample-bom-history-list",
    exact: true,
    name: "HO Sample Bom History List",
    component: HoSampleBomHistList,
    isPermission: "HoSampleBomHistList",
  },
  {
    path: "/sample/ho-sample-bom-history-edit/:Id/:Status",
    exact: true,
    name: "HO Sample Bom History Edit",
    component: HoSampleBomHistEdit,
    isPermission: "HoSampleBomHistEdit",
  },
  {
    path: "/sample/ho-sample-requisition-history-update/:Id",
    exact: true,
    name: "HO Sample Requisition History",
    component: HoSampleRequisitionUpdate,
    isPermission: "HoSampleRequisitionUpdate",
  },
  {
    path: "/bulk-stock-item-search",
    exact: true,
    name: "Bulk Stock Item Search",
    component: BulkStockItemSearch,
    isPermission: "BulkStockItemSearch",
  },
  {
    path: "/sample/sample-cancel",
    exact: true,
    name: "Sample Cancel",
    component: SampleCancel,
    isPermission: "SampleCancel",
  },
  {
    path: "/sample/sample-planning-approval-for-cancel",
    exact: true,
    name: "Planning Approval For Cancel",
    component: SampleCancelPlanningApprove,
    isPermission: "SampleCancelPlanningApprove",
  },
  {
    path: "/sample/sample-ppc-approval-for-cancel",
    exact: true,
    name: "PPC Approval For Cancel",
    component: SampleCancelPPCApprove,
    isPermission: "SampleCancelPPCApprove",
  },
  {
    path: "/sample/sample-cancel-to-leftover",
    exact: true,
    name: "Cancel To Leftover",
    component: SampleCancelToLeftoverList,
    isPermission: "SampleCancelToLeftoverList",
  },
  {
    path: "/sample/sample-cancel-to-leftover-create",
    exact: true,
    name: "Cancel To Leftover Create",
    component: SampleCancelToLeftoverCreate,
    isPermission: "SampleCancelToLeftoverCreate",
  },
  {
    path: "/sample/sample-cancel-to-leftover-edit/:Id",
    exact: true,
    name: "Cancel To Leftover Edit",
    component: SampleCancelToLeftoverEdit,
    isPermission: "SampleCancelToLeftoverEdit",
  },
  {
    path: "/sample/sample-bulk-data-collect",
    exact: true,
    name: "Sample Bulk Data Collect",
    component: SampleBulkDataCollectList,
    isPermission: "SampleBulkDataCollectList",
  },
  {
    path: "/sample/sample-bulk-data-to-req-create/:Id",
    exact: true,
    name: "Sample Bulk Data To Req Create",
    component: SampleBulkDataToReqCreate,
    isPermission: "SampleBulkDataToReqCreate",
  },
  {
    path: "/consumption-supplier-brand-edit/:Id",
    exact: true,
    name: "Thread Supplier and Brand Edit",
    component: ThreadSupplierBrandEdit,
    isPermission: "ThreadSupplierBrandEdit",
  },
  {
    path: "/consumption-supplier-brand-list",
    exact: true,
    name: "Thread Supplier and Brand List",
    component: ThreadSupplierBrandList,
    isPermission: "ThreadSupplierBrandList",
  },
  {
    path: "/consumption-thread-color-create",
    exact: true,
    name: "Thread Color Create",
    component: ThreadColorCreate,
    isPermission: "ThreadColorCreate",
  },
  {
    path: "/consumption-thread-color-edit/:Id",
    exact: true,
    name: "Thread Color Edit",
    component: ThreadColorEdit,
    isPermission: "ThreadColorEdit",
  },
  {
    path: "/consumption-thread-color-list",
    exact: true,
    name: "Thread Color List",
    component: ThreadColorList,
    isPermission: "ThreadColorList",
  },
  {
    path: "/thread-tex-ply-create",
    exact: true,
    name: "Thread Tex and Ply Create",
    component: ThreadTexPlyCreate,
    isPermission: "ThreadTexPlyCreate",
  },
  {
    path: "/thread-tex-ply-edit/:Id",
    exact: true,
    name: "Thread Tex and Ply Edit",
    component: ThreadTexPlyEdit,
    isPermission: "ThreadTexPlyEdit",
  },
  {
    path: "/thread-tex-ply-list",
    exact: true,
    name: "Thread Tex and Ply List",
    component: ThreadTexPlyList,
    isPermission: "ThreadTexPlyList",
  },
  {
    path: "/store/sample-grn",
    exact: true,
    name: "Material Receive",
    component: SampleGRNCreate,
    isPermission: "SampleGRNCreate",
  },
  {
    path: "/store/sample-grn-edit/:id",
    exact: true,
    name: "Material Receive Edit",
    component: SampleGRNEdit,
    isPermission: "SampleGRNEdit",
  },
  {
    path: "/store/sample-grn-list",
    exact: true,
    name: "Material Receive List",
    component: SampleGRNList,
    isPermission: "SampleGRNList",
  },
  {
    path: "/sample/sample-marker-make",
    exact: true,
    name: "Marker Make",
    component: SampleMarkerRatioList,
    isPermission: "SampleMarkerRatioList",
  },
  {
    path: "/sample/sample-marker-info-details/:Id",
    exact: true,
    name: "Marker Info Details",
    component: SampleMarkerRatioDetails,
    isPermission: "SampleMarkerRatioDetails",
  },
  {
    path: "/sample/materials-color-group-list",
    exact: true,
    name: "Materials Color Group List",
    component: MaterialsColorGroupList,
    isPermission: "MaterialsColorGroupList",
  },
  {
    path: "/sample/materials-color-group-details/:Id",
    exact: true,
    name: "Materials Color Group Details",
    component: MaterialsColorGroupDetails,
    isPermission: "MaterialsColorGroupDetails",
  },
  {
    path: "/sample/merchant-material-requisition-list",
    exact: true,
    name: "Merchant Material Requisition List",
    component: MerchantRequisitionList,
    isPermission: "MerchantRequisitionList",
  },
  {
    path: "/sample/merchant-material-requisition",
    exact: true,
    name: "Merchant Material Requisition",
    component: MerchantRequisitionCreate,
    isPermission: "MerchantRequisitionCreate",
  },
  {
    path: "/sample/merchant-material-requisition-edit/:Id",
    exact: true,
    name: "Merchant Material Requisition Edit",
    component: MerchantRequisitionEdit,
    isPermission: "MerchantRequisitionEdit",
  },
  {
    path: "/sample/material-issue-list",
    exact: true,
    name: "Material Issue List",
    component: MaterialIssueList,
    isPermission: "MaterialIssueList",
  },
  {
    path: "/sample/material-issue/:Id",
    exact: true,
    name: "Material Issue",
    component: MaterialIssueCreate,
    isPermission: "MaterialIssueCreate",
  },
  {
    path: "/sample/material-issue-edit/:id/:merchantreqid",
    exact: true,
    name: "Material Issue Edit",
    component: MaterialIssueEdit,
    isPermission: "MaterialIssueEdit",
  },
  {
    path: "/store/material-transfer-requisition-list",
    exact: true,
    name: "Material Transfer Requisition List",
    component: MaterialTransferRequisitionList,
    isPermission: "MaterialTransferRequisitionList",
  },
  {
    path: "/store/material-transfer-requisition/:Id",
    exact: true,
    name: "Material Transfer Requisition",
    component: MaterialTransferRequisitionCreate,
    isPermission: "MaterialTransferRequisitionCreate",
  },
  {
    path: "/store/material-transfer-requisition/:Id/:merchantreqid",
    exact: true,
    name: "Material Transfer Requisition Edit",
    component: MaterialTransferRequisitionEdit,
    isPermission: "MaterialTransferRequisitionEdit",
  },
  {
    path: "/sample/line-input",
    exact: true,
    name: "Sample Line Input",
    component: SampleSewingList,
    isPermission: "SampleSewingList",
  },
  {
    path: "/sample/sewing-entry",
    exact: true,
    name: "Sewing Entry",
    component: SampleSewingEntry,
    isPermission: "SampleSewingEntry",
  },
  {
    path: "/sample/sewing-edit/:id",
    exact: true,
    name: "Sewing Edit",
    component: SampleSewingEdit,
    isPermission: "SampleSewingEdit",
  },

  {
    path: "/sample/production-entry-list",
    exact: true,
    name: "Sample Production Entry List",
    component: SampleOutputList,
    isPermission: "SampleOutputList",
  },
  {
    path: "/sample/sample-production-entry",
    exact: true,
    name: "Sample Production Entry",
    component: SampleOutputEntry,
    isPermission: "SampleOutputEntry",
  },
  {
    path: "/sample/production-edit/:id",
    exact: true,
    name: "Sample Production Edit",
    component: SampleOutputEdit,
    isPermission: "SampleOutputEdit",
  },

  {
    path: "/sample/material-transfer-list",
    exact: true,
    name: "Material Transfer List",
    component: MaterialTransferList,
    isPermission: "MaterialTransferList",
  },
  {
    path: "/sample/material-transfer-entry",
    exact: true,
    name: "Material Transfer Entry",
    component: MaterialTransferCreate,
    isPermission: "MaterialTransferCreate",
  },
  {
    path: "/sample/material-transfer/:Id",
    exact: true,
    name: "Material Transfer Edit",
    component: MaterialTransferEdit,
    isPermission: "MaterialTransferEdit",
  },
  {
    path: "/sample/planning/line-list",
    exact: true,
    name: "Line List",
    component: SampleLineList,
    isPermission: "SampleLineList",
  },
  {
    path: "/sample/planning/line-create",
    exact: true,
    name: "Line Entry",
    component: SampleLineCreate,
    isPermission: "SampleLineCreate",
  },
  {
    path: "/sample/planning/line-edit/:id",
    exact: true,
    name: "Line Edit",
    component: SampleLineEdit,
    isPermission: "SampleLineEdit",
  },
  {
    path: "/sample/sample-default-capacity-list",
    exact: true,
    name: "Sample Default Capacity List",
    component: SampleDefaultCapacityList,
    isPermission: "SampleDefaultCapacityList",
  },
  {
    path: "/sample/sample-default-capacity-create",
    exact: true,
    name: "Sample Default Capacity Create",
    component: SampleDefaultCapacityCreate,
    isPermission: "SampleDefaultCapacityCreate",
  },
  {
    path: "/sample/sample-default-capacity-edit",
    exact: true,
    name: "Sample Default Capacity Edit",
    component: SampleDefaultCapacityEdit,
    isPermission: "SampleDefaultCapacityEdit",
  },

  {
    path: "/sample/planning/working-hour",
    exact: true,
    name: "Sample  Working Hour List",
    component: WorkingHouseList,
    isPermission: "WorkingHouseList",
  },
  {
    path: "/sample/planning/working-hour-create",
    exact: true,
    name: "Sample  Working Hour Entry",
    component: WorkingHouseCreate,
    isPermission: "WorkingHouseCreate",
  },
  {
    path: "/sample/planning/working-hour-edit/:id",
    exact: true,
    name: "Sample  Working Hour Edit",
    component: WorkingHouseEdit,
    isPermission: "WorkingHouseEdit",
  },
  {
    path: "/sample/planning/plan-board",
    exact: true,
    name: "Sample  Plan Board",
    component: SmpPlanningDashboard,
    isPermission: "SmpPlanningDashboard",
  },
  {
    path: "/sample/planning/plan-board-view",
    exact: true,
    name: "Sample Plan Board View",
    component: SmpPlanningDashboardView,
    isPermission: "SmpPlanningDashboardView",
  },
  {
    path: "/sample/planning/trimcard-recieve-view",
    exact: true,
    name: "Trim Card Recieve",
    component: TrimCardRecieve,
    isPermission: "TrimCardRecieve",
  },
  {
    path: "/sample/tna/pattern-list",
    exact: true,
    name: "Tna Pattern List",
    component: TnaPatternList,
    isPermission: "TnaPatternList",
  },
  {
    path: "/sample/tna/pattern-recheck-list",
    exact: true,
    name: "Tna Pattern Recheck List",
    component: TnaPatternRecheckList,
    isPermission: "TnaPatternRecheckList",
  },
  {
    path: "/sample/tna/marker-list",
    exact: true,
    name: "Tna Marker List",
    component: TnaMarkerList,
    isPermission: "TnaMarkerList",
  },
  {
    path: "/sample/tna/sample-list",
    exact: true,
    name: "Tna Sample List",
    component: TnaSampleList,
    isPermission: "TnaSampleList",
  },
  {
    path: "/sample/tna-creates/:Id/:TnaType/:BuyerId",
    exact: true,
    name: "Time and action create",
    component: TnaCreates,
    isPermission: "TnaCreates",
  },
  {
    path: "/sample/tna-creates-bulk/:Id/:TnaType/:BuyerId",
    exact: true,
    name: "Time and action create bulk",
    component: TnaCreatesBulk,
    isPermission: "TnaCreatesBulk",
  },

  {
    path: "/sample/planning/jobs",
    exact: true,
    name: "Sample Jobs List",
    component: SampleJobList,
    isPermission: "SampleJobList",
  },
  {
    path: "/sample/planning/pending-mp-jobs",
    exact: true,
    name: "Sample Jobs MP Pending List",
    component: SampleJobMPPendingList,
    isPermission: "SampleJobMPPendingList",
  },
  {
    path: "/sample/planning/jobs-create",
    exact: true,
    name: "Sample  Jobs Create",
    component: SampleJobCreate,
    isPermission: "SampleJobCreate",
  },
  {
    path: "/sample/planning/jobs-edit/:id",
    exact: true,
    name: "Sample  Jobs Edit",
    component: SampleJobEdit,
    isPermission: "SampleJobEdit",
  },
  {
    path: "/sample/planning/jobs-mp-pending-edit/:id",
    exact: true,
    name: "Sample  MP Jobs Edit",
    component: SampleJobMPPendingEdit,
    isPermission: "SampleJobMPPendingEdit",
  },

  {
    path: "/sample/tna/role-list",
    exact: true,
    name: "Tna Role List",
    component: TnaRoleList,
    isPermission: "TnaRoleList",
  },
  {
    path: "/sample/tna/role-create",
    exact: true,
    name: "Tna Role Create",
    component: TnaRoleCreate,
    isPermission: "TnaRoleCreate",
  },
  {
    path: "/sample/tna/role-edit/:Id",
    exact: true,
    name: "Tna Role Edit",
    component: TnaRoleEdit,
    isPermission: "TnaRoleEdit",
  },

  {
    path: "/sample/bom-list",
    exact: true,
    name: "BOM List",
    component: BomList,
    isPermission: "BomList",
  },

  {
    path: "/sample/bom-create",
    exact: true,
    name: "BOM Create",
    component: BomCreate,
    isPermission: "BomCreate",
  },
  {
    path: "/sample/bom-edit/:Id",
    exact: true,
    name: "BOM Create",
    component: BomEdit,
    isPermission: "BomEdit",
  },
  //Internal Movement Created by Homayun Start
  {
    path: "/sample/internal-movement/list",
    exact: true,
    name: "Internal Movement List",
    component: InternalMovementList,
    isPermission: "InternalMovementList",
  },
  {
    path: "/sample/internal-movement/create",
    exact: true,
    name: "Internal Movement Create",
    component: InternalMovementCreate,
    isPermission: "InternalMovementCreate",
  },
  {
    path: "/sample/internal-movement/edit/:Id",
    exact: true,
    name: "Internal Movement Edit",
    component: InternalMovementEdit,
    isPermission: "InternalMovementEdit",
  },
  {
    path: "/ppc/sample-disverse/list",
    exact: true,
    name: "Sample Disverse List",
    component: SampleDisverse,
    isPermission: "SampleDisverse",
  },
  {
    path: "/ppc/sample-disverse/edit/:Id",
    exact: true,
    name: "Sample Disverse Edit",
    component: SampleDisverseEdit,
    isPermission: "SampleDisverseEdit",
  },
  //End
  // **********************************************Sample End***********************************************
  {
    path: "/ppc/wash/bill-setup",
    exact: true,
    name: "Wash Bill Setup",
    component: StyleWiseBillCreate,
    isPermission: "StyleWiseBillCreate",
  },
  {
    path: "/ppc/wash/bill-setup-edit/:Id",
    exact: true,
    name: "Wash Bill Edit",
    component: StyleWiseBillEdit,
    isPermission: "StyleWiseBillEdit",
  },
  {
    path: "/ppc/wash/buyer/bill-list",
    exact: true,
    name: "Wash Bill Setup List",
    component: StyleWiseBillList,
    isPermission: "StyleWiseBillList",
  },
  {
    path: "/smp/setup/team-setup",
    exact: true,
    name: "Team Setup",
    component: TeamSetupCreate,
    isPermission: "TeamSetupCreate",
  },
  {
    path: "/smp/setup/team-setup-edit/:Id",
    exact: true,
    name: "Team Edit",
    component: TeamSetupEdit,
    isPermission: "TeamSetupEdit",
  },
  {
    path: "/smp/setup/team-list",
    exact: true,
    name: "Team List",
    component: TeamSetupList,
    isPermission: "TeamSetupList",
  },
  {
    path: "/smp/setup/team-wise-buyer-setup",
    exact: true,
    name: "Team Wise Buyer Setup",
    component: TeamWiseBuyerCreate,
    isPermission: "TeamWiseBuyerCreate",
  },
  {
    path: "/smp/setup/team-wise-buyer-edit/:Id",
    exact: true,
    name: "Team Wise Buyer Edit",
    component: TeamWiseBuyerEdit,
    isPermission: "TeamWiseBuyerEdit",
  },
  {
    path: "/smp/setup/team-wise-buyer-list",
    exact: true,
    name: "Team Wise Buyer List",
    component: TeamWiseBuyerList,
    isPermission: "TeamWiseBuyerList",
  },
  {
    path: "/sample-wash-send-create",
    exact: true,
    name: "Sample Wash Send create",
    component: SampleWashSendCreate,
    isPermission: "SampleWashSendCreate",
  },
  {
    path: "/sample-wash-send-edit/:Id",
    exact: true,
    name: "Sample Wash Send Edit",
    component: SampleWashSendEdit,
    isPermission: "SampleWashSendEdit",
  },
  {
    path: "/sample-wash-send-list",
    exact: true,
    name: "Sample Wash Send List",
    component: SampleWashSendList,
    isPermission: "SampleWashSendList",
  },
  {
    path: "/sample-wash-send-received-create",
    exact: true,
    name: "Sample Wash Send Received create",
    component: SampleWashSendReceivedCreate,
    isPermission: "SampleWashSendReceivedCreate",
  },
  {
    path: "/sample-wash-send-received-edit/:Id",
    exact: true,
    name: "Sample Wash Send Received Edit",
    component: SampleWashSendReceivedEdit,
    isPermission: "SampleWashSendReceivedEdit",
  },
  {
    path: "/sample-wash-send-received-list",
    exact: true,
    name: "Sample Wash Send Received List",
    component: SampleWashSendReceivedList,
    isPermission: "SampleWashSendReceivedList",
  },
  {
    path: "/sample-wash-cutparts-send-create",
    exact: true,
    name: "Sample Wash Cutting Parts Send create",
    component: SampleWashCutPartsSendCreate,
    isPermission: "SampleWashCutPartsSendCreate",
  },
  {
    path: "/sample-wash-cutparts-send-edit/:Id",
    exact: true,
    name: "Sample Wash Cutting Parts Send Edit",
    component: SampleWashCutPartsSendEdit,
    isPermission: "SampleWashCutPartsSendEdit",
  },
  {
    path: "/sample-wash-cutparts-send-list",
    exact: true,
    name: "Sample Wash Cutting Parts Send List",
    component: SampleWashCutPartsSendList,
    isPermission: "SampleWashCutPartsSendList",
  },
  {
    path: "/sample-wash-cutparts-received-create",
    exact: true,
    name: "Sample Wash Cutting Parts received create",
    component: SampleWashCutPartsReceivedCreate,
    isPermission: "SampleWashCutPartsReceivedCreate",
  },
  {
    path: "/sample-wash-cutparts-received-edit/:Id",
    exact: true,
    name: "Sample Wash Cutting Parts received Edit",
    component: SampleWashCutPartsReceivedEdit,
    isPermission: "SampleWashCutPartsReceivedEdit",
  },
  {
    path: "/sample-wash-cutparts-received-list",
    exact: true,
    name: "Sample Wash Cutting Parts received List",
    component: SampleWashCutPartsReceivedList,
    isPermission: "SampleWashCutPartsReceivedList",
  },
  {
    path: "/smp/setup/line-wise-leader-setup",
    exact: true,
    name: "Line Wise Leader Setup",
    component: LeaderSetupCreate,
    isPermission: "LeaderSetupCreate",
  },
  {
    path: "/smp/setup/line-wise-leader-setup-edit/:Id",
    exact: true,
    name: "Line Wise Leader Edit",
    component: LeaderSetupEdit,
    isPermission: "LeaderSetupEdit",
  },
  {
    path: "/smp/setup/line-wise-leader-list",
    exact: true,
    name: "Line Wise Leader List",
    component: LeaderSetupList,
    isPermission: "LeaderSetupList",
  },
  {
    path: "/smp/setup/check-list-create",
    exact: true,
    name: "Create Check List",
    component: CheckListSetupCreate,
    isPermission: "CheckListSetupCreate",
  },
  {
    path: "/smp/setup/check-list",
    exact: true,
    name: "Check List",
    component: CheckListSetupList,
    isPermission: "CheckListSetupList",
  },
  {
    path: "/smp/setup/check-list-edit/:Id",
    exact: true,
    name: "Edit Check List",
    component: EditCheckListSetup,
    isPermission: "EditCheckListSetup",
  },
  {
    path: "/smp/setup/team-member",
    exact: true,
    name: "Team Member",
    component: TeamMemberCreate,
    isPermission: "TeamMemberCreate",
  },
  {
    path: "/smp/setup/team-member-edit/:Id",
    exact: true,
    name: "Team Member Edit",
    component: TeamMemberEdit,
    isPermission: "TeamMemberEdit",
  },
  {
    path: "/smp/setup/team-member-list",
    exact: true,
    name: "Team Member List",
    component: TeamMemberList,
    isPermission: "TeamMemberList",
  },
  {
    path: "/smp/sample-approval/:Id",
    exact: true,
    name: "Sample Approval View",
    component: SampleApprovalView,
    isPermission: "SampleApprovalView",
  },
  {
    path: "/smp/sample-approval-list",
    exact: true,
    name: "Sample Approval List",
    component: SampleApprovalList,
    isPermission: "SampleApprovalList",
  },
  {
    path: "/sample/accepted-requisition-list",
    exact: true,
    name: "Accepted Requisition List",
    component: TaskForRequisitionkList,
    isPermission: "TaskForRequisitionkList",
  },
  {
    path: "/sample/requisition-task/:Id",
    exact: true,
    name: "Task Assign For Requisition",
    component: TaskAssignRequisition,
    isPermission: "TaskAssignRequisition",
  },
  {
    path: "/merchandising/pp-meeting-status-report",
    exact: true,
    name: "PP Meeting Report",
    component: PPMeetingReport,
    isPermission: "PPMeetingReport",
  },
  {
    path: "/planning/material-status/:Id",
    exact: true,
    name: "MaterialStatus",
    component: MaterialStatus,
    isPermission: "MaterialStatus",
  },
  {
    path: "/planning/material-allocation/:Id",
    exact: true,
    name: "Allocate Material To Job",
    component: MaterialAllocation,
    isPermission: "MaterialAllocation",
  },

  {
    path: "/capacityplanning/buyerwisecapacitydeclare",
    exact: true,
    name: "Buyer Wise Capacity Declare",
    component: BuyerWiseCapacityDeclare,
    isPermission: "BuyerWiseCapacityDeclare",
  },
  {
    path: "/quilting/quilting-requisition-list",
    exact: true,
    name: "Quilting Requisition List",
    component: QuiltingRequisitionList,
    isPermission: "QuiltingRequisitionList",
  },
  {
    path: "/quilting/quilting-requisition",
    exact: true,
    name: "Quilting Requisition",
    component: QuiltingRequisitionCreate,
    isPermission: "QuiltingRequisitionCreate",
  },
  {
    path: "/quilting/quilting-requisition-edit/:Id",
    exact: true,
    name: "Quilting Requisition Edit",
    component: QuiltingRequisitionEdit,
    isPermission: "QuiltingRequisitionEdit",
  },

  {
    path: "/quilting/quilting-requisition-issue-list",
    exact: true,
    name: "Quilting Requisition Issue List",
    component: QuiltingRequisitionIssueList,
    isPermission: "QuiltingRequisitionIssueList",
  },
  {
    path: "/quilting/quilting-requisition-issue",
    exact: true,
    name: "Quilting Requisition Issue",
    component: QuiltingRequisitionIssueCreate,
    isPermission: "QuiltingRequisitionIssueCreate",
  },
  {
    path: "/quilting/quilting-requisition-issue-edit/:Id",
    exact: true,
    name: "Quilting Requisition Issue Edit",
    component: QuiltingRequisitionIssueEdit,
    isPermission: "QuiltingRequisitionIssueEdit",
  },

  {
    path: "/store/quilting-issue-list",
    exact: true,
    name: "Quilting Issue List",
    component: QuiltingIssueList,
    isPermission: "QuiltingIssueList",
  },
  {
    path: "/store/quilting-issue/:Id",
    exact: true,
    name: "Quilting Issue",
    component: QuiltingIssueCreate,
    isPermission: "QuiltingIssueCreate",
  },
  {
    path: "/store/quilting-issue-edit/:Id",
    exact: true,
    name: "Quilting Issue Edit",
    component: QuiltingIssueEdit,
    isPermission: "QuiltingIssueEdit",
  },

  {
    path: "/quilting/create-quilting-entry",
    exact: true,
    name: "Create Quilting Production",
    component: CreateQuiltingProductionEntry,
    isPermission: "CreateQuiltingProductionEntry",
  },
  {
    path: "/quilting/edit-quilting-entry/:Id",
    exact: true,
    name: "Edit Quilting Production",
    component: EditQuiltingProductionEntry,
    isPermission: "EditQuiltingProductionEntry",
  },
  {
    path: "/quilting/quilting-entry",
    exact: true,
    name: "Quilting Production Input",
    component: QuiltingProductionList,
    isPermission: "QuiltingProductionList",
  },

  {
    path: "/sample/stock-to-leftover-list",
    exact: true,
    name: "Stock To Leftover List",
    component: SampleStockToLeftoverList,
    isPermission: "SampleStockToLeftoverList",
  },
  {
    path: "/sample/stock-to-leftover",
    exact: true,
    name: "Stock To Leftover Declare",
    component: CreateSampleStockToLeftover,
    isPermission: "CreateSampleStockToLeftover",
  },
  {
    path: "/sample/stock-to-leftover-edit/:Id",
    exact: true,
    name: "Stock To Leftover Edit",
    component: EditSampleStockToLeftover,
    isPermission: "EditSampleStockToLeftover",
  },
  {
    path: "/capacityplanning/capacity_planning_board",
    exact: true,
    name: "Capacity Planning Board",
    component: CapacityPlanningBoard,
    isPermission: "CapacityPlanningBoard",
  },
  {
    path: "/selectionPlanning/selection-job-create",
    exact: true,
    name: "Job Create",
    component: SelectionJobCreate,
    isPermission: "SelectionJobCreate",
  },
  {
    path: "/selectionPlanning/selection-job-edit/:Id",
    exact: true,
    name: "Job Edit",
    component: SelectionJobEdit,
    isPermission: "SelectionJobEdit",
  },
  {
    path: "/selectionPlanning/selection-job-list",
    exact: true,
    name: "Job List",
    component: SelectionJobList,
    isPermission: "SelectionJobList",
  },
  {
    path: "/selectionPlanning/selection-plan-create",
    exact: true,
    name: "Plan Create",
    component: SelectionPlanCreate,
    isPermission: "SelectionPlanCreate",
  },
  {
    path: "/selectionPlanning/selection_planning_board",
    exact: true,
    name: "Planning Board",
    component: SelectionPlanningBoard,
    isPermission: "SelectionPlanningBoard",
  },
  {
    path: "/selectionPlanning/selection_plan_rearrange",
    exact: true,
    name: "Selection Plan Rearrange",
    component: SelectionPlanRearrange,
    isPermission: "SelectionPlanRearrange",
  },

  {
    path: "/additional/user_permission",
    exact: true,
    name: "User Permission",
    component: UserPermissionForAdditionalInfo,
    isPermission: "UserPermissionForAdditionalInfo",
  },
  {
    path: "/additional/style-visualization",
    exact: true,
    name: "Style Visualization",
    component: StyleVisualization,
    isPermission: "StyleVisualization",
  },
  {
    path: "/additional/daily-style-visualization",
    exact: true,
    name: "Daily Style Visualization",
    component: DailyStyleVisualization,
    isPermission: "DailyStyleVisualization",
  },
  {
    path: "/additional/cutting-to-section",
    exact: true,
    name: "Cutting To Section",
    component: CreateCuttingToSection,
    isPermission: "CreateCuttingToSection",
  },
  {
    path: "/additional/send-cutting-stock",
    exact: true,
    name: "Send Cutting Stock",
    component: CuttingToSectionList,
    isPermission: "CuttingToSectionList",
  },
  {
    path: "/additional/send-cutting-by-scan",
    exact: true,
    name: "Send Cutting By Scan",
    component: SendCuttingByScanCreate,
    isPermission: "SendCuttingByScanCreate",
  },
  {
    path: "/additional/cutting-send-list",
    exact: true,
    name: "Cutting Send List",
    component: SendCuttingByScanList,
    isPermission: "SendCuttingByScanList",
  },
  {
    path: "/additional/receive-cut-parts",
    exact: true,
    name: "Receive Cut Parts",
    component: CutPartsReceiveCreate,
    isPermission: "CutPartsReceiveCreate",
  },
  {
    path: "/additional/cut-parts-receive-list",
    exact: true,
    name: "Cut Parts Receive List",
    component: CutPartsReceiveList,
    isPermission: "CutPartsReceiveList",
  },
  {
    path: "/planning/weekly-line-plan",
    exact: true,
    name: "Buyerwise Weekly Line Allocation",
    component: WeeklyLineVisualization,
    isPermission: "WeeklyLineVisualization",
  },
  {
    path: "/planning/monthly-line-plan",
    exact: true,
    name: "Buyerwise Monthly Line Allocation",
    component: MonthlyLineVisualization,
    isPermission: "MonthlyLineVisualization",
  },
  {
    path: "/planning/planning-board-overall",
    exact: true,
    name: "Planning Board Overall",
    component: PlanningBoardOverall,
    isPermission: "PlanningBoardOverall",
  },
  {
    path: "/capacity/company-default-capacity",
    exact: true,
    name: "Company Default Capacity",
    component: CompanyDefaultCapacity,
    isPermission: "CompanyDefaultCapacity",
  },
  {
    path: "/capacity/company-default-capacity-list",
    exact: true,
    name: "Company Default Capacity",
    component: DefaultCapacityList,
    isPermission: "DefaultCapacityList",
  },
  {
    path: "/capacity/company-default-capacity-edit",
    exact: true,
    name: "Company Default Capacity Edit",
    component: DefaultCapacityEdit,
    isPermission: "DefaultCapacityEdit",
  },
  {
    path: "/kafka-monitoring/kafka-log",
    exact: true,
    name: "Kafka Log",
    component: KafkaLog,
    isPermission: "KafkaLog",
  },
  {
    path: "/dkt/traceability",
    exact: true,
    name: "Dkt Lot Traceability",
    component: TraceabilityList,
    isPermission: "TraceabilityList",
  },

  {
    path: "/dkt/traceability-entry",
    exact: true,
    name: "Traceability Entry",
    component: TraceabilityEntry,
    isPermission: "TraceabilityEntry",
  },

  {
    path: "/store/booking/grn-create/:Id",
    exact: true,
    name: "Create GRN With Booking",
    component: GrnWithBookingCreate,
    isPermission: "GrnWithBookingCreate",
  },
  {
    path: "/store/booking/grn-edit/:Id",
    exact: true,
    name: "Edit GRN With Booking",
    component: GrnWithBookingEdit,
    isPermission: "GrnWithBookingEdit",
  },
  {
    path: "/store/booking/invoice-list",
    exact: true,
    name: "Booking Invoice List",
    component: GrnWithBookingList,
    isPermission: "GrnWithBookingList",
  },
  {
    path: "/sample/sample-daily-wash-report",
    exact: true,
    name: "Sample Daily Wash Report",
    component: SmpDailyWashReport,
    isPermission: "SmpDailyWashReport",
  },
];
export default routes;
