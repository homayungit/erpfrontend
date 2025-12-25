import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  RoundValueFn,
  BulkDataToStringFnCustom,
  BulkDataToStringFnStar,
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
import { MTableFilterRow, MTableCell } from "material-table";
import Tooltip from "@material-ui/core/Tooltip";
import LoaderBar from "src/reusable/LoaderBar";

function ReqularFabricReturnCreate() {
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

  const [floorItemOption, setFloorItemOption] = useState([]);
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

  const [requisitionOption, setRequisitionOption] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: "",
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
  const [itemData, setItemData] = useState([]);
  const [filters, setFilters] = useState([]);
  const [loadBarStatus, setLoadBarStatus] = useState(0);

  const filterInputStyle = {
    width: "100%",
    height: "28px",
    border: "1px solid grey",
    borderRadius: "5px",
    fontSize: "13px",
    padding: "2px",
    margin: "0px",
    boxSizing: "border-box",
    outline: "none",
  };

  const tableCellStyle = {
    width: "30px",
    maxWidth: "30px",
    minWidth: "30px",
    color: "black",
    whiteSpace: "normal",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    textAlign: "center",
  };

  useEffect(() => {
    loadBuyerOptions();
    // loadFloorId();
    loadIRequisition();
  }, []);

  const loadIRequisition = (value) => {
    var vRequisitionNo = value || "0";
    instance
      .post(
        `cutting_stock/get_requisition_no_by_fabric_return/${encodeURIComponent(
          vRequisitionNo
        )}`
      )
      .then((res) => {
        setRequisitionOption(res.data.res);
      });
  };

  const loadFloorId = (buyerid, seasonid, styleid) => {
   debugger
    if(buyerid, seasonid, styleid){
      return instance
      .post(`cutting_stock/get_cutting_floor/${buyerid}/${seasonid}/${styleid}`)
      .then((res) => setFloorItemOption(res.data.res));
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
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const handleChangeSeason = (seasonId, styleName) => {
    var buyer = selectedBuyer.value;
    instance
      .post(
        `cutting_stock/get_style_by_fabric_return/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleName)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const handleChangeStyle = (styleid) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;

    instance
      .post(
        `cutting_stock/get_operation_by_fabric_return/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => {
        setOperationValue(res.data.res);
      });
  };

  const loadColor = (operation) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;

    instance
      .post(
        `cutting_stock/get_color_by_fabric_return/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(operation)}`
      )
      .then((res) => {
        setModelOption(res.data.res);
      });
  };

  const loadBuyDate = (color) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = selectedOperation.label;

    instance
      .post(
        `cutting_stock/get_buy_date_by_fabric_return/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setBuyDateOption(res.data.res);
      });
  };

  const loadPo = (buyDate) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = selectedOperation.label;
    var color = selectedModel.label;

    instance
      .post(
        `cutting_stock/get_po_by_fabric_return/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(buyDate)}`
      )
      .then((res) => {
        var vResult = res.data.res;
        vResult.unshift({ value: "ALL", label: "ALL" });
        setPOOption(vResult);
      });
  };

  const getReqWiseBuyerData = (reqNo) => {
    setSelectedBuyer({ label: "", value: "" });

    debugger;
    instance
      .post(
        `cutting_stock/get_requisition_wise_buyer_data/${encodeURIComponent(
          reqNo
        )}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        if (result != null) {
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });

          setSelectedSeason({
            label: result[0].SeasonName,
            value: result[0].SeasonId,
          });

          setSelectedStyle({
            label: result[0].StyleName,
            value: result[0].StyleId,
          });

          setSelectedOperation({
            label: result[0].Operation,
            value: result[0].Operation,
          });

          setSelectedModel({
            label: result[0].Color,
            value: result[0].Color,
          });

          setSelectedBuyDate({
            label: result[0].BuyDate,
            value: result[0].BuyDate,
          });

          setBulkPO(result[0].PO);
          setSelectedPO([
            {
              label: result[0].PO,
              value: result[0].PO,
            },
          ]);

          setSelectedFloorId({
            label: result[0].FloorName,
            value: result[0].FloorId,
          });
        }
      });
  };

  var columns = [
    {
      title: "Item Cat.",
      field: "ItemCategoryName",
      width: "150px",

      filterComponent: () => (
        <input
          type="text"
          id="ItemCategoryName"
          value={filters.ItemCategoryName}
          onChange={(e) =>
            handleFilterChange("ItemCategoryName", e.target.value)
          }
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "item",
      field: "itemname",
      width: "120px",

      filterComponent: () => (
        <input
          type="text"
          id="itemname"
          value={filters.itemname}
          onChange={(e) => handleFilterChange("itemname", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "item code",
      field: "pdmcode",
      width: "120px",
      filterComponent: () => (
        <input
          type="text"
          id="pdmcode"
          value={filters.pdmcode}
          onChange={(e) => handleFilterChange("pdmcode", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Item Desc",
      field: "ItemDesc",
      width: "180px",
      filterComponent: () => (
        <input
          type="text"
          id="ItemDesc"
          value={filters.ItemDesc}
          onChange={(e) => handleFilterChange("ItemDesc", e.target.value)}
          style={filterInputStyle}
        />
      ),
      render: (rowData) => (
        <Tooltip
          title={
            <span
              style={{
                fontSize: "15px",
                lineHeight: "1.5",
              }}
            >
              {rowData.ItemDesc}
            </span>
          }
          arrow
        >
          <span
            style={{
              display: "inline-block",
              maxWidth: "180px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {rowData.ItemDesc}
          </span>
        </Tooltip>
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Roll Code",
      field: "RollCode",
      width: "100px",
      filterComponent: () => (
        <input
          type="text"
          id="RollCode"
          value={filters.RollCode}
          onChange={(e) => handleFilterChange("RollCode", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Store Issue",
      field: "IssueQty",
      filtering: false,
      width: "100px",
    },
    {
      title: "Cutting Qty",
      field: "CuttingUsedQty",
      filtering: false,
      width: "100px",
    },
    {
      title: "Balance",
      field: "BalanceQty",
      filtering: false,
      width: "100px",
    },
     {
      title: "UOM",
      field: "MuiName",
      width: "150px",
      filterComponent: () => (
        <input
          type="text"
          id="MuiName"
          value={filters.MuiName}
          onChange={(e) => handleFilterChange("MuiName", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Take Qty",
      field: "TakeQty",
      filtering: false,
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={{ height: "30px", padding: "1px", width: "100%" }}
            defaultValue={props.TakeQty || ""}
          onChange={(e) => {
            const inputValue = parseFloat(e.target.value) || 0;
            const available = parseFloat(props.BalanceQty) || 0;

            if (inputValue <= available) {
              props.TakeQty = inputValue;
            } else {
              e.target.value = '';
              props.TakeQty = 0;
              toast.error("Return Qty cannot be more than Available Qty");
            }
          }}
          />
        );
      },
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Wastage Qty",
      field: "Wastage",
      filtering: false,
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={{ height: "30px", padding: "1px", width: "100%" }}
            defaultValue={props.Wastage || ""}
            onChange={(e) => {
              debugger;
              props.Wastage = e.target.value;
            }}
          />
        );
      },
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
     {
      title: "Recut Qty",
      field: "recutqty",
      filtering: false,
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={{ height: "30px", padding: "1px", width: "100%" }}
            defaultValue={props.recutqty || ""}
            onChange={(e) => {
              debugger;
              var value = e.target.value;
              props.recutqty = value;
            }}
          />
        );
      },
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
     {
      title: "Others Qty",
      field: "otherqty",
      filtering: false,
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={{ height: "30px", padding: "1px", width: "100%" }}
            defaultValue={props.otherqty || ""}
            onChange={(e) => {
              debugger;
              var value = e.target.value;
              props.otherqty = value;
            }}
          />
        );
      },
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Dsm Code",
      field: "DsmCode",
      width: "100px",
      filterComponent: () => (
        <input
          type="text"
          id="DsmCode"
          value={filters.DsmCode}
          onChange={(e) => handleFilterChange("DsmCode", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Color",
      field: "itemcolorname",
      width: "200px",
      filterComponent: () => (
        <input
          type="text"
          id="itemcolorname"
          value={filters.itemcolorname}
          onChange={(e) => handleFilterChange("itemcolorname", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Color Code",
      field: "ColorCode",
      width: "150px",
      filterComponent: () => (
        <input
          type="text"
          id="ColorCode"
          value={filters.ColorCode}
          onChange={(e) => handleFilterChange("ColorCode", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
   
  ];

  const getFabricReturnData = () => {
    setData([]);
    var requisitionno = selectedRequisition.label || "0";
    var buyerid = selectedBuyer.value || "0";
    var seasonid = selectedSeason.value || "0";
    var styleid = selectedStyle.value || "0";
    var operation = selectedOperation.label || "0";
    var color = selectedModel.label || "0";
    var buydate = selectedBuyDate.label || "0";
    var po = bulkPO.label==""?"0":bulkPO;
    var floorId = selectedFloorId.value || "0";
if(selectedBuyer.value && selectedSeason.value && selectedStyle.value){
instance
      .post(
        `cutting_stock/get_fabric_return_data/${encodeURIComponent(
          requisitionno
        )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
          seasonid
        )}/${encodeURIComponent(styleid)}/${encodeURIComponent(
          operation
        )}/${encodeURIComponent(color)}/${encodeURIComponent(
          buydate
        )}/${encodeURIComponent(po)}/${encodeURIComponent(floorId)}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        if (result != null) {
          setData(result);
          setLoadBarStatus(0);
        } else {
          toast.error(`Data not found`);
          setLoadBarStatus(0);
        }
      });
}else{
    toast.error(`Select All the required fields`);
     setLoadBarStatus(0);
}
    
  };

  const filteredData = data?.filter((row) =>
    Object.keys(filters).every((key) =>
      row[key].toLowerCase().includes(filters[key].toLowerCase())
    )
  );

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));

    setTimeout(() => {
      document.getElementById(field).focus();
    }, 0);
  };

  const resetForm = () => {
    setData([]);
    setManRequisiNo("");
    setConsignmentNo("");
    setPatternNo("");
    setSelectedRequisition({
      label: "",
      value: "",
    });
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

    setSelectedItemGroup({ label: "", value: 0 });
    setSelectedOperation({label: "", value: 0 });
    setOrderQty(0);
    setCuttingQty(0);
    setTotalCuttingQty(0);
    setBalanceQty(0);

    // setCheckValidated(false);
  };

  const postSaveFn = () => {
    debugger;

    console.log(globalValue);
    var DetailArray = [];

    data.map((elem) => {
      if (elem.TakeQty > 0 ) {
        DetailArray.push({
          id: 0,
          requirementsheetdetailsid: elem.RequirementSheetDetailsId,
          cutreqmasterid: elem.CutReqMasterId,
          cutreqdetailsid: elem.CutReqDetailsId,
          rollcode: elem.RollCode.toString(),
          itemcategoryid: elem.ItemCategoryId,
          itemid: elem.ItemId,
          itemcolorid: elem.ItemColorId,
          measurement_unitid: elem.Measurement_UnitId,
          returnqty: elem.TakeQty.toString(),
          wastageqty: elem.Wastage.toString(),
          recutqty: parseFloat(elem.recutqty).toFixed(2),
          otherqty: parseFloat(elem.otherqty).toString(2),
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    const masterData = {};
    masterData.id = 0;
    masterData.requsitionno = selectedRequisition.label;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value ||0;
    masterData.operation = selectedOperation.label || null;
    masterData.color = selectedModel.label || null;
    masterData.buydate = selectedBuyDate.label || null;
    masterData.pono = bulkPO.label==""?"0":bulkPO;
    masterData.floorid = selectedFloorId.value;

    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray?.length > 0) {
      instance
        .post("cutting_stock/AddUpdateFabricReturn", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              backToList();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      toast.error(`Details data not found`);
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
                <div className="col-lg-4 text-right">
                  <label className="control-label">Requisition:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value, name }) => (
                      <Select
                        // cacheOptions
                        // defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={requisitionOption}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedRequisition({
                              label: val.label,
                              value: val.label,
                            }),

                            setSelectedSeason({ label: "", value: "" }),
                            setSeasonOption([]),

                            setSelectedStyle({ label: "", value: "" }),
                            setStyleOption([]),

                            setSelectedOperation({ label: "", value: "" }),
                            setOperationValue([]),

                            setSelectedModel({ label: "", value: "" }),
                            setModelOption([]),

                            setSelectedBuyDate({ label: "", value: "" }),
                            setBuyDateOption([]),

                            setBulkPO({ label: "", value: "" }),
                            setSelectedPO([]),
                            setPOOption([]),

                            setSelectedFloorId({ label: "", value: "" }),
                            setFloorItemOption([]),

                            getReqWiseBuyerData(val.label)
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadIRequisition(e);
                          }
                        }}
                        value={{
                          label: selectedRequisition.label,
                          value: selectedRequisition.label,
                        }}
                      />
                    )}
                    name="pojhggnbNo"
                    control={control}
                  />
                </div>
              </div>
            </div>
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
                          setSelectedBuyer({ label: e.label, value: e.value });

                          setSelectedSeason({ label: "", value: "" });
                          setSeasonOption([]);

                          setSelectedStyle({ label: "", value: "" });
                          setStyleOption([]);

                          setSelectedOperation({ label: "", value: "" });
                          setOperationValue([]);

                          setSelectedModel({ label: "", value: "" });
                          setModelOption([]);

                          setSelectedBuyDate({ label: "", value: "" });
                          setBuyDateOption([]);

                          setBulkPO({ label: "", value: "" });
                          setSelectedPO([]);
                          setPOOption([]);

                          setSelectedFloorId({ label: "", value: "" });

                          handleChangeBuyer(e.value);
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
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

                            setSelectedStyle({ label: "", value: "" });
                            setStyleOption([]);

                            setSelectedOperation({ label: "", value: "" });
                            setOperationValue([]);

                            setSelectedModel({ label: "", value: "" });
                            setModelOption([]);

                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);

                            setBulkPO({ label: "", value: "" });
                            setSelectedPO([]);
                            setPOOption([]);

                            setSelectedFloorId({ label: "", value: "" });

                            handleChangeSeason(e.value, "0");
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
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
                             loadFloorId(selectedBuyer.value, selectedSeason.value, e.value)
                            setSelectedOperation({ label: "", value: "" });
                            setOperationValue([]);

                            setSelectedModel({ label: "", value: "" });
                            setModelOption([]);

                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);

                            setBulkPO({ label: "", value: "" });
                            setSelectedPO([]);
                            setPOOption([]);

                            setSelectedFloorId({ label: "", value: "" });

                            handleChangeStyle(e.value);
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              debugger;
                              handleChangeSeason(selectedSeason.value, e);
                            }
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
            </div>
          </div>
          <div className="form-row pt-2">
             <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Floor:
                  </label>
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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Operation:</label>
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
                            setSelectedOperation({
                              label: val.label,
                              value: val.value,
                            }),

                            setSelectedModel({ label: "", value: "" }),
                            setModelOption([]),

                            setSelectedBuyDate({ label: "", value: "" }),
                            setBuyDateOption([]),

                            setBulkPO({ label: "", value: "" }),
                            setSelectedPO([]),
                            setPOOption([]),

                            // setSelectedFloorId({ label: "", value: "" }),

                            loadColor(val.label)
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
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Model/Color:</label>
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
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={modelOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            setSelectedModel({
                              label: val.label,
                              value: val.value,
                            }),

                            setSelectedBuyDate({ label: "", value: "" }),
                            setBuyDateOption([]),

                            setBulkPO({ label: "", value: "" }),
                            setSelectedPO([]),
                            setPOOption([]),

                            // setSelectedFloorId({ label: "", value: "" }),

                            loadBuyDate(val.label)
                          )
                        }
                        value={{
                          label: selectedModel.label,
                          value: selectedModel.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>

            <div  hidden={!(selectedBuyer?.value == 1 || selectedBuyer?.value == 64)} className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Buy Date:</label>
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
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={buydateOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            setSelectedBuyDate({
                              label: val.label,
                              value: val.value,
                            }),

                            setBulkPO({ label: "", value: "" }),
                            setSelectedPO([]),
                            setPOOption([]),

                            // setSelectedFloorId({ label: "", value: "" }),

                            loadPo(val.label)
                          )
                        }
                        value={{
                          label: selectedBuyDate.label,
                          value: selectedBuyDate.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">PO:</label>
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
                        defaultValue={selectedPO}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            debugger;
                            setSelectedPO(e);
                            var poVal = BulkDataToStringFnStar(e, "value");
                            setBulkPO(poVal);
                          } else {
                            setSelectedPO([]);
                            setBulkPO("0");
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className= {!(selectedBuyer?.value == 1 || selectedBuyer?.value == 64)?"form-group col-md-12":"form-group col-md-9"}  >
              <div  className= {!(selectedBuyer?.value == 1 || selectedBuyer?.value == 64)?"pull-right":"pull-left"}>
                <button
                  className="btn btn-primary"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                  onClick={() => {
                    setLoadBarStatus(1);
                    getFabricReturnData();
                  }}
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
                    borderRadius: "4px",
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
                    borderRadius: "4px",
                  }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>
          {/* <div className="form-row pt-2">
           
            


          </div> */}
        </div>
      </div>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          {loadBarStatus == 0 ? (
            <>
              {data?.length > 0 && (
                <MaterialTable
                  title="Mahedi Test"
                  // onSelectionChange={(row) => onSelectList(row)}
                  columns={columns}
                  data={filteredData}
                  icons={tableIcons}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                  }}
                  options={{
                    selection: false,
                    paging: false,
                    toolbar: false,
                    search: false,
                    filtering: true,
                    tableLayout: "fixed",
                    headerStyle: {
                      position: "sticky",
                      height: 10,
                      width: "10%",
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#066791",
                      color: "#fff",
                      fontSize: "12px",
                      fontWeight: "bold",
                      textTransform: "Uppercase",
                      padding: "2px",
                      textAlign: "center",
                      zIndex: 1000,
                    },
                    cellStyle: {
                      color: "black",
                      height: "10px",
                      width: "10%",
                      // padding: "2px",
                      padding: "0px 4px",
                      textAlign: "center",
                    },
                    rowStyle: {
                      fontSize: "13px",
                      border: "none",
                      height: "10px",
                      width: "10%",
                      padding: "0px",
                      textAlign: "center",
                    },
                    rowStyle: (rowData) => {
                      const index =
                        rowData && rowData.tableData
                          ? rowData.tableData.id
                          : -1;
                      return {
                        backgroundColor:
                          index !== -1 && index % 2 === 0
                            ? "#E3F2FD"
                            : "#FAFAFA",
                        color: "white",
                        fontSize: "13px",
                        height: "30px",
                        padding: "5px",
                        textAlign: "center",
                      };
                    },
                    tableCellStyle: {
                      padding: "4px",
                      position: "sticky",
                      top: 20,
                      background: "#f5f5f5",
                      zIndex: 999,
                    },
                    filterCellStyle: {
                      position: "sticky",
                      top: 20,
                      backgroundColor: "#f5f5f5",
                      zIndex: 999,
                      textAlign: "center",
                      padding: "2px",
                    },
                    maxWidth: "900px",
                    minWidth: "900px",
                    maxBodyHeight: "550px",
                    minBodyHeight: "300px",
                    overflowY: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                  components={{
                    Cell: (props) => (
                      <MTableCell
                        {...props}
                        style={{
                          padding: "4px 4px",
                          height: "24px",
                          textAlign: "center",
                          fontSize: "13px",
                        }}
                      />
                    ),
                  }}
                />
              )}
            </>
          ) : (
            <LoaderBar />
          )}
        </Grid>
      </Grid>

      {data?.length > 0 && (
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
      )}
    </>
  );
}
export default ReqularFabricReturnCreate;
