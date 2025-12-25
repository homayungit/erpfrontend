import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import NotDone from "../CuttingStockClosing/ReqularFabricReturnAppPendingList.jsx";
import Done from "../CuttingStockClosing/ReqularFabricReturnAppCompleteList.jsx";
// require("./Customstyles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function ReqularFabricReturnAppList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const countPerPage = 15;
  const theme = useTheme();
  const [value, setValue] = useState(0);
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
  const [fromdate, setFromDate] = useState(null);
  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const { register, control } = useForm({
    mode: "onTouched",
  });
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadDataList(0, page, value);
  }, [page]);

  useEffect(() => {
    loadBuyerOptions();
    loadFloorId();
  }, []);

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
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
        setPOOption(vResult);
      });
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData({});
    loadDataList(0, 1, newValue);
  };

  const loadDataList = async (isReset, pageNO, tabNo) => {
    debugger;
    var vCallDPD;

    var data = {
      skip: (pageNO - 1) * countPerPage + 1,
      take: countPerPage,
    };

    if (tabNo == 0) {
      vCallDPD = "FABRIC_RETURN_APP_PENDING_LIST";
    } else {
      vCallDPD = "FABRIC_RETURN_APP_DONE_LIST";
    }

    var param1 = selectedBuyer.value || "0";
    var param2 = selectedSeason.value || "0";
    var param3 = selectedStyle.value || "0";
    var param4 = selectedOperation.label || "0";
    var param5 = selectedModel.label || "0";
    var param6 = selectedBuyDate.label || "0";
    var param7 = selectedPO.label || "0";
    var param8 = selectedFloorId.value || "0";
    var param9 = fromdate || "0";

    await instance
      .post(
        "cutting_stock/" +
          vCallDPD +
          "/?param1=" +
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
          param7 +
          "&param8=" +
          param8 +
          "&param9=" +
          param9,

        data
      )
      .then((res) => {
        setData(res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const Approve = async (row) => {
    debugger;
    const isApprove = 1,
      comment = 0;

    await instance
      .post(
        `cutting_stock/cut_fabric_return_data_approve/${encodeURIComponent(
          row.id
        )}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(
          globalValue.adloginid
        )}/${encodeURIComponent(isApprove)}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);

        if (parseInt(result[0].ApproveStatus) == 0) {
          toast.error("Failed....!!");
        } else {
          toast.success(`Approved`);
          setTimeout(function () {
            // backToList();
            loadDataList(0, 1, value);
          }, 1200);
        }
      });
  };

  const handleApprove = (row) => {
    debugger;
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Approve this record?</p>
            <button
              className="btn btn-danger"
              onClick={onClose}
              style={{ borderRadius: "4px" }}
            >
              No
            </button>{" "}
            <button
              className="btn btn-success"
              style={{ borderRadius: "4px" }}
              onClick={() => {
                Approve(row);
                onClose();
              }}
            >
              Yes, Approve it!
            </button>
          </div>
        );
      },
    });
  };

  const handleWiewWithApp = (id) => {
    debugger;

    history.push("/cutting-reqular-fabric-rtn-app-view/" + id);

    // var url = window.location.href.split("#")[0];

    // window.open(
    //   url + "#/packing/packing-edit/" + id,
    //   "_blank",
    //   "noopener,noreferrer"
    // );
  };

  const columns = [
    {
      name: "Action",
      width: "270px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-info btn-md"
              onClick={() => handleApprove(row)}
              type="button"
            >
              Approve
            </button>
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-secondary btn-md"
              onClick={() => handleWiewWithApp(row.id)}
              type="button"
            >
              view
            </button>
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-primary btn-md"
              onClick={() => handleViews(row.id)}
              type="button"
            >
              Report
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "returndate",
      selector: "returndate",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "buyer",
      selector: "buyercode",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "season",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "style",
      selector: "stylename",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "operation",
      selector: "operation",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "color",
      selector: "color",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "buy date",
      selector: "buydate",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "po no",
      selector: "pono",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "floorname",
      selector: "floorname",
      sortable: true,
      wrap: true,
      grow: 5,
    },
  ];

  const appColumns = [
    {
      name: "Action",
      width: "130px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-primary btn-md"
              onClick={() => handleViews(row.id)}
              type="button"
            >
              Report
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "returndate",
      selector: "returndate",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "buyer",
      selector: "buyercode",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "season",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "style",
      selector: "stylename",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "operation",
      selector: "operation",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "color",
      selector: "color",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "buy date",
      selector: "buydate",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "po no",
      selector: "pono",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "floorname",
      selector: "floorname",
      sortable: true,
      wrap: true,
      grow: 5,
    },
  ];

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setBuyDateOption([]);
    setSelectedBuyDate({ label: "", value: "" });
    setData([]);
    loadDataList(1, 1, value);
  };

  const handleViews = (Id) => {
    if (Id) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "Cutting/RegularFabricReturn/RegularFabricReturn.aspx?";
      src = src + "tkcnfrce=" + Token + "&id=" + Id;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card m-0 p-0 mb-2">
        <div
          className="card-body m-0 p-0"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">From Date: </label>
                </div>
                <div className="col-lg-8">
                  <input
                    type="date"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    //defaultValue={fromdate}
                    value={fromdate}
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
                            setPOOption([]),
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
                  <label className="control-label required">Model/Color:</label>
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
                            setSelectedPO([{ label: "", value: "" }]),
                            setPOOption([]),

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
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Buy Date:</label>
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
                            setSelectedPO([{ label: "", value: "" }]),
                            setPOOption([]),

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
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Po:</label>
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
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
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
            <div className="form-group col-md-9">
              <div className="form-row justify-content-end">
                <button
                  className="btn btn-primary rounded"
                  onClick={() => {
                    setData([]);
                    loadDataList(0, 1, value);
                  }}
                >
                  <i className="fa fa-search"> </i> Find
                </button>
                <button className="btn btn-danger rounded" onClick={resetForm}>
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="form-row">
        <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab
              style={{
                backgroundColor: "#33a05e",
                fontWeight: "bolder",
                fontSize: "13px",
                color: "white",
              }}
              label="Not Done"
              {...a11yProps(0)}
            />
            <Tab
              style={{
                backgroundColor: "#FFA500",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Done"
              {...a11yProps(1)}
            />
          </Tabs>
        </AppBar>

        <TabPanel
          value={value}
          index={0}
          dir={theme.direction}
          overflowy="hidden"
          style={{ width: "100%" }}
        >
          {data.items ? (
            <NotDone
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>

        <TabPanel
          value={value}
          index={1}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {data.items ? (
            <Done
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={appColumns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>
      </div>
    </>
  );
}
export default ReqularFabricReturnAppList;
