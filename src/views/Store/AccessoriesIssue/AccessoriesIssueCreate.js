import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  RoundValueFn,
  BulkDataToStringFnCustom,
  BulkDataToStringFnLabel,
  BulkDataToStringFnLabel1,
} from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import TextareaAutosize from "@material-ui/core/TextareaAutosize";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import LoaderBar from "src/reusable/LoaderBar";

function AccessoriesIssueCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle2 = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "#c7c2c2",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [fromdate, setFromDate] = useState(null);
  // first part

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [issueAreaOption, setIssueAreaOption] = useState();
  const [selectedIssueArea, setSelectedIssueArea] = useState({ label: "", value: 0 });

  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);



  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");
  const [bulkStyleVal, setBulkStyleVal] = useState("0");

  const [orderGroupOption, setOrderGroupOption] = useState(null);
  const [selectedOrderGroup, setSelectedOrderGroup] = useState([]);
  const [bulkOrderGroup, setBulkOrderGroup] = useState("0");

  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("0");
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });
  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");

  const [finalData, setFinalData] = useState([]);
  const [selectedFinalList, setSelectedFinalList] = useState([]);
  //second part
  const [itemCategoryData, setItemCategoryData] = useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({
    label: "",
    value: 0,
  });
  const [itemData, setItemData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    label: "",
    value: 0,
    stcode: "",
    hscode: "",
    bitemcode: "",
    itemname: "",
    remarks: "",
  });
  const [itemColorData, setItemColorData] = useState([]);
  const [selectedItemColor, setSelectedItemColor] = useState({
    label: "",
    value: 0,
  });
  const [itemGMTData, setItemGMTData] = useState(0);
  const [selectedItemGMT, setSelectedItemGMT] = useState({
    label: "",
    value: 0,
  });
  const [totalBalance, setTotalBalance] = useState(0);
  const [orderQty, setOrderQty] = useState(null);
  const [cuttingQty, setCuttingQty] = useState(null);
  const [totalCuttingQty, setTotalCuttingQty] = useState(null);
  const [totalCuttingQtyCal, setTotalCuttingQtyCal] = useState(null);
  const [balanceQty, setBalanceQty] = useState(null);
  const [requisiNo, setRequisiNo] = useState(null);
  const [manRequisiNo, setManRequisiNo] = useState(null);
  const [consignmentNo, setConsignmentNo] = useState(null);
  const [patternNo, setPatternNo] = useState(null);
  const [checkValidated, setCheckValidated] = useState(false);
  const [data, setData] = useState([]);
  const [mainData, setMainData] = useState([]);
  const [issueDate, setIssueDate] = useState(null);
  const [srsNo, setSrsNo] = useState();
  const [issueArea, setIssueArea] = useState();
  const [isShow, setTIsShow] = useState(true);

  useEffect(() => {
    loadBuyerOptions();
    loadItemGroupOptions();
    onChangeValidateFn();
    loadIssueArea();
    // loadFloorId();
    getDate();
  }, []);


  const loadIssueArea = ()=>{
    instance
    .post(`Grn/issue_area`)
    .then((res) => setIssueAreaOption(res.data.res));


  }


  const getDate = () => {
    let d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setIssueDate(today);
    // setCurrentDate(today);
  };

  const addToList = () => {
    var vArray = [];
    data.map((e) => {
      if (e.tableData.checked == true && parseInt(e.TakeQty) > 0) {
        e.tableData.checked = false;
        mainData.push(e);
      } else {
        vArray.push(e);
      }
    });
    setData((data) => [...vArray]);
    setMainData((mainData) => [...mainData]);
  };

  const getAccesssorisData = () => {
    setData([]);
    setTIsShow(false);
    var buydate = 1;
    if (selectedBuyer.value == 1 && bulkBuyDate != "0") {
      buydate = 0;
    } else if (selectedBuyer.value != 1) {
      buydate = 0;
    } else {
      buydate = 1;
    }

    debugger;
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      bulkStyle &&
      bulkPO &&
      // orderQty > 0 &&
      // cuttingQty > 0 &&
      // bulkPO != "0" &&
      bulkModel != "0" &&
      orderQty > 0 &&
      buydate == 0
    ) {
      // get_cutfabric_reqNo();

      instance
        .post(
          `AccessoriesIssue/get_inventory_for_requisition/${
            encodeURIComponent(selectedBuyer.value)
          }/${encodeURIComponent(selectedSeason.value)}/${
            bulkStyle == "All Style" ? encodeURIComponent("0") : 
            encodeURIComponent(bulkStyle)
          }/${encodeURIComponent(bulkPO)}/${
            encodeURIComponent(bulkModel)}/${
              encodeURIComponent(bulkBuyDate)}/${
                encodeURIComponent(selectedOperation.label)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setTIsShow(true);
            setSrsNo(result[0].srsNo);
            result.forEach((element) => {
              element.demandQty = cuttingQty;
            });

            setData(result);
          } else {
            toast.warn("No Data Found");
          }
        });
    } else {
      toast.warning("Please Enter all the required fields");
      // setSelectedItemGroup({ label: "", value: "" });
    }
  };

  const getBuyDate = (season, style) => {
    setBuyDateOption([]);
    setSelectedBuyDate([]);

    instance
      .post(`Grn/get_buydate/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(style)}`)
      .then((res) => setBuyDateOption(res.data.res));

    setData([]);
  };

  const GetOrderGgroup = (buyerId, seasonId, styleId) => {
    debugger;
    instance
      .post(
        `AccessoriesIssue/get_order_group/${
          encodeURIComponent(buyerId)}/${
            encodeURIComponent(seasonId)}/${encodeURIComponent(styleId)}`
      )
      .then((res) => setOrderGroupOption(res.data.res));
  };

  const loadColor = (styleValue, buydate) => {
    debugger;

    setSelectedModel([]);
    setBulkModel("0");

    instance
      .post(
        `AccessoriesIssue/get_color_by_style_buydate_for_accessories/${
          encodeURIComponent(selectedBuyer.value)
        }/${encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(styleValue)}/${
          buydate == "" ? encodeURIComponent("0") : 
          encodeURIComponent(buydate)
        }`
      )
      .then((res) => {
        var color = res.data.res;
        color.unshift({ value: 0, label: "All Color" });

        setModelOption(color);
      });
  };



  const handleChangeOrderGMT = (style, buydate, color, po) => {
    debugger;
    var bdate = buydate ? buydate : "0";
    // setBuyDateOption(null);

    instance
      .post(
        `Grn/get_orderqty_for_requisition/${
         
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(style)}/${
            encodeURIComponent(po)}/${
              encodeURIComponent(color)}/${
                encodeURIComponent(bdate)}/${
                  encodeURIComponent(selectedOperation.label)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setOrderQty(result[0].orderQty == null ? 0 : result[0].orderQty);
        //  setCuttingQty(res.data.res== null?0:result[0].orderQty);
        setCuttingQty(null);
        setTotalCuttingQty(res.data.res == null ? null : result[0].totalCut);
        setTotalCuttingQtyCal(res.data.res == null ? null : result[0].totalCut);
        setBalanceQty(
          (result[0].orderQty == null ? 0 : result[0].orderQty) -
            result[0].totalCut
        );
      });
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle([]);
    // setStyleOption(null);
    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);

    var buyer = selectedBuyer.value;
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  // const handleChangeStyle = (value) => {
  //   debugger
  //   setSelectedPO([]);
  //   setSelectedModel([]);
  //   setModelOption(null);
  //   setSelectedBuyDate([]);
  //   setBuyDateOption(null);
  //   setOrderQty(null);
  //   setCuttingQty(null);
  //   setTotalCuttingQty(null);
  //   setBalanceQty(null);
  //   setRequisiNo("");
  //   setManRequisiNo("");
  //   setSelectedOrderGroup([]);
  //   setOrderGroupOption(null);

  //   var buyerid = selectedBuyer.value;
  //   var seasonid = selectedSeason.value;
  //   var styleid = value;

  //   instance
  //     .post(`Common/GetDropDownOrderGroup/${buyerid}/${seasonid}/${styleid}`)
  //     .then((res) => setOrderGroupOption(res.data.res));
  // };


  const handleChangeStyle = (value) => {
    setSelectedPO([]);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setOrderQty(0);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);
    setSelectedOperation({ label: "", value: 0 });

      var buyerid = selectedBuyer.value;
      var seasonid = selectedSeason.value;
      var styleid = value;
  
      instance
        .post(
          `Common/get_po_operation_by_buyer_season_style/${
            encodeURIComponent(buyerid)}/${
              encodeURIComponent(seasonid)}/${
                encodeURIComponent(styleid)}`
        )
        .then((res) => {
          var operation = res.data.res;
          operation.unshift({ value: 0, label: "All Operation" });
          setOperationValue(operation);
        });

  };


  const handleChangeOrderGroup = (styleValue, color) => {
    var buydate = selectedBuyDate.label ? selectedBuyDate.label : "0";
    debugger;
    setPOOption([]);
    instance
      .post(
        `AccessoriesIssue/get_po_by_style_color_for_accessories/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
             encodeURIComponent(styleValue)}/${
              encodeURIComponent(buydate)}/${
          color == "All Color" ? encodeURIComponent("0") : 
          encodeURIComponent(color)
        } `
      )
      .then((res) => {
        // setPOOption(res.data.res)
        var po = res.data.res;
        po.unshift({ value: 0, label: "-- All Po--" });

        setPOOption(po);
      });
  };

  const handleChangeOrderQty = (seasonid, styleIdGrp, orderGpGrp, poValue) => {
    // instance
    //   .post(
    //     `Common/GetDropDownOrderQuantityByStore/${selectedBuyer.value}/${seasonid}/${styleIdGrp}/${orderGpGrp}/${poValue}`
    //   )
    //   .then((res) => setOrderQty(res.data));
    // instance
    //   .post(
    //     `Common/GetDropDownGMTSizeByStore/${selectedBuyer.value}/${seasonid}/${styleIdGrp}/${orderGpGrp}/${poValue}`
    //   )
    //   .then((res) => setItemGMTData(res.data.res));
    // setSelectedItemGMT({ label: "", value: 0 });
  };

  const loadItemGroupOptions = () => {
    instance
      .post("Common/GetDropDownItemGroup")
      .then((res) => setItemGroupData(res.data.res));
  };
  const loadItemCategoryOptions = (e) => {
    instance.post(`Common/GetDropDownItemCategory/${encodeURIComponent(e)}`).then((res) => {
      setItemCategoryData(res.data.res);
    });
    setItemData([]);
    setSelectedItemCategory({ label: "", value: 0 });
    setSelectedItem({
      label: "",
      value: 0,
      stcode: "",
      hscode: "",
      bitemcode: "",
      itemname: "",
      remarks: "",
    });
  };
  const loadItemOptions = (e) => {
    instance
      .post(`Common/GetDropDownItemForStore/${encodeURIComponent(e)}`)
      .then((res) => setItemData(res.data.res));
    setSelectedItem({
      label: "",
      value: 0,
      stcode: "",
      hscode: "",
      bitemcode: "",
      itemname: "",
      remarks: "",
    });
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Style",
      field: "Style",
      filtering: true,
    },
    {
      title: "Order Group",
      field: "OrderGroup",
      filtering: true,
    },
    {
      title: "Item Name",
      field: "itemname",
      filtering: true,
    },
    {
      title: "Item / PDM Code",
      field: "pdmcode",
      filtering: true,
    },
    {
      title: "Item Color",
      field: "itemcolorname",
      filtering: true,
    },
    {
      title: "Size",
      field: "Size",
      filtering: true,

      render: (props, olddata) => {
        return <div>{props.Size == "0" ? "All Size" : props.Size}</div>;
      },
    },

    {
      title: "Item Size",
      field: "itemSize",
      filtering: true,

      render: (props, olddata) => {
        return <div>{props.itemSize == "0" ? "All Size" : props.itemSize}</div>;
      },
    },

    {
      title: "Prev. Issue",
      field: "totalYdsIssue",
      filtering: false,
    },

    {
      title: "Order Qty",
      field: "orderQty",
      filtering: false,

      render: (props, olddata) => {
        return <div>{props.orderQty}</div>;
      },
    },
    {
      title: "Consumption",
      field: "consumption",
      filtering: false,
    },

    {
      title: "Available",
      field: "available",
      filtering: false,
    },
    {
      title: "Required Qty",
      field: "TakeQty",
      filtering: false,
      render: (props, olddata) => {
        return <div>{(props.orderQty * props.consumption).toFixed(2)}</div>;
      },
    },
    {
      title: "Take Qty",
      field: "TakeQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            //  value={props.TakeQty ? props.TakeQty : ""}
            defaultValue={props.TakeQty ? props.TakeQty : ""}
            // value={(props.orderQty *  props.consumption).toFixed(2) }
            min="0"
            step="1"
            key={props.RequirementSheetDetailId}
            onChange={(e) => {
              var checkBalance = props.TakeQty;

              if (parseInt(e.target.value) < 1) {
                props.TakeQty = 0;
              } else {
                if (parseInt(e.target.value) > parseInt(props.available)) {
                  props.TakeQty = parseFloat(checkBalance);
                  e.target.value = parseFloat(checkBalance);

                  // props.TakeQty = props.TakeQty;
                  props.requiredQty = "";
                  toast.error("Take value cannot be more than total value");
                  // setData((data) => [...data]);
                } else {
                  props.TakeQty = parseInt(e.target.value);
                  props.requiredQty = parseFloat(
                    parseFloat(e.target.value) * parseFloat(props.consumption)
                  ).toFixed(3);
                  // setData((data) => [...data]);
                }
              }

              //  setData((data) => [...data]);
            }}
          />
        );
      },
    },

    // {
    //   title: "Required Qty(yds)",
    //   field: "requiredQty",
    // },
  ];

  var mainColumns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

    {
      title: "Style",
      field: "Style",
      filtering: true,
    },
    {
      title: "Order Group",
      field: "OrderGroup",
      filtering: true,
    },

    {
      title: "Item Name",
      field: "itemname",
    },

    {
      title: "Item / PDM Code",
      field: "pdmcode",
    },
    {
      title: "Item Color",
      field: "itemcolorname",
    },
    {
      title: "Size",
      field: "Size",

      render: (props, olddata) => {
        return <div>{props.Size == "0" ? "All Size" : props.Size}</div>;
      },
    },
   
    {
      title: "Item Size",
      field: "itemSize",
     
      render: (props, olddata) => {
        return <div>{props.itemSize == "0" ? "All Size" : props.itemSize}</div>;
      },
    },

    {
      title: "Available Yds",
      field: "available",
    },
    {
      title: "Order Qty",
      field: "orderQty",
    },
    {
      title: "Consumption",
      field: "consumption",
    },

    // {
    //   title: "Demand Gmt. Qty",
    //   field: "demandQty",
    // },
    {
      title: "Issue Qty",
      field: "TakeQty",
    },

    // {
    //   title: "Required Qty(yds)",
    //   field: "requiredQty",
    // },
  ];

  const resetForm = () => {
    setData([]);
    setMainData([]);
    setManRequisiNo("");
    setConsignmentNo("");
    setPatternNo("");
    setRequisiNo("");
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption(null);
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setSelectedIssueArea({ label: "", value: 0 });
    setSelectedOperation({ label: "", value: 0 });
    setOperationValue([]);
    setSelectedStyle([]);
    setPOOption([]);
    setSelectedPO(null);
    setModelOption([]);
    setBulkModel("0");
    setSelectedModel([]);
    setBuyDateOption([]);
    setBulkBuyDate("0");
    setSelectedBuyDate([]);
    setSelectedFloorId({ label: "", value: 0 });
    setFromDate(null);
    setSelectedItemGroup({ label: "", value: 0 });
    setOrderQty(0);
    setCuttingQty(0);
    setTotalCuttingQty(0);
    setBalanceQty(0);
    setFromDate("");
    setSrsNo("");
    setIssueArea("");
    getDate();

    // setCheckValidated(false);
  };
  const addItemFn = () => {
    debugger;
    var Sizelist = [];
    data.forEach((element) => {
      if (element.tableData.checked == true) {
        Sizelist.push(element);
      }
    });

    setSelectedFinalList(Sizelist);
    // setGmtSizeModalSetup(false);

    if (Sizelist.length > 0) {
      var listItem = [];
      Sizelist.forEach((element) => {
        if (element.consumption > 0)
          finalData.push({
            id: data.length + 1,
            RequirementSheetDetailId: element.RequirementSheetDetailId,
            itemid: element.ItemId,
            itemname: element.itemname,
            pdmcode: element.pdmcode,
            itemdescription: selectedItem.remarks,
            itemcolorname: element.itemcolorname,
            remarks: "",
            cuttingQty: element.cuttingQty,
            consumption: element.consumption,
            requiredQty: element.requiredQty,
            active: 1,
            comments: "",
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
      });

      listItem = [];
      setSelectedFinalList([]);
    }
  };

  const onChangeValidateFn = (
    buyerVal,
    seasonVal,
    itemGroupVal,
    itemCategoryVal,
    itemVal,
    itemColorVal,
    supplierVal,
    itemUOMVal,
    consumptionVal
  ) => {
    //console.log(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
    //selectedSupplier.value,selectedItemUOM.value,orderQty,consumption)
    if (
      buyerVal > 0 &&
      seasonVal > 0 &&
      itemGroupVal > 0 &&
      itemCategoryVal > 0 &&
      itemVal > 0 &&
      itemColorVal > 0 &&
      supplierVal > 0 &&
      itemUOMVal > 0 &&
      orderQty > 0 &&
      consumptionVal > 0
    ) {
      setCheckValidated(true);
    } else {
      setCheckValidated(false);
    }
  };

  const postAllData = () => {
    debugger;
    // setIsSubmitDisabled(true);
    var DetailArray = [];

    mainData.forEach((data) => {
      DetailArray.push({
        id: 0,
        issuemasterid: 0,
        requirementsheetdetailsid: data.RequirementSheetDetailId,
        issueqty: parseFloat(data.TakeQty),
        active: 1,
        ssogno: 0,
        comments: "",
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
    });

    var masterData = {};
    masterData.id = 0;
    masterData.issueno = srsNo ? srsNo : "";
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    // masterData.style = selectedStyle.label;
    masterData.style = bulkStyle;
    masterData.operation = selectedOperation.label;
    masterData.modelcolor = bulkModel;
    masterData.buydate = bulkBuyDate;
    masterData.ordergroup = bulkOrderGroup;
    masterData.pono = bulkPO;
    masterData.orderqty = orderQty ? orderQty : 0;
    masterData.cutqty = cuttingQty ? cuttingQty : 0;
    masterData.issuearea = selectedIssueArea.label ? selectedIssueArea.label : "";
    masterData.issuedate = issueDate;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.comments = "";
    masterData.detailsrowdeleteid = 0;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      bulkStyle &&
      bulkPO &&
      bulkModel
    ) {
      if (mainData.length > 0 && DetailArray.length > 0) {
        instance
          .post(
            "AccessoriesIssue/AddUpdateAccessoriesIssue",
            JSON.stringify(master)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                resetForm();
                backToList();
              }, 1000);
            } else {
              // setIsSubmitDisabled(false);
              toast.error(`Data not saved`);
            }
          });
      } else {
        // setIsSubmitDisabled(false);
        toast.error(`Details data not found`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const handleRowDelete = (row) => {
    mainData.splice(row.tableData.id, 1);
    setMainData((data) => [...data]);
    toast.success(`Deleted`);
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                          onChangeValidateFn(
                            e.value,
                            selectedSeason.value,
                            selectedItemGroup.value,
                            selectedItemCategory.value,
                            selectedItem.value,
                            selectedItemColor.value
                          );
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={
                          mainData.length > 0 || (data.length > 0 && true)
                        }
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
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Season:
                  </label>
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
                            handleChangeSeason(e.value);
                            getBuyDate(e.value, "0");
                            handleChangeOrderQty(e.value, "0", "0", "0");
                            onChangeValidateFn(
                              selectedBuyer.value,
                              e.value,
                              selectedItemGroup.value,
                              selectedItemCategory.value,
                              selectedItem.value,
                              selectedItemColor.value
                            );
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled={
                            mainData.length > 0 || (data.length > 0 && true)
                          }
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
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
                            handleChangeStyle(
                              selectedSeason.value,
                              e.label,
                              "0"
                            );
                            getBuyDate(selectedSeason.value, e.label);
                            GetOrderGgroup(
                              selectedBuyer.value,
                              selectedSeason.value,
                              e.label
                            );
                           
                            loadColor(e.value, "0");
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div> */}


<div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">Style:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          isMulti
                          isDisabled={
                            mainData.length > 0 || (data.length > 0 && true)
                          }
                          // isDisabled={data.length>0 && true}
                          isClearable
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={styleOption ? styleOption : []}
                          value={selectedStyle}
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
                              debugger;
                              setSelectedStyle(e);

                              var styleLabl = BulkDataToStringFn(e, "label");
                              var styleVal = BulkDataToStringFn(e, "value");
                              setBulkStyle(styleLabl);
                              setBulkStyleVal(styleVal);
                              handleChangeStyle(
                                // selectedSeason.value,
                                styleVal,
                                // "0"
                              );
                              getBuyDate(selectedSeason.value, styleLabl);

                           
                              //  loadColor(styleVal, "0");
                             
                              setData([]);
                              setSelectedPO([]);
                              setPOOption([]);
                              setOrderQty(0);
                            } else {
                             
                               setSelectedStyle([]);
                               setBulkStyle("0");
                               setBulkStyleVal("0");
                               setBuyDateOption([]);
                              setOrderQty(0);
                              // loadColor(selectedStyle.value, "0");
                              setSelectedPO([]);
                              setPOOption([]);
                             
                              setBulkBuyDate("0");
                              setBulkBuyDateLabel("0");
                              setSelectedBuyDate([]);
                              setData([]);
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={operationValue ? operationValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              // handleChangeOperation(val.value),
                              // getColor(val.label),
                              // getSMV(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),
                             
                            
                              setSelectedPO([]),
                              setPOOption(),
                              setOrderQty(0),
                              setSelectedBuyDate([]),
                              setBulkBuyDate('0'),
                              loadColor(bulkStyleVal, '0'),
                              // setData([])
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>



            


          </div>
          <div className="form-row pt-2">

          <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Buy Date:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          // isMulti
                        
                          isClearable
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={buydateOption ? buydateOption : []}
                          value={selectedBuyDate}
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
                              debugger;
                              setSelectedBuyDate(e);

                              // var buydateLbl = BulkDataToStringFn(e, "label");
                              var buydateLbl = e.label;
                              setBulkBuyDate(buydateLbl);
                              loadColor(bulkStyleVal, buydateLbl);
                          
                              setData([]);
                              setSelectedPO([]);
                              setPOOption([]);
                              setOrderQty(0);
                            } else {
                              setOrderQty(0);
                              loadColor(bulkStyleVal, "0");
                              setSelectedPO([]);
                              setPOOption([]);
                              
                              setBulkBuyDate("0");
                              setBulkBuyDateLabel("0");
                              setSelectedBuyDate([]);
                              setData([]);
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
                  <label className="control-label required">Model/Color:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        // isMulti
                        // isDisabled={
                        //   mainData.length > 0 || (data.length > 0 && true)
                        // }
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={modelOption ? modelOption : []}
                        value={selectedModel}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            debugger;
                            setSelectedModel(e);
                            var po = e.label;
                            // var po = BulkDataToStringFnCustom(e, "label");
                            var poGrp = po.toString();
                            setBulkModel(poGrp);
                            handleChangeOrderGroup(bulkStyleVal, poGrp);
                            // handleChangeOrderGMT(
                            //   selectedStyle.value,
                            //   bulkPO,
                            //   poGrp,
                            //   "0"
                            // );
                            setSelectedPO([]);
                            setOrderQty(0);
                          } else {
                            setSelectedPO([]);
                            setOrderQty(0);
                            handleChangeOrderGroup(bulkStyleVal, poGrp);
                            // handleChangeOrderGMT(
                            //   selectedStyle.value,
                            //   bulkPO,
                            //   bulkModel,
                            //   "0"
                            // );

                            setSelectedModel([]);
                            setBulkModel("0");
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">PO:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={pOOption ? pOOption : []}
                        value={selectedPO}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            setSelectedPO(e);
                            var poVal = BulkDataToStringFn(e, "value");
                            setBulkPO(poVal);

                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyleVal,
                              bulkOrderGroup,
                              poVal
                            );
                            handleChangeOrderGMT(
                              bulkStyleVal,
                              selectedBuyDate.label,
                              bulkModel,
                              poVal
                            );
                          } else {
                           
                            setSelectedPO([]);
                            setBulkPO("0");
                            setOrderQty(0);
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

           

            <div hidden className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Issue Date: </label>
                </div>
                <div className="col-lg-8">
                  <input
                    type="date"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    defaultValue={fromdate}
                    // value={fromdate}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Order Quantity:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="orderqty"
                    min="0"
                    step="1"
                    value={orderQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

           

          </div>
          <div className="form-row pt-2">
          <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Issue Area:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={issueAreaOption}
                          onChange={(e) => {
                            setSelectedIssueArea({
                              label: e.label,
                              value: e.value,
                            });
                          
                          }}
                          value={{
                            value: selectedIssueArea.value,
                            label: selectedIssueArea.label,
                          }}
                         
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div hidden className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Cutting Quantity:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="orderqty"
                    step="1"
                    value={cuttingQty ? cuttingQty : ""}
                    onChange={(e) => {
                      setCuttingQty(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Issue Date:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="date"
                    style={inputStyle}
                    name="orderqty"
                    min="0"
                    step="1"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">SRS No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                  readOnly
                    autocomplete="off"
                    type="text"
                    style={inputStyle2}
                    name="srsNo"
                   
                    value={srsNo}
                    defaultValue={srsNo}
                    onChange={(e) => {
                      setSrsNo(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

           
            <div className="form-group col-md-3">
              <div className="pull-left">
                <button
                  className="btn btn-primary"
                  // disabled={mainData.length > 0 || data.length > 0}
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "5px",
                    height: "34px",
                  }}
                  onClick={getAccesssorisData}
                >
                  <i className="fa fa-search"> </i> Find
                </button>

                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "5px",
                    height: "34px",
                  }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>

                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "5px",
                    height: "34px",
                  }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>

          {/* <div className="form-row pt-2">
            <div className="form-group col-md-12">
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "5px",
                    height: "34px",
                  }}
                  onClick={getAccesssorisData}
                >
                  <i className="fa fa-search"> </i> Find
                </button>

                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "5px",
                    height: "34px",
                  }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>

                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "5px",
                    height: "34px",
                  }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div> */}
        </div>
      </div>
      {data.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={selectedItemGroup.label + "LIST"}
                // onSelectionChange={handleSelectChange}
                icons={tableIcons}
                data={data}
                // style={{
                //   boxShadow: "none",
                //   whiteSpace: "pre",
                //   overflowY: "auto",
                //   textOverflow: "ellipsis",
                //   overflow: "hidden",
                // }}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: true,
                  filtering: true,
                  exportButton: true,
                  exportAllData: true,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    paddingTop: "2px",
                    paddingBottom: "2px",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                  // row: {
                  //   transition: "all 300ms ease 0s",
                  //  backgroundColor: "white",
                  //  color: "black",
                  //  opacity: "6.2 !important",
                  // },

                  maxBodyHeight: 500,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
                // editable={{

                //   onRowDelete: (deleteData) =>
                //     new Promise((resolve, reject) => {
                //       setTimeout(() => {
                //         // handleRowDelete(deleteData, resolve);
                //         resolve();
                //       }, 700);
                //     }),
                // }}
              />
            </Grid>
          </Grid>
          <div className="form-row">
            <div className="form-group col-md-12">
              <div
                className="pull-right"
                style={{ marginRight: "1.5em", color: "black" }}
              >
                <button
                  className="btn btn-warning"
                  onClick={addToList}
                  disabled={data.length == 0}
                  style={{ color: "black" }}
                >
                  {" "}
                  <i className="fa fa-plus"></i> Add to list
                </button>
              </div>
            </div>
          </div>
        </div>
      )  : isShow == false ? (
        <LoaderBar />
      ) : null}
      

      {mainData.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={mainColumns}
                title={selectedItemGroup.label + " DETAILS DATA"}
                // onSelectionChange={handleSelectChange}
                icons={tableIcons}
                data={mainData}
                // style={{
                //   boxShadow: "none",
                //   whiteSpace: "pre",
                //   overflowY: "auto",
                //   textOverflow: "ellipsis",
                //   overflow: "hidden",
                // }}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: false,
                  filtering: false,
                  exportButton: true,
                  exportAllData: true,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    paddingTop: "2px",
                    paddingBottom: "2px",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                  // row: {
                  //   transition: "all 300ms ease 0s",
                  //  backgroundColor: "white",
                  //  color: "black",
                  //  opacity: "6.2 !important",
                  // },

                  maxBodyHeight: 400,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
                editable={{
                  onRowDelete: (row) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                        handleRowDelete(row, resolve);
                        resolve();
                      }, 700);
                    }),
                }}
              />
            </Grid>
          </Grid>
          <div className="form-row">
            <div className="form-group col-md-12">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  onClick={postAllData}
                  disabled={mainData.length == 0}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i> Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default AccessoriesIssueCreate;
