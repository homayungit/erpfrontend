import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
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
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import $, { map } from "jquery";
import jwt_decode from "jwt-decode";
import { values } from "lodash";
import { MTableFilterRow, MTableCell } from "material-table";
import Tooltip from "@material-ui/core/Tooltip";
import { Button, Modal, Container, Row, Col } from "react-bootstrap";

function ReqularFabricReturnEdit() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  //   const backToList = () => {
  //     window.close();
  //   };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [checkingValidation, setCheckValidated] = useState(0);
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();

  const [data, setData] = useState([]);
  const [itemData, setItemData] = useState([]);
  const [filters, setFilters] = useState([]);
  const [itemDtlData, setItemDtlData] = useState([]);
  const [filtersItemDtlData, setFiltersItemDtlData] = useState([]);

  const [detailsModal, setDetailsModal] = useState(false);
  const [tabelId, setTableId] = useState(0);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);
  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");
  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("0");
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    GetMasterByID();
  }, []);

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

  const tableHeaderStyle = {
    width: "30px",
    maxWidth: "30px",
    minWidth: "30px",
    color: "white",
    whiteSpace: "normal",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    textAlign: "center",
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
      title: "Balance",
      field: "BalanceQty",
      filtering: false,
      width: "100px",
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
              debugger;
              var value = e.target.value;
              props.TakeQty = value;
              props.CheckStatus = 1;
            }}
          />
        );
      },
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Wastage",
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
              props.CheckStatus = 1;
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
  ];

  const GetMasterByID = async () => {
    debugger;
    instance
      .post(
        `cutting_stock/get_fabric_return_data_by_id/${encodeURIComponent(Id)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setData(result);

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
          setSelectedPO({
            label: result[0].PoNo,
            value: result[0].PoNo,
          });
          setSelectedFloorId({
            label: result[0].FloorName,
            value: result[0].FloorId,
          });

          setData(result[0].returnFabricData);
        }
      });
  };

  const postSaveFn = () => {
    debugger;

    console.log(globalValue);
    var DetailArray = [];

    data.map((elem) => {
      if (elem.TakeQty > 0 && elem.CheckStatus == 1) {
        DetailArray.push({
          id: elem.Id,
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
          otherqty: parseFloat(elem.otherqty).toString(2),
          recutqty: parseFloat(elem.recutqty).toFixed(2),
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    const masterData = {};
    masterData.id = Id;
    masterData.requsitionno = "0";
    masterData.buyerid = selectedBuyer.value || 0;
    masterData.seasonid = selectedSeason.value || 0;
    masterData.styleid = selectedStyle.value || 0;
    masterData.operation = selectedOperation.label || "0";
    masterData.color = selectedModel.label || "0";
    masterData.buydate = selectedBuyDate.label || null;
    masterData.pono = selectedPO.label || "0";
    masterData.floorid = selectedFloorId.value || "0";

    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray?.length > 0) {
      instance
        .post("cutting_stock/AddUpdateFabricReturn", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Updated`);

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
          // style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                   <input
                  type="text"
                  id="ItemCategoryName"
                  value={selectedBuyer.label}
                  style={filterInputStyle}
                />
                  {/* <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });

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
                          setSelectedPO([{ label: "", value: "" }]);
                          setPOOption([]);
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled="true"
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  /> */}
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
                     <input
                  type="text"
                  id="ItemCategoryName"
                  value={selectedSeason.label}
                  style={filterInputStyle}
                />
                    {/* <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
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
                            setSelectedPO([{ label: "", value: "" }]);
                            setPOOption([]);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled="true"
                        />
                      )}
                      ref={register}
                    /> */}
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
                    {/* <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });

                            setSelectedOperation({ label: "", value: "" });
                            setOperationValue([]);

                            setSelectedModel({ label: "", value: "" });
                            setModelOption([]);

                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);

                            setBulkPO({ label: "", value: "" });
                            setSelectedPO([{ label: "", value: "" }]);
                            setPOOption([]);
                          }}
                          // onInputChange={(e, value) => {
                          //   if (value !== "") {
                          //     debugger;
                          //     handleChangeSeason(selectedSeason.value, e);
                          //   }
                          // }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          isDisabled="true"
                        />
                      )}
                      ref={register}
                    /> */}
                    <input
                  type="text"
                  id="ItemCategoryName"
                  value={selectedStyle.label}
                  style={filterInputStyle}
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
                   <input
                  type="text"
                  id="ItemCategoryName"
                  value={selectedOperation.label}
                  style={filterInputStyle}
                />
                  {/* <Controller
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
                            setSelectedPO([{ label: "", value: "" }]),
                            setPOOption([])
                          )
                        }
                        value={{
                          label: selectedOperation.label,
                          value: selectedOperation.value,
                        }}
                        isDisabled="true"
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  /> */}
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Model/Color:</label>
                </div>
                <div className="col-lg-8">
                   <input
                  type="text"
                  id="ItemCategoryName"
                  value={selectedModel.label}
                  style={filterInputStyle}
                />
                  {/* <Controller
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
                            setSelectedPO([{ label: "", value: "" }]),
                            setPOOption([])
                          )
                        }
                        value={{
                          label: selectedModel.label,
                          value: selectedModel.value,
                        }}
                        isDisabled="true"
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  /> */}
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Buy Date:</label>
                </div>
                <div className="col-lg-8">
                  <input
                  type="text"
                  id="ItemCategoryName"
                  value={selectedBuyDate.label}
                  style={filterInputStyle}
                />
                  {/* <Controller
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
                            setSelectedPO([{ label: "", value: "" }]),
                            setPOOption([])
                          )
                        }
                        value={{
                          label: selectedBuyDate.label,
                          value: selectedBuyDate.value,
                        }}
                        isDisabled="true"
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  /> */}
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Po:</label>
                </div>
                <div className="col-lg-8">
                      <input
                  type="text"
                  id="ItemCategoryName"
                  value={selectedPO.label}
                  style={filterInputStyle}
                />
                  {/* <Controller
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
                        options={pOOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            setSelectedPO({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedPO.label,
                          value: selectedPO.value,
                        }}
                        isDisabled="true"
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  /> */}
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Floor:
                  </label>
                  <div className="col-md-8 ">
                      <input
                  type="text"
                  id="ItemCategoryName"
                  value={selectedFloorId.label}
                  style={filterInputStyle}
                />
                    {/* <Controller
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
                          isDisabled="true"
                        />
                      )}
                    /> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-12">
              <div className="form-row justify-content-end">
                <div className="pull-right">
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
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
              rowData && rowData.tableData ? rowData.tableData.id : -1;
            return {
              backgroundColor:
                index !== -1 && index % 2 === 0 ? "#E3F2FD" : "#FAFAFA",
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
      <div className="form-row justify-content-end">
        <div className="form-group col-md-4 justify-content-end">
          <div className="pull-right" style={{ marginRight: "1.5em" }}>
            <button
              className="btn btn-primary"
              style={{ borderRadius: "4px" }}
              onClick={(e) => {
                postSaveFn();
              }}
            >
              <i className="fa fa-floppy-o "></i>
              Submit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default ReqularFabricReturnEdit;
