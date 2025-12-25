import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import { Controller, useForm } from "react-hook-form";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import Select from "react-select";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import makeAnimated from "react-select/animated";
import {
  BulkDataToStringFn,
  RoundValueFn,
  BulkDataToStringFnCustom,
} from "src/CommonFunction";

function CuttingQultingReqList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/cutting-quiling-req-create");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const [tableData, setTableData] = useState([]);
  const [mli, setMli] = useState(null);
  const [show, setShow] = useState(false);
  const [value, setValue] = React.useState(0);
  const [data, setData] = useState({});
  const [data2, setData2] = useState({});
  const [requisitionNo, setRequisitionNo] = useState("");
  const [param1, setparam1] = useState(2);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: 0 });
  const [reqDate, setReqDate] = useState("");
  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);
  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("");
  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const theme = useTheme();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  useEffect(() => {
    loadBuyerOptions();
    GetUserDeletepermission();
  }, []);

  useEffect(() => {
    getGridList();
  }, [page]);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeOrderGroup = (operation) => {
    instance
      .post(
        `AccessoriesIssue/get_po_by_buyer_season_buydate_style/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          selectedBuyDate.label ? selectedBuyDate.label : "0"
        )}/${encodeURIComponent(selectedStyle.value)}/${encodeURIComponent(
          operation
        )}`
      )
      .then((res) => {
        var po = res.data.res;
        po.unshift({ value: 0, label: "-- All Po--" });

        setPOOption(po);
      });
  };

  const handleChangeOrderPo = (poVal) => {
    setSelectedModel([]);
    setBulkModel("0");
    instance
      .post(
        `AccessoriesIssue/get_color_by_buyer_season_buydate_style/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          selectedBuyDate.label ? selectedBuyDate.label : "0"
        )}/${selectedStyle.value}/${selectedOperation.label}/${
          poVal == "" ? encodeURIComponent("0") : encodeURIComponent(poVal)
        }`
      )
      .then((res) => setModelOption(res.data.res));
  };

  const getBuyDate = (season, style) => {
    setBuyDateOption([]);
    setSelectedBuyDate([]);

    instance
      .post(
        `Grn/get_buydate/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
      )
      .then((res) => setBuyDateOption(res.data.res));
  };

  const resetForm = () => {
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
    setSelectedOperation({ label: "", value: "" });
    setData([]);
    getGridListFind("Reset");
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption(null);
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedPO([]);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedOperation({ label: "", value: 0 });
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => setOperationValue(res.data.res));
  };

  const GetUserDeletepermission = async () => {
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const getGridList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = selectedBuyer.value || "0";
    var param2 = selectedSeason.value || "0";
    var param3 = selectedStyle.value || "0";
    var param4 = selectedOperation.label || "0";
    var param5 = bulkBuyDateLabel ? bulkBuyDateLabel.toString() : "0";
    var param6 = bulkPO ? bulkPO.toString() : "0";
    var param7 = bulkModel ? bulkModel.toString() : "0";

    await instance
      .post(
        "quilting/AD_Cutting_Quilting_Req_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6 +
          "&param7=" +
          param7,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const getGridListFind = async (status) => {
    var data = {
      skip: 1,
      take: 15,
    };

    if (status == "Find") {
      var param1 = selectedBuyer.value || "0";
      var param2 = selectedSeason.value || "0";
      var param3 = selectedStyle.value || "0";
      var param4 = selectedOperation.label || "0";
      var param5 = bulkBuyDateLabel ? bulkBuyDateLabel.toString() : "0";
      var param6 = bulkPO ? bulkPO.toString() : "0";
      var param7 = bulkModel ? bulkModel.toString() : "0";
    } else {
      var param1 = "0";
      var param2 = "0";
      var param3 = "0";
      var param4 = "0";
      var param5 = "0";
      var param6 = "0";
      var param7 = "0";
    }

    await instance
      .post(
        "quilting/AD_Cutting_Quilting_Req_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6 +
          "&param7=" +
          param7,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const customStyles = {
    headCells: {
      style: {
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
  };

  const columns = [
    {
      name: "quilting cut req no",
      selector: "id",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "Season",
      selector: "season",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "buy date",
      selector: "buydate",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "Style",
      selector: "style",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "operation",
      selector: "operation",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "color",
      selector: "color",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "po",
      selector: "po",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "quilting req qty",
      selector: "quiltingreqqty",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },

    {
      name: "ACTION",
      center: true,
      wrap: true,
      selector: (row) => (
        //render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)} 
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true ? (
              <button
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            ) : (
              <button
                disabled="true"
                className="btn btn-danger btn-sm rounded-0"
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      // grow: 3,
    },
  ];

  const handleDelete = (row) => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    "CuttingRoomMagt/DeleteMaster",
                    JSON.stringify({ ...row, ...globalValue })
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      getGridList();
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  const handleEdit = (row) => {
    debugger
    history.push({
      pathname: "/cutting-quiling-req-edit/" + row,
    });
  };

  return (
    <Fragment>
      <button
        style={{ marginTop: "-15px" }}
        id="btnAddNew"
        className="btn btn-primary"
        type="button"
        onClick={AddNew}
      >
        <i className="fa fa-plus-circle"></i> Add New
      </button>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Buyer:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              handleChangeBuyer(e.value);
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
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
                      />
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
                                handleChangeSeason(e.value, "0");
                                getBuyDate(e.value, "0");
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
                      <label className="col-md-4  control-label">
                        Buy Date:
                      </label>
                      <div className="col-md-8 ">
                        <Controller
                          control={control}
                          name="styleId"
                          render={() => (
                            <Select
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
                                  var buydateGrp = e.label;
                                  var buydateLbl = e.label;
                                  handleChangeSeason(
                                    selectedSeason.value,
                                    e.label
                                  );
                                  setBulkBuyDate(buydateGrp);
                                  setBulkBuyDateLabel(buydateLbl);
                                } else {
                                  setBulkBuyDate("0");
                                  setBulkBuyDateLabel("0");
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
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label">Style:</label>
                      <div className="col-md-8 ">
                        <Controller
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
                                handleChangeStyle(e.value);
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
                                handleChangeOrderGroup(val.label),
                                setSelectedOperation({
                                  label: val.label,
                                  value: val.value,
                                })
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
                                setSelectedPO(e);
                                var poVal = BulkDataToStringFn(e, "value");
                                setBulkPO(poVal);
                                handleChangeOrderPo(poVal);
                              } else {
                                handleChangeOrderPo(poVal);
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
                            isClearable
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={modelOption ? modelOption : []}
                            value={selectedModel}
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
                                setSelectedModel(e);
                                var modelVal = e.label;
                                setBulkModel(modelVal);
                                setIsSubmitDisabled(false);
                              } else {
                                setSelectedModel([]);
                                setBulkModel();
                              }
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="pull-left" style={{ marginRight: ".5em" }}>
                    <button
                      id="Search"
                      className="btn btn-info"
                      onClick={() => {
                        getGridListFind("Find");
                      }}
                    >
                      <i className="fa fa-search"> </i> Find
                    </button>
                  </div>
                  <div className="pull-left" style={{ marginRight: ".5em" }}>
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastLoad />
        {data.items ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    title="Solid Packing List"
                    columns={columns}
                    data={data.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data.totalCount}
                    paginationPerPage={countPerPage}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                  <br />
                </Grid>
              </Grid>
            </div>
          </div>
        ) : (
          <LoaderBar />
        )}
      </div>
    </Fragment>
  );
}
export default CuttingQultingReqList;
