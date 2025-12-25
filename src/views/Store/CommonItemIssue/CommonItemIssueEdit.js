import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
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

function AccessoriesIssueEdit() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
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

  const { Id } = useParams();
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

  const [orderGroupOption, setOrderGroupOption] = useState(null);
  const [selectedOrderGroup, setSelectedOrderGroup] = useState([]);
  const [bulkOrderGroup, setBulkOrderGroup] = useState("0");

  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("0");

  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });
  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [orderQty, setOrderQty] = useState(null);
  const [cuttingQty, setCuttingQty] = useState(null);
  const [data, setData] = useState([]);
  const [mainData, setMainData] = useState([]);
  const [issueDate, setIssueDate] = useState(null);
  const [srsNo, setSrsNo] = useState();
  const [issueArea, setIssueArea] = useState();
  const [masterId, setMasterId] = useState();

  useEffect(() => {

    getAccessoriesIssueById();
  }, []);

  const getAccessoriesIssueById = async () => {
    debugger;
    instance
      .post(`commonitem/get_commonitem_issue_by_id/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setMasterId(result[0].Id);
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
          setSelectedSeason({
            label: result[0].SeasonName,
            value: result[0].SeasonId,
          });
          setSelectedStyle({ label: result[0].Style, value: result[0].Style });

          setSelectedPO({ label: result[0].PoNo, value: result[0].PoNo });
          setBulkPO(result[0].PoNo);

          setSelectedModel({
            label: result[0].ModelColor,
            value: result[0].ModelColor,
          });
          setBulkModel(result[0].ModelColor);

          setSelectedBuyDate({
            label: result[0].BuyDate,
            value: result[0].BuyDate,
          });
          setBulkBuyDate(result[0].BuyDate);

          setSelectedOrderGroup({
            label: result[0].OrderGroup,
            value: result[0].OrderGroup,
          });
          setBulkOrderGroup(result[0].OrderGroup);

          setOrderQty(result[0].OrderQty);
          setCuttingQty(result[0].CutQty);
          setIssueDate(result[0].IssueDate);
          setSrsNo(result[0].IssueNo);
          setIssueArea(result[0].IssueArea);
          setMainData(result[0].details);
        }
      });
  };

  var mainColumns = [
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
      title: "Available",
      field: "available",
    },
    // {
    //   title: "Demand Gmt. Qty",
    //   field: "demandQty",
    // },
    {
      title: "Take Qty",
      field: "TakeQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.TakeQty ? props.TakeQty : ""}
            min="0"
            step="1"
            onChange={(e) => {
              if (parseInt(e.target.value) < 1) {
                props.TakeQty = 0;
              } else {
                if (
                  parseInt(e.target.value) * parseFloat(props.consumption) >
                  parseInt(props.available)
                ) {
                  props.TakeQty = "";
                  props.requiredQty = "";
                  toast.error("Take value cannot be more than total value");
                } else {
                  props.TakeQty = parseInt(e.target.value);
                  props.requiredQty = parseFloat(
                    parseFloat(e.target.value) * parseFloat(props.consumption)
                  ).toFixed(3);
                }
              }
              // data.forEach((element) => {
              //   if (element.tableData.id === props.tableData.id) {
              //     element.cuttingQty = e.target.value;
              //     element.consumption = null;
              //   }
              // });
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Consumption",
      field: "consumption",
    },
    {
      title: "Required Qty",
      field: "requiredQty",
    },
  ];

  const handleRowDelete = (row) => {
    debugger;
    var masterData = {};
    masterData.id = masterId;
    masterData.detailsrowdeleteid = row.Id;

    const master = { ...masterData, ...globalValue };

    instance
      .post("AccessoriesIssue/DetailsRowDelete", JSON.stringify(master))
      .then((res) => {
        var vMasterId = parseInt(res.data.res);
        if (parseInt(vMasterId) > 0) {
          mainData.splice(row.tableData.id, 1);
          setMainData((data) => [...data]);
          toast.success(`Successfully Deleted`);
        } else {
          toast.error(`Data not deleted`);
        }
      });
  };

  const postAllData = () => {
    var DetailArray = [];

    mainData.forEach((data) => {
      if (data.TakeQty ? data.TakeQty : 0 > 0 || data.Id > 0) {
        DetailArray.push({
          id: data.Id,
          issuemasterid: data.IssueMasterId,
          requirementsheetdetailsid: data.RequirementSheetDetailsId,
          issueqty: data.TakeQty,
          active: 1,
          ssogno: 0,
          comments: "",
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    var masterData = {};
    masterData.id = masterId;
    masterData.issueno = srsNo;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.style = selectedStyle.label;
    masterData.modelcolor = bulkModel;
    masterData.buydate = bulkBuyDate;
    masterData.ordergroup = bulkOrderGroup;
    masterData.pono = bulkPO;
    masterData.orderqty = orderQty ? orderQty : 0;
    masterData.cutqty = cuttingQty ? cuttingQty : 0;
    masterData.issuearea = issueArea;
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
      selectedStyle.label &&
      bulkPO &&
      bulkModel
    ) {
      if (mainData.length > 0 && DetailArray.length > 0) {
        instance
          .post(
            "commonitem/AddUpdateCommonItemIssue",
            JSON.stringify(master)
          )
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
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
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
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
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
                  <label className="col-md-4  control-label">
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
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Buy Date:</label>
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
                              setSelectedBuyDate(e);
                              var buydateLbl = BulkDataToStringFn(e, "label");
                              setBulkBuyDate(buydateLbl);
                              setData([]);
                            } else {
                              setBulkBuyDate("0");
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

          </div>
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Model/Color:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        isDisabled={
                          mainData.length > 0 || (data.length > 0 && true)
                        }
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

                            var po = BulkDataToStringFnCustom(e, "label");
                            var poGrp = po.toString();
                            setBulkModel(poGrp);
                          } else {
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
                  <label className="control-label">PO:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        isDisabled={
                          mainData.length > 0 || (data.length > 0 && true)
                        }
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

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Order Group:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        isDisabled={
                          mainData.length > 0 || (data.length > 0 && true)
                        }
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={orderGroupOption ? orderGroupOption : []}
                        value={selectedOrderGroup}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            setSelectedOrderGroup(e);
                            var poVal = BulkDataToStringFn(e, "value");
                            setBulkOrderGroup(poVal);
                          } else {
                            setSelectedOrderGroup([]);
                            setBulkOrderGroup("0");
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div> */}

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
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Issue Area:</label>
                </div>
                <div className="col-md-8">
                  <TextareaAutosize
                    autocomplete="off"
                    name="issueArea"
                    id="issueArea"
                    defaultValue={issueArea}
                    value={issueArea}
                    onChange={(e) => {
                      setIssueArea(e.target.value);
                    }}
                    aria-label="minimum height"
                    minRows={2}
                    style={{ width: "100%" }}
                    readOnly
                  />
                </div>
              </div>
            </div>

          </div>
          <div className="form-row pt-2">
            {/* <div className="form-group col-md-3">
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
                    readOnly
                  />
                </div>
              </div>
            </div> */}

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
                    readOnly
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
                    autocomplete="off"
                    type="text"
                    style={inputStyle2}
                    name="orderqty"
                    min="0"
                    step="1"
                    value={srsNo}
                    onChange={(e) => {
                      setSrsNo(e.target.value);
                    }}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

           
            <div className="form-group col-md-6">
              <div className="pull-left">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-left"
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
              </div>
            </div>

          </div>

          {/* <div className="form-row pt-2">
            <div className="form-group col-md-12">
              <div className="pull-right">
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
              </div>
            </div>
          </div> */}
        </div>
      </div>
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
export default AccessoriesIssueEdit;
