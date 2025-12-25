import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";

import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,
  RoundValueFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleMaterialsRequisitionEdit() {
  const { Id } = useParams();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);

  const theme = useTheme();

  const [aditionalInformationOption, setAditionalInformationOption] = useState([{label:'Design Repetation', value:1},{label:'Check Maching', value:2}]);
  const [selectedAditionalInformation, setSelectedAditionalInformation] = useState([]);
  const [bulkAditionalInformation, setBulkAditionalInformation] = useState("0");
  const [bulkAditionalInformationLabel, setBulkAditionalInformationLabel] = useState("0");

  // first part
  const [requisitionDate, setRequisitionDate] = useState(null);
  const [requisitionNo, setRequisitionNo] = useState(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [smv, setSmv] = useState(null);
  const [model, setModel] = useState(null);
  const [submitBlock, setSubmitBlock] = useState(false);
  const [sampleOption, setSampleOption] = useState();
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [itemOption, setItemOption] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    label: "",
    value: 0,
  });

  //**************************** Fabric Requisition
  const [fabricItemOption, setFabricItemOption] = useState([]);
  const [selectedFabricItem, setSelectedFabricItem] = useState({
    label: "",
    value: 0,
    code: "",
    description: "",
  });
  const [itemCode, setItemCode] = useState();
  const [itemDesc, setItemDesc] = useState();
  const [fabricColorOption, setFabricColorOption] = useState([]);
  const [selectedFabricColor, setSelectedFabricColor] = useState({
    label: "",
    value: 0,
  });
  const [garmentsColorOption, setGarmentsColorOption] = useState([]);
  const [selectedGarmentsColor, setSelectedGarmentsColor] = useState({
    label: "",
    value: 0,
  });
  const [placement, setPlacement] = useState();
  const [designRepetition, setDesignRepetition] = useState();
  const [buyerConsumption, setBuyerConsumption] = useState();
  const [consumption, setConsumption] = useState();
  const [requiredQty, setRequiredQty] = useState(0);
  const [qty, setQty] = useState();
  const [marchingInformation, setMarchingInformation] = useState();
  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: 0,
  });
  const [stockTypeOption, setStockTypeOption] = useState([
    {
      label: "New",
      value: "1",
    },
    {
      label: "Stock",
      value: "2",
    },
  ]);
  const [selectedStockType, setSelectedStockType] = useState({
    label: "",
    value: "",
  });
  const [remarks, setRemarks] = useState("");
  const [fabricData, setFabricData] = useState([]);

  //**************************** Accessories Requisition
  const [accessoriesItemOption, setAccessoriesItemOption] = useState([]);
  const [selectedAccessoriesItem, setSelectedAccessoriesItem] = useState({
    label: "",
    value: 0,
    code: "",
    description: "",
  });
  const [accessoriseItemCode, setAccessoriseItemCode] = useState();
  const [accessoriseItemDesc, setAccessoriseItemDesc] = useState();

  const [accessoriseColorOption, setAccessoriseColorOption] = useState([]);
  const [selectedAccessoriseColor, setSelectedAccessoriseColor] = useState({
    label: "",
    value: 0,
  });
  const [accessoriseSizeOption, setAccessoriseSizeOption] = useState([]);
  const [selectedAccessoriseSize, setSelectedAccessoriseSize] = useState({
    label: "",
    value: 0,
  });
  const [accessoriseConsumption, setAccessoriseConsumption] = useState();
  const [accessoriseBuyerConsumption, setAccessoriseBuyerConsumption] =
    useState();
  const [accessoriseQty, setAccessoriseQty] = useState();
  const [accessoriseRequiredQty, setAccessoriseRequiredQty] = useState();
  const [accessoriseItemUOMData, setAccessoriseItemUOMData] = useState([]);
  const [selectedAccessoriseItemUOM, setSelectedAccessoriseItemUOM] = useState({
    label: "",
    value: 0,
  });
  const [selectedAccessoriseStockType, setSelectedAccessoriseStockType] =
    useState({
      label: "",
      value: "",
    });
  const [accessoriseRemarks, setAccessoriseRemarks] = useState("");
  const [accessoriesData, setAccessoriesData] = useState([]);

  //**************************** Filling Information
  const [fillingItemOption, setFillingItemOption] = useState([]);
  const [selectedFillingItem, setSelectedFillingItem] = useState({
    label: "",
    value: 0,
    description: "",
  });
  const [fillingItemCode, setFillingItemCode] = useState();
  const [fillingItemDesc, setFillingItemDesc] = useState();
  const [fillingPlacement, setFillingPlacement] = useState();
  const [fillingPower, setFillingPower] = useState();
  const [selectedFillingStockType, setSelectedFillingStockType] = useState({
    label: "",
    value: "",
  });
  const [fillingRemarks, setFillingRemarks] = useState("");
  const [fillingData, setFillingData] = useState([]);

  useEffect(() => {
    GetByID();
    loadMeasument();
    loadAccessoriseSize("0");
  }, []);

  const loadMeasument = () => {
    instance.post("Common/GetDropDownItemUOM").then((res) => {
      setItemUOMData(res.data.res);
      setAccessoriseItemUOMData(res.data.res);
    });
  };

  const loadGarmentsColor = (RequisitionId, colorId) => {
    instance
      .post(
        `MaterialsRequisition/get_sample_garments_color/${
          encodeURIComponent(RequisitionId)}/${
            encodeURIComponent(colorId)}`
      )
      .then((res) => setGarmentsColorOption(res.data.res));
  };

  const loadGarmentsColorQty = (RequisitionId, colorId) => {
    instance
      .post(
        `MaterialsRequisition/get_sample_garments_color_qty/${
          encodeURIComponent(RequisitionId)}/${
            encodeURIComponent(colorId)}`
      )
      .then((res) => {
        var vQty = parseInt(res.data.res[0].quantity);

        setQty(parseInt(vQty));
        setAccessoriseQty(parseInt(vQty));

        setRequiredQty(0);
        setAccessoriseRequiredQty(0);
      });
  };

  const loadFabricItem = (buyerId, itemName) => {
    instance
      .post(
        `MaterialsRequisition/get_sample_fabric_item/${
          encodeURIComponent(buyerId)}/${
            encodeURIComponent(itemName)}`
      )
      .then((res) => setFabricItemOption(res.data.res));
  };

  const loadAccessoriesItem = (buyerId, itemName) => {
    instance
      .post(
        `MaterialsRequisition/get_sample_accessorise_item/${
          encodeURIComponent(buyerId)}/${
            encodeURIComponent(itemName)}`
      )
      .then((res) => setAccessoriesItemOption(res.data.res));
  };

  const loadFillingItem = (buyerId, itemName) => {
    instance
      .post(`MaterialsRequisition/get_sample_item/${
        encodeURIComponent(buyerId)}/${
          encodeURIComponent(itemName)}`)
      .then((res) => setFillingItemOption(res.data.res));
  };

  const loadFabricColor = (buyerId, colorName) => {
    instance
      .post(
        `MaterialsRequisition/get_sample_fabric_color/${
          encodeURIComponent(buyerId)}/${
            encodeURIComponent(colorName)}`
      )
      .then((res) => {
        setFabricColorOption(res.data.res);
      });
  };

  const loadAccessoriseColor = (buyerId, colorName) => {
    instance
      .post(
        `MaterialsRequisition/get_sample_fabric_color/${
          encodeURIComponent(buyerId)}/${
            encodeURIComponent(colorName)}`
      )
      .then((res) => {
        setAccessoriseColorOption(res.data.res);
      });
  };

  const loadAccessoriseSize = (sizeName) => {
    return instance
      .post(`MaterialsRequisition/get_sample_accessorise_size/${
        encodeURIComponent(sizeName)}`)
      .then((res) => {
        setAccessoriseSizeOption(res.data.res);
      });
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const GetByID = async () => {
    debugger;
    return instance
      .post(`MaterialsRequisition/get_sampleReq_by_masterid/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        setSelectedSample({
          label: result[0].SampleType,
          value: result[0].SampleTypId,
        });
        setRequisitionDate(result[0].requisitionDate);
        setRequisitionNo(result[0].RequisitionNo);
        setSmv(result[0].smv);
        setModel(result[0].Model);
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedBrand({ label: result[0].brand, value: result[0].BrandId });
        setSelectedYear({ label: result[0].Year, value: result[0].Year });
        setSelectedSeason({
          label: result[0].season,
          value: result[0].SeasonId,
        });
        setSelectedStyle({ label: result[0].Style, value: result[0].StyleId });
        setSelectedItem({ label: result[0].ItemName, value: result[0].ItemId });

        //Accessorise

        setFabricData(result[0].fabricDetails);
        setAccessoriesData(result[0].accessoriseDetails);
        setFillingData(result[0].fillingDetails);

        if (result[0].fabricDetails.length > 0) {
          setSelectedGarmentsColor({
            label: result[0].fabricDetails[0].GarmentsColor,
            value: result[0].fabricDetails[0].GarmentsColorId,
          });

          loadGarmentsColorQty(Id, result[0].fabricDetails[0].GarmentsColorId);

          // setQty(result[0].fabricDetails[0].Quantity);
          // setAccessoriseQty(result[0].fabricDetails[0].Quantity);
        } else if (result[0].accessoriseDetails.length > 0) {
          setSelectedGarmentsColor({
            label: result[0].accessoriseDetails[0].GarmentsColor,
            value: result[0].accessoriseDetails[0].GarmentsColorId,
          });

          loadGarmentsColorQty(
            Id,
            result[0].accessoriseDetails[0].GarmentsColorId
          );

          // setQty(result[0].accessoriseDetails[0].Quantity);
          // setAccessoriseQty(result[0].accessoriseDetails[0].Quantity);
        } else if (result[0].fillingDetails.length > 0) {
          setSelectedGarmentsColor({
            label: result[0].fillingDetails[0].GarmentsColor,
            value: result[0].fillingDetails[0].GarmentsColorId,
          });

          loadGarmentsColorQty(Id, result[0].fillingDetails[0].GarmentsColorId);

          // setQty(result[0].fillingDetails[0].Quantity);
          // setAccessoriseQty(result[0].fillingDetails[0].Quantity);
        }

        loadFabricItem(result[0].buyerid, "0");
        loadAccessoriesItem(result[0].buyerid, "0");
        loadFillingItem(result[0].buyerid, "0");

        loadFabricColor(result[0].buyerid, "0");
        loadAccessoriseColor(result[0].buyerid, "0");

        loadGarmentsColor(Id, "0");
      });
  };

  // ********************Accessorise
  var fabricColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Fabric Item",
      field: "FabricItem",
      width: 500,
    },
    {
      title: "Item Code",
      field: "ItemCode",
      width: 150,
    },
    {
      title: "Fabric Color",
      field: "FabricColor",
      width: 500,
    },
    {
      title: "Buyer Consumption",
      field: "BuyerConsumption",
      width: 150,
    },
    {
      title: "Consumption",
      field: "Consumption",
      width: 150,
    },
    {
      title: "Qty",
      field: "Quantity",
      width: 150,
    },
    {
      title: "Required Qty",
      field: "RequiredQty",
      width: 150,
    },
    {
      title: "UOM",
      field: "ItemUom",
      width: 150,
    },
    {
      title: "Placement",
      field: "Placement",
      width: 150,
    },
    {
      title: "Design Repetition",
      field: "DesignRepetition",
      width: 150,
    },
    {
      title: "Marching Info",
      field: "MarchingInformation",
      width: 150,
    },
    {
      title: "stock type",
      field: "StockType",
      width: 150,
    },
    {
      title: "Remarks",
      field: "Remarks",
      width: 150,
    },
    {
      title: "Item Desc",
      field: "ItemDesc",
      width: 500,
    },
  ];

  const addFabric = () => {
    debugger;
    const fabricReq = {};
    const vFabricData = [];
    if (
      selectedGarmentsColor.value &&
      selectedFabricItem.value &&
      selectedFabricColor.value &&
      consumption &&
      qty &&
      selectedItemUOM.value &&
      selectedStockType.label
    ) {
      var vExistCheck = 0;
      fabricData.map((e) => {
        if (
          e.GarmentsColorId == selectedGarmentsColor.value &&
          e.FabricItemId == selectedFabricItem.value &&
          e.FabricColorId == selectedFabricColor.value
        ) {
          vExistCheck = 1;
        }
      });

      if (parseInt(vExistCheck) == 0) {
        fabricReq.Id = 0;
        fabricReq.GarmentsColorId = selectedGarmentsColor.value;
        fabricReq.GarmentsColor = selectedGarmentsColor.label;
        fabricReq.FabricItemId = selectedFabricItem.value;
        fabricReq.FabricItem = selectedFabricItem.label;
        fabricReq.ItemDesc = itemDesc;
        fabricReq.ItemCode = itemCode;
        fabricReq.FabricColorId = selectedFabricColor.value;
        fabricReq.FabricColor = selectedFabricColor.label;
        fabricReq.Placement = placement;
        fabricReq.DesignRepetition = designRepetition;
        fabricReq.BuyerConsumption = buyerConsumption;
        fabricReq.Consumption = consumption;
        fabricReq.Quantity = qty;
        fabricReq.RequiredQty = requiredQty;
        fabricReq.ItemUomId = selectedItemUOM.value;
        fabricReq.ItemUom = selectedItemUOM.label;
        fabricReq.MarchingInformation = marchingInformation;
        fabricReq.Remarks = remarks;
        fabricReq.StockType = selectedStockType.label;

        vFabricData.push(fabricReq);
        setFabricData((fabricData) => [...fabricData, ...vFabricData]);

        setSelectedFabricItem({ label: "", value: 0 });
        setItemDesc("");
        setItemCode("");
        setSelectedFabricColor({ label: "", value: 0 });
        setPlacement("");
        setDesignRepetition("");
        setBuyerConsumption("");
        setConsumption("");
        setRequiredQty("");
        // setQty("");
        setMarchingInformation("");
        setSelectedItemUOM({ label: "", value: 0 });
        setSelectedStockType({
          label: "",
          value: "",
        });
        setRemarks("");
      } else {
        toast.error("Data already added");
      }
    } else {
      toast.error("Please Enter All Required Fields!!!");
    }
  };

  const handleFabricRowDelete = (deleteData, resolve) => {
    if (parseInt(deleteData.Id) > 0) {
      var FabricDetailArray = [];
      var AccessoriesDetailArray = [];
      var FillingInfoDetailArray = [];

      const masterData = {};
      masterData.id = 0;
      masterData.requisitionid = Id;
      masterData.gmtcolorid = selectedGarmentsColor.value;
      masterData.fabricDetailData = FabricDetailArray;
      masterData.accessoriesDetailData = AccessoriesDetailArray;
      masterData.fillingInfoDetailData = FillingInfoDetailArray;
      masterData.status = "FabricDelete";
      masterData.deletedid = deleteData.Id;

      const master = { ...masterData, ...globalValue };

      instance
        .post(
          "MaterialsRequisition/DeleteMaterialRequisition",
          JSON.stringify(master)
        )
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            const dataDelete = [...fabricData];
            dataDelete.splice(deleteData.tableData.id, 1);
            setFabricData([...dataDelete]);

            toast.success(`Successfully Deleted`);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      const dataDelete = [...fabricData];
      dataDelete.splice(deleteData.tableData.id, 1);
      setFabricData([...dataDelete]);
      toast.success(`Successfully Deleted`);
    }

    resolve();
  };

  const resetFabric = () => {
    setSelectedFabricItem({ label: "", value: 0 });
    setItemDesc("");
    setItemCode("");
    setSelectedFabricColor({ label: "", value: 0 });
    setPlacement("");
    setDesignRepetition("");
    setBuyerConsumption("");
    setConsumption("");
    setRequiredQty("");
    // setQty("");
    setMarchingInformation("");
    setSelectedItemUOM({ label: "", value: 0 });
    setSelectedStockType({
      label: "",
      value: "",
    });
    setRemarks("");
  };

  const addAccessorise = () => {
    debugger;
    const AccessoriseReq = {};
    const vAccessoriseData = [];
    if (
      selectedGarmentsColor.value &&
      selectedAccessoriesItem.value &&
      selectedAccessoriseColor.value &&
      selectedAccessoriseSize.value &&
      accessoriseConsumption &&
      accessoriseQty &&
      selectedAccessoriseItemUOM.value &&
      selectedAccessoriseStockType.label
    ) {
      var vExistCheck = 0;
      accessoriesData.map((e) => {
        if (
          e.GarmentsColorId == selectedGarmentsColor.value &&
          e.AccessoriesItemId == selectedAccessoriesItem.value &&
          e.AccessoriesColorId == selectedAccessoriseColor.value &&
          e.AccessoriesSizeId == selectedAccessoriseSize.value
        ) {
          vExistCheck = 1;
        }
      });

      if (parseInt(vExistCheck) == 0) {
        AccessoriseReq.Id = 0;
        AccessoriseReq.GarmentsColorId = selectedGarmentsColor.value;
        AccessoriseReq.GarmentsColor = selectedGarmentsColor.label;
        AccessoriseReq.AccessoriesItemId = selectedAccessoriesItem.value;
        AccessoriseReq.AccessoriesItem = selectedAccessoriesItem.label;
        AccessoriseReq.AccessoriesItemDesc = accessoriseItemDesc;
        AccessoriseReq.AccessoriesItemCode = accessoriseItemCode;
        AccessoriseReq.AccessoriesColorId = selectedAccessoriseColor.value;
        AccessoriseReq.AccessoriesColor = selectedAccessoriseColor.label;
        AccessoriseReq.AccessoriesSizeId = selectedAccessoriseSize.value;
        AccessoriseReq.AccessoriesSize = selectedAccessoriseSize.label;
        AccessoriseReq.AccessoriseBuyerConsumption =
          accessoriseBuyerConsumption;
        AccessoriseReq.AccessoriesConsumption = accessoriseConsumption;
        AccessoriseReq.AccessoriesQuantity = accessoriseQty;
        AccessoriseReq.AccessoriesRequiredQty = accessoriseRequiredQty;
        AccessoriseReq.AccessoriesItemUomId = selectedAccessoriseItemUOM.value;
        AccessoriseReq.AccessoriesItemUom = selectedAccessoriseItemUOM.label;
        AccessoriseReq.AccessoriesRemarks = accessoriseRemarks;
        AccessoriseReq.AccessoriesStockType =
          selectedAccessoriseStockType.label;

        vAccessoriseData.push(AccessoriseReq);
        setAccessoriesData((accessoriesData) => [
          ...accessoriesData,
          ...vAccessoriseData,
        ]);

        setSelectedAccessoriesItem({ label: "", value: 0 });
        setAccessoriseItemDesc("");
        setAccessoriseItemCode("");
        setSelectedAccessoriseColor({ label: "", value: 0 });
        setSelectedAccessoriseSize({ label: "", value: 0 });
        setAccessoriseBuyerConsumption("");
        setAccessoriseConsumption("");
        setAccessoriseRequiredQty("");
        // setAccessoriseQty("");
        setSelectedAccessoriseItemUOM({ label: "", value: 0 });
        setAccessoriseRemarks("");
        setSelectedAccessoriseStockType({
          label: "",
          value: "",
        });
      } else {
        toast.error("Data already added");
      }
    } else {
      toast.error("Please Enter All Required Fields!!!");
    }
  };

  const handleAccessoriseRowDelete = (deleteData, resolve) => {
    if (parseInt(deleteData.Id) > 0) {
      var FabricDetailArray = [];
      var AccessoriesDetailArray = [];
      var FillingInfoDetailArray = [];

      const masterData = {};
      masterData.id = 0;
      masterData.requisitionid = Id;
      masterData.gmtcolorid = selectedGarmentsColor.value;
      masterData.fabricDetailData = FabricDetailArray;
      masterData.accessoriesDetailData = AccessoriesDetailArray;
      masterData.fillingInfoDetailData = FillingInfoDetailArray;
      masterData.status = "AccessoriesDelete";
      masterData.deletedid = deleteData.Id;

      const master = { ...masterData, ...globalValue };

      instance
        .post(
          "MaterialsRequisition/DeleteMaterialRequisition",
          JSON.stringify(master)
        )
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            const dataDelete = [...accessoriesData];
            dataDelete.splice(deleteData.tableData.id, 1);
            setAccessoriesData([...dataDelete]);

            toast.success(`Successfully Deleted`);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      const dataDelete = [...accessoriesData];
      dataDelete.splice(deleteData.tableData.id, 1);
      setAccessoriesData([...dataDelete]);
      toast.success(`Successfully Deleted`);
    }

    resolve();
  };

  const resetAccessorise = () => {
    setSelectedAccessoriesItem({ label: "", value: 0 });
    setAccessoriseItemDesc("");
    setAccessoriseItemCode("");
    setSelectedAccessoriseColor({ label: "", value: 0 });
    setSelectedAccessoriseSize({ label: "", value: 0 });
    setAccessoriseBuyerConsumption("");
    setAccessoriseConsumption("");
    setAccessoriseRequiredQty("");
    // setAccessoriseQty("");
    setSelectedAccessoriseItemUOM({ label: "", value: 0 });
    setAccessoriseRemarks("");
    setSelectedAccessoriseStockType({
      label: "",
      value: "",
    });
  };

  var accessoriseColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Acess. Item",
      field: "AccessoriesItem",
      width: 500,
    },
    {
      title: "Item Code",
      field: "AccessoriesItemCode",
      width: 150,
    },
    {
      title: "Acess. Color",
      field: "AccessoriesColor",
      width: 500,
    },
    {
      title: "Acess. Size",
      field: "AccessoriesSize",
      width: 500,
    },
    {
      title: "Buyer Consumption",
      field: "AccessoriseBuyerConsumption",
      width: 150,
    },
    {
      title: "Consumption",
      field: "AccessoriesConsumption",
      width: 150,
    },
    {
      title: "Qty",
      field: "AccessoriesQuantity",
      width: 150,
    },
    {
      title: "Required Qty",
      field: "AccessoriesRequiredQty",
      width: 150,
    },
    {
      title: "UOM",
      field: "AccessoriesItemUom",
      width: 150,
    },
    {
      title: "stock type",
      field: "AccessoriesStockType",
      width: 150,
    },
    {
      title: "Remarks",
      field: "AccessoriesRemarks",
      width: 150,
    },
    {
      title: "Item Desc",
      field: "AccessoriesItemDesc",
      width: 500,
    },
  ];

  // ********************Filling Information
  const addFillingInfo = () => {
    debugger;
    const FillingInfoReq = {};
    const vFillingInfoData = [];
    if (
      selectedGarmentsColor.value &&
      selectedFillingItem.value &&
      selectedFillingStockType.label
    ) {
      var vExistCheck = 0;
      fillingData.map((e) => {
        if (
          e.GarmentsColorId == selectedGarmentsColor.value &&
          e.FillingItemId == selectedFillingItem.value
        ) {
          vExistCheck = 1;
        }
      });

      if (parseInt(vExistCheck) == 0) {
        FillingInfoReq.Id = 0;
        FillingInfoReq.GarmentsColorId = selectedGarmentsColor.value;
        FillingInfoReq.GarmentsColor = selectedGarmentsColor.label;
        FillingInfoReq.FillingItemId = selectedFillingItem.value;
        FillingInfoReq.FillingItem = selectedFillingItem.label;
        FillingInfoReq.FillingItemDesc = fillingItemDesc;
        FillingInfoReq.FillingItemCode = fillingItemCode;
        FillingInfoReq.FillingPlacement = fillingPlacement;
        FillingInfoReq.FillingPower = fillingPower;
        FillingInfoReq.FillingRemarks = fillingRemarks;
        FillingInfoReq.FillingStockType = selectedFillingStockType.label;

        vFillingInfoData.push(FillingInfoReq);
        setFillingData((fillingData) => [...fillingData, ...vFillingInfoData]);

        setSelectedFillingItem({ label: "", value: 0 });
        setFillingItemDesc("");
        setFillingItemCode("");
        setFillingPlacement("");
        setFillingPower("");
        setFillingRemarks("");
        setSelectedFillingStockType({
          label: "",
          value: "",
        });
      } else {
        toast.error("Data already added");
      }
    } else {
      toast.error("Please Enter All Required Fields!!!");
    }
  };

  const handleFillingInfoRowDelete = (deleteData, resolve) => {
    if (parseInt(deleteData.Id) > 0) {
      var DetailArray = [];

      const masterData = {};
      masterData.id = 0;
      masterData.requisitionid = Id;
      masterData.fabricDetailData = DetailArray;
      masterData.status = "FillingDelete";
      masterData.deletedid = deleteData.Id;

      const master = { ...masterData, ...globalValue };

      instance
        .post(
          "MaterialsRequisition/DeleteMaterialRequisition",
          JSON.stringify(master)
        )
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            const dataDelete = [...fillingData];
            dataDelete.splice(deleteData.tableData.id, 1);
            setFillingData([...dataDelete]);

            toast.success(`Successfully Deleted`);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      const dataDelete = [...fillingData];
      dataDelete.splice(deleteData.tableData.id, 1);
      setFillingData([...dataDelete]);
      toast.success(`Successfully Deleted`);
    }

    resolve();
  };

  const resetFillingInfo = () => {
    setSelectedFillingItem({ label: "", value: 0 });
    setFillingItemDesc("");
    setFillingItemCode("");
    setFillingPlacement("");
    setFillingPower("");
    setFillingRemarks("");
    setSelectedFillingStockType({
      label: "",
      value: "",
    });
  };

  var fillingInfoColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Item",
      field: "FillingItem",
      width: 500,
    },
    {
      title: "Item Code",
      field: "FillingItemCode",
      width: 150,
    },
    {
      title: "Placement",
      field: "FillingPlacement",
      width: 150,
    },
    {
      title: "Filling Power",
      field: "FillingPower",
      width: 150,
    },
    {
      title: "stock type",
      field: "FillingStockType",
      width: 150,
    },
    {
      title: "Remarks",
      field: "FillingRemarks",
      width: 150,
    },
    {
      title: "Item Desc",
      field: "FillingItemDesc",
      width: 500,
    },
  ];

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    // Fabric Data
    if (fabricData.length > 0) {
      fabricData?.forEach((e) => {
        if (parseInt(e.Id) == 0) {
          DetailArray.push({
            id: e.Id ? e.Id : 0,
            requisitionid: Id,
            gmtcolorid: e.GarmentsColorId,
            itemgroupid: 1,
            requisitiontype: "Fabric",
            itemid: e.FabricItemId,
            colorid: e.FabricColorId,
            sizeid: e.sizeid ? e.sizeid : 0,
            placement: e.Placement,
            designrepetition: e.DesignRepetition,
            buyerconsumption: e.BuyerConsumption ? e.BuyerConsumption : 0,
            consumption: e.Consumption,
            quantity: e.Quantity,
            requiredquantity: e.RequiredQty,
            uomid: e.ItemUomId,
            checkmarchinginfo: e.MarchingInformation,
            fillpower: null,
            comments: e.Remarks,
            stocktype: e.StockType,
            status: "",
            deletedid: 0,
            active: 1,
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });
    }

    //Accessories Data
    if (accessoriesData.length > 0) {
      accessoriesData?.forEach((e) => {
        if (parseInt(e.Id) == 0) {
          DetailArray.push({
            id: e.Id ? e.Id : 0,
            requisitionid: Id,
            gmtcolorid: e.GarmentsColorId,
            itemgroupid: 2,
            requisitiontype: "Accessories",
            itemid: e.AccessoriesItemId,
            colorid: e.AccessoriesColorId,
            sizeid: e.AccessoriesSizeId,
            placement: null,
            designrepetition: null,
            buyerconsumption: e.AccessoriseBuyerConsumption
              ? e.AccessoriseBuyerConsumption
              : 0,
            consumption: e.AccessoriesConsumption,
            quantity: e.AccessoriesQuantity,
            requiredquantity: e.AccessoriesRequiredQty,
            uomid: e.AccessoriesItemUomId,
            checkmarchinginfo: null,
            fillpower: null,
            comments: e.AccessoriesRemarks,
            stocktype: e.AccessoriesStockType,
            status: "",
            deletedid: 0,
            active: 1,
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });
    }

    //Filling Data
    if (fillingData.length > 0) {
      fillingData?.forEach((e) => {
        if (parseInt(e.Id) == 0) {
          DetailArray.push({
            id: e.Id ? e.Id : 0,
            requisitionid: Id,
            gmtcolorid: e.GarmentsColorId,
            itemgroupid: 46,
            requisitiontype: "Filling",
            itemid: e.FillingItemId,
            colorid: 0,
            sizeid: 0,
            placement: e.FillingPlacement,
            designrepetition: null,
            buyerconsumption: 0.0,
            consumption: 0.0,
            quantity: 0,
            requiredquantity: 0,
            uomid: 0,
            checkmarchinginfo: null,
            fillpower: e.FillingPower,
            comments: e.FillingRemarks,
            stocktype: e.FillingStockType,
            status: "",
            deletedid: 0,
            active: 1,
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });
    }

    const masterData = {};
    masterData.id = 0;
    masterData.requisitionid = Id;
    masterData.gmtcolorid = selectedGarmentsColor.value;
    masterData.fabricDetailData = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray.length > 0) {
      instance
        .post(
          "MaterialsRequisition/CreateUpdateMaterialRequisition",
          JSON.stringify(master)
        )
        .then((res) => {
          debugger;
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            setTimeout(function () {
              // resetAll("ResetAll");
              // pageReload();
              backToList();
            }, 2000);

            toast.success(`Successfully Saved`);
          } else {
            // setIsSubmitDisabled(false);
            toast.error(`Data not saved`);
            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Details data not found!!!`);
      setIsSubmitDisabled(false);
    }
  };

  const resetAll = (e) => {
    if (e == "ResetAll") {
      setSelectedGarmentsColor({ label: "", value: 0 });
      setQty("");
      setAccessoriseQty("");
      setFabricData([]);
      setAccessoriesData([]);
      setFillingData([]);
    }

    setSelectedFabricItem({ label: "", value: 0 });
    setItemDesc("");
    setItemCode("");
    setSelectedFabricColor({ label: "", value: 0 });
    setPlacement("");
    setDesignRepetition("");
    setBuyerConsumption("");
    setConsumption("");
    setRequiredQty("");
    setMarchingInformation("");
    setSelectedItemUOM({ label: "", value: 0 });
    setRemarks("");

    setSelectedAccessoriesItem({ label: "", value: 0 });
    setAccessoriseItemDesc("");
    setAccessoriseItemCode("");
    setSelectedAccessoriseColor({ label: "", value: 0 });
    setSelectedAccessoriseSize({ label: "", value: 0 });
    setAccessoriseBuyerConsumption("");
    setAccessoriseConsumption("");
    setAccessoriseRequiredQty("");
    setSelectedAccessoriseItemUOM({ label: "", value: 0 });
    setAccessoriseRemarks("");
    setSelectedStockType({ label: "", value: "" });
    setSelectedAccessoriseStockType({ label: "", value: "" });
    setSelectedFillingStockType({
      label: "",
      value: "",
    });

    setSelectedFillingItem({ label: "", value: 0 });
    setFillingItemDesc("");
    setFillingItemCode("");
    setFillingPlacement("");
    setFillingPower("");
    setFillingRemarks("");
    setIsSubmitDisabled(false);
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  const backToList = () => {
    window.close();
    reset();
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Requisition Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="datetime-local"
                    style={inputStyle}
                    name="requisitionDate"
                    // value={requisitionDate}
                    defaultValue={requisitionDate}
                    onChange={(e) => {
                      setRequisitionDate(e.target.value);
                    }}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Requisition No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionNo"
                    value={requisitionNo}
                    defaultValue={requisitionNo}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Sample Type:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sampleOption}
                        onChange={(e) => {
                          setSelectedSample({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedSample.value,
                          label: selectedSample.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item Name:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemOption}
                        onChange={(e) => {
                          setSelectedItem({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedItem.value,
                          label: selectedItem.label,
                        }}
                        isDisabled
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          setSelectedBuyer({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Brand:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={brandOption}
                        onChange={(e) => {
                          // handleChangeBuyer(e.value);
                          setSelectedBrand({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="brandid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Year:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle([]);
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                          isDisabled
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Season:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled
                        />
                      )}
                      ref={register}
                      isDisabled
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Style :</label>

                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          isDisabled
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">SMV:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="number"
                    style={inputStyle}
                    name="smv"
                    value={smv}
                    // defaultValue={smv}
                    onChange={(e) => {
                      setSmv(e.target.value);
                    }}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Garments Color:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={garmentsColorOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            setConsumption(0),
                            setAccessoriseConsumption(0),
                            setSelectedGarmentsColor({
                              label: val.label,
                              value: val.value,
                            }),
                            loadGarmentsColorQty(Id, val.value),

                            resetAll("GmtColorChange")
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadGarmentsColor(Id, e);
                          }
                        }}
                        value={{
                          label: selectedGarmentsColor.label,
                          value: selectedGarmentsColor.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="pull-left" style={{ paddingLeft: "50px" }}>
                <button
                  className="btn btn-primary"
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                  style={{ borderRadius: "4px" }}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i> Submit
                </button>
                <button
                  className="btn btn-danger"
                  style={{ borderRadius: "4px" }}
                  onClick={() => {
                    // resetAll("ResetAll");
                    pageReload();
                  }}
                >
                  <i className="fa fa-repeat "> </i> Reset All
                </button>
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{ borderRadius: "4px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </div>
            </div>
          </div>
        </div>
        <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            variant="fullWidth"
            aria-label="full width tabs example"
          >
            {/* <Tab label="Sewing Production Output" {...a11yProps(0)} /> */}
            <Tab
              style={{
                backgroundColor: "#ffe699",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Fabric Requisition"
              {...a11yProps(0)}
            />
            <Tab
              style={{
                backgroundColor: "#ffbb99",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Accessories Requisition"
              {...a11yProps(1)}
            />
            <Tab
              style={{
                backgroundColor: "#ffe699",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Filling Information"
              {...a11yProps(2)}
            />
          </Tabs>
        </AppBar>

        <TabPanel value={value} index={0} dir={theme.direction}>
          <div className="form-row pt-1">
            
            {selectedBuyer.value ==26 &&(
              <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">DSM:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={fabricItemOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.code, val.description),
                            setSelectedFabricItem({
                              label: val.label,
                              value: val.value,
                            }),
                            setItemDesc(val.description),
                            setItemCode(val.code)
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadFabricItem(selectedBuyer.value, e);
                          }
                        }}
                        value={{
                          label: selectedFabricItem.label,
                          value: selectedFabricItem.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
            )}
            
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Model/Pdm/Fabric/ Sunrise Code :</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={fabricItemOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.code, val.description),
                            setSelectedFabricItem({
                              label: val.label,
                              value: val.value,
                            }),
                            setItemDesc(val.description),
                            setItemCode(val.code)
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadFabricItem(selectedBuyer.value, e);
                          }
                        }}
                        value={{
                          label: selectedFabricItem.label,
                          value: selectedFabricItem.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>


            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item/Component Description:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="itemDesc"
                    value={itemDesc}
                    onChange={(e) => {
                      setItemDesc(e.target.value);
                    }}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                     Color Name:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={fabricColorOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            // refreshVreviousData(),
                            setSelectedFabricColor({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadFabricColor(selectedBuyer.value, e);
                          }
                        }}
                        value={{
                          label: selectedFabricColor.label,
                          value: selectedFabricColor.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
            
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item/Color Panton Code:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="qty"
                    value={itemCode}
                    defaultValue={itemCode}
                    onChange={(e) => {
                      setItemCode(e.target.value);
                    }}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
           
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label"> Buyer Consumption:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="qty"
                    value={buyerConsumption}
                    onChange={(e) => {
                      setBuyerConsumption(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Consumption:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="qty"
                    value={consumption}
                    // defaultValue={consumption}
                    onChange={(e) => {
                      setConsumption(e.target.value);
                      setRequiredQty(
                        Math.ceil(
                          parseFloat(e.target.value ? e.target.value : 0) *
                            parseFloat(qty ? qty : 0)
                        )
                      );
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
           
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Quantity:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="qty"
                    value={qty}
                    // defaultValue={qty}
                    onChange={(e) => {
                      setQty(e.target.value);
                    }}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
                {selectedGarmentsColor.label && (
                  <div
                    className="col-md-5 text-left"
                    style={{
                      backgroundColor: "#B6E2B6",
                      borderRadius: "4px",
                    }}
                  >
                    <label
                      className="control-label "
                      style={{
                        color: "blue",
                        paddingTop: "8px",
                      }}
                    >
                      Required Qty:{requiredQty}
                    </label>
                  </div>
                )}
              </div>
            </div>

            <div className="form-group col-md-3" title="Unit of Measurement">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">UOM:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemUOMData}
                        onChange={(e) => {
                          setSelectedItemUOM({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedItemUOM.value,
                          label: selectedItemUOM.label,
                        }}
                      />
                    )}
                    name="unitid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Placement:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="qty"
                    value={placement}
                    defaultValue={placement}
                    onChange={(e) => {
                      setPlacement(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Additional Information :
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          isMulti
                          // isDisabled={data.length>0 && true}
                          isClearable
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={aditionalInformationOption ? aditionalInformationOption : []}
                          value={selectedAditionalInformation}
                          components={animatedComponents}
                          styles={{
                            clearIndicator: ClearIndicatorStyles,
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 99999,
                            }),
                          }}
                          onChange={(e) => {
                            if (e) {

                              setSelectedAditionalInformation(e);
                              var styleGrp = BulkDataToStringFn(e, "value");
                              var styleGrpLbl = BulkDataToStringFn(e, "label");
                          
                              setBulkAditionalInformation(styleGrp);
                              setBulkAditionalInformationLabel(styleGrpLbl);
                            
                            } else {
                              setSelectedAditionalInformation([]);
                              setBulkAditionalInformation("0");
                              setBulkAditionalInformationLabel("0");
                            }
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Design Repetition:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="qty"
                    value={designRepetition}
                    // defaultValue={designRepetition}
                    onChange={(e) => {
                      setDesignRepetition(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-left">
                  <label className="control-label">
                    Check Marching Information:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="qty"
                    value={marchingInformation}
                    onChange={(e) => {
                      setMarchingInformation(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3" title="Unit of Measurement">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Source Of Materials:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={stockTypeOption}
                        onChange={(e) => {
                          setSelectedStockType({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedStockType.value,
                          label: selectedStockType.label,
                        }}
                      />
                    )}
                    name="unitid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Remarks:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    autocomplete="off"
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="sizeRemarks"
                    value={remarks}
                    onChange={(e) => {
                      setRemarks(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
           
          </div>


          <div className="form-row">
            
            <div className="form-group col-md-12">
              <div className="pull-right" style={{ paddingLeft: "133px" }}>
                <button
                  className="btn btn-info text-into"
                  onClick={addFabric}
                  style={{ borderRadius: "4px" }}
                >
                  {" "}
                  <i className="fa fa-plus-circle"></i> Add Fabric
                </button>
                <button
                  className="btn btn-danger"
                  style={{ borderRadius: "4px" }}
                  onClick={resetFabric}
                >
                  <i className="fa fa-repeat "> </i> Reset
                </button>
              </div>
            </div>
          </div>
          <div className="form-row pt-1">
            <div className="form-group col-md-12">
              {fabricData.length > 0 && (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={fabricColumns}
                        data={fabricData}
                        style={{
                          boxShadow: "none",
                          whiteSpace: "pre",
                          overflowY: "auto",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                        }}
                        options={{
                          filtering: false,
                          selection: false,
                          search: false,
                          toolbar: false,
                          paging: false,

                          headerStyle: {
                            position: "sticky",
                            top: "0",
                            backgroundColor: "#3c8dbc",
                            color: "#fff",
                            height: 10,

                            fontSize: "11px",
                            textAlign: "left",
                            textTransform: "uppercase",

                            paddingTop: "9px",
                            paddingBottom: "9px",
                          },
                          cellStyle: {
                            position: "sticky",
                            color: "#000000",
                            height: 25,
                            fontSize: "12px",
                            textAlign: "left",
                            fontWeight: "boalder",
                          },
                          rowStyle: {
                            height: 25,
                            padding: 2,
                          },

                          width: "900px",
                          maxBodyHeight: "350px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -0,
                          addRowPosition: "first",
                        }}
                        editable={{
                          onRowDelete: (deleteData) =>
                            new Promise((resolve, reject) => {
                              setTimeout(() => {
                                handleFabricRowDelete(deleteData, resolve);
                                resolve();
                              }, 700);
                            }),
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>
              )}
            </div>
          </div>
        </TabPanel>

        <TabPanel value={value} index={1} dir={theme.direction}>
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Accessories Item:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={accessoriesItemOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.code, val.description),
                            setSelectedAccessoriesItem({
                              label: val.label,
                              value: val.value,
                            }),
                            setAccessoriseItemDesc(val.description),
                            setAccessoriseItemCode(val.code)
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadAccessoriesItem(selectedBuyer.value, e);
                          }
                        }}
                        value={{
                          label: selectedAccessoriesItem.label,
                          value: selectedAccessoriesItem.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item Description:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="itemDesc"
                    value={accessoriseItemDesc}
                    onChange={(e) => {
                      setAccessoriseItemDesc(e.target.value);
                    }}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item Code:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="qty"
                    value={accessoriseItemCode}
                    defaultValue={accessoriseItemCode}
                    onChange={(e) => {
                      setAccessoriseItemCode(e.target.value);
                    }}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Accessories Color:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={accessoriseColorOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            // refreshVreviousData(),
                            setSelectedAccessoriseColor({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadAccessoriseColor(selectedBuyer.value, e);
                          }
                        }}
                        value={{
                          label: selectedAccessoriseColor.label,
                          value: selectedAccessoriseColor.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Accessorise Size:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={accessoriseSizeOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            // refreshVreviousData(),
                            setSelectedAccessoriseSize({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadAccessoriseSize(e);
                          }
                        }}
                        value={{
                          label: selectedAccessoriseSize.label,
                          value: selectedAccessoriseSize.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label"> Buyer Consumption:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="qty"
                    value={accessoriseBuyerConsumption}
                    // defaultValue={accessoriseConsumption}
                    onChange={(e) => {
                      debugger;
                      setAccessoriseBuyerConsumption(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Consumption:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="qty"
                    value={accessoriseConsumption}
                    // defaultValue={accessoriseConsumption}
                    onChange={(e) => {
                      debugger;
                      setAccessoriseConsumption(e.target.value);
                      setAccessoriseRequiredQty(
                        Math.ceil(
                          parseFloat(e.target.value ? e.target.value : 0) *
                            parseFloat(accessoriseQty ? accessoriseQty : 0)
                        )
                      );
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Quantity:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="qty"
                    value={accessoriseQty}
                    // defaultValue={accessoriseQty}
                    onChange={(e) => {
                      setAccessoriseQty(e.target.value);
                    }}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
                {/* {selectedGarmentsColor.label && (
                  <div
                    className="col-md-5 text-left"
                    style={{
                      backgroundColor: "#B6E2B6",
                      borderRadius: "4px",
                    }}
                  >
                    <label
                      className="control-label "
                      style={{
                        color: "blue",
                        paddingTop: "8px",
                      }}
                    >
                      Required Qty:{accessoriseRequiredQty}
                    </label>
                  </div>
                )} */}
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-3" title="Unit of Measurement">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">UOM:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={accessoriseItemUOMData}
                        onChange={(e) => {
                          setSelectedAccessoriseItemUOM({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedAccessoriseItemUOM.value,
                          label: selectedAccessoriseItemUOM.label,
                        }}
                      />
                    )}
                    name="unitid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3" title="Unit of Measurement">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Stock Type:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={stockTypeOption}
                        onChange={(e) => {
                          setSelectedAccessoriseStockType({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedAccessoriseStockType.value,
                          label: selectedAccessoriseStockType.label,
                        }}
                      />
                    )}
                    name="unitid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Remarks:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    autocomplete="off"
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="sizeRemarks"
                    value={accessoriseRemarks}
                    onChange={(e) => {
                      setAccessoriseRemarks(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="pull-left" style={{ paddingLeft: "50px" }}>
                <button
                  className="btn btn-info text-into"
                  onClick={addAccessorise}
                  style={{ borderRadius: "4px" }}
                >
                  {" "}
                  <i className="fa fa-plus-circle"></i> Add Accessories
                </button>
                <button
                  className="btn btn-danger"
                  style={{ borderRadius: "4px" }}
                  onClick={resetAccessorise}
                >
                  <i className="fa fa-repeat "> </i> Reset
                </button>
              </div>
            </div>
          </div>

          <div className="form-row pt-1">
            <div className="form-group col-md-12">
              {accessoriesData.length > 0 && (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={accessoriseColumns}
                        data={accessoriesData}
                        style={{
                          boxShadow: "none",
                          whiteSpace: "pre",
                          overflowY: "auto",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                        }}
                        options={{
                          filtering: false,
                          selection: false,
                          search: false,
                          toolbar: false,
                          paging: false,

                          headerStyle: {
                            position: "sticky",
                            top: "0",
                            backgroundColor: "#3c8dbc",
                            color: "#fff",
                            height: 10,

                            fontSize: "11px",
                            textAlign: "left",
                            textTransform: "uppercase",

                            paddingTop: "9px",
                            paddingBottom: "9px",
                          },
                          cellStyle: {
                            position: "sticky",
                            color: "#000000",
                            height: 25,
                            fontSize: "12px",
                            textAlign: "left",
                            fontWeight: "boalder",
                          },
                          rowStyle: {
                            height: 25,
                            padding: 2,
                          },

                          width: "900px",
                          maxBodyHeight: "350px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -0,
                          addRowPosition: "first",
                        }}
                        editable={{
                          onRowDelete: (deleteData) =>
                            new Promise((resolve, reject) => {
                              setTimeout(() => {
                                handleAccessoriseRowDelete(deleteData, resolve);
                                resolve();
                              }, 700);
                            }),
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>
              )}
            </div>
          </div>
        </TabPanel>

        <TabPanel value={value} index={2} dir={theme.direction}>
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Item:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={fillingItemOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.code, val.description),
                            setSelectedFillingItem({
                              label: val.label,
                              value: val.value,
                            }),
                            setFillingItemDesc(val.description),
                            setFillingItemCode(val.code)
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadFillingItem(selectedBuyer.value, e);
                          }
                        }}
                        value={{
                          label: selectedFillingItem.label,
                          value: selectedFillingItem.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item Description:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="itemDesc"
                    value={fillingItemDesc}
                    onChange={(e) => {
                      setFillingItemDesc(e.target.value);
                    }}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item Code:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="qty"
                    value={fillingItemCode}
                    defaultValue={fillingItemCode}
                    onChange={(e) => {
                      setFillingItemCode(e.target.value);
                    }}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Placement:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="qty"
                    value={fillingPlacement}
                    onChange={(e) => {
                      setFillingPlacement(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Fill Power:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="qty"
                    value={fillingPower}
                    // defaultValue={fillingPower}
                    onChange={(e) => {
                      setFillingPower(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3" title="Unit of Measurement">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Stock Type:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={stockTypeOption}
                        onChange={(e) => {
                          setSelectedFillingStockType({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedFillingStockType.value,
                          label: selectedFillingStockType.label,
                        }}
                      />
                    )}
                    name="unitid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Remarks:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    autocomplete="off"
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="sizeRemarks"
                    value={fillingRemarks}
                    onChange={(e) => {
                      setFillingRemarks(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="pull-left" style={{ paddingLeft: "50px" }}>
                <button
                  className="btn btn-info text-into"
                  onClick={addFillingInfo}
                  style={{ borderRadius: "4px" }}
                >
                  {" "}
                  <i className="fa fa-plus-circle"></i> Add Information
                </button>
                <button
                  className="btn btn-danger"
                  style={{ borderRadius: "4px" }}
                  onClick={resetFillingInfo}
                >
                  <i className="fa fa-repeat "> </i> Reset
                </button>
              </div>
            </div>
            {/* <div className="form-group col-md-3">
              <button
                className="btn btn-primary"
                onClick={addSizeList}
                style={{
                  height: "30px",
                  paddingTop: "5px",
                  borderRadius: "4px",
                }}
              >
                {" "}
                <i className="fa fa-plus-circle"></i> Add Fabric
              </button>
            </div> */}
          </div>
          <div className="form-row pt-1">
            <div className="form-group col-md-12">
              {fillingData.length > 0 && (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={fillingInfoColumns}
                        data={fillingData}
                        style={{
                          boxShadow: "none",
                          whiteSpace: "pre",
                          overflowY: "auto",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                        }}
                        options={{
                          filtering: false,
                          selection: false,
                          search: false,
                          toolbar: false,
                          paging: false,

                          headerStyle: {
                            position: "sticky",
                            top: "0",
                            backgroundColor: "#3c8dbc",
                            color: "#fff",
                            height: 10,

                            fontSize: "11px",
                            textAlign: "left",
                            textTransform: "uppercase",

                            paddingTop: "9px",
                            paddingBottom: "9px",
                          },
                          cellStyle: {
                            position: "sticky",
                            color: "#000000",
                            height: 25,
                            fontSize: "12px",
                            textAlign: "left",
                            fontWeight: "boalder",
                          },
                          rowStyle: {
                            height: 25,
                            padding: 2,
                          },

                          width: "900px",
                          maxBodyHeight: "350px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -0,
                          addRowPosition: "first",
                        }}
                        editable={{
                          onRowDelete: (deleteData) =>
                            new Promise((resolve, reject) => {
                              setTimeout(() => {
                                handleFillingInfoRowDelete(deleteData, resolve);
                                resolve();
                              }, 700);
                            }),
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>
              )}
            </div>
          </div>
        </TabPanel>
      </div>
    </>
  );
}
export default SampleMaterialsRequisitionEdit;
