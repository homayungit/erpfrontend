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
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import ReportBaseURL from "src/axios/ReportUrl";
import PatternPeding from "./CostingComponents/PendingList.jsx";
import CompletePeding from "./CostingComponents/CompleteList";
import LoaderBar from "src/reusable/LoaderBar.js";
function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function PatternCosting() {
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
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState(null);
  const theme = useTheme();
  const [value, setValue] = React.useState(0);
  const [getStatus, setGetStatus] = useState(0);

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(
        `MerchantConsumption/get_costingReqNo_List/${encodeURIComponent(d)}`
      )
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(
        `MerchantConsumption/get_all_seasonbybuyer_season/${encodeURIComponent(
          val
        )}/${encodeURIComponent("0")}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${selectedBuyer.value}/${season}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(15);
  // const countPerPage = 15;

  useEffect(() => {
    if (value == 0 && getStatus == 0) {
      loadDataList("Pending");
    } else if (value >= 0 && getStatus == 0) {
      loadDataList("Complete");
    }
  }, [page]);

  useEffect(() => {
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
    getPolyDate();
  }, []);

  const resetForm = () => {
    setFromDate("");

    setSelectedReq({
      label: "",
      value: "",
    });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });

    FindloadDataList("Pending", "Reset");
    setValue(0);
  };

  const getPolyDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    // setFromDate(today);
    // setCurrentDate(today);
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

  const handleEdit = (row) => {
    const win = window.open(
      "/#/sample/pattern-costing-create/" + row.id,
      "_blank"
    );
    win.focus();
  };

  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const loadDataList = async (status) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = fromdate ? fromdate : "0";
    var param2 = selectedReq.value ? selectedReq.value : "0";
    var param3 = selectedBuyer.value ? selectedBuyer.value : "0";
    var param4 = selectedSeason.value ? selectedSeason.value : "0";
    var param5 = selectedStyle.value ? selectedStyle.value : "0";
    var param6 = status;

    await instance
      .post(
        "MerchantConsumption/GET_PATTERN_MAKE_GRID/?param1=" +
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
        param6,
        data
      )
      .then((res) => {
        setData(res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const FindloadDataList = async (status, findStatus) => {
    setData([]);
    setCheckLengthForData(0);
    setGetStatus(1);
    setPage(1);

    var data = {
      skip: 1,
      take: 15,
    };

    var param1,
      param2,
      param3,
      param4,
      param5,
      param6 = status;

    if (findStatus == "Reset") {
      param1 = "0";
      param2 = "0";
      param3 = "0";
      param4 = "0";
      param5 = "0";
    } else {
      param1 = fromdate ? fromdate : "0";
      param2 = selectedReq.value ? selectedReq.value : "0";
      param3 = selectedBuyer.value ? selectedBuyer.value : "0";
      param4 = selectedSeason.value ? selectedSeason.value : "0";
      param5 = selectedStyle.value ? selectedStyle.value : "0";
    }

    await instance
      .post(
        "MerchantConsumption/GET_PATTERN_MAKE_GRID/?param1=" +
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
        param6,
        data
      )
      .then((res) => {
        setData(res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
        setGetStatus(0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const columns = [
    {
      name: "Req. No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Req. Date",
      selector: "requisitiondate",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Company",
      selector: "companyName",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Buyer",
      selector: "buyerName",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Brand",
      selector: "brandName",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Year", selector: "yearName", sortable: true, wrap: true, grow: 3 },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Color",
      selector: "colorName",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    // { name: "Color", selector: "color", sortable: true, wrap: true, grow: 5 },
    // { name: "Model", selector: "model", sortable: true, wrap: true, grow: 5 },
    {
      name: "Order Qty",
      selector: "minimumOrderQty",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Pattern Make",
      selector: "patternmakestatus",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    // {
    //   name: "Buyer Delivery Date",
    //   selector: "buyerdate",
    //   sortable: true,
    //   wrap: true,
    //   grow: 3,
    // },
    {
      name: "Action",
      center: true,
      width: "200px",
      selector: (row) => (
        <ul className="list-inline m-0 p-0">
          <li className="list-inline-item">
            {/* <button
              className="btn btn-outline-success  rounded-0 pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
             pattern details
            </button> */}

            <button
              style={{
                borderRadius: "4px",
                color: "yellow",
                fontSize: "11px",
              }}
              className="btn btn-outline-info btn-sm"
              onClick={() => handleEdit(row)}
              type="button"
            >
              pattern details
            </button>
          </li>
        </ul>
      ),
    },
  ];

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setData({});
    if (newValue == 0) {
      FindloadDataList("Pending", "");
    } else {
      FindloadDataList("Complete", "");
    }
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Date: </label>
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

                          loadReqOptions(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Req No:</label>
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
                            options={reqOption}
                            onChange={(e) => {
                              // handleChangeBuyer(e.value);
                              setSelectedReq({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedBuyer({ label: "", value: 0 });
                              setSelectedSeason({ label: "", value: 0 });
                              setSelectedStyle({ label: "", value: 0 });
                            }}
                            value={{
                              value: selectedReq.value,
                              label: selectedReq.label,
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

                <div className="form-group col-md-2">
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
                      // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Season:</label>
                      <div className="col-md-8">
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
                                handleChangeSeason(e.value);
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
                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Style :</label>
                      <div className="col-md-8">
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

                <div className="form-group col-md-2">
                  <div className="pull-right">
                    <button
                      style={{ borderRadius: "5px" }}
                      type="button"
                      className="btn btn-info ml-3"
                      onClick={() => {
                        FindloadDataList(
                          value == 0 ? "Pending" : "Complete",
                          ""
                        );
                      }}
                      data-toggle="tooltip"
                      data-placement="Find"
                      title="Find"
                    >
                      <i className="fa fa-search"> </i>
                    </button>
                    <button
                      style={{ borderRadius: "5px" }}
                      type="button"
                      className="btn btn-danger ml-3"
                      onClick={resetForm}
                      data-toggle="tooltip"
                      data-placement="Reset"
                      title="Reset"
                    >
                      <i className="fa fa-repeat"> </i>
                    </button>
                  </div>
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
                  backgroundColor: "#FFA500",
                  fontWeight: "bolder",
                  fontSize: "13px",
                  color: "white",
                }}
                label="PENDING LIST"
                {...a11yProps(0)}
              />
              <Tab
                style={{
                  backgroundColor: "#33a05e",
                  fontWeight: "bolder",
                  fontSize: "13px",
                  color: "white",
                }}
                label="COMPLETE LIST"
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
              <PatternPeding
                key={1}
                checkLengthForData={checkLengthForData}
                data={data}
                setPage={setPage}
                page={page}
                columns={columns}
              />
            ) : <LoaderBar />}
          </TabPanel>
          <TabPanel
            value={value}
            index={1}
            dir={theme.direction}
            style={{ width: "100%" }}
          >
            {data.items ? (
              <CompletePeding
                key={1}
                checkLengthForData={checkLengthForData}
                data={data}
                setPage={setPage}
                page={page}
                columns={columns}
              />
            ) : <LoaderBar />}
          </TabPanel>
        </div>
      </div>
    </>
  );
}
export default PatternCosting;
