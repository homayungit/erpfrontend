import React, { useState, useEffect, useContext } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import tableIcons from "src/views/table_mui/TableMui";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import axios from "axios";
require("../SmpPlanningBoard/PlanningBoard.css");

function SmpPlanningBoardView() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const defaultImageSrc = "/img/Blank.jpg";
  const classes = useStyles();
  const theme = useTheme();

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const [isShow, setTIsShow] = useState(false);
  const [loaderShow, setLoaderShow] = useState(false);
  const [fromdate, setFromDate] = useState();
  const [fromhour, setFromHour] = useState();
  const [tohour, setToHour] = useState();

  const [manpowerQty, setManpowerQty] = useState(null);
  const [releaseManPowerFromDate, setReleaseManPowerFromDate] = useState(null);
  const [releaseManPowerToDate, setReleaseManPowerToDate] = useState(null);
  const [releaseManPowerList, setReleaseManPowerList] = useState([]);

  const [todate, setToDate] = useState();
  const [boardDetails, setBoardDetails] = useState([]);

  // -------------Sample Employee
  let releaseManList = [];
  let releaseEmployeeList = [];
  var totalReleasedMan = 0;

  const [sampleLineOption, setSampleLineOption] = useState([]);
  const [selectedSampleLine, setSelectedSampleLine] = useState({
    label: "",
    value: "",
  });

  const [selectedUnit, setSelectedUnit] = useState({
    label: "",
    value: "",
  });

  const [newManpowerList, setNewManpowerList] = useState([]);

  const [productionBoardData, setProductionBoardData] = useState([]);

  const getOptionData = () => {
    var array = [
      { value: 1, label: "All" },
      { value: 2, label: "Others" },
    ];
  };

  const handelFromDateChange = (e) => {
    setFromDate(e.target.value);
    console.clear();
  };
  const handelToDateChange = (e) => {
    setToDate(e.target.value);
    console.clear();
  };

  // ------------------------ Split start -----------------

  // ----------------------  Split by PO ---------------

  // ------------------------ Split End -----------------
  const [planner, setPlanner] = useState("");
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  useEffect(() => {
    // loadCompany();
    // loadBuyer();
    // loadRequisition(0);
    loadSampleLineName(0);
    loadUnitName();
    loadFromdateTodate();
    // calbills();
    getOptionData();
    setPlanner(globalValue.userid);
    setTimeout(function () {
      $("#Search").trigger("click");
    }, 500);
  }, []);

  const handleSelectChange = (row) => {
    //debugger;

    var list = [];
    var totalQty = 0;
    releaseManList.forEach((element) => {
      //debugger;
      if (element.tableData.checked == true) {
        list.push(element);

        // setReleaseManPowerList([
        //   ...releaseManPowerList,
        //   {
        //     id: element.id,
        //   },
        // ]);

        totalQty += 1;
      }
    });
    releaseEmployeeList = list;
    setReleaseManPowerList(() => list);
    console.log(releaseManPowerList);
    setManpowerQty(parseInt(totalQty));
    totalReleasedMan = totalQty;
    // console.log(manpowerQty);

    // var totalQty = 0;
    // releaseManList.forEach((element) => {
    //   if (element.tableData.checked == true) {
    //     totalQty += 1;
    //   }
    // });
    // setManpowerQty(()=>totalQty);
    // totalReleasedMan = totalQty;
  };

  var sampleManDataColumns = [
    {
      title: "Employee Name",
      field: "fullname",
      width: 150,
    },

    {
      title: "Employee ID",
      field: "employeeno",
      width: 150,
    },
    {
      title: "Designation",
      field: "designation",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 50,
    },
  ];

  const loadSampleLineName = (companyid) => {
    instance
      .post(
        `SamplePlanning/get_listlist_by_company/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => {
        setSampleLineOption(res.data.res);
        setSelectedSampleLine(res.data.res[0]);
      });
  };

  const loadUnitName = () => {
    //////debugger;
    return instance
      .post(
        `PlanningDashboard/GetUnitName/${encodeURIComponent(
          globalValue.userid
        )}`
      )
      .then((res) => {
        setSelectedUnit(res.data.res[0]);
        // GetJobData(res.data.res[0].value);
      });
  };

  const loadFromdateTodate = () => {
    return instance.post(`SamplePlanning/get_fromdate_todate`).then((res) => {
      var result = JSON.parse(res.data.res);
      // console.log(result);
      setFromDate(result[0].FromDate);
      setToDate(result[0].Todate);
    });
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );
  const backToList = () => {
    history.goBack();
  };
  const resetForm = (e) => {
    e.preventDefault();
    window.location.reload();
    setTIsShow(false);
    setSelectedUnit({
      label: "",
      value: "",
    });
    setProductionBoardData([]);
    setFromDate(null);
    setToDate(null);
    reset({ fromdate: null, todate: null });
    loadFromdateTodate();
  };

  ///////////////------------------------------Right Click Menu Handle---------------------------------------//////////////////////

  const [callPlanId, setCallPlanId] = useState(null);
  const [callJobId, setCallJobId] = useState(null);
  const [callLineId, setCallLineId] = useState(null);
  const [callPlannerId, setCallPlannerId] = useState(null);

  const closeContextMenu = (e) => {
    $("#contextmenu").hide();
  };

  const handleDoubleClick = (
    eY,
    eX,
    JobId,
    PlanId,
    LineId,
    planner,
    LineName
  ) => {
    ////debugger;
    setCallPlanId(PlanId);
    setCallJobId(JobId);
    setCallLineId(LineId);

    $("#contextmenu")
      .css({
        top: eY + "px",
        left: eX + "px",
      })
      .show();
  };

  const [clickCount, setClickCount] = useState(0);
  const [singleClickTimer, setSingleClickTimer] = useState("");

  // const handleClicks = (e, JobId, PlanId, LineId,planners) => {
  const handleClicks = (e, JobId, PlanId, LineId, planners, LineName) => {
    setCallPlannerId(planners);
    var ClickCount = clickCount + 1;
    setClickCount(ClickCount);
    if (ClickCount === 1) {
      setSingleClickTimer(
        setTimeout(
          function () {
            setClickCount(0);
            singleClick(JobId);
            // singleClick(JobId, PlanId, LineId, planner, LineName);
          }.bind(this),
          300
        )
      );
    } else if (ClickCount === 2) {
      clearTimeout(singleClickTimer);
      setClickCount(0);

      // handleDoubleClick(e.pageY, e.pageX, JobId, PlanId, LineId,planners);
      handleDoubleClick(
        e.pageY,
        e.pageX,
        JobId,
        PlanId,
        LineId,
        planner,
        LineName
      );
      //toast.error("Plan Id=" + clickCount);
      return;
    }
  };

  const singleClick = (JobId) => {
    //debugger;
    // setdDagScrollState($("div.fixTableHead").scrollLeft())
    // setdDagScrollTopState($("div.fixTableHead").scrollTop())
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    instance
      .post(`SamplePlanning/getJobDetails/${encodeURIComponent(JobId)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        //  result[0].MasterDetails =  (result[0].MasterDetails).replaceAll("\r","\n");
        console.log(result);
        setBoardDetails(result);
        $("#txt2").val(result[0].MasterDetails);
        $("div.fixTableHead").scrollLeft(left);
        $("div.fixTableHead").scrollTop(top);
      });
  };
  // ----------------------------------------------
  $(".fixTableHead").scroll(function () {
    $("#contextmenu").hide();
  });

  const deletePlan = () => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    // console.log(CalLineId);

    $("#contextmenu").hide();
    // var status = "delete";
    // instance
    //   .post(
    //     `PlanningDashboard/GetSewingAndCuttingStatus/${callJobId}/${callLineId}/${status}`
    //   )
    //   .then((res) => {
    //     ////debugger
    //     var resultsewing = JSON.parse(res.data.res);
    //     if (resultsewing[0].res === "GO") {
    var fdata = {
      // p_TR: "D",
      // p_Line_ID: callLineId,
      // P_Unit_Id: selectedUnit.value,
      // p_START_DATE: null,
      // p_Job_Id: callJobId,
      // P_Plan_Id: callPlanId,
      // ...globalValue,

      p_TR: "D",
      p_Line_ID: selectedSampleLine.value,
      p_Line_Group_ID: callLineId,
      p_START_DATE: null,
      p_START_Hour: null,
      p_Job_Id: callJobId,
      P_Plan_Id: callPlanId,
      ...globalValue,
    };
    //console.log(fdata);

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to return this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post("SamplePlanning/CreatePlan", JSON.stringify(fdata))
                  .then((res) => {
                    //var s = res.data.res;
                    // productionBoardFind()
                    var result = res.data.res;
                    var PlanId = result.split("/")[0];
                    var JobId = result.split("/")[1];
                    var StartDate = result.split("/")[2];
                    var EndDate = result.split("/")[3];
                    var Duration = result.split("/")[4];
                    var LineId = result.split("/")[5];
                    var Title = result.split("/")[6];
                    var StartHour = result.split("/")[7];
                    var EndHour = result.split("/")[8];
                    var Planner = result.split("/")[9];
                    var lineGroupId = result.split("/")[10].split("----")[0];
                    var tooltrip = result
                      .split("/")[10]
                      .split("----")[1]
                      .replaceAll("++++", "/");
                    if (result) {
                      productionBoardData.forEach((linedata) => {
                        if (
                          parseInt(linedata.LineId) === parseInt(lineGroupId)
                        ) {
                          linedata.CalenderList.forEach((calenderData) => {
                            if (
                              parseInt(calenderData.PlanId) === parseInt(PlanId)
                            ) {
                              calenderData.Planner = "";
                              calenderData.Title = "";
                              calenderData.Tooltrip = "";
                              calenderData.PlanId = 0;
                              calenderData.JobId = 0;
                              calenderData.HolidayType = calenderData.Status;
                            }
                          });
                        }
                      });

                      $("div.fixTableHead").scrollLeft(left);
                      $("div.fixTableHead").scrollTop(top);
                    }

                    // console.log(result)

                    setProductionBoardData([]);
                    setProductionBoardData((prevMovies) => [
                      ...productionBoardData,
                    ]);
                    // $( "div.fixTableHead" ).scrollLeft( dragScrollState );
                    // $( "div.fixTableHead" ).scrollTop( dragScrollTopState );
                    $("div.fixTableHead").scrollLeft(left);
                    $("div.fixTableHead").scrollTop(top);
                    toast.info("Successfully returned");
                    // setPlandata([]);
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Return it!
            </button>
          </div>
        );
      },
    });
    // } else {
    //   toast.error(resultsewing[0].res);
    // }
    // });
  };

  const releaseManPower = async () => {
    var result = [];
    // JobsEmployeeListToRelease(callJobId);
    await instance
      .post(
        `SamplePlanning/get_sample_jobs_employee/${encodeURIComponent(
          callJobId
        )}/${encodeURIComponent("0")}`
      )
      .then((res) => {
        result = JSON.parse(res.data.res);
        releaseManList = result;

        setReleaseManPowerList(() => result);
      });

    if (releaseManList.length > 0) {
      var left = $("div.fixTableHead").scrollLeft();
      var top = $("div.fixTableHead").scrollTop();

      // console.log(CalLineId);

      $("#contextmenu").hide();
      // var status = "delete";
      // instance
      //   .post(
      //     `PlanningDashboard/GetSewingAndCuttingStatus/${callJobId}/${callLineId}/${status}`
      //   )
      //   .then((res) => {
      //     ////debugger
      //     var resultsewing = JSON.parse(res.data.res);
      //     if (resultsewing[0].res === "GO") {
      var fdata = {
        // p_TR: "D",
        // p_Line_ID: callLineId,
        // P_Unit_Id: selectedUnit.value,
        // p_START_DATE: null,
        // p_Job_Id: callJobId,
        // P_Plan_Id: callPlanId,
        // ...globalValue,

        p_TR: "R_MP",
        p_Line_ID: selectedSampleLine.value,
        p_Line_Group_ID: callLineId,
        p_START_DATE: null,
        p_START_Hour: null,
        p_Job_Id: callJobId,
        P_Plan_Id: callPlanId,
        // P_Man_Power: null,
        P_Man_Power: totalReleasedMan,
        ...globalValue,
      };

      //console.log(fdata);

      confirmAlert({
        customUI: ({ onClose }) => {
          return (
            <div className="alert alert-success">
              <div className="header">
                {" "}
                <h1>Release Manpower</h1>
              </div>
              {/* <div className="alert-body"> */}
              <div className="form-row pt-2">
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label required">
                        From Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="releaseManPowerFromDate"
                        id="releaseManPowerFromDate"
                        defaultValue={releaseManPowerFromDate}
                        // value={fromdate}
                        onChange={(e) => {
                          setReleaseManPowerFromDate(e.target.value);
                          fdata.p_START_DATE = e.target.value;
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4 pb-0">
                  <div className="row p-0">
                    <div className="col-md-5 text-right pb-0">
                      <label className="control-label required">
                        From Hour:
                      </label>
                    </div>
                    <div className="col-md-7 pb-0">
                      <input
                        // readOnly
                        min={0}
                        type="number"
                        style={inputStyle}
                        name="fromhour"
                        defaultValue={fromhour}
                        onChange={(e) => {
                          setFromHour(parseInt(e.target.value));
                          fdata.p_START_Hour = e.target.value;
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-4 pb-0">
                  <div className="row p-0">
                    <div className="col-md-5 text-right pb-0">
                      <label className="control-label">Manpower:</label>
                    </div>
                    <div className="col-md-4 pb-0">
                      <input
                        readOnly
                        // min={0}
                        // type="number"
                        type="text"
                        style={inputStyle}
                        // name="manpower"
                        name="manpowerQty"
                        //  defaultValue={manpowerQty}
                        // defaultValue={manpowerQty}
                        value={totalReleasedMan}
                        ref={register({ required: true })}
                        // onChange={(e) => {
                        //   setManpowerQty(parseInt(e.target.value));
                        //   fdata.P_Man_Power = e.target.value;
                        // }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <h1>
                Sample Man List {totalReleasedMan}-{manpowerQty}
              </h1>

              {releaseManList.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        onSelectionChange={handleSelectChange}
                        // onSelectionChange={()=>{setManpowerQty(()=>1)}}
                        icons={tableIcons}
                        columns={sampleManDataColumns}
                        data={releaseManList}
                        options={{
                          filtering: false,
                          selection: true,
                          search: false,
                          toolbar: false,
                          paging: false,
                          headerStyle: {
                            position: "sticky",
                            top: "0",
                            backgroundColor: "#3c8dbc",
                            color: "#fff",
                            height: 10,

                            fontSize: "12px",
                            textAlign: "center",
                          },
                          cellStyle: {
                            position: "sticky",
                            color: "#000000",
                            height: 25,
                            textAlign: "center",
                            fontWeight: "boalder",
                          },
                          rowStyle: {
                            height: 25,
                            padding: 2,
                          },

                          width: "600px",
                          maxBodyHeight: "600px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -1,
                          addRowPosition: "first",
                        }}
                        // editable={{
                        //   onRowDelete: (deleteData) =>
                        //     new Promise((resolve, reject) => {
                        //       setTimeout(() => {
                        //         handleRowDelete(deleteData, resolve, "sampleman");
                        //         resolve();
                        //       }, 700);
                        //     }),
                        // }}
                      />
                    </Grid>
                  </Grid>
                </div>
              ) : (
                ""
              )}

              {/* <p>You want to return this record?</p> */}
              <div className="d-flex justify-content-between">
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    onClose();
                    setFromHour();
                    setReleaseManPowerFromDate();
                    setManpowerQty();
                  }}
                >
                  No
                </button>{" "}
                {/* <h5>Total Releasing Man {totalReleasedMan}</h5> */}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    //debugger;
                    fdata.P_Man_Power = totalReleasedMan;
                    if (
                      fdata.P_Man_Power &&
                      fdata.p_START_DATE &&
                      fdata.p_START_Hour
                    ) {
                      instance
                        .post(
                          "SamplePlanning/CreatePlan",
                          JSON.stringify(fdata)
                        )
                        .then((res) => {
                          var result = res.data.res;
                          if (result) {
                            var result = res.data.res;
                            if (result) {
                              //debugger;

                              var masterData = {};
                              masterData.id = callJobId ? callJobId : 0;
                              masterData.fromdate = fdata.p_START_DATE;
                              masterData.fromhour = parseInt(
                                fdata.p_START_Hour
                              );
                              masterData.todate = "0";
                              masterData.tohour = parseInt(0);

                              // masterData.detailsData = selectedEmployeeList;
                              masterData.detailsData = releaseEmployeeList;

                              const master = { ...masterData, ...globalValue };

                              //debugger;
                              instance
                                .post(
                                  "SamplePlanning/ReleaseJobEmployee",
                                  JSON.stringify(master)
                                )
                                .then((res) => {})
                                .catch((error) => console.log(error));
                            }
                            // setTimeout(function () {
                            //   $("#Search").trigger("click");
                            // }, 500);

                            var PlanId = result.split("/")[0];
                            var JobId = result.split("/")[1];
                            var StartDate = result.split("/")[2];
                            var EndDate = result.split("/")[3];
                            var Duration = result.split("/")[4];
                            var LineId = result.split("/")[5];
                            var Title = result.split("/")[6];
                            var StartHour = result.split("/")[7];
                            var EndHour = result.split("/")[8];
                            var Planner = result.split("/")[9];
                            var lineGroupId = result
                              .split("/")[10]
                              .split("----")[0];
                            var tooltrip = result
                              .split("/")[10]
                              .split("----")[1]
                              .replaceAll("++++", "/");
                            if (result) {
                              productionBoardData.forEach((linedata) => {
                                if (
                                  parseInt(linedata.LineId) ===
                                  parseInt(lineGroupId)
                                ) {
                                  linedata.CalenderList.forEach(
                                    (calenderData) => {
                                      if (
                                        parseInt(calenderData.PlanId) ===
                                        parseInt(PlanId)
                                      ) {
                                        calenderData.Planner = "";
                                        calenderData.Title = "";
                                        calenderData.Tooltrip = "";
                                        calenderData.PlanId = 0;
                                        calenderData.JobId = 0;
                                        calenderData.HolidayType =
                                          calenderData.Status;
                                      }
                                    }
                                  );
                                }
                              });
                            }
                            productionBoardData.forEach((linedata) => {
                              if (linedata.LineId === parseInt(lineGroupId)) {
                                linedata.CalenderList.forEach(
                                  (calenderData) => {
                                    if (
                                      new Date(calenderData.Date) >=
                                        new Date(StartDate) &&
                                      new Date(calenderData.Date) <=
                                        new Date(EndDate)
                                    ) {
                                      if (
                                        calenderData.Date === StartDate &&
                                        calenderData.workingHour >=
                                          parseInt(StartHour) &&
                                        StartDate != EndDate
                                      ) {
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(StartHour)
                                        ) {
                                          calenderData.Tooltrip = tooltrip;
                                          calenderData.Planner = planner;
                                          calenderData.Title = Title;
                                        }

                                        if (
                                          calenderData.HolidayType === "Weekend"
                                        ) {
                                          calenderData.HolidayType = "Weekend";
                                        } else if (
                                          calenderData.HolidayType === "Others"
                                        ) {
                                          calenderData.HolidayType = "Others";
                                        } else {
                                          calenderData.HolidayType = "Planned";
                                        }

                                        calenderData.PlanId = PlanId;
                                        calenderData.JobId = JobId;
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(StartHour)
                                        ) {
                                          calenderData.PlanStatus = "StartDate";
                                        } else if (
                                          calenderData.Date === EndDate &&
                                          calenderData.workingHour ===
                                            parseInt(EndHour)
                                        ) {
                                          calenderData.PlanStatus = "EndDate";
                                        } else {
                                          calenderData.PlanStatus = "Others";
                                        }
                                      }
                                      if (
                                        calenderData.Date > StartDate &&
                                        calenderData.Date < EndDate &&
                                        StartDate != EndDate
                                      ) {
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(StartHour)
                                        ) {
                                          calenderData.Tooltrip = tooltrip;
                                          calenderData.Planner = planner;
                                          calenderData.Title = Title;
                                        }

                                        if (
                                          calenderData.HolidayType === "Weekend"
                                        ) {
                                          calenderData.HolidayType = "Weekend";
                                        } else if (
                                          calenderData.HolidayType === "Others"
                                        ) {
                                          calenderData.HolidayType = "Others";
                                        } else {
                                          calenderData.HolidayType = "Planned";
                                        }

                                        calenderData.PlanId = PlanId;
                                        calenderData.JobId = JobId;
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(StartHour)
                                        ) {
                                          calenderData.PlanStatus = "StartDate";
                                        } else if (
                                          calenderData.Date === EndDate &&
                                          calenderData.workingHour ===
                                            parseInt(EndHour)
                                        ) {
                                          calenderData.PlanStatus = "EndDate";
                                        } else {
                                          calenderData.PlanStatus = "Others";
                                        }
                                      }
                                      if (
                                        calenderData.Date === EndDate &&
                                        calenderData.workingHour <=
                                          parseInt(EndHour) &&
                                        StartDate != EndDate
                                      ) {
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(StartHour)
                                        ) {
                                          calenderData.Tooltrip = tooltrip;
                                          calenderData.Planner = planner;
                                          calenderData.Title = Title;
                                        }

                                        if (
                                          calenderData.HolidayType === "Weekend"
                                        ) {
                                          calenderData.HolidayType = "Weekend";
                                        } else if (
                                          calenderData.HolidayType === "Others"
                                        ) {
                                          calenderData.HolidayType = "Others";
                                        } else {
                                          calenderData.HolidayType = "Planned";
                                        }

                                        calenderData.PlanId = PlanId;
                                        calenderData.JobId = JobId;
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(StartHour)
                                        ) {
                                          calenderData.PlanStatus = "StartDate";
                                        } else if (
                                          calenderData.Date === EndDate &&
                                          calenderData.workingHour ===
                                            parseInt(EndHour)
                                        ) {
                                          calenderData.PlanStatus = "EndDate";
                                        } else {
                                          calenderData.PlanStatus = "Others";
                                        }
                                      }
                                      if (
                                        calenderData.Date === StartDate &&
                                        calenderData.workingHour >=
                                          parseInt(StartHour) &&
                                        calenderData.workingHour <=
                                          parseInt(EndHour) &&
                                        StartDate === EndDate
                                      ) {
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(StartHour)
                                        ) {
                                          calenderData.Tooltrip = tooltrip;
                                          calenderData.Planner = planner;
                                          calenderData.Title = Title;
                                        }

                                        if (
                                          calenderData.HolidayType === "Weekend"
                                        ) {
                                          calenderData.HolidayType = "Weekend";
                                        } else if (
                                          calenderData.HolidayType === "Others"
                                        ) {
                                          calenderData.HolidayType = "Others";
                                        } else {
                                          calenderData.HolidayType = "Planned";
                                        }

                                        calenderData.PlanId = PlanId;
                                        calenderData.JobId = JobId;
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(StartHour)
                                        ) {
                                          calenderData.PlanStatus = "StartDate";
                                        } else if (
                                          calenderData.Date === EndDate &&
                                          calenderData.workingHour ===
                                            parseInt(EndHour)
                                        ) {
                                          calenderData.PlanStatus = "EndDate";
                                        } else {
                                          calenderData.PlanStatus = "Others";
                                        }
                                      }
                                    }
                                  }
                                );
                              }
                            });

                            // setProductionBoardData([]);
                            // setProductionBoardData((prevMovies) => [
                            //   ...productionBoardData,
                            // ]);
                            toast.success("Successfully Released Manpower..");
                          } else {
                            toast.error("Something error..");
                          }
                        })
                        .catch((error) => console.log(error))
                        .finally(() => {
                          //debugger;

                          onClose();
                          setFromHour();
                          setReleaseManPowerFromDate();
                          setManpowerQty();
                        });
                    } else {
                      toast.error("Please enter all required fields...");
                    }
                  }}
                >
                  Yes, Release Manpower!
                </button>
              </div>
            </div>
          );
        },
      });
    }

    // } else {
    //   toast.error(resultsewing[0].res);
    // }
    // });
  };

  const [fdata, setFdata] = useState({});
  const addManPower = () => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    $("#contextmenu").hide();
    //  fdata = {
    //   p_TR: "ADD_MP",
    //   p_Line_ID: selectedSampleLine.value,
    //   p_Line_Group_ID: callLineId,
    //   p_START_DATE: null,
    //   p_START_Hour: null,
    //   p_Job_Id: callJobId,
    //   P_Plan_Id: callPlanId,
    //   P_Man_Power: null,
    //   ...globalValue,
    // };

    setFdata({
      p_TR: "ADD_MP",
      p_Line_ID: selectedSampleLine.value,
      p_Line_Group_ID: callLineId,
      p_START_DATE: null,
      p_START_Hour: null,
      p_Job_Id: callJobId,
      P_Plan_Id: callPlanId,
      P_Man_Power: null,
      ...globalValue,
    });

    // fdata.p_TR ="ADD_MP";
    // fdata.p_Line_ID= selectedSampleLine.value;
    // fdata.p_START_Hour= null;

    // instance
    //   .post(`SamplePlanning/get_employeelist_not_inJob/${'Sample'}/${callJobId}/${'0'}/${'0'}/${'A'}`)
    //   .then((res) => {
    //     var result = res.data.res;
    //     availableSampleEmployeeList = result;
    //     setSampleEmployeeList(result);

    //     const addManpowerToJob = () => {
    //       //debugger;
    //       if (selectedSampleEmployee.value) {
    //         const found = jobsNewManpower.some(
    //           (el) =>
    //             el.employeeid == selectedSampleEmployee.value
    //         );
    //         if (!found) {

    //           setNewManpowerList([
    //             ...newManpowerList,
    //             {
    //                 id: 0,
    //                 employeeid: selectedSampleEmployee.value,
    //                 employeeInfo: selectedSampleEmployee.label,
    //             },
    //           ]);
    //   jobsNewManpower.push({
    //     id: 0,
    //     employeeid: selectedSampleEmployee.value,
    //     employeeInfo: selectedSampleEmployee.label,
    //   });

    //   // setJobsNewManpowerList((jobsNewManpowerList)=> [...jobsNewManpowerList])
    //   console.log(newManpowerList)
    //   console.log(jobsNewManpower)

    //           selectedSampleEmployee.value = 0;
    //           selectedSampleEmployee.label = '';
    //         } else {
    //           toast.error("Same Employee  already added");
    //         }
    //       } else {
    //         toast.error("Please select an Employee");
    //       }
    //     };

    //     confirmAlert({
    //       customUI: ({ onClose }) => {
    //         return (
    //           <div className="alert alert-success">
    //             <div className="header">
    //               {" "}
    //               <h1>Add Manpower</h1>
    //             </div>
    //             <div className="form-row">
    //               <div className="form-group col-md-5">
    //                 <div className="row">
    //                   <div className="col-lg-5 text-right">
    //                     <label className="control-label required">
    //                       From Date:{" "}
    //                     </label>
    //                   </div>
    //                   <div className="col-lg-7">
    //                     <input
    //                       type="date"
    //                       style={inputStyle}
    //                       name="AddManPowerFromDate"
    //                       id="AddManPowerFromDate"
    //                       defaultValue={addManPowerFromDate}
    //                       onChange={(e) => {
    //                         setAddManPowerFromDate(e.target.value);
    //                         fdata.p_START_DATE = e.target.value;
    //                       }}
    //                       ref={register}
    //                     />
    //                   </div>
    //                 </div>
    //               </div>

    //               <div className="form-group col-md-5 pb-0">
    //                 <div className="row p-0">
    //                   <div className="col-md-5 text-right pb-0">
    //                     <label className="control-label required">From Hour:</label>
    //                   </div>
    //                   <div className="col-md-7 pb-0">
    //                     <input

    //                       min={0}
    //                       type="number"
    //                       style={inputStyle}
    //                       name="fromhour"
    //                       defaultValue={fromhour}
    //                       onChange={(e) => {
    //                         //debugger
    //                         setFromHour(parseInt(e.target.value));
    //                         fdata.p_START_Hour = e.target.value;

    //                       }}
    //                     />
    //                   </div>
    //                 </div>
    //               </div>
    //               <div className="form-group col-md-2 pb-0">
    //                 <div className="row p-0">
    //                   <div className="col-md-5 text-right pb-0">
    //                     <label className="control-label">M.P:</label>
    //                   </div>
    //                   <div className="col-md-7 pb-0">
    //                     <input
    //                       min={0}
    //                       type="number"
    //                       style={inputStyle}
    //                       name="manpower"
    //                       defaultValue={manpowerQty}
    //                       onChange={(e) => {
    //                         setManpowerQty(parseInt(e.target.value));
    //                         fdata.P_Man_Power = e.target.value;
    //                       }}
    //                     />
    //                   </div>

    //                 </div>
    //               </div>
    //             </div>
    //             <div className="form-row">

    //             <div className="form-group col-md-5">
    //               <div className="row">
    //                   <div className="col-md-5 text-right">
    //                     <label className="control-label">Sample Man:</label>
    //                   </div>

    //                 <div className="col-md-7 ">

    //               <Controller
    //                   control={control}
    //                   name="styleid"
    //                   render={() => (
    //                     <Select
    //                       styles={{
    //                         menu: (provided) => ({ ...provided, zIndex: 9999 }),
    //                       }}
    //                       options={availableSampleEmployeeList}

    //                       onChange={(e) => {
    //                         //debugger

    //                         selectedSampleEmployee.value = e.value;
    //                         selectedSampleEmployee.label = e.label;
    //                       }}
    //                       defaultValue={{
    //                         value: selectedSampleEmployee.value,
    //                         label: selectedSampleEmployee.label,
    //                       }}
    //                     />
    //                   )}
    //                   ref={register}
    //                 />

    //                 </div>
    //               </div>
    //             </div>
    //             <div className="form-group col-md-2">
    //             <ul className="list-inline m-0">
    //       <li className="list-inline-item" style={{marginTop:"8px"}}>

    //         <button
    //           style={{
    //             borderRadius: "4px",
    //             width:"50px"
    //           }}
    //           className="fa fa-arrow-right"
    //          onClick={() => addManpowerToJob()}
    //           type="button"
    //         >

    //         </button>

    //       </li>
    //     </ul>
    //             </div>

    //             <div className="form-group col-md-5">

    //                 <div>
    //            <h1>Employee--{jobsNewManpower.length>0?jobsNewManpower[0].employeeInfo:''}</h1>

    //                   <Grid container spacing={1}>
    //                     <Grid item xs={12}>
    //                       <MaterialTable
    //                        columns={addEmployeeColumns}
    //                        data={jobsNewManpower}
    //                         icons={tableIcons}
    //                         options={{
    //                           filtering: false,
    //                           selection: false,
    //                           search: false,
    //                           toolbar: false,
    //                           paging: false,
    //                           headerStyle: {
    //                             position: "sticky",
    //                             top: "0",
    //                             backgroundColor: "#3c8dbc",
    //                             color: "#fff",
    //                             height: 5,

    //                             fontSize: "12px",
    //                             textAlign: "center",
    //                           },
    //                           cellStyle: {
    //                             position: "sticky",
    //                             color: "#000000",
    //                             height: 25,
    //                             textAlign: "center",
    //                             fontWeight: "boalder",
    //                           },
    //                           rowStyle: {
    //                             height: 25,
    //                             padding: 2,
    //                           },

    //                           width: "600px",
    //                           maxBodyHeight: "600px",
    //                           overflowY: "inherit",
    //                           overflowX: "inherit",
    //                           actionsColumnIndex: -1,
    //                           addRowPosition: "first",
    //                         }}
    //                       />
    //                     </Grid>
    //                   </Grid>

    //                 </div>
    //             </div>

    //             </div>
    //             <div className="d-flex justify-content-between">
    //               <button
    //                 className="btn btn-danger"
    //                 onClick={() => {
    //                   onClose();
    //                   setFromHour();
    //                   setAddManPowerFromDate();
    //                   setManpowerQty();
    //                 }}
    //               >
    //                 No
    //               </button>{" "}
    //               <button
    //                 className="btn btn-success"
    //                 onClick={() => {
    //                   //debugger;
    //                   if (
    //                     fdata.P_Man_Power &&
    //                     fdata.p_START_DATE &&
    //                     fdata.p_START_Hour
    //                   ) {
    //                     instance
    //                       .post("SamplePlanning/CreatePlan", JSON.stringify(fdata))
    //                       .then((res) => {
    //                         var result = res.data.res;
    //                         if (result) {
    //                           var result = res.data.res;

    //                     var PlanId = result.split("/")[0];
    //                     var JobId = result.split("/")[1];
    //                     var StartDate = result.split("/")[2];
    //                     var EndDate = result.split("/")[3];
    //                     var Duration = result.split("/")[4];
    //                     var LineId = result.split("/")[5];
    //                     var Title = result.split("/")[6];
    //                     var StartHour = result.split("/")[7];
    //                     var EndHour = result.split("/")[8];
    //                     var Planner = result.split("/")[9];
    //                     var lineGroupId = (result.split("/")[10]).split("----")[0];
    //                     var tooltrip = (result.split("/")[10]).split("----")[1].replaceAll('++++','/');
    //                     if (result) {
    //                       productionBoardData.forEach((linedata) => {
    //                         if (
    //                           parseInt(linedata.LineId) === parseInt(lineGroupId)
    //                         ) {
    //                           linedata.CalenderList.forEach((calenderData) => {
    //                             if (
    //                               parseInt(calenderData.PlanId) === parseInt(PlanId)
    //                             ) {
    //                               calenderData.Planner = "";
    //                               calenderData.Title = "";
    //                               calenderData.Tooltrip = "";
    //                               calenderData.PlanId = 0;
    //                               calenderData.JobId = 0;
    //                               calenderData.HolidayType = calenderData.Status;
    //                             }
    //                           });
    //                         }
    //                       });
    //                     }
    //                     productionBoardData.forEach((linedata) => {
    //                       if (linedata.LineId === parseInt(lineGroupId)) {
    //                         linedata.CalenderList.forEach(
    //                           (calenderData) => {
    //                             if (
    //                               new Date(calenderData.Date) >=
    //                               new Date(StartDate) &&
    //                               new Date(calenderData.Date) <=
    //                               new Date(EndDate)
    //                             ) {
    //                               if (
    //                                 calenderData.Date === StartDate &&
    //                                 calenderData.workingHour >=
    //                                 parseInt(StartHour) &&
    //                                 StartDate != EndDate
    //                               ) {
    //                                 if (
    //                                   calenderData.Date === StartDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(StartHour)
    //                                 ) {
    //                                   calenderData.Tooltrip = tooltrip;
    //                                   calenderData.Planner = planner;
    //                                   calenderData.Title = Title;
    //                                 }

    //                                 if (
    //                                   calenderData.HolidayType === "Weekend"
    //                                 ) {
    //                                   calenderData.HolidayType = "Weekend";
    //                                 } else if (
    //                                   calenderData.HolidayType === "Others"
    //                                 ) {
    //                                   calenderData.HolidayType = "Others";
    //                                 } else {
    //                                   calenderData.HolidayType = "Planned";
    //                                 }

    //                                 calenderData.PlanId = PlanId;
    //                                 calenderData.JobId = JobId;
    //                                 if (
    //                                   calenderData.Date === StartDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(StartHour)
    //                                 ) {
    //                                   calenderData.PlanStatus = "StartDate";
    //                                 } else if (
    //                                   calenderData.Date === EndDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(EndHour)
    //                                 ) {
    //                                   calenderData.PlanStatus = "EndDate";
    //                                 } else {
    //                                   calenderData.PlanStatus = "Others";
    //                                 }
    //                               }
    //                               if (
    //                                 calenderData.Date > StartDate &&
    //                                 calenderData.Date < EndDate &&
    //                                 StartDate != EndDate
    //                               ) {
    //                                 if (
    //                                   calenderData.Date === StartDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(StartHour)
    //                                 ) {
    //                                   calenderData.Tooltrip = tooltrip;
    //                                   calenderData.Planner = planner;
    //                                   calenderData.Title = Title;
    //                                 }

    //                                 if (
    //                                   calenderData.HolidayType === "Weekend"
    //                                 ) {
    //                                   calenderData.HolidayType = "Weekend";
    //                                 } else if (
    //                                   calenderData.HolidayType === "Others"
    //                                 ) {
    //                                   calenderData.HolidayType = "Others";
    //                                 } else {
    //                                   calenderData.HolidayType = "Planned";
    //                                 }

    //                                 calenderData.PlanId = PlanId;
    //                                 calenderData.JobId = JobId;
    //                                 if (
    //                                   calenderData.Date === StartDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(StartHour)
    //                                 ) {
    //                                   calenderData.PlanStatus = "StartDate";
    //                                 } else if (
    //                                   calenderData.Date === EndDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(EndHour)
    //                                 ) {
    //                                   calenderData.PlanStatus = "EndDate";
    //                                 } else {
    //                                   calenderData.PlanStatus = "Others";
    //                                 }
    //                               }
    //                               if (
    //                                 calenderData.Date === EndDate &&
    //                                 calenderData.workingHour <=
    //                                 parseInt(EndHour) &&
    //                                 StartDate != EndDate
    //                               ) {
    //                                 if (
    //                                   calenderData.Date === StartDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(StartHour)
    //                                 ) {
    //                                   calenderData.Tooltrip = tooltrip;
    //                                   calenderData.Planner = planner;
    //                                   calenderData.Title = Title;
    //                                 }

    //                                 if (
    //                                   calenderData.HolidayType === "Weekend"
    //                                 ) {
    //                                   calenderData.HolidayType = "Weekend";
    //                                 } else if (
    //                                   calenderData.HolidayType === "Others"
    //                                 ) {
    //                                   calenderData.HolidayType = "Others";
    //                                 } else {
    //                                   calenderData.HolidayType = "Planned";
    //                                 }

    //                                 calenderData.PlanId = PlanId;
    //                                 calenderData.JobId = JobId;
    //                                 if (
    //                                   calenderData.Date === StartDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(StartHour)
    //                                 ) {
    //                                   calenderData.PlanStatus = "StartDate";
    //                                 } else if (
    //                                   calenderData.Date === EndDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(EndHour)
    //                                 ) {
    //                                   calenderData.PlanStatus = "EndDate";
    //                                 } else {
    //                                   calenderData.PlanStatus = "Others";
    //                                 }
    //                               }
    //                               if (
    //                                 calenderData.Date === StartDate &&
    //                                 calenderData.workingHour >=
    //                                 parseInt(StartHour) &&
    //                                 calenderData.workingHour <=
    //                                 parseInt(EndHour) &&
    //                                 StartDate === EndDate
    //                               ) {
    //                                 if (
    //                                   calenderData.Date === StartDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(StartHour)
    //                                 ) {
    //                                   calenderData.Tooltrip = tooltrip;
    //                                   calenderData.Planner = planner;
    //                                   calenderData.Title = Title;
    //                                 }

    //                                 if (
    //                                   calenderData.HolidayType === "Weekend"
    //                                 ) {
    //                                   calenderData.HolidayType = "Weekend";
    //                                 } else if (
    //                                   calenderData.HolidayType === "Others"
    //                                 ) {
    //                                   calenderData.HolidayType = "Others";
    //                                 } else {
    //                                   calenderData.HolidayType = "Planned";
    //                                 }

    //                                 calenderData.PlanId = PlanId;
    //                                 calenderData.JobId = JobId;
    //                                 if (
    //                                   calenderData.Date === StartDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(StartHour)
    //                                 ) {
    //                                   calenderData.PlanStatus = "StartDate";
    //                                 } else if (
    //                                   calenderData.Date === EndDate &&
    //                                   calenderData.workingHour ===
    //                                   parseInt(EndHour)
    //                                 ) {
    //                                   calenderData.PlanStatus = "EndDate";
    //                                 } else {
    //                                   calenderData.PlanStatus = "Others";
    //                                 }
    //                               }
    //                             }
    //                           }
    //                         );
    //                       }
    //                     });
    //                           toast.success("Successfully Added Manpower..");
    //                         } else {
    //                           toast.error("Something error..");
    //                         }
    //                       })
    //                       .catch((error) => console.log(error))
    //                       .finally(() => {
    //                         //debugger;

    //                         onClose();
    //                         setFromHour();
    //                         setAddManPowerFromDate();
    //                         setManpowerQty();
    //                       });
    //                   } else {
    //                     toast.error("Please enter all required fields...");
    //                   }
    //                 }}
    //               >
    //                 Yes, Add Manpower!
    //               </button>
    //             </div>
    //           </div>
    //         );
    //       },
    //     });

    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
  };

  const allowShortLeave = () => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    // console.log(CalLineId);

    $("#contextmenu").hide();
    // var status = "delete";
    // instance
    //   .post(
    //     `PlanningDashboard/GetSewingAndCuttingStatus/${callJobId}/${callLineId}/${status}`
    //   )
    //   .then((res) => {
    //     ////debugger
    //     var resultsewing = JSON.parse(res.data.res);
    //     if (resultsewing[0].res === "GO") {
    var fdata = {
      // p_TR: "D",
      // p_Line_ID: callLineId,
      // P_Unit_Id: selectedUnit.value,
      // p_START_DATE: null,
      // p_Job_Id: callJobId,
      // P_Plan_Id: callPlanId,
      // ...globalValue,

      p_TR: "SHORT_LEAVE",
      p_Line_ID: selectedSampleLine.value,
      p_Line_Group_ID: callLineId,
      p_START_DATE: null,
      p_START_Hour: null,
      p_END_DATE: null,
      p_END_Hour: null,
      p_Job_Id: callJobId,
      P_Plan_Id: callPlanId,
      P_Man_Power: null,
      ...globalValue,
    };
    //console.log(fdata);

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <div className="header">
              {" "}
              <h1>Allow Short Leave</h1>
            </div>
            <div className="alert-body">
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label required">
                      From Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="AddManPowerFromDate"
                      id="AddManPowerFromDate"
                      defaultValue={releaseManPowerFromDate}
                      // value={fromdate}
                      onChange={(e) => {
                        setReleaseManPowerFromDate(e.target.value);
                        fdata.p_START_DATE = e.target.value;
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-12 pb-0">
                <div className="row p-0">
                  <div className="col-md-5 text-right pb-0">
                    <label className="control-label required">From Hour:</label>
                  </div>
                  <div className="col-md-7 pb-0">
                    <input
                      // readOnly
                      min={0}
                      type="number"
                      style={inputStyle}
                      name="fromhour"
                      defaultValue={fromhour}
                      onChange={(e) => {
                        setFromHour(parseInt(e.target.value));
                        fdata.p_START_Hour = e.target.value;
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="AddManPowerEndDate"
                      id="AddManPowerEndDate"
                      defaultValue={releaseManPowerToDate}
                      // value={fromdate}
                      onChange={(e) => {
                        setReleaseManPowerToDate(e.target.value);
                        fdata.p_END_DATE = e.target.value;
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-12 pb-0">
                <div className="row p-0">
                  <div className="col-md-5 text-right pb-0">
                    <label className="control-label required">To Hour:</label>
                  </div>
                  <div className="col-md-7 pb-0">
                    <input
                      // readOnly
                      min={0}
                      type="number"
                      style={inputStyle}
                      name="tohour"
                      defaultValue={tohour}
                      onChange={(e) => {
                        setToHour(parseInt(e.target.value));
                        fdata.p_END_Hour = e.target.value;
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-12 pb-0">
                <div className="row p-0">
                  <div className="col-md-5 text-right pb-0">
                    <label className="control-label required">Manpower:</label>
                  </div>
                  <div className="col-md-4 pb-0">
                    <input
                      // readOnly
                      min={0}
                      type="number"
                      style={inputStyle}
                      name="manpower"
                      defaultValue={manpowerQty}
                      onChange={(e) => {
                        setManpowerQty(parseInt(e.target.value));
                        fdata.P_Man_Power = e.target.value;
                      }}
                    />
                  </div>

                  <p className="mt-2 text-dark">Person</p>
                </div>
              </div>
            </div>
            {/* <p>You want to return this record?</p> */}
            <div className="d-flex justify-content-between">
              <button
                className="btn btn-danger"
                onClick={() => {
                  onClose();
                  setFromHour();
                  setToHour();
                  setReleaseManPowerFromDate();
                  setReleaseManPowerToDate();

                  setManpowerQty();
                }}
              >
                No
              </button>{" "}
              <button
                className="btn btn-success"
                onClick={() => {
                  //debugger;
                  if (
                    fdata.P_Man_Power &&
                    fdata.p_START_DATE &&
                    fdata.p_START_Hour &&
                    fdata.p_END_DATE &&
                    fdata.p_END_Hour
                  ) {
                    instance
                      .post(
                        "SamplePlanning/CreateMPExchange",
                        JSON.stringify(fdata)
                      )
                      .then((res) => {
                        var result = res.data.res;
                        if (result) {
                          var result = res.data.res;
                          // setTimeout(function () {
                          //   $("#Search").trigger("click");
                          // }, 500);
                          setReleaseManPowerFromDate(null);
                          setReleaseManPowerToDate(null);
                          setFromHour(null);
                          setToHour(null);

                          var PlanId = result.split("/")[0];
                          var JobId = result.split("/")[1];
                          var StartDate = result.split("/")[2];
                          var EndDate = result.split("/")[3];
                          var Duration = result.split("/")[4];
                          var LineId = result.split("/")[5];
                          var Title = result.split("/")[6];
                          var StartHour = result.split("/")[7];
                          var EndHour = result.split("/")[8];
                          var Planner = result.split("/")[9];
                          var lineGroupId = result
                            .split("/")[10]
                            .split("----")[0];
                          var tooltrip = result
                            .split("/")[10]
                            .split("----")[1]
                            .replaceAll("++++", "/");
                          if (result) {
                            productionBoardData.forEach((linedata) => {
                              if (
                                parseInt(linedata.LineId) ===
                                parseInt(lineGroupId)
                              ) {
                                linedata.CalenderList.forEach(
                                  (calenderData) => {
                                    if (
                                      parseInt(calenderData.PlanId) ===
                                      parseInt(PlanId)
                                    ) {
                                      calenderData.Planner = "";
                                      calenderData.Title = "";
                                      calenderData.Tooltrip = "";
                                      calenderData.PlanId = 0;
                                      calenderData.JobId = 0;
                                      calenderData.HolidayType =
                                        calenderData.Status;
                                    }
                                  }
                                );
                              }
                            });
                          }
                          productionBoardData.forEach((linedata) => {
                            if (linedata.LineId === parseInt(lineGroupId)) {
                              linedata.CalenderList.forEach((calenderData) => {
                                if (
                                  new Date(calenderData.Date) >=
                                    new Date(StartDate) &&
                                  new Date(calenderData.Date) <=
                                    new Date(EndDate)
                                ) {
                                  if (
                                    calenderData.Date === StartDate &&
                                    calenderData.workingHour >=
                                      parseInt(StartHour) &&
                                    StartDate != EndDate
                                  ) {
                                    if (
                                      calenderData.Date === StartDate &&
                                      calenderData.workingHour ===
                                        parseInt(StartHour)
                                    ) {
                                      calenderData.Tooltrip = tooltrip;
                                      calenderData.Planner = planner;
                                      calenderData.Title = Title;
                                    }

                                    if (
                                      calenderData.HolidayType === "Weekend"
                                    ) {
                                      calenderData.HolidayType = "Weekend";
                                    } else if (
                                      calenderData.HolidayType === "Others"
                                    ) {
                                      calenderData.HolidayType = "Others";
                                    } else {
                                      calenderData.HolidayType = "Planned";
                                    }

                                    calenderData.PlanId = PlanId;
                                    calenderData.JobId = JobId;
                                    if (
                                      calenderData.Date === StartDate &&
                                      calenderData.workingHour ===
                                        parseInt(StartHour)
                                    ) {
                                      calenderData.PlanStatus = "StartDate";
                                    } else if (
                                      calenderData.Date === EndDate &&
                                      calenderData.workingHour ===
                                        parseInt(EndHour)
                                    ) {
                                      calenderData.PlanStatus = "EndDate";
                                    } else {
                                      calenderData.PlanStatus = "Others";
                                    }
                                  }
                                  if (
                                    calenderData.Date > StartDate &&
                                    calenderData.Date < EndDate &&
                                    StartDate != EndDate
                                  ) {
                                    if (
                                      calenderData.Date === StartDate &&
                                      calenderData.workingHour ===
                                        parseInt(StartHour)
                                    ) {
                                      calenderData.Tooltrip = tooltrip;
                                      calenderData.Planner = planner;
                                      calenderData.Title = Title;
                                    }

                                    if (
                                      calenderData.HolidayType === "Weekend"
                                    ) {
                                      calenderData.HolidayType = "Weekend";
                                    } else if (
                                      calenderData.HolidayType === "Others"
                                    ) {
                                      calenderData.HolidayType = "Others";
                                    } else {
                                      calenderData.HolidayType = "Planned";
                                    }

                                    calenderData.PlanId = PlanId;
                                    calenderData.JobId = JobId;
                                    if (
                                      calenderData.Date === StartDate &&
                                      calenderData.workingHour ===
                                        parseInt(StartHour)
                                    ) {
                                      calenderData.PlanStatus = "StartDate";
                                    } else if (
                                      calenderData.Date === EndDate &&
                                      calenderData.workingHour ===
                                        parseInt(EndHour)
                                    ) {
                                      calenderData.PlanStatus = "EndDate";
                                    } else {
                                      calenderData.PlanStatus = "Others";
                                    }
                                  }
                                  if (
                                    calenderData.Date === EndDate &&
                                    calenderData.workingHour <=
                                      parseInt(EndHour) &&
                                    StartDate != EndDate
                                  ) {
                                    if (
                                      calenderData.Date === StartDate &&
                                      calenderData.workingHour ===
                                        parseInt(StartHour)
                                    ) {
                                      calenderData.Tooltrip = tooltrip;
                                      calenderData.Planner = planner;
                                      calenderData.Title = Title;
                                    }

                                    if (
                                      calenderData.HolidayType === "Weekend"
                                    ) {
                                      calenderData.HolidayType = "Weekend";
                                    } else if (
                                      calenderData.HolidayType === "Others"
                                    ) {
                                      calenderData.HolidayType = "Others";
                                    } else {
                                      calenderData.HolidayType = "Planned";
                                    }

                                    calenderData.PlanId = PlanId;
                                    calenderData.JobId = JobId;
                                    if (
                                      calenderData.Date === StartDate &&
                                      calenderData.workingHour ===
                                        parseInt(StartHour)
                                    ) {
                                      calenderData.PlanStatus = "StartDate";
                                    } else if (
                                      calenderData.Date === EndDate &&
                                      calenderData.workingHour ===
                                        parseInt(EndHour)
                                    ) {
                                      calenderData.PlanStatus = "EndDate";
                                    } else {
                                      calenderData.PlanStatus = "Others";
                                    }
                                  }
                                  if (
                                    calenderData.Date === StartDate &&
                                    calenderData.workingHour >=
                                      parseInt(StartHour) &&
                                    calenderData.workingHour <=
                                      parseInt(EndHour) &&
                                    StartDate === EndDate
                                  ) {
                                    if (
                                      calenderData.Date === StartDate &&
                                      calenderData.workingHour ===
                                        parseInt(StartHour)
                                    ) {
                                      calenderData.Tooltrip = tooltrip;
                                      calenderData.Planner = planner;
                                      calenderData.Title = Title;
                                    }

                                    if (
                                      calenderData.HolidayType === "Weekend"
                                    ) {
                                      calenderData.HolidayType = "Weekend";
                                    } else if (
                                      calenderData.HolidayType === "Others"
                                    ) {
                                      calenderData.HolidayType = "Others";
                                    } else {
                                      calenderData.HolidayType = "Planned";
                                    }

                                    calenderData.PlanId = PlanId;
                                    calenderData.JobId = JobId;
                                    if (
                                      calenderData.Date === StartDate &&
                                      calenderData.workingHour ===
                                        parseInt(StartHour)
                                    ) {
                                      calenderData.PlanStatus = "StartDate";
                                    } else if (
                                      calenderData.Date === EndDate &&
                                      calenderData.workingHour ===
                                        parseInt(EndHour)
                                    ) {
                                      calenderData.PlanStatus = "EndDate";
                                    } else {
                                      calenderData.PlanStatus = "Others";
                                    }
                                  }
                                }
                              });
                            }
                          });

                          // setProductionBoardData([]);
                          // setProductionBoardData((prevMovies) => [
                          //   ...productionBoardData,
                          // ]);
                          toast.success("Successfully Allowed Short Leave..");
                        } else {
                          toast.error("Something error..");
                        }
                      })
                      .catch((error) => console.log(error))
                      .finally(() => {
                        //debugger;

                        onClose();
                        setFromHour();
                        setManpowerQty();
                      });
                  } else {
                    toast.error("Please enter all required fields...");
                  }
                }}
              >
                Yes, Allow!
              </button>
            </div>
          </div>
        );
      },
    });
    // } else {
    //   toast.error(resultsewing[0].res);
    // }
    // });
  };

  ///////////////------------------------------Right Click Menu Handle---------------------------------------//////////////////////

  // const GetJobData = (value) => {
  //   instance
  //     .post(`PlanningDashboard/GetAllJobs/null/null/null/${value}`)
  //     .then((res) => {
  //       var result = JSON.parse(res.data.res);
  //       setJobData(result);
  //       // console.log(result);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // };

  const productionBoardFind = () => {
    var FloorName = "abc";
    if (selectedUnit.value && fromdate && todate) {
      if (Date.parse(fromdate) > Date.parse(todate)) {
        toast.error("From Date Can not be greater than  ToDate...!!!");
        return false;
      } else {
        setTIsShow(false);
        setProductionBoardData([]);
        instance
          .post(
            `SamplePlanning/sampleProductionDashboard/${encodeURIComponent(
              selectedSampleLine.value
            )}/${encodeURIComponent(fromdate)}/${encodeURIComponent(todate)}`
          )
          .then((res) => {
            var result = JSON.parse(res.data.res);
            setTIsShow(true);
            setProductionBoardData(result);
          })
          .catch((error) => {
            console.log(error);
          });
      }
    } else {
      toast.error("Please Select All Required Fields...!!!");
    }
  };
  function allowDrop(ev) {
    ev.preventDefault();
  }
  const [dragLineId, setDragLineId] = useState();
  const [dragLineDate, setDragLineDate] = useState();
  const [dragLinePlanId, setDragLinePlanId] = useState();
  const [dragLineJobId, setDragLineJobId] = useState();
  const [dragPlanner, setDragPlanner] = useState();
  const [durationEndDate, setDurationEndDate] = useState("");

  // const handleProperties = () => {
  //   loadLearningCurve();
  //   return instance
  //     .post(`PlanningDashboard/GetProperties/${callPlanId}`)
  //     .then((res) => {
  //       var result = JSON.parse(res.data.res);
  //       setEffeciency(result[0].Effeciency);
  //       setManPower(result[0].Manpower);
  //       setSMV(result[0].SMV);
  //       setPPH(result[0].PPH);
  //       setWorkingHour(result[0].WorkingHour);
  //       setSelectelearningCurve({
  //         label: result[0].Title == undefined ? 0 : result[0].Title,
  //         value:
  //           result[0].LearningCurveID == undefined
  //             ? 0
  //             : result[0].LearningCurveID,
  //       });
  //       //////debugger;
  //       setIsDisabled(result[0].PlanDetails[0].Type === 0 ? true : false);
  //       setPropertiesData(result);
  //       var total = 0;
  //       result[0].PlanDetails.forEach((element) => {
  //         total += element.Achievement;
  //       });
  //       setTotalAchive(total);
  //     });
  // };

  // const handleGraph = () => {
  //   loadLearningCurve();
  //   return instance
  //     .post(`PlanningDashboard/GetProperties/${callPlanId}`)
  //     .then((res) => {
  //       var result = JSON.parse(res.data.res);
  //       // console.log("From Graph", result[0].PlanDetails[0].PlanDate);
  //       // console.log("From Graph", result[0].PlanDetails);
  //       setEffeciency(result[0].Effeciency);
  //       setManPower(result[0].Manpower);
  //       setSMV(result[0].SMV);
  //       setPPH(result[0].PPH);
  //       setWorkingHour(result[0].WorkingHour);
  //       setSelectelearningCurve({
  //         label: result[0].Title == undefined ? 0 : result[0].Title,
  //         value:
  //           result[0].LearningCurveID == undefined
  //             ? 0
  //             : result[0].LearningCurveID,
  //       });
  //       //////debugger;
  //       setIsDisabled(result[0].PlanDetails[0].Type === 0 ? true : false);
  //       setPropertiesData(result);
  //       var total = 0;
  //       result[0].PlanDetails.forEach((element) => {
  //         total += element.Achievement;
  //       });
  //       setTotalAchive(total);

  //       setChartDatalist(result);
  //     });
  // };

  // const loadJobData = () => {
  //   console.log(callJobId, callPlanId);
  // }

  // const getJobColor = (JobTitle) => {
  //   var color = JobTitle.split("/");
  //   if (color.length > 1) {
  //     return "Red";
  //   }
  //   return "Black";
  // };

  const gettdBackgroundColor = (status) => {
    if (status === "Weekend") {
      return "yellow";
    }
    if (status === "Others") {
      return "red";
    }
    if (status === "Planned") {
      return "-webkit-linear-gradient(black, rgb(101 190 237),rgb(110 205 201), #d3edff, #d3edff,#d3edff,#d3edff, rgb(110 205 201), rgb(101 190 237), black)";
    }
    if (status === "smvnotmatched") {
      return "-webkit-linear-gradient(black, rgb(19, 69, 207),rgb(84, 122, 224),rgb(251, 255, 211),  rgb(255 255 255), rgb(255 255 255),rgb(255 255 255),rgb(84, 122, 224), rgb(19, 69, 207), black)";
    }
    if (status === "Smvnotfound") {
      return "-webkit-linear-gradient(black,  #e63946,rgb(235, 55, 55), #d3edff,  #d3edff, #d3edff,#d3edff, #ff6b6b, rgb(235, 55, 55),  black)";
    }
       if (status === "partialinput") {
      return "-webkit-linear-gradient(black, rgb(242 61 140),rgb(149 97 120), #d3edff,  #d3edff, #d3edff,#d3edff, rgb(149 97 120), rgb(242 61 140), black)";
    }
    if (status === "fullinput") {
      return "-webkit-linear-gradient(black, rgb(163 53 209), rgb(142 89 165), #d3edff,  #d3edff, #d3edff,#d3edff, rgb(142 89 165), rgb(163 53 209), black)";
    }
   
    return "#ebedef";
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          style={{ backgroundColor: "#b6e2b6" }}
          className="card-body form-row p-0 pt-2"
        >
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-5 text-right">
                <label className="control-label required">Sample Line : </label>
              </div>
              <div className="col-lg-7">
                <Controller
                  control={control}
                  name="unitnameid"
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
                      getOptionValue={(e) => e.value}
                      options={sampleLineOption ? sampleLineOption : []}
                      onChange={(val) => {
                        onChange(
                          (val.value, val.label),
                          setSelectedSampleLine({
                            label: val.label,
                            value: val.value,
                          }),

                          setTimeout(function () {
                            $("#Search").trigger("click");
                          }, 500)
                        );
                      }}
                      value={{
                        label: selectedSampleLine.label,
                        value: selectedSampleLine.value,
                      }}
                      defaultValue={{
                        label: selectedSampleLine.label,
                        value: selectedSampleLine.value,
                      }}
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
              </div>
            </div>
          </div>

          {/* <div className="form-group col-md-3">
                                                        <div className="row">
                                                          <div className="col-md-4 text-right">
                                                            <label className="control-label required">
                                                              Company:
                                                            </label>
                                                          </div>
                                                          <div className="col-md-8">
                                                            <Controller
                                                              render={({ onChange, value }) => (
                                                                <Select
                                                                  styles={{
                                                                    menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                                  }}
                                                                  options={companyOption}
                                                                  onChange={(e) => {
                                                                    onChange(e.label);
                                                              
                                                                    setSelectedCompany({
                                                                      label: e.label,
                                                                      value: e.value,
                                                                    });
                                                                  }}
                                                                  value={{
                                                                    value: selectedCompany.value,
                                                                    label: selectedCompany.label,
                                                                  }}
                                                                />
                                                              )}
                                                              name="buyer"
                                                              control={control}
                                                            />
                                                          </div>
                                                        </div>
                                                      </div> */}

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-5 text-right">
                <label className="control-label required">From Date: </label>
              </div>
              <div className="col-lg-7">
                <input
                  type="date"
                  style={inputStyle}
                  name="fromdate"
                  id="fromdate"
                  defaultValue={fromdate}
                  value={fromdate || ""}
                  onChange={handelFromDateChange}
                  ref={register}
                  // readOnly
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-3 text-right">
                <label className="control-label required">To Date: </label>
              </div>
              <div className="col-lg-7">
                <input
                  type="date"
                  style={inputStyle}
                  defaultValue={todate}
                  name="todate"
                  id="todate"
                  value={todate || ""}
                  onChange={handelToDateChange}
                  ref={register}
                />
              </div>
              {/* <div
                      className="col-lg-2 text-right"
                      style={{
                        whiteSpace: "nowrap",
                        display: "inline-block",
                        padding: "11px 5px 4px 6px",
                      }}
                    >
                      <input
                        type="checkbox"
                        Id="image"
                        onClick={(event) => handleImage(event)}
                        checked={imageCheck}
                      />
                      <label for="image">
                        {" "}
                        <h5>&nbsp;Image Show</h5>
                      </label>
                    </div> */}
            </div>
          </div>
          <div className="form-group col-md-3">
            <ul className="list-inline mb-1 pull-right">
              <li className="list-inline-item">
                <button
                  id="Search"
                  type="button"
                  className="btn btn-primary rounded"
                  onClick={productionBoardFind}
                  data-placement="top"
                  title="Search"
                >
                  <i className="fa fa-search"></i>
                  Search
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger rounded"
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="button"
                  className="btn btn-info rounded"
                  onClick={backToList}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {isShow ? (
        <>
          <form autoComplete="off">
            <div
              style={{
                width: "100%",
                height: "500px",
                overflow: "auto",
                border: "1px solid black",
              }}
              className="fixTableHead"
            >
              <table className="table table-bordered table-hover mytable">
                <thead
                  style={{
                    position: "sticky",
                    top: 0,
                    borderTop: "1px solid #911191",
                  }}
                >
                  <tr style={{ textAlign: "center" }} key={1}>
                    {productionBoardData[0] ? (
                      <th
                        className="sticky-col first-col"
                        key={1}
                        rowSpan={3}
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          backgroundColor: "rgb(85 118 218 / 86%)",
                          color: "white",
                          position: "sticky !important",
                          top: "0px !important",
                        }}
                      >
                        <h5 className="lineclass">
                          {" "}
                          <b style={{ whiteSpace: "nowrap" }}>SL NO:</b>
                        </h5>
                      </th>
                    ) : null}

                    <th
                      key={500 + 1}
                      style={{
                        // width:"100px",
                        verticalAlign: "middle",
                        textAlign: "center",
                        fontSize: "10px",
                        fontWeight: "700",
                        background: "blue",
                        color: "white",
                      }}
                      rowSpan={3}
                      // className="linetext sticky-col second-col"
                    >
                      {" "}
                      <b style={{ whiteSpace: "nowrap" }}>
                        Date : <br /> <br /> Hour :
                      </b>
                    </th>

                    {productionBoardData[0] &&
                      productionBoardData[0].CalenderList.map(
                        (element, idx, arr) => {
                          return (
                            // element.Day == arr[element.Colspan - 3].Day
                            element.workingHour == element.HasHour && (
                              <th
                                colSpan={element.Colspan}
                                // colSpan="10"
                                key={idx + 400}
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  backgroundColor: "#911191",
                                  color: "white",
                                }}
                              >
                                <h5>
                                  {" "}
                                  <b style={{ color: "white" }}>
                                    {element.Date}
                                  </b>
                                </h5>
                              </th>
                            )
                          );
                        }
                      )}
                  </tr>
                  {/* <tr style={{ textAlign: "center" }} key={2}>
                    {productionBoardData[0] &&
                      productionBoardData[0].CalenderList.map(
                        (element, idx) => {
                          return (
                            <th
                              key={idx + 1}
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                backgroundColor:
                                  element.HolidayType === "Weekend"
                                    ? "yellow"
                                    : element.HolidayType === "Others"
                                    ? "red"
                                    : "rgb(85 118 218 / 86%)",
                                color: "white",
                              }}
                            >
                              <h5>
                                {" "}
                                <b>{element.Day}</b>
                              </h5>
                            </th>
                          );
                        }
                      )}
                  </tr> */}
                  {/* <tr style={{ textAlign: "center" }} key={2}>
                    {productionBoardData[0] &&
                      productionBoardData[0].CalenderList.map(
                        (element, idx) => {
                          return (
                            <th
                              key={idx + 1}
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                backgroundColor:
                                  element.HolidayType === "Weekend"
                                    ? "yellow"
                                    : element.HolidayType === "Others"
                                    ? "red"
                                    : "rgb(85 118 218 / 86%)",
                                color: "white",
                              }}
                            >
                              <h5>
                                {" "}
                                <b>{element.DayName}</b>
                              </h5>
                            </th>
                          );
                        }
                      )}
                  </tr> */}

                  <tr style={{ textAlign: "center" }} key={3}>
                    {productionBoardData[0] &&
                      productionBoardData[0].CalenderList.map(
                        (element, idx) => {
                          return (
                            <th
                              key={idx + 300}
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                backgroundColor:
                                  element.HolidayType === "Weekend"
                                    ? "yellow"
                                    : element.HolidayType === "Others"
                                    ? "red"
                                    : "rgb(85 118 218 / 86%)",
                                color: "white",
                              }}
                            >
                              <h5>
                                {" "}
                                <b>{element.workingHour}</b>
                              </h5>
                            </th>
                          );
                        }
                      )}
                  </tr>
                </thead>
                <tbody>
                  {productionBoardData &&
                    productionBoardData.map((element, idx) => {
                      return (
                        <tr style={{ textAlign: "center" }} key={idx}>
                          <td
                            className="sticky-col first-col"
                            key={idx + 200}
                            style={{
                              width: "100px",
                              backgroundColor: "Highlight",
                              color: "white",
                              zIndex: "100",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "10px",
                                fontWeight: "bold",
                                whiteSpace: "nowrap",
                                zIndex: "101",
                              }}
                            >
                              {element.LineName}
                            </span>
                          </td>
                          <td
                            key={idx + 1000}
                            className="sticky-col second-col"
                            style={{ zIndex: "100" }}
                          >
                            <span
                              style={{
                                fontSize: "10px",
                                fontWeight: "bold",
                                whiteSpace: "nowrap",
                                color: "blue",
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                {
                                  // //debugger;
                                  // element.DueProd !== 0
                                  if (
                                    parseInt(callPlannerId) ===
                                    parseInt(globalValue.userid)
                                  ) {
                                    $("#contextmenu").hide();
                                  }
                                }
                              }}
                            >
                              {" "}
                              {/* <u>{element.DueProd}</u>{" "} */}
                            </span>
                          </td>
                          {element.CalenderList.map((elem, id) => {
                            return (
                              <td
                                className={
                                  elem.PlanStatus === "StartDate"
                                    ? "leftRound"
                                    : elem.PlanStatus === "EndDate"
                                    ? "rightRound"
                                    : ""
                                }
                                // id={
                                //   element
                                // }
                                id={
                                  element.LineId +
                                  "/" +
                                  elem.Date +
                                  "/" +
                                  elem.workingHour +
                                  "/" +
                                  elem.PlanId +
                                  "/" +
                                  elem.JobId +
                                  "/" +
                                  elem.Planner
                                }
                                key={
                                  element.LineId +
                                  "/" +
                                  elem.Date +
                                  "/" +
                                  elem.workingHour +
                                  "/" +
                                  elem.PlanId +
                                  "/" +
                                  elem.JobId +
                                  "/" +
                                  elem.Planner
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",

                                  background: gettdBackgroundColor(
                                    elem.HolidayType
                                  ),
                                  cursor:
                                    elem.HolidayType === "Planned"
                                      ? "move"
                                      : "auto",
                                  borderStyle:
                                    elem.HolidayType === "Planned" ||
                                    elem.HolidayType === "partialinput" ||
                                    elem.HolidayType === "fullinput" ||
                                    elem.HolidayType ===
                                      "Smvnotfound" ||
                                    elem.HolidayType ===
                                      "smvnotmatched" ||
                                    elem.HolidayType ===
                                      "PlannedRightProduction" ||
                                    elem.HolidayType ===
                                      "ShipdateOverFlowOverProduction" ||
                                    elem.HolidayType ===
                                      "ShipdateOverFlowLowProduction" ||
                                    elem.HolidayType ===
                                      "ShipdateOverFlowRightProduction" ||
                                    elem.HolidayType ===
                                      "PcddateOverFlowOverProduction" ||
                                    elem.HolidayType ===
                                      "PcddateOverFlowLowProduction" ||
                                    elem.HolidayType ===
                                      "PcddateOverFlowRightProduction"
                                      ? "none"
                                      : "solid",
                                  zIndex:
                                    elem.HolidayType === "Planned" ||
                                    elem.HolidayType === "Others"
                                      ? ""
                                      : "+10",
                                  width: "10px",
                                }}
                              >
                                {elem.Title !== "" ? (
                                  // {elem.Planner===globalValue.userid &&
                                  //   <h2>
                                  //     You have {unreadMessages.length} unread messages.
                                  //   </h2>
                                  // }
                                  <span
                                    draggable="true"
                                    style={{ position: "relative" }}
                                    // onDragStart={drag}
                                    id={elem.PlanId + "/" + elem.JobId}
                                  >
                                    <a className="snapchat">
                                      <span
                                        className="spanjob"
                                        style={{
                                          color:
                                            elem.IsReadyForCutting === "1" ||
                                            elem.IsReadyForCutting === "1"
                                              ? "blue"
                                              : "Black",
                                        }}
                                        onMouseOver={(e) => {
                                          instance
                                            .post(
                                              `PlanningDashboard/GetJobStyleImage/${encodeURIComponent(
                                                elem.JobId
                                              )}`
                                            )
                                            .then((res) => {
                                              var result = res.data.res;
                                              // console.log(
                                              //   "Style Image Data",
                                              //   result,
                                              //   elem.JobId
                                              // );
                                            });
                                        }}
                                        title={elem.Tooltrip}
                                        onClick={(e) =>
                                          handleClicks(
                                            e,
                                            elem.JobId,
                                            elem.PlanId,
                                            element.LineId,
                                            elem.Planner,
                                            element.LineName
                                          )
                                        }
                                      >
                                        {elem.Title}
                                      </span>
                                      {/* <img
                                        className="Image"
                                        src={
                                          styleImageData &&
                                          styleImageData.length > 0
                                            ? ImageBaseURL +
                                              styleImageData[0].FrontImageSrc
                                            : defaultImageSrc
                                        }
                                      /> */}
                                    </a>
                                  </span>
                                ) : null}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </form>
          {/* <span draggable="true" onDragStart={drag} id="12065">
            <span>NW780BL/BLACK</span>
          </span>
          <br />
          <span draggable="true" onDragStart={drag} id="12066">
            <span>NW780BL/White</span>
          </span> */}
          <span>
            <br></br>
          </span>
          <div className="form-row" style={{ marginTop: "-18px" }}>
            <div className="form-group col-md-6">
              {boardDetails && boardDetails.length > 0 && (
                <div>
                  <div style={{ border: "1px solid black" }}>
                    <span>
                      <h3 className="jobDetails">Requisition Details</h3>
                    </span>
                  </div>
                  <div className=" form-row  col-md-12">
                    <div className="form-group col-md-6">
                      <textarea
                        readonly="true"
                        id="txt2"
                        style={{
                          resize: "none",
                          width: "300px",
                          height: "180px",
                          fontSize: "15px",
                        }}
                      ></textarea>
                    </div>
                    <div className="form-group col-md-6">
                      <table
                        className="table table-bordered mytable1"
                        style={{ background: "white" }}
                      >
                        <thead
                          style={{
                            position: "sticky",
                            top: 0,
                            // borderTop: "1px solid #911191",
                            background: "rgb(25 153 25)",
                            verticalAlign: "middle",
                            textAlign: "center",
                            fontSize: "10px",
                            color: "white",
                          }}
                        >
                          <tr
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "10px",
                            }}
                          >
                            <th
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                fontSize: "13px",
                                fontWeight: "700",
                              }}
                            >
                              GMT. R3/Color/ Model Code
                            </th>

                            <th
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                fontSize: "13px",
                                fontWeight: "700",
                              }}
                            >
                              GMT. Color
                            </th>
                            <th
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                fontSize: "13px",
                                fontWeight: "700",
                              }}
                            >
                              GMT. Size
                            </th>
                            <th
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                fontSize: "13px",
                                fontWeight: "700",
                              }}
                            >
                              Qty (Pcs)
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {boardDetails[0].Sizedetails.length > 0 ? (
                            boardDetails[0].Sizedetails.map((dt, index) => (
                              <tr data-index={index} key={index}>
                                <td
                                  style={{
                                    verticalAlign: "middle",
                                    textAlign: "center",
                                    fontSize: "12px",
                                    fontWeight: "700",
                                  }}
                                >
                                  {dt.Model}
                                </td>
                                <td
                                  style={{
                                    verticalAlign: "middle",
                                    textAlign: "center",
                                    fontSize: "12px",
                                    fontWeight: "700",
                                  }}
                                >
                                  {dt.ColorName}
                                </td>
                                <td
                                  style={{
                                    verticalAlign: "middle",
                                    textAlign: "center",
                                    fontSize: "12px",
                                    fontWeight: "700",
                                  }}
                                >
                                  {dt.SizeName}
                                </td>
                                <td
                                  style={{
                                    verticalAlign: "middle",
                                    textAlign: "right",
                                    fontSize: "12px",
                                    fontWeight: "700",
                                  }}
                                >
                                  {dt.Qty}
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              {" "}
                              <td colSpan="6">
                                <div
                                  style={{
                                    textAlign: "center",
                                    fontSize: "13px",
                                  }}
                                >
                                  <span style={{ color: "red" }}>
                                    No Data Found
                                  </span>
                                </div>{" "}
                              </td>
                            </tr>
                          )}
                        </tbody>
                        <tfoot>
                          <td
                            colSpan={3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            Total:
                          </td>
                          <td
                            style={{
                              verticalAlign: "middle",
                              textAlign: "right",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            {boardDetails[0].Sizedetails.reduce(
                              (a, v) => (a = a + v.Qty),
                              0
                            )}
                          </td>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                  <div style={{ border: "1px solid black" }}>
                    <span>
                      <h3 className="jobDetails">Manpower Details</h3>
                    </span>
                  </div>
                  <div className=" form-row  col-md-12">
                    <table
                      className="table table-bordered mytable1"
                      style={{ background: "white" }}
                    >
                      <thead
                        style={{
                          position: "sticky",
                          top: 0,
                          // borderTop: "1px solid #911191",
                          background: "rgb(25 153 25)",
                          verticalAlign: "middle",
                          textAlign: "center",
                          fontSize: "10px",
                          color: "white",
                        }}
                      >
                        <tr
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                            fontSize: "10px",
                          }}
                        >
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Employee ID
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Employee Name
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Start Date
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Start Hour
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            End Date
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            End Hour
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Release Status
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {boardDetails[0].EmployeeDetails.length > 0 ? (
                          boardDetails[0].EmployeeDetails.map((ed, index) => (
                            <tr data-index={index} key={index}>
                              <td
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {ed.EmployeeID}
                              </td>
                              <td
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {ed.EmployeeName}
                              </td>
                              <td
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {ed.StartDate}
                              </td>
                              <td
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "right",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {ed.StartHour}
                              </td>
                              <td
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {ed.EndDate}
                              </td>
                              <td
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "right",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {ed.EndHour}
                              </td>
                              <td
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "right",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {ed.ReleasedStatus}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            {" "}
                            <td colSpan="6">
                              <div
                                style={{
                                  textAlign: "center",
                                  fontSize: "13px",
                                }}
                              >
                                <span style={{ color: "red" }}>
                                  No Data Found
                                </span>
                              </div>{" "}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div style={{ border: "1px solid black" }}>
                    <span>
                      <h3 className="jobDetails">Plan Details</h3>
                    </span>
                  </div>

                  <div
                    className=" form-row  col-md-12"
                    style={{ height: "400px", overflow: "auto" }}
                  >
                    <table
                      className="table table-bordered mytable1"
                      style={{ background: "white" }}
                    >
                      <thead
                        style={{
                          position: "sticky",
                          top: 0,
                          // borderTop: "1px solid #911191",
                          background: "rgb(25 153 25)",
                          verticalAlign: "middle",
                          textAlign: "center",
                          fontSize: "10px",
                          color: "white",
                        }}
                      >
                        <tr
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                            fontSize: "10px",
                          }}
                        >
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            PlanDate
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                            boardDetails
                          >
                            HourNo
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            No of Man Work in this Hour
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {boardDetails[0].PlanDetails.length > 0 ? (
                          boardDetails[0].PlanDetails.map((ed, index) => (
                            <tr data-index={index} key={index}>
                              <td
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {ed.PlanDate}
                              </td>
                              <td
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {ed.HourNo}
                              </td>
                              <td
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {ed.NoOfWorker}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            {" "}
                            <td colSpan="6">
                              <div
                                style={{
                                  textAlign: "center",
                                  fontSize: "13px",
                                }}
                              >
                                <span style={{ color: "red" }}>
                                  No Data Found
                                </span>
                              </div>{" "}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <LoaderBar />
      )}

      {loaderShow ? <LoaderBar /> : ""}
    </>
  );
}
export default SmpPlanningBoardView;
