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
import { parseInt } from "lodash";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";

import TodaysWorkList from "../../SamplePattern/SampleComponents/TodaysWorkList";
import PreviousPendingList from "../../SamplePattern/SampleComponents/PreviousPendingList";
import UpcomingList from "../../SamplePattern/SampleComponents/UpcomingList";
import OverallList from "../../SamplePattern/SampleComponents/OverallList";
import LoaderBar from "src/reusable/LoaderBar";
function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}
function SamplePatternReCheckGrid() {
  const [value, setValue] = React.useState(0);
  const theme = useTheme();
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

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData({});
    if (newValue === 0) {
      loadDataList(0, 0, 0, 0, 0, 0);
    } else if (newValue === 1) {
      loadDataList(0, 0, 0, 0, 0, 1);
    } else if (newValue === 2) {
      loadDataList(0, 0, 0, 0, 0, 2);
    } else if (newValue === 3) {
      loadDataList(0, 0, 0, 0, 0, 3);
    }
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

  const loadReqOptions = (date, searchValue) => {
    var d = date || 0;
    var search = searchValue || 0;
    instance
      .post(
        `MaterialsRequisition/get_PatternReqNo_List/${d}/${
          globalValue.userid
        }/${encodeURIComponent(search)}`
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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    // loadDataList(0, 0, 0, 0, 0, 0);

    if (value === 0) {
      loadDataList(0, 0, 0, 0, 0, 0);
    } else if (value === 1) {
      loadDataList(0, 0, 0, 0, 0, 1);
    } else if (value === 2) {
      loadDataList(0, 0, 0, 0, 0, 2);
    } else if (value === 3) {
      loadDataList(0, 0, 0, 0, 0, 3);
    }

    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
  }, [page]);

  const GetUserDeletepermission = async () => {
    // debugger;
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

  const AddNew = () => {
    history.push("/sample/pattern-check");
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const loadDataList = async (
    fromdate,
    reqno,
    buyerid,
    seasonid,
    styleid,
    index
  ) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // var param1 = fromdate ? fromdate : 0;
    // var param2 = selectedReq.value ? selectedReq.value : 0;
    // var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
    // var param4 = selectedSeason.value ? selectedSeason.value : 0;
    // var param5 = selectedStyle.value ? selectedStyle.value : 0;
    // var param5 = selectedStyle.value ? selectedStyle.value : 0;
    // var param6 = globalValue.userid;

    var param1 = fromdate;
    var param2 = reqno;
    var param3 = buyerid;
    var param4 = seasonid;
    var param5 = styleid;
    var param6 = globalValue.userid;
    var param7 = index;

    var param8 = "0";
    var param9 = "0";
    var param10 = "0";

    await instance

      .post(
        "MaterialsRequisition/SamplePatternReCheckPendingListByParam/?param1=" +
          // "MaterialsRequisition/SamplePatternPendingListForReCheck/?param1=" +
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
          param9 +
          "&param10=" +
          param10,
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

  const loadDataListForReset = async () => {
    // debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;
    var param6 = globalValue.userid;
    var param7 = value;
    var param8 = "0";
    var param9 = "0";
    var param10 = "0";

    await instance

      .post(
        "MaterialsRequisition/SamplePatternReCheckPendingListByParam/?param1=" +
          // "MaterialsRequisition/SamplePatternPendingListForReCheck/?param1=" +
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
          param9 +
          "&param10=" +
          param10,
        data
      )
      .then((res) => {
        setData(res.data.res);
        console.log("respondes" + res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  const countPerPage = 15;

  const handleViews = (row) => {
    debugger;
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Sample/SampleRequisition/SampleRequisition.aspx?";
    src = src + "tkcnfrce=" + Token + "&RequisitionId=" + id;

    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const columns = [
    {
      name: "Action",
      width: "290px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-info rounded-0"
              onClick={() => handleViews(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>
            <button
              disabled={
                parseInt(row.patternmasterid) > 0
                  ? parseInt(row.workFlowId) === 5
                    ? true
                    : false
                  : true
              }
              // className={`btn ${parseInt(row.workFlowId) === 3?"btn-primary":"btn-success" `}
              className={`btn ${
                parseInt(row.workFlowId) === 5 ? "btn-success" : "btn-primary"
              }`}
              onClick={() => FinalCheckAndApprove(row)}
              type="button"
            >
              {parseInt(row.workFlowId) === 5
                ? "Approved"
                : "Final Check & Approve"}
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "Req. No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 4 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 4 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 4 },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
      grow: 4,
    },
    { name: "Model", selector: "model", sortable: true, wrap: true, grow: 4 },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
      grow: 3.5,
    },
    {
      name: "Style Status",
      selector: "stylestatus",
      sortable: true,
      wrap: true,
      grow: 4,
    },
    {
      name: "Buyer Delivery Date",
      selector: "buyerdate",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Pattern Make Done",
      selector: (rowData) => (
        // rowData.patternmasterid > 0 ? <span style={{}}>YES</span> : <span>NO</span>,

        <span
          className={`${
            rowData.patternmasterid > 0 ? "text-success" : "text-danger"
          } p-4 rounded rounded-lg`}
          style={{
            backgroundColor: `${
              rowData.patternmasterid > 0 ? "#C1F2B0" : "#FFC3C3"
            }`,
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          {rowData.patternmasterid > 0 ? "Yes" : "No"}
        </span>
      ),

      grow: 2,
    },
    {
      name: "accepted",
      center: true,
      // selector: "acceptedstatus",
      selector: (rowData) => (
        <span
          className={`${
            rowData.acceptedstatus == "Yes" ? "text-success" : "text-danger"
          } p-4 rounded rounded-lg`}
          style={{
            backgroundColor: `${
              rowData.acceptedstatus == "Yes" ? "#C1F2B0" : "#FFC3C3"
            }`,
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          {rowData.acceptedstatus == "Yes" ? "Yes" : "No"}
        </span>
      ),

      grow: 4,
    },
  ];

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedReq({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setFromDate("");
    loadDataListForReset();
  };

  // const FinalCheckAndApprove = (row) => {
  //   return instance
  //     .post(
  //       `sample/pattern_check_and_approve/${parseInt(row.id)}/${
  //         globalValue.userid
  //       }`
  //     )
  //     .then((res) => {
  //       debugger;
  //       var result = JSON.parse(res.data.res);
  //       if (result[0].InsertCount > 0) {
  //         toast.success("Approved...");
  //       }
  //       // setPatternData(result);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     })
  //     .finally(() => {
  //       setTimeout(() => {
  //         loadDataList(0, 0, 0, 0, 0);
  //       }, 500);
  //     });
  // };

  const FinalCheckAndApprove = (row) => {
    debugger;
    row.ischeck = 1;

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Approve this record?</p>

            <div className="row form-group">
              <label className="col-md-auto text-dark">Comments: </label>
              <div className="col-md-9">
                <textarea
                  type="text"
                  // style={inputStyle}
                  name="comments"
                  placeholder="Enter Remarks"
                  rows="4"
                  cols="40"
                  id="comments"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-4"></div>
              <div className="col-8">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    var comments = $("#comments").val() || "0";

                    debugger;
                    instance
                      .post(
                        `sample/pattern_check_and_approve/${row.id}/${globalValue.userid}/${comments}`
                      )
                      .then((res) => {
                        debugger;
                        var result = JSON.parse(res.data.res);
                        if (result[0].InsertCount > 0) {
                          toast.success("Approved...");
                        }
                        // setPatternData(result);
                      })
                      .catch((error) => {
                        console.log(error);
                      })
                      .finally(() => {
                        setTimeout(() => {
                          loadDataList(0, 0, 0, 0, 0);
                        }, 500);
                      });
                    onClose();
                  }}
                >
                  Yes, Approve it!
                </button>
              </div>
            </div>
          </div>
        );
      },
    });
  };

  const handleDelete = (row) => {
    // debugger;
    var DetailArray = [];

    const masterData = {};
    masterData.id = row.patternmasterid;
    masterData.requisitionid = row.id;
    masterData.patternby = 0;
    // masterData.patternstartdate = "";
    // masterData.patternenddate = "";
    masterData.imageurl = "";
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.detailsData = DetailArray;

    const master = { ...masterData, ...globalValue };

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
                    "MaterialsRequisition/DeletePatternReqs",
                    JSON.stringify(master)
                  )
                  .then((res) => {
                    if (res) {
                      var vMasterId = parseInt(res.data.res);
                      if (parseInt(vMasterId) > 0) {
                        toast.success("SuccessFully Deleted");
                        loadDataList();
                      } else {
                        toast.error(`Data not deleted`);
                      }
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
                          // loadDataList(0, 0, 0, e.target.value, 0);
                          loadReqOptions(e.target.value, 0);
                          setSelectedReq({ label: "", value: 0 });
                          setSelectedBuyer({ label: "", value: 0 });
                          setSelectedSeason({ label: "", value: 0 });
                          setSelectedStyle({ label: "", value: 0 });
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
                              // loadDataList(0, 0, 0, fromdate, e.value);
                              setSelectedBuyer({ label: "", value: 0 });
                              setSelectedSeason({ label: "", value: 0 });
                              setSelectedStyle({ label: "", value: 0 });
                            }}
                            onInputChange={(e, value) => {
                              loadReqOptions(fromdate, e);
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
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      loadDataList(
                        fromdate,
                        selectedReq.value,
                        selectedBuyer.value,
                        selectedSeason.value,
                        selectedStyle.value,
                        value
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

        <br />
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
                label="Todays Work List"
                {...a11yProps(0)}
              />
              <Tab
                style={{
                  backgroundColor: "#FFA500",
                  fontWeight: "bolder",
                  fontSize: "13px",
                }}
                label="Previous Pending List"
                {...a11yProps(1)}
              />
              <Tab
                style={{
                  backgroundColor: "#abdbe3",
                  fontWeight: "bolder",
                  fontSize: "13px",
                }}
                label="Upcoming List"
                {...a11yProps(2)}
              />
              <Tab
                style={{
                  backgroundColor: "#2596be",
                  fontWeight: "bolder",
                  fontSize: "13px",
                }}
                label="Overall List"
                {...a11yProps(3)}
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
              <TodaysWorkList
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
              <PreviousPendingList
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
            index={2}
            dir={theme.direction}
            style={{ width: "100%" }}
          >
            {data.items ? (
              <UpcomingList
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
            index={3}
            dir={theme.direction}
            style={{ width: "100%" }}
          >
            {data.items ? (
              <OverallList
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
        </div>
      </div>
    </>
  );
}
export default SamplePatternReCheckGrid;
