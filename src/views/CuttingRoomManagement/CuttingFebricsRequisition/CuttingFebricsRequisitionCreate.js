import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  RoundValueFn,
  BulkDataToStringFnCustom,
} from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import { Hidden } from "@material-ui/core";
import $ from "jquery";
import { forEach } from "lodash";

function CuttingFebricsRequisitionCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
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

  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");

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

  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);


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

  useEffect(() => {
    loadBuyerOptions();
    loadItemGroupOptions();
    // initialLoadOptions();
    onChangeValidateFn();
    loadFloorId();
  }, []);

  // const handleSelectChange = (row) => {
  //  debugger
  //   var total = 0;
  //   row.forEach((e) => {
  //     total = parseInt(total) + parseInt(e.requiredQty ? e.requiredQty : 0);
  //   });

  //   setTotalBalance(parseInt(total));

  // };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  // const getinventorydata = () => {
  //   setData([]);
  //   var buydate = 1
  //   if ((selectedBuyer.value == 1 ||  selectedBuyer.value == 64) && bulkBuyDateLabel != "0") {
  //     buydate = 0
  //   } else if (selectedBuyer.value != 1 || selectedBuyer.value != 64) {
  //     buydate = 0
  //   } else {
  //     buydate = 1
  //   }

  //   if (
  //     selectedBuyer.value &&
  //     selectedSeason.value &&
  //     selectedStyle.label &&
  //     selectedFloorId.value &&
  //     orderQty > 0 &&
  //     cuttingQty > 0 &&
  //     bulkPO != "0" &&
  //     bulkModel != "0" && buydate == 0
  //   ) {
  //     get_cutfabric_reqNo();

  //     var color = bulkModel
  //     instance
  //       .post(
  //         `Grn/get_inventory_for_requisition/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(selectedStyle.label)}/${encodeURIComponent(bulkPO)}/${encodeURIComponent(color)}/${encodeURIComponent(bulkBuyDateLabel)}/${selectedFloorId.value == "" ?
  //           encodeURIComponent("0") :
  //           encodeURIComponent(selectedFloorId.value)
  //         }`
  //       )
  //       .then((res) => {
  //         var result = JSON.parse(res.data.res);
  //         if (result) {
  //           result.forEach((element) => {
  //             element.demandQty = cuttingQty;
  //           });

  //           setData(result);
  //         } else {
  //           toast.warn("No Data Found");
  //         }
  //         // if(result.length>0){

  //         // }

  //         // setData((data)=>[...data]);

  //         // if (result != null) {
  //         //   result.forEach(function(item, i)
  //         //   {
  //         //       result[i].cuttingQty = orderQty;

  //         //   });
  //         //   setData(result);

  //         // }else{
  //         //   toast.warning("No Data Found")
  //         // }
  //       });
  //   } else {
  //     toast.warning("Please Enter all the required fields");
  //     setSelectedItemGroup({ label: "", value: "" });
  //   }
  // };

  const getinventorydata = () => {
  setData([]);

  // Validate buydate condition
  let buydate = 1;
  if (
    (selectedBuyer.value == 1 || selectedBuyer.value == 64) &&
    bulkBuyDateLabel === "0"
  ) {
    buydate = 0; // invalid if bulkBuyDateLabel is "0" for buyer 1 or 64
  }

  // Validate all fields before API call
  const isValid =
    selectedBuyer?.value &&
    selectedSeason?.value &&
    selectedStyle?.label &&
    selectedFloorId?.value &&
    Number(orderQty) > 0 &&
    Number(cuttingQty) > 0 &&
    bulkPO !== "0" &&
    bulkModel !== "0" &&
    buydate === 1;

  if (!isValid) {
    toast.warning("Please enter all the required fields correctly");
    setSelectedItemGroup({ label: "", value: "" });
    return;
  }

  // Proceed with API call
  get_cutfabric_reqNo();
  const color = bulkModel;
  const floorId = selectedFloorId.value === "" ? "0" : selectedFloorId.value;

  instance
    .post(
      `Grn/get_inventory_for_requisition/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
        selectedSeason.value
      )}/${encodeURIComponent(selectedStyle.label)}/${encodeURIComponent(
        bulkPO
      )}/${encodeURIComponent(color)}/${encodeURIComponent(
        bulkBuyDateLabel
      )}/${encodeURIComponent(floorId)}`
    )
    .then((res) => {
      const result = JSON.parse(res.data.res);
      if (result && result.length > 0) {
        const updatedResult = result.map((item) => ({
          ...item,
          demandQty: cuttingQty,
        }));
        setData(updatedResult);
      } else {
        toast.warn("No Data Found");
      }
    })
    .catch((err) => {
      console.error("Error fetching inventory data:", err);
      toast.error("Error occurred while fetching data");
    });
};


  const getBuyDate = (season, style) => {
    setBuyDateOption([]);
    setSelectedBuyDate([]);

    instance
      .post(`Grn/get_buydate/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`)
      .then((res) => setBuyDateOption(res.data.res));

    setData([]);
  };

  const handleChangeOrderPo = (styleValue, ordergroupValue, poVal) => {
    debugger;
    setSelectedModel([]);
    setBulkModel("0");
    instance
      .post(
        `Grn/get_requirementsheet_color/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(styleValue)}/${ordergroupValue == "" ?
          encodeURIComponent("0") :
          encodeURIComponent(ordergroupValue)}/${poVal == "" ?
            encodeURIComponent("0") :
            encodeURIComponent(poVal)}/${encodeURIComponent("0")}`
      )
      .then((res) => setModelOption(res.data.res));
  };


  // const handleChangeStyle = (value) => {
  //   setSelectedOperation({ label: "", value: "" });
  //   setOperationValue(null);


  //   var buyerid = selectedBuyer.value;
  //   var seasonid = selectedSeason.value;
  //   var styleid = value;

  //   instance
  //     .post(
  //       `Common/get_po_operation_by_buyer_season_style/${buyerid}/${seasonid}/${styleid}`
  //     )
  //     .then((res) => setOperationValue(res.data.res));
  // };



  const handleChangeOrderGMT = (style, po, color, buydate, operation) => {

    if (operation == '' || operation == undefined) {
      toast.error("Please select an Operation")
    } else {


      instance.post(
        "Grn/get_orderqty_for_cutting_requisition",
        JSON.stringify({

          buyer: selectedBuyer.value.toString(),
          season: selectedSeason.value.toString(),
          style: style.toString(),
          operation: operation,
          po: po,
          color: color,
          buydate: buydate,

          // buyer: encodeURIComponent(selectedBuyer.value.toString()),
          // season: encodeURIComponent(selectedSeason.value.toString()),
          // style: encodeURIComponent(style.toString()),
          // operation : encodeURIComponent(operation),
          // po: encodeURIComponent(po),
          // color: encodeURIComponent(color),
          // buydate: encodeURIComponent(buydate),

        })
      ).then((res) => {
        var result = JSON.parse(res.data.res);
        setOrderQty(result[0].orderQty == null ? 0 : result[0].orderQty);
        //  setCuttingQty(res.data.res== null?0:result[0].orderQty);
        setCuttingQty(0);
        setTotalCuttingQty(res.data.res == null ? null : result[0].totalCut);
        setTotalCuttingQtyCal(res.data.res == null ? null : result[0].totalCut);
        setBalanceQty(
          (result[0].orderQty == null ? 0 : result[0].orderQty) -
          result[0].totalCut
        );
      });

    }


  };

  const get_cutfabric_reqNo = () => {
    debugger;
    if (selectedBuyer.value && selectedSeason.value && selectedStyle.label) {
      instance
        .post(
          `Grn/get_cutfabric_reqNo/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(selectedStyle.label)}/${encodeURIComponent(bulkPO)}/${encodeURIComponent(bulkModel)}/${encodeURIComponent(bulkBuyDateLabel)}/${selectedFloorId.value == "" ?
            encodeURIComponent("0") :
            encodeURIComponent(selectedFloorId.value)}`
        )
        .then((res) => {
          var result = res.data.res[0].label;
          setRequisiNo(result);
        });
    }
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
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
    setOrderQty(0);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);
    setSelectedOperation({ label: "", value: 0 })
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
    setOrderQty(0);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);
    setSelectedOperation({ label: "", value: 0 });

    var buyer = selectedBuyer.value;
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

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
    // var buyerid = selectedBuyer.value;
    // var seasonid = selectedSeason.value;
    // var styleid = value;

    // instance
    //   .post(`Common/GetDropDownOrderGroup/${buyerid}/${seasonid}/${styleid}`)
    //   .then((res) => setOrderGroupOption(res.data.res));

    //   setSelectedOperation({ label: "", value: "" });
    //   setOperationValue(null);

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${encodeURIComponent(buyerid)}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => setOperationValue(res.data.res));

  };

  const handleChangeOrderGroup = (styleValue, ordergroupValue) => {
    debugger;
    instance
      .post(
        `Common/GetDropDownPOByStore/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(styleValue)}/${encodeURIComponent(ordergroupValue)}/${encodeURIComponent("0")}`
      )
      .then((res) => setPOOption(res.data.res));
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

  // const initialLoadOptions = () => {
  //   instance
  //     .post("Common/GetDropDownLayCutFabricColor")
  //     .then((res) => setItemColorData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemSupplier")
  //     .then((res) => setSupplierData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemUOM")
  //     .then((res) => setItemUOMData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemBrand")
  //     .then((res) => setItemBrandData(res.data.res));
  // };

  var columns = [
    {
      title: "SL",
      field: "sl",
      width:"2px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

    {
      title: "Item Name",
      field: "itemname",
      width:"150px",
    },

    {
      title: "Item / PDM Code",
      field: "pdmcode",
      width:"150px",
    },

    {
      title: "Item Color",
      field: "itemcolorname",
      width:"150px",
    },
    {
      title: "Available",
      field: "available",
    },

    {
      title: "Demand Qty",
      field: "demandQty",
      width:"130px",
    },
    {
      title: "Consumption",
      field: "vwconsumption",
    },
    {
      title: "Wastage %",
      field: "wastage",
    },
    {
      title: "Take Qty",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.cuttingQty}
            min="0"
            step="1"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.cuttingQty = e.target.value;
                  element.consumption = null;
                }
              });
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Consumption",
      field: "consumption",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.consumption}
            min="0"
            step="1"
            onChange={(e) => {
              if(parseFloat(e.target.value == "" ? 0 : e.target.value).toFixed(4)>parseFloat(props.reqconsumption).toFixed(4)){
                toast.error("You Consumption is greater than required consumption");
                e.target.value = '';
              }else{
                data.forEach((element) => {
                  if (element.tableData.id === props.tableData.id) {
                    if (
                      element.available >=
                      parseFloat(e.target.value == "" ? 0 : e.target.value) *
                      props.cuttingQty
                    ) {
                      element.consumption = parseFloat(
                        e.target.value == "" ? null : e.target.value
                      );
                      element.requiredQty =
                      parseFloat(parseFloat(e.target.value == "" ? null : e.target.value) *
                        props.cuttingQty).toFixed(4);
                    } else {
                      element.consumption = null;
                      element.requiredQty = 0;
                      toast.error("You don't have available qty");
                    }
                  }
                });
                setData((data) => [...data]);
              }
             
            }}
          />
        );
      },
    },
    {
      title: "Required Qty(yds)",
      field: "requiredQty",
      render: (props, olddata) => {
        return (
          <input
            readOnly
            type="number"
            style={inputStyle}
            value={props.requiredQty}
            min="0"
            step="1"
          />
        );
      },
    },
    // {
    //   title: "Description",
    //   field: "itemdescription",
    // },
  ];

  var finalColumns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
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
      title: "Cutting Qty",
      field: "cuttingQty",
    },
    {
      title: "Consumption",
      field: "consumption",
      // render: (props, olddata) => {
      //   return (
      //     <input
      //       type="number"
      //       style={inputStyle}
      //       value={props.consumption}
      //       min="0"
      //       step="1"

      //       onChange={(e) => {
      //         data.forEach((element) => {
      //           if (element.tableData.id === props.tableData.id) {
      //             element.consumption = parseFloat(e.target.value);
      //             element.requiredQty = (parseFloat(e.target.value) * props.cuttingQty);
      //           }
      //         });
      //         setData((data) => [...data])

      //       }}
      //     />
      //   );
      // },
    },
    {
      title: "Required Qty",
      field: "requiredQty",
      // render: (props, olddata) => {
      //   return (
      //     <input
      //       readOnly
      //       type="number"
      //       style={inputStyle}
      //       value={Math.ceil(props.requiredQty)}
      //       min="0"
      //       step="1"

      //     />
      //   );
      // },
    },
  ];

  const resetForm = () => {
    setData([]);
    setManRequisiNo("");
    setConsignmentNo("");
    setPatternNo("");
    setRequisiNo("");
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption(null);
    setSelectedSeason({ label: "", value: 0 });

    setSelectedStyle({ label: "", value: 0 });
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

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...finalData];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setFinalData([...dataDelete]);
    resolve();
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

  const postSaveFn = (masterData) => {
    debugger;

    var total = 0;
    data.forEach((e) => {
      if (e.tableData.checked == true && e.requiredQty > 0) {
        total = parseFloat(total) + parseFloat(e.requiredQty ? e.requiredQty : 0);
      }
    });

    if (parseFloat(total) > 0) {
      instance
        .post(
          "CuttingRoomMagt/CreateUpdateMaster",
          JSON.stringify({
            id: 0,
            requisitionno: requisiNo,
            manualReqNo: manRequisiNo,
            consignmentNo: consignmentNo,
            patternNo: patternNo,
            buyerid: selectedBuyer.value,
            seasonid: selectedSeason.value,
            styleid: selectedStyle.value,
            operation: selectedOperation.label,
            po: bulkPO.toString(),
            color: bulkModel.toString(),
            buydate: bulkBuyDateLabel.toString(),
            floorid: selectedFloorId.value,
            orderqty: parseInt(orderQty),
            cutqty: parseInt(cuttingQty),
            totalcut: parseInt(totalCuttingQty),
            balance: parseInt(balanceQty),
            active: 1,
            requisitiondate: "2022-01-01",
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          })
        )
        .then((res) => {
          if (res.data.res > 0) {
            data.forEach((element) => {
              if (
                element.tableData.checked == true &&
                element.requiredQty > 0
              ) {
                instance
                  .post(
                    "CuttingRoomMagt/CreateUpdateDetail",
                    JSON.stringify({
                      id: 0,
                      reqmasterid: parseInt(res.data.res),
                      grnid: element.RequirementSheetDetailId,
                      cuttingqty: element.cuttingQty,
                      consumption: element.consumption,
                      reqqty: element.requiredQty,
                      issueqty: 0,
                      issueroll: 0,
                      balqty: 0,
                      remarks: "",
                      active: 1,
                      userid: globalValue.userid,
                      adloginid: globalValue.adloginid,
                    })
                  )
                  .then((res) => { });
              }
            });
          }
          if (parseInt(res.data.res) > 0) {
            toast.success("Successfully saved");
            setData([]);
            setFinalData([]);
            resetForm();
          } else {
            toast.warning(res.data.res);
          }
        })

        .catch((error) => console.log(error));
    } else {
      toast.error("Select an Item and required qty cannot be 0");
    }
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
                        isDisabled={data.length > 0 && true}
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
                          isDisabled={data.length > 0 && true}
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
                              e.value
                            );
                            getBuyDate(selectedSeason.value, e.label);
                            // handleChangeOrderGMT(e.value, "0", "0", "0");
                            handleChangeOrderGroup(e.value, "0");
                            handleChangeOrderPo(e.value, "0", "0");
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                        // isDisabled={data.length>0 && true}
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
                        isDisabled={data.length > 0 && true}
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
                            handleChangeOrderPo(
                              selectedStyle.value,
                              "0",
                              poVal
                            );
                            // handleChangeOrderGMT(
                            //   selectedStyle.value,
                            //   poVal,
                            //   "0",
                            //   "0"
                            // );

                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              poVal
                            );

                            setSelectedBuyDate([]);
                          } else {
                            // handleChangeOrderGMT(
                            //   selectedStyle.value,
                            //   "0",
                            //   "0",
                            //   "0"
                            // );
                            handleChangeOrderPo(
                              selectedStyle.value,
                              "0",
                              poVal
                            );
                            setSelectedPO([]);
                            setBulkPO("0");

                            setSelectedBuyDate([]);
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
                  <label className="control-label required">Model/Color:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isDisabled={data.length > 0 && true}
                        // isDisabled={data.length>0 && true}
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
                            var modelVal = e.label;
                            //  BulkDataToStringFnCustom(e,"label");
                            setSelectedBuyDate([]);
                            setBulkModel(modelVal);
                            handleChangeOrderGMT(
                              selectedStyle.value,

                              bulkPO,
                              modelVal,
                              "0",
                              selectedOperation.label,
                            );

                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              bulkPO,
                              "0",
                              modelVal
                            );
                            setSelectedItemGMT([]);
                          } else {
                            handleChangeOrderGMT(
                              selectedStyle.value,
                              bulkPO,
                              "0",
                              "0",
                              selectedOperation.label,
                            );
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              bulkPO,
                              "0",
                              "0"
                            );
                            setSelectedBuyDate([]);
                            setSelectedModel([]);
                            setBulkModel("0");
                            setSelectedItemGMT([]);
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
                          isDisabled={data.length > 0 && true}
                          // isDisabled={data.length>0 && true}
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
                              // var buydateGrp = BulkDataToStringFn(e, "value");
                              // var buydateLbl = BulkDataToStringFn(e, "label");
                              var buydateGrp = e.value;
                              var buydateLbl = e.label;
                              setBulkBuyDate(buydateGrp);
                              setBulkBuyDateLabel(buydateLbl);
                              handleChangeOrderGMT(
                                selectedStyle.value,

                                bulkPO,
                                bulkModel,
                                buydateLbl,
                                selectedOperation.label,
                              );
                              setData([]);
                            } else {
                              handleChangeOrderGMT(
                                selectedStyle.value,

                                bulkPO,
                                bulkModel,
                                "0",
                                selectedOperation.label,
                              );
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
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">Floor:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            clearIndicator: ClearIndicatorStyles,
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 99999,
                            }),
                          }}
                          options={floorItemOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFloorId.value,
                            label: selectedFloorId.label,
                          }}
                        />
                      )}


                    />
                  </div>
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

          </div>
          <div className="form-row pt-2">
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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Cutting Gmt.:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly={data.length > 0 && true}
                    // autocomplete="off"
                    type="number"
                    style={inputStyle}
                    // name="cuttingQty"
                    // min="0"
                    // step="1"
                    value={cuttingQty}
                    // defaultValue={cuttingQty}
                    // ref={register}
                    //  onWheel={(e) => e.target.blur()}
                    onChange={(e) => {
                      debugger;
                      setCuttingQty(
                        parseInt(e.target.value == "" ? 0 : e.target.value)
                      );
                      setTotalCuttingQty(
                        parseInt(
                          totalCuttingQty == null ? 0 : totalCuttingQty
                        ) +
                        parseInt(
                          e.target.value == null || e.target.value == ""
                            ? 0
                            : e.target.value
                        ) -
                        parseInt(
                          cuttingQty == null || cuttingQty == ""
                            ? 0
                            : cuttingQty
                        )
                      );
                      setBalanceQty(
                        parseInt(orderQty == null ? 0 : orderQty) -
                        (parseInt(
                          totalCuttingQty == null ? 0 : totalCuttingQty
                        ) +
                          parseInt(
                            e.target.value == null || e.target.value == ""
                              ? 0
                              : e.target.value
                          ) -
                          parseInt(
                            cuttingQty == null || cuttingQty == ""
                              ? 0
                              : cuttingQty
                          ))
                      );
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Total Cutting Gmt.:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="totalCuttingQty"
                    min="0"
                    step="1"
                    value={totalCuttingQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Balance Gmt.:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="balanceQty"
                    min="0"
                    step="1"
                    value={balanceQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label"> Pattern No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="patternNo"
                    value={patternNo}
                    ref={register}
                    onChange={(e) => {
                      setPatternNo(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Requisition No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="requisiNo"
                    min="0"
                    step="1"
                    value={requisiNo}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-6">
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                  disabled={data && data.length > 0}
                  style={{ height: "30px", paddingTop: "5px" }}
                  onClick={getinventorydata}
                >
                  <i className="fa fa-search"> </i> Find
                </button>

                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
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
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>

          </div>

          {/* <div className="form-row pt-2">
            <div hidden className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label"> Consignment No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="consignmentNo"
                    value={consignmentNo}
                    ref={register}
                    onChange={(e) => {
                      setConsignmentNo(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>

           

            <div className="form-group col-md-6">
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                  disabled={data && data.length > 0}
                  style={{ height: "30px", paddingTop: "5px" }}
                  onClick={getinventorydata}
                >
                  <i className="fa fa-search"> </i> Find
                </button>

                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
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
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div> */}
        </div>
      </div>
      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={selectedItemGroup.label + " Details"}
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
                  filtering: false,
                  exportButton: true,
                  exportAllData: true,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    fontSize: "11px",
                    textTransform: "uppercase",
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

          <div className="card">
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postSaveFn}
                      disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* {finalData.length>0 && (
          <div>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            columns={finalColumns}
            title={selectedItemGroup.label + " Details"}
            icons={tableIcons}
            data={finalData}
           
            localization={{
              toolbar: {
                exportCSVName: "Export Excel",
                exportPDFName: "Export PDF",
              },
            }}
            options={{
              selection: false,
              
              exportButton: true,
              exportAllData: true,
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                fontSize: "11px",
                textTransform: "uppercase",
              },
              rowStyle: {
                transition: "all 300000ms ease 0s",
                backgroundColor: "white",
                color: "black",
                opacity: "6.2 !important",
              },
             

              maxBodyHeight: 600,
              actionsColumnIndex: -1,
              addRowPosition: "last",
            }}
            editable={{
            
              onRowDelete: (deleteData) =>
                new Promise((resolve, reject) => {
                  setTimeout(() => {
                     handleRowDelete(deleteData, resolve);
                    resolve();
                  }, 700);
                }),
            }}
          />
        </Grid>
      </Grid>

      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">
            <div className="form-group col-md-12">
              
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  onClick={postSaveFn}
                  disabled={finalData.length == 0}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i> Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
       )} */}
    </>
  );
}
export default CuttingFebricsRequisitionCreate;
