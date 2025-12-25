import React, { useState, useEffect, useContext, useRef } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import ImageBaseURL from "src/axios/ImageUrl";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import TabPanel from "src/reusable/TabPanel";
import Chart from "react-google-charts";
import { green } from "@material-ui/core/colors";
import { colors } from "@material-ui/core";
import { last } from "lodash";
import axios from "axios";

require("../SmpPlanningBoard/PlanningBoard.css");

function PlanningDashboard() {
  const cellRefs = useRef([]);
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const defaultImageSrc = "/img/Blank.jpg";
  const classes = useStyles();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const [imageCheck, setImageCheck] = useState(true);
  const [prevStartDate, setPrevStartDate] = useState("");
  const [currStartDate, setCurrStartDate] = useState("");
  const [prevLineId, setPrevLineId] = useState();
  const [prevJobId, setPrevJobId] = useState();

  const [sizeBlinkCount, setSizeBlinkCount] = useState(0);
  const [reqHeaderData, setReqHeaderData] = useState({});

  const [showJobSplitModal, setShowJobSplitModal] = useState(false);

  const [isShow, setTIsShow] = useState(false);
  const [loaderShow, setLoaderShow] = useState(false);
  const [fromdate, setFromDate] = useState();
  const [fromhour, setFromHour] = useState();
  const [transferLinefromhour, setTransferLineFromHour] = useState();

  const [tohour, setToHour] = useState();

  const [manpowerQty, setManpowerQty] = useState(null);
  const [releaseManPowerFromDate, setReleaseManPowerFromDate] = useState(null);
  const [transferLineFromDate, setTransferLineFromDate] = useState(null);

  const [releaseManPowerToDate, setReleaseManPowerToDate] = useState(null);
  const [releaseManPowerList, setReleaseManPowerList] = useState([]);

  const [syncFromDate, setSyncFromDate] = useState(null);
  const [syncToDate, setSyncToDate] = useState(null);

  const [addManPowerFromDate, setAddManPowerFromDate] = useState(null);

  const [todate, setToDate] = useState();
  const [styleImageData, setStyleImageData] = useState([]);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [boardDetails, setBoardDetails] = useState([]);
  const [styleTypeDetailData, setStyleTypeDetailData] = useState([]);
  const [totalReleasedMan, setTotalReleasedMan] = useState(0);
  // -------------Sample Employee
  const [releaseManList, setReleaseManList] = useState([]);

  //let releaseManList = [];
  // let releaseEmployeeList = [];
  // var totalReleasedMan = 0;

  const [sampleLineOption, setSampleLineOption] = useState([]);
  const [selectedSampleLine, setSelectedSampleLine] = useState({
    label: "",
    value: "",
  });

  const [selectedSampleLineTransfer, setSelectedSampleLineTransfer] = useState({
    label: "",
    value: "",
  });

  const [selectedUnit, setSelectedUnit] = useState({
    label: "",
    value: "",
  });

  // const [tansferGroupOption, setTansferGroupOption] = useState([{
  //   label: "AAA",
  //   value: "1",
  // },{
  //   label: "BBB",
  //   value: "2",
  // }]);
  const [tansferGroupOption, setTansferGroupOption] = useState([]);
  const [tansferGroup, setTansferGroup] = useState();

  const [sampleEmployeeList, setSampleEmployeeList] = useState([]);
  const [selectedSampleEmployee, setSelectedSampleEmployee] = useState({
    label: "",
    value: "",
  });
  let availableSampleEmployeeList = [];
  let jobsNewManpower = [];
  const [newManpowerList, setNewManpowerList] = useState([]);
  const [addManPowerModal, setAddManPowerModal] = useState(false);
  const [releaseManPowerModal, setReleaseManPowerModal] = useState(false);

  const [productionBoardData, setProductionBoardData] = useState([]);
  const [jobData, setJobData] = useState([]);
  const [editData, setEditData] = useState([]);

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

  const handleImage = (e) => {
    setImageCheck(e.target.checked);
    if (e.target.checked) {
      $(".Image").show();
    } else {
      $(".Image").hide();
    }
  };

  // ----------------------  Split by PO ---------------

  function myFunction(myInput, cell) {
    var input, filter, table, tr, td, i;
    input = document.getElementById(myInput);
    filter = input.value.toUpperCase();
    table = document.getElementById("SearchTable");
    tr = table.getElementsByTagName("tr");
    for (i = 0; i < tr.length; i++) {
      td = tr[i].getElementsByTagName("td")[cell];
      if (td) {
        if (td.innerHTML.toUpperCase().indexOf(filter) > -1) {
          tr[i].style.display = "";
        } else {
          tr[i].style.display = "none";
        }
      }
    }
  }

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

  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompany(res.data.res));
  };

  useEffect(() => {
    getDate();
    loadCompanyOptions();
    // loadCompany();
    // loadBuyer();
    // loadRequisition(0);
    loadSampleLineName(0);
    loadUnitName();
    loadFromdateTodate();
    // calbills();
    getOptionData();
    setImageCheck(true);
    setPlanner(globalValue.userid);
    GetUserDeletepermission();
    //  getSampleEmployee('Sample',1,'0','0','0');
    //console.log(globalValue.userid);
    setTimeout(function () {
      $("#Search").trigger("click");
    }, 500);
  }, []);

  const getDate = () => {
    let currentDateToFromDate = new Date();
    let currentDateToToDate = new Date();
    // Subtract one month to the current date
    currentDateToFromDate.setMonth(currentDateToFromDate.getMonth() - 1);
    // Add one month to the current date
    currentDateToToDate.setMonth(currentDateToToDate.getMonth() + 1);
    // Format the date if needed
    let formattedFromDate = currentDateToFromDate.toISOString().split("T")[0]; // YYYY-MM-DD format
    let formattedToDate = currentDateToToDate.toISOString().split("T")[0]; // YYYY-MM-DD format
    setSyncFromDate(formattedFromDate);
    setSyncToDate(formattedToDate);
  };

  const getSampleEmployee = (Section, jobid, fromdate, fromhour, search) => {
    //debugger;
    instance
      .post(
        `SamplePlanning/get_employeelist_not_inJob/${encodeURIComponent(
          Section
        )}/${encodeURIComponent(jobid)}/${encodeURIComponent(
          fromdate
        )}/${encodeURIComponent(fromhour)}/${encodeURIComponent(search)}`
      )
      .then((res) => {
        var result = res.data.res;
        availableSampleEmployeeList = result;
        setSampleEmployeeList(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleSelectChange = (row) => {
    debugger;

    var list = [];
    var totalQty = 0;
    releaseManList.forEach((element) => {
      //debugger;
      if (element.tableData.checked == true) {
        list.push(element);
        totalQty += 1;
      }
    });
    // releaseEmployeeList = list;
    setReleaseManPowerList(() => list);
    console.log(releaseManPowerList);
    setManpowerQty(parseInt(totalQty));
    setTotalReleasedMan(parseInt(totalQty));
    //totalReleasedMan = totalQty;

    console.log(releaseManPowerList);
    console.log(totalReleasedMan);
  };

  const handleCloseModal = (value) => {
    if (value === true) {
      setShowJobSplitModal(false);
    }
    setReqHeaderData({});
    setStyleTypeDetailData({});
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

  var addEmployeeColumns = [
    {
      title: "Employee Info",
      field: "employeeInfo",
    },
  ];

  const addManpowerToJob = () => {
    //debugger;
    if (selectedSampleEmployee.value) {
      const found = newManpowerList.some(
        (el) => el.employeeid == selectedSampleEmployee.value
      );
      if (!found) {
        setNewManpowerList([
          ...newManpowerList,
          {
            id: 0,
            employeeid: selectedSampleEmployee.value,
            employeeInfo: selectedSampleEmployee.label,
          },
        ]);
        setSelectedSampleEmployee({ label: "", value: 0 });

        setManpowerQty(parseInt(newManpowerList.length));
        fdata.P_Man_Power = parseInt(newManpowerList.length + 1);
      } else {
        toast.error("Same Employee  already added");
      }
    } else {
      toast.error("Please select an Employee");
    }
  };

  const GetByID = async () => {
    debugger;
    return instance
      .post(
        `sample/get_sampleReq_view_by_masterid/${encodeURIComponent(
          sampleReqId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        loadRequisitionDetails();
        setReqHeaderData(result[0]);
      });
  };

  const getlineGroupID = async (lineid, groupName) => {
    debugger;
    return instance
      .post(
        `SamplePlanning/GetGroupByLineId/${encodeURIComponent(
          lineid
        )}/${encodeURIComponent(groupName)}`
      )
      .then((res) => {
        var result = res.data.res;

        return result[0].value;
      });
  };

  const loadRequisitionDetails = () => {
    return instance
      .post(
        `sample/get_requisitiondetails_view_by_styleid/${encodeURIComponent(
          sampleReqId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setStyleTypeDetailData(result);
        } else {
          toast.error("Size Dtails Not Found");
        }
      });
  };

  var sizeColumnsForPant = [
    {
      title: "Model",
      field: "model",
      width: 150,
    },
    {
      title: "Color",
      field: "color",
      width: 150,
    },
    {
      title: "Size",
      field: "size",
      width: 150,
    },
    {
      title: "Inseam",
      field: "inseam",
      width: 150,
    },

    {
      title: "Outseam",
      field: "outseam",
      width: 150,
    },

    {
      title: "UOM",
      field: "uom",
      width: 150,
    },
    {
      title: "Qty",
      field: "qty",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 150,
    },
  ];

  var sizeColumns = [
    {
      title: "Model",
      field: "model",
      //  width: 150,
    },
    {
      title: "Color",
      field: "color",
      // width: 150,
    },
    {
      title: "Size",
      field: "size",
      //  width: 150,
    },
    {
      title: "Qty",
      field: "qty",
      //width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      //  width: 150,
    },
  ];

  var additionalInfoDetailsColumns = [
    {
      title: "Additional Info Name",
      field: "additionalInfoName",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Art Work",
      width: "100px",
      field: "artworkurl",
      render: (props, olddata) => {
        return (
          <div className="form-row">
            <div className="form-group col-md-12">
              <div
                className={`form-row pull-left ${
                  props.isartwork == 1 &&
                  props.artworkurl == "" &&
                  props.followastechpack == 0
                    ? "blink"
                    : ""
                }`}
              >
                {props.isartwork == 1 &&
                props.artworkurl == "" &&
                props.followastechpack == 0 ? (
                  "No Artwork"
                ) : (
                  <a
                    href={
                      // props.artworkurl
                      props.artworkurl
                        ? ImageBaseURL + "SampleImages/" + props.artworkurl
                        : props.artworkurl
                    }
                    download="Example-PDF-document"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={
                        // props.artworkurl
                        props.artworkurl
                          ? ImageBaseURL + "SampleImages/" + props.artworkurl
                          : props.artworkurl
                      }
                      alt={props.artworkurl}
                    />
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      title: "Density",
      field: "isdensity",
      width: "100px",
      render: (props, olddata) => {
        return (
          <div className="form-row">
            <div className="form-group col-md-12">
              <div
                className={`form-row pull-left ${
                  props.isdensity == 1 &&
                  props.densityurl == "" &&
                  props.followastechpack == 0
                    ? "blink"
                    : ""
                }`}
              >
                {props.isdensity == 1 &&
                props.densityurl == "" &&
                props.followastechpack == 0 ? (
                  "No Artwork"
                ) : (
                  <a
                    href={ImageBaseURL + "SampleImages/" + props.densityurl}
                    download="Example-PDF-document"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={props.densityurl} alt={props.densityurl} />
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      title: "Wash Recipe",
      field: "iswashrecipe",
      width: "100px",
      render: (props, olddata) => {
        return (
          <div className="form-row">
            <div className="form-group col-md-12">
              <div
                className={`form-row pull-left ${
                  props.iswashrecipe == 1 &&
                  props.washrecipeurl == "" &&
                  props.followastechpack == 0
                    ? "blink"
                    : ""
                }`}
              >
                {props.iswashrecipe == 1 &&
                props.washrecipeurl == "" &&
                props.followastechpack == 0 ? (
                  "No Wash Recipe"
                ) : (
                  <a
                    href={ImageBaseURL + "SampleImages/" + props.washrecipeurl}
                    download="Example-PDF-document"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={props.washrecipeurl} alt={props.washrecipeurl} />
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      title: "Datasheet",
      field: "isdatasheet",
      width: "100px",
      render: (props, olddata) => {
        return (
          <div className="form-row">
            <div className="form-group col-md-12">
              <div
                className={`form-row pull-left ${
                  props.isdatasheet == 1 &&
                  props.datasheeturl == "" &&
                  props.followastechpack == 0
                    ? "blink"
                    : ""
                }`}
              >
                {props.isdatasheet == 1 &&
                props.datasheeturl == "" &&
                props.followastechpack == 0 ? (
                  "No Datasheet"
                ) : (
                  <a
                    href={ImageBaseURL + "SampleImages/" + props.datasheeturl}
                    download="Example-PDF-document"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={props.datasheeturl} alt={props.datasheeturl} />
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      title: "Follow Techpack",
      field: "followastechpack",
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="checkbox"
            id="followastechpack"
            style={{ height: "28px", width: "20px" }}
            checked={props.followastechpack === 1 ? "checked" : ""}
          />
        );
      },
    },
  ];

  var addToListColumns = [
    {
      title: "Style Type",
      field: "styletype",
      width: "100px",
      paddingLeft: "5px",
    },
    {
      title: "Gmt Type",
      field: "gmttype",
      width: "100px",
      paddingLeft: "5px",
    },
    {
      title: "Gmt. Sub Type",
      field: "gmtsubtype",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "SMV",
      field: "factoryforcastsmv",
      width: "100px",
      paddingLeft: "5px",
    },
    {
      title: "Style Size Details",
      field: "operationlist",
      // width: "500px",
      paddingRight: "5px",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={
                  rowData.gmttype == "Pant" ? sizeColumnsForPant : sizeColumns
                }
                data={rowData.sizeDetailsData}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  headerStyle: {
                    padding: "10px",
                    position: "sticky",

                    top: "0",
                    // backgroundColor: "black",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                }}
              />
            </Grid>
          </Grid>
        );
      },
    },
  ];

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...newManpowerList];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setNewManpowerList([...dataDelete]);
    setManpowerQty(parseInt(newManpowerList.length));
    fdata.P_Man_Power = parseInt(newManpowerList.length + 1);

    resolve();
  };

  const GetUserDeletepermission = async () => {
    //debugger;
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
        GetJobData(res.data.res[0].value);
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
      // setFromDate("2024-10-01");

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

  const [sampleReqId, setSampleReqId] = useState(null);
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
    RequisitionId,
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
    setSampleReqId(RequisitionId);

    $("#contextmenu")
      .css({
        top: eY + "px",
        left: eX + "px",
      })
      .show();
  };

  const [showResuffle, setShowResuffle] = useState(0);
  const [singleClickTimer, setSingleClickTimer] = useState("");
  const [clickCount, setClickCount] = useState(0);

  // const handleClicks = (e, JobId, PlanId, LineId,planners) => {
  const handleClicks = (
    e,
    RequisitionId,
    JobId,
    PlanId,
    LineId,
    planners,
    LineName,
    index
  ) => {
    const tdStyle = document.getElementById(index)?.style;
    // Example: do something with it

    var status = getStatusFromBackground(tdStyle.backgroundImage);

    if (status === "smvnotmatched") {
      setShowResuffle(1);
    } else {
      setShowResuffle(0);
    }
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
        RequisitionId,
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
    debugger;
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
  const getStatusFromBackground = (backgroundStyle) => {
    if (!backgroundStyle) return "Unknown";

    // Normalize string for easier matching
    const bg = backgroundStyle.toLowerCase().replace(/\s+/g, "");

    if (bg.includes("rgb(230,57,70)") && bg.includes("rgb(255,107,107)")) {
      return "Smvnotfound";
    }

    if (bg.includes("rgb(101,190,237)") && bg.includes("rgb(110,205,201)")) {
      return "Planned";
    }

    if (bg.includes("rgb(19,69,207)") && bg.includes("rgb(84,122,224)")) {
      return "smvnotmatched";
    }

    if (bg.includes("yellow")) {
      return "Weekend";
    }

    if (bg.includes("red") && !bg.includes("rgb(230")) {
      return "Others";
    }

    if (bg.includes("#ebedef") || bg.includes("rgb(235,237,239)")) {
      return "Default";
    }

    return "Unknown";
  };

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
                    if (result === "Not Possible") {
                      toast.error(
                        "Not possible to return. Already assigned TNA"
                      );
                    } else {
                      SendDataToHo(result.split("/")[0]);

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
                                parseInt(calenderData.PlanId) ===
                                parseInt(PlanId)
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

                      GetJobData(selectedSampleLine.value);
                    }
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

  const [fdata, setFdata] = useState({});

  const releaseManPower = async () => {
    debugger;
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
        if (result) {
          setReleaseManList(result);
          setReleaseManPowerList(() => result);
          var left = $("div.fixTableHead").scrollLeft();
          var top = $("div.fixTableHead").scrollTop();
          $("#contextmenu").hide();
        }
        // releaseManList = result;
      });

    if (releaseManList.length > 0) {
      // var fdata = {

      //   p_TR: "R_MP",
      //   p_Line_ID: selectedSampleLine.value,
      //   p_Line_Group_ID: callLineId,
      //   p_START_DATE: null,
      //   p_START_Hour: null,
      //   p_Job_Id: callJobId,
      //   P_Plan_Id: callPlanId,
      //   P_Man_Power: totalReleasedMan,
      //   ...globalValue,
      // };

      setFdata({
        p_TR: "R_MP",
        p_Line_ID: selectedSampleLine.value,
        p_Line_Group_ID: callLineId,
        p_START_DATE: null,
        p_START_Hour: null,
        p_Job_Id: callJobId,
        P_Plan_Id: callPlanId,
        P_Man_Power: totalReleasedMan,
        ...globalValue,
      });

      // confirmAlert({
      //   customUI: ({ onClose }) => {
      //     return (
      //       <div className="alert alert-success">
      //         <div className="header">
      //           {" "}
      //           <h1>Release Manpower</h1>
      //         </div>

      //         <div className="form-row pt-2">
      //           <div className="form-group col-md-4">
      //             <div className="row">
      //               <div className="col-lg-5 text-right">
      //                 <label className="control-label required">
      //                   From Date:{" "}
      //                 </label>
      //               </div>
      //               <div className="col-lg-7">
      //                 <input
      //                   type="date"
      //                   style={inputStyle}
      //                   name="releaseManPowerFromDate"
      //                   id="releaseManPowerFromDate"
      //                   defaultValue={releaseManPowerFromDate}
      //                   // value={fromdate}
      //                   onChange={(e) => {
      //                     setReleaseManPowerFromDate(e.target.value);
      //                     fdata.p_START_DATE = e.target.value;
      //                   }}
      //                   ref={register}
      //                 />
      //               </div>
      //             </div>
      //           </div>

      //           <div className="form-group col-md-4 pb-0">
      //             <div className="row p-0">
      //               <div className="col-md-5 text-right pb-0">
      //                 <label className="control-label required">
      //                   From Hour:
      //                 </label>
      //               </div>
      //               <div className="col-md-7 pb-0">
      //                 <input
      //                   // readOnly
      //                   min={0}
      //                   type="number"
      //                   style={inputStyle}
      //                   name="fromhour"
      //                   defaultValue={fromhour}
      //                   onChange={(e) => {
      //                     setFromHour(parseInt(e.target.value));
      //                     fdata.p_START_Hour = e.target.value;
      //                   }}
      //                 />
      //               </div>
      //             </div>
      //           </div>
      //           <div className="form-group col-md-4 pb-0">
      //             <div className="row p-0">
      //               <div className="col-md-5 text-right pb-0">
      //                 <label className="control-label">Manpower:</label>
      //               </div>
      //               <div className="col-md-4 pb-0">
      //                 <input
      //                   readOnly

      //                   type="text"
      //                   style={inputStyle}
      //                   name="manpowerQty"
      //                    defaultValue={totalReleasedMan}
      //                   value={totalReleasedMan}
      //                   ref={register({ required: true })}

      //                 />

      //               </div>
      //             </div>
      //           </div>
      //         </div>

      //         <h1>
      //           Sample Man List {totalReleasedMan}-{manpowerQty}
      //         </h1>

      //         {releaseManList.length > 0 ? (
      //           <div>
      //             <Grid container spacing={1}>
      //               <Grid item xs={12}>
      //                 <MaterialTable
      //                   onSelectionChange={handleSelectChange}

      //                   // onSelectionChange={()=>{setManpowerQty(()=>1)}}
      //                   icons={tableIcons}
      //                   columns={sampleManDataColumns}
      //                   data={releaseManList}
      //                   options={{
      //                     filtering: false,
      //                     selection: true,
      //                     search: false,
      //                     toolbar: false,
      //                     paging: false,
      //                     headerStyle: {
      //                       position: "sticky",
      //                       top: "0",
      //                       backgroundColor: "#3c8dbc",
      //                       color: "#fff",
      //                       height: 10,

      //                       fontSize: "12px",
      //                       textAlign: "center",
      //                     },
      //                     cellStyle: {
      //                       position: "sticky",
      //                       color: "#000000",
      //                       height: 25,
      //                       textAlign: "center",
      //                       fontWeight: "boalder",
      //                     },
      //                     rowStyle: {
      //                       height: 25,
      //                       padding: 2,
      //                     },

      //                     width: "600px",
      //                     maxBodyHeight: "600px",
      //                     overflowY: "inherit",
      //                     overflowX: "inherit",
      //                     actionsColumnIndex: -1,
      //                     addRowPosition: "first",
      //                   }}
      //                 // editable={{
      //                 //   onRowDelete: (deleteData) =>
      //                 //     new Promise((resolve, reject) => {
      //                 //       setTimeout(() => {
      //                 //         handleRowDelete(deleteData, resolve, "sampleman");
      //                 //         resolve();
      //                 //       }, 700);
      //                 //     }),
      //                 // }}
      //                 />
      //               </Grid>
      //             </Grid>
      //           </div>
      //         ) : (
      //           ""
      //         )}

      //         <div className="d-flex justify-content-between">
      //           <button
      //             className="btn btn-danger"
      //             onClick={() => {
      //               onClose();
      //               setFromHour();
      //               setReleaseManPowerFromDate();
      //               setManpowerQty();
      //             }}
      //           >
      //             No
      //           </button>{" "}
      //           <button
      //             className="btn btn-success"
      //             onClick={() => {

      //               fdata.P_Man_Power = totalReleasedMan;
      //               if (
      //                 fdata.P_Man_Power &&
      //                 fdata.p_START_DATE &&
      //                 fdata.p_START_Hour
      //               ) {
      //                 instance
      //                   .post(
      //                     "SamplePlanning/CreatePlan",
      //                     JSON.stringify(fdata)
      //                   )
      //                   .then((res) => {
      //                     var result = res.data.res;
      //                     if (result) {
      //                       var result = res.data.res;
      //                       if (result) {

      //                         var masterData = {};
      //                         masterData.id = callJobId ? callJobId : 0;
      //                         masterData.fromdate = fdata.p_START_DATE;
      //                         masterData.fromhour = parseInt(
      //                           fdata.p_START_Hour
      //                         );
      //                         masterData.todate = "0";
      //                         masterData.tohour = parseInt(0);

      //                         masterData.detailsData = releaseEmployeeList;

      //                         const master = { ...masterData, ...globalValue };
      //                         instance
      //                           .post(
      //                             "SamplePlanning/ReleaseJobEmployee",
      //                             JSON.stringify(master)
      //                           )
      //                           .then((res) => { })
      //                           .catch((error) => console.log(error));
      //                       }

      //                       var PlanId = result.split("/")[0];
      //                       var JobId = result.split("/")[1];
      //                       var StartDate = result.split("/")[2];
      //                       var EndDate = result.split("/")[3];
      //                       var Duration = result.split("/")[4];
      //                       var LineId = result.split("/")[5];
      //                       var Title = result.split("/")[6];
      //                       var StartHour = result.split("/")[7];
      //                       var EndHour = result.split("/")[8];
      //                       var Planner = result.split("/")[9];
      //                       var lineGroupId = result
      //                         .split("/")[10]
      //                         .split("----")[0];
      //                       var tooltrip = result
      //                         .split("/")[10]
      //                         .split("----")[1]
      //                         .replaceAll("++++", "/");
      //                       if (result) {
      //                         productionBoardData.forEach((linedata) => {
      //                           if (
      //                             parseInt(linedata.LineId) ===
      //                             parseInt(lineGroupId)
      //                           ) {
      //                             linedata.CalenderList.forEach(
      //                               (calenderData) => {
      //                                 if (
      //                                   parseInt(calenderData.PlanId) ===
      //                                   parseInt(PlanId)
      //                                 ) {
      //                                   calenderData.Planner = "";
      //                                   calenderData.Title = "";
      //                                   calenderData.Tooltrip = "";
      //                                   calenderData.PlanId = 0;
      //                                   calenderData.JobId = 0;
      //                                   calenderData.HolidayType =
      //                                     calenderData.Status;
      //                                 }
      //                               }
      //                             );
      //                           }
      //                         });
      //                       }
      //                       productionBoardData.forEach((linedata) => {
      //                         if (linedata.LineId === parseInt(lineGroupId)) {
      //                           linedata.CalenderList.forEach(
      //                             (calenderData) => {
      //                               if (
      //                                 new Date(calenderData.Date) >=
      //                                 new Date(StartDate) &&
      //                                 new Date(calenderData.Date) <=
      //                                 new Date(EndDate)
      //                               ) {
      //                                 if (
      //                                   calenderData.Date === StartDate &&
      //                                   calenderData.workingHour >=
      //                                   parseInt(StartHour) &&
      //                                   StartDate != EndDate
      //                                 ) {
      //                                   if (
      //                                     calenderData.Date === StartDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(StartHour)
      //                                   ) {
      //                                     calenderData.Tooltrip = tooltrip;
      //                                     calenderData.Planner = planner;
      //                                     calenderData.Title = Title;
      //                                   }

      //                                   if (
      //                                     calenderData.HolidayType === "Weekend"
      //                                   ) {
      //                                     calenderData.HolidayType = "Weekend";
      //                                   } else if (
      //                                     calenderData.HolidayType === "Others"
      //                                   ) {
      //                                     calenderData.HolidayType = "Others";
      //                                   } else {
      //                                     calenderData.HolidayType = "Planned";
      //                                   }

      //                                   calenderData.PlanId = PlanId;
      //                                   calenderData.JobId = JobId;
      //                                   if (
      //                                     calenderData.Date === StartDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(StartHour)
      //                                   ) {
      //                                     calenderData.PlanStatus = "StartDate";
      //                                   } else if (
      //                                     calenderData.Date === EndDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(EndHour)
      //                                   ) {
      //                                     calenderData.PlanStatus = "EndDate";
      //                                   } else {
      //                                     calenderData.PlanStatus = "Others";
      //                                   }
      //                                 }
      //                                 if (
      //                                   calenderData.Date > StartDate &&
      //                                   calenderData.Date < EndDate &&
      //                                   StartDate != EndDate
      //                                 ) {
      //                                   if (
      //                                     calenderData.Date === StartDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(StartHour)
      //                                   ) {
      //                                     calenderData.Tooltrip = tooltrip;
      //                                     calenderData.Planner = planner;
      //                                     calenderData.Title = Title;
      //                                   }

      //                                   if (
      //                                     calenderData.HolidayType === "Weekend"
      //                                   ) {
      //                                     calenderData.HolidayType = "Weekend";
      //                                   } else if (
      //                                     calenderData.HolidayType === "Others"
      //                                   ) {
      //                                     calenderData.HolidayType = "Others";
      //                                   } else {
      //                                     calenderData.HolidayType = "Planned";
      //                                   }

      //                                   calenderData.PlanId = PlanId;
      //                                   calenderData.JobId = JobId;
      //                                   if (
      //                                     calenderData.Date === StartDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(StartHour)
      //                                   ) {
      //                                     calenderData.PlanStatus = "StartDate";
      //                                   } else if (
      //                                     calenderData.Date === EndDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(EndHour)
      //                                   ) {
      //                                     calenderData.PlanStatus = "EndDate";
      //                                   } else {
      //                                     calenderData.PlanStatus = "Others";
      //                                   }
      //                                 }
      //                                 if (
      //                                   calenderData.Date === EndDate &&
      //                                   calenderData.workingHour <=
      //                                   parseInt(EndHour) &&
      //                                   StartDate != EndDate
      //                                 ) {
      //                                   if (
      //                                     calenderData.Date === StartDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(StartHour)
      //                                   ) {
      //                                     calenderData.Tooltrip = tooltrip;
      //                                     calenderData.Planner = planner;
      //                                     calenderData.Title = Title;
      //                                   }

      //                                   if (
      //                                     calenderData.HolidayType === "Weekend"
      //                                   ) {
      //                                     calenderData.HolidayType = "Weekend";
      //                                   } else if (
      //                                     calenderData.HolidayType === "Others"
      //                                   ) {
      //                                     calenderData.HolidayType = "Others";
      //                                   } else {
      //                                     calenderData.HolidayType = "Planned";
      //                                   }

      //                                   calenderData.PlanId = PlanId;
      //                                   calenderData.JobId = JobId;
      //                                   if (
      //                                     calenderData.Date === StartDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(StartHour)
      //                                   ) {
      //                                     calenderData.PlanStatus = "StartDate";
      //                                   } else if (
      //                                     calenderData.Date === EndDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(EndHour)
      //                                   ) {
      //                                     calenderData.PlanStatus = "EndDate";
      //                                   } else {
      //                                     calenderData.PlanStatus = "Others";
      //                                   }
      //                                 }
      //                                 if (
      //                                   calenderData.Date === StartDate &&
      //                                   calenderData.workingHour >=
      //                                   parseInt(StartHour) &&
      //                                   calenderData.workingHour <=
      //                                   parseInt(EndHour) &&
      //                                   StartDate === EndDate
      //                                 ) {
      //                                   if (
      //                                     calenderData.Date === StartDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(StartHour)
      //                                   ) {
      //                                     calenderData.Tooltrip = tooltrip;
      //                                     calenderData.Planner = planner;
      //                                     calenderData.Title = Title;
      //                                   }

      //                                   if (
      //                                     calenderData.HolidayType === "Weekend"
      //                                   ) {
      //                                     calenderData.HolidayType = "Weekend";
      //                                   } else if (
      //                                     calenderData.HolidayType === "Others"
      //                                   ) {
      //                                     calenderData.HolidayType = "Others";
      //                                   } else {
      //                                     calenderData.HolidayType = "Planned";
      //                                   }

      //                                   calenderData.PlanId = PlanId;
      //                                   calenderData.JobId = JobId;
      //                                   if (
      //                                     calenderData.Date === StartDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(StartHour)
      //                                   ) {
      //                                     calenderData.PlanStatus = "StartDate";
      //                                   } else if (
      //                                     calenderData.Date === EndDate &&
      //                                     calenderData.workingHour ===
      //                                     parseInt(EndHour)
      //                                   ) {
      //                                     calenderData.PlanStatus = "EndDate";
      //                                   } else {
      //                                     calenderData.PlanStatus = "Others";
      //                                   }
      //                                 }
      //                               }
      //                             }
      //                           );
      //                         }
      //                       });

      //                       toast.success("Successfully Released Manpower..");
      //                     } else {
      //                       toast.error("Something error..");
      //                     }
      //                   })
      //                   .catch((error) => console.log(error))
      //                   .finally(() => {

      //                     onClose();
      //                     setFromHour();
      //                     setReleaseManPowerFromDate();
      //                     setManpowerQty();
      //                   });
      //               } else {
      //                 toast.error("Please enter all required fields...");
      //               }
      //             }}
      //           >
      //             Yes, Release Manpower!
      //           </button>
      //         </div>
      //       </div>
      //     );
      //   },
      // });
    }
  };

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
                        setAddManPowerFromDate();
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

  const handleLineTransfer = () => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    // console.log(CalLineId);

    $("#contextmenu").hide();

    var fdata = {
      p_TR: "N",
      p_Line_ID: null,
      p_Line_Group_ID: null,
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
              <h1>Line Transfer </h1>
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
                      name="AddManPowerFromDatetransfer"
                      id="AddManPowerFromDatetransfer"
                      defaultValue={transferLineFromDate}
                      // value={fromdate}
                      onChange={(e) => {
                        setTransferLineFromDate(e.target.value);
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
                      defaultValue={transferLinefromhour}
                      onChange={(e) => {
                        setTransferLineFromHour(parseInt(e.target.value));
                        fdata.p_START_Hour = e.target.value;
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-12 pb-0">
                <div className="row p-0">
                  <div className="col-lg-5 text-right">
                    <label className="control-label required">
                      Sample Line :
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="unitnameidfg"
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
                              (fdata.p_Line_ID = val.value),
                              setSelectedSampleLineTransfer({
                                label: val.label,
                                value: val.value,
                              })
                            );
                          }}
                          // value={{
                          //   label: selectedSampleLineTransfer.label,
                          //   value: selectedSampleLineTransfer.value,
                          // }}
                          defaultValue={{
                            label: selectedSampleLineTransfer.label,
                            value: selectedSampleLineTransfer.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-12 pb-0">
                <div className="row p-0">
                  <div className="col-lg-5 text-right">
                    <label className="control-label required">
                      Line Group:
                    </label>
                  </div>
                  <div className="col-md-7 pb-0">
                    <input
                      // readOnly
                      min={0}
                      type="number"
                      style={inputStyle}
                      name="fromhour"
                      defaultValue={tansferGroup}
                      onChange={(e) => {
                        setTansferGroup(parseInt(e.target.value));
                        fdata.p_Line_Group_ID = e.target.value;
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* <p>You want to return this record?</p> */}
            <div className="d-flex justify-content-between">
              <button
                className="btn btn-danger"
                onClick={() => {
                  onClose();
                  setTransferLineFromDate("");
                  setTransferLineFromHour("");
                  setSelectedSampleLineTransfer({
                    label: "",
                    value: "",
                  });
                  setTansferGroup("");
                }}
              >
                No
              </button>{" "}
              <button
                className="btn btn-success"
                onClick={() => {
                  //debugger;
                  if (
                    fdata.p_Line_ID &&
                    fdata.p_Line_Group_ID &&
                    fdata.p_START_DATE &&
                    fdata.p_START_Hour
                  ) {
                    instance
                      .post(
                        `SamplePlanning/GetGroupByLineId/${encodeURIComponent(
                          fdata.p_Line_ID
                        )}/${encodeURIComponent(fdata.p_Line_Group_ID)}`
                      )
                      .then((res) => {
                        var result = res.data.res;
                        if (result) {
                          fdata.p_Line_Group_ID = result[0].value;
                          instance
                            .post(
                              "SamplePlanning/CreatePlan",
                              JSON.stringify(fdata)
                            )
                            .then((res) => {
                              var result = res.data.res;

                              if (result === "Already Planned") {
                                toast.error("Already Planned this job....!!!");
                              } else if (result === "Already") {
                                toast.error("You Can Not Plan here.");
                              } else if (result === "MP_NOK") {
                                toast.error("ManPower Not available...!!!");
                              } else {
                                setTransferLineFromDate("");
                                setTransferLineFromHour("");
                                setSelectedSampleLineTransfer({
                                  label: "",
                                  value: "",
                                });
                                setTansferGroup("");
                                $("div.fixTableHead").scrollLeft(left);
                                $("div.fixTableHead").scrollTop(top);

                                toast.info("Successfully Planned");
                                GetJobData(selectedSampleLine.value);
                                setTimeout(function () {
                                  $("#Search").trigger("click");
                                }, 500);
                              }
                            })
                            .catch((error) => console.log(error))
                            .finally(() => {
                              onClose();
                              setTransferLineFromDate("");
                              setTransferLineFromHour("");
                              setSelectedSampleLineTransfer({
                                label: "",
                                value: "",
                              });
                              setTansferGroup("");
                            });
                        }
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
  const handleResuffleSMV = () => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    $("#contextmenu").hide();

    var fdata = {
      P_Plan_Id: callPlanId,
      ...globalValue,
    };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to resuffle SMV?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    "SamplePlanning/CreatePlanSMVUpdate",
                    JSON.stringify(fdata)
                  )
                  .then((res) => {
                    //var s = res.data.res;
                    // productionBoardFind()
                    var result = res.data.res;
                    if (result === "Already") {
                      toast.error(
                        "Already exists another job after this job...!!!"
                      );
                    } else {
                      setTimeout(function () {
                        $("#Search").trigger("click");
                      }, 500);
                    }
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

  const GetJobData = (value) => {
    instance
      .post(`SamplePlanning/get_linewise_jobs/${encodeURIComponent(value)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setJobData(() => result);
        // console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleSync = async (fDate, tDate, companyId) => {
    let IP =
      companyId == 1
        ? "192.168.15.20:91"
        : companyId == 2
        ? "192.168.1.31:91"
        : IP;

    setLoaderShow(true);
    if (companyId) {
      if (fDate == null || fDate == "" || tDate == null || tDate == "") {
        toast.error("Please select Date first...");
        return;
      }
      const DepartmentName = "Research & Development";
      const SectionName = "cad,sample";
      let url = `http://${IP}//api/anotherapps/postshifttimeforsnowtexerp`;
      debugger;
      await axios
        .post(url, {
          DepartmentName,
          SectionName,
          FromDate: fDate,
          ToDate: tDate,
        })
        .then(function (response) {
          // setSyncFromDate("");
          // setSyncToDate("");
          let result = response.data;
          result.map((data) => {
            data.id = 0;
            data.companyid = companyId;
            data.fromdate = fDate;
            data.todate = tDate;
            data.userid = globalValue.userid;
            data.adloginid = globalValue.adloginid;
          });
          debugger;
          console.log(result);
          // const rslt = [
          //   {
          //     WorkDate: "2023-12-17T00:00:00",
          //     ShiftInTime: "2023-12-17T08:00:00",
          //     LunchInTime: "2023-12-17T12:00:00",
          //     LunchOutTime: "2023-12-17T13:00:00",
          //     ShiftOutTime: "2023-12-17T17:00:00",
          //     id: 0,
          //     companyid: 1,
          //     fromdate: "2023-12-17",
          //     todate: "2023-12-19",
          //     userid: "240",
          //     adloginid: "0f17cfd5-a8ad-4be1-be60-1dd19062c6c8",
          //   },
          //   {
          //     WorkDate: "2023-12-18T00:00:00",
          //     ShiftInTime: "2023-12-18T08:00:00",
          //     LunchInTime: "2023-12-18T12:00:00",
          //     LunchOutTime: "2023-12-18T13:00:00",
          //     ShiftOutTime: "2023-12-18T17:00:00",
          //     id: 0,
          //     companyid: 1,
          //     fromdate: "2023-12-17",
          //     todate: "2023-12-19",
          //     userid: "240",
          //     adloginid: "0f17cfd5-a8ad-4be1-be60-1dd19062c6c8",
          //   },
          //   {
          //     WorkDate: "2023-12-19T00:00:00",
          //     ShiftInTime: "2023-12-19T08:00:00",
          //     LunchInTime: "2023-12-19T12:15:00",
          //     LunchOutTime: "2023-12-19T12:45:00",
          //     ShiftOutTime: "2023-12-19T16:30:00",
          //     id: 0,
          //     companyid: 1,
          //     fromdate: "2023-12-17",
          //     todate: "2023-12-19",
          //     userid: "240",
          //     adloginid: "0f17cfd5-a8ad-4be1-be60-1dd19062c6c8",
          //   },
          // ];

          instance
            .post("SamplePlanning/SyncDateAndHour", JSON.stringify(result))
            .then((res) => {
              setSelectedCompany({ label: "", value: "" });
              setLoaderShow(false);
              var result = res.data.res;
              if (result == "Updated") {
                toast.success("Success");
              }
              if (result == "Created") {
                toast.success("Success");
              }
              if (result == "Deleted") {
                toast.error("Deleted");
              }

              // setJobData(() => result);
            })
            .catch((error) => {
              setLoaderShow(false);
              console.log(error);
            });
        })
        .catch(function (error) {
          setLoaderShow(false);
          console.log(error);
        });
    } else {
      toast.error("Please select Company");
      setLoaderShow(false);
    }
  };

  const productionBoardFind = () => {
    setImageCheck(true);
    setBoardDetails([]);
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
            // console.log(res.data.res);
            GetJobData(selectedSampleLine.value);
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

  function drag(ev) {
    // $(".snapchat").hide();
    $(".Image").hide();
    ////debugger;

    // setdDagScrollState($("div.fixTableHead").scrollLeft())
    // setdDagScrollTopState($("div.fixTableHead").scrollTop())
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();
    ev.dataTransfer.setData("text", ev.target.id);

    var planId = ev.target.parentNode.id;
    if (planId === "") {
      setDragPlanner(null);

      var LineId = planId.split("/")[0];
      var LineDate = planId.split("/")[1];

      //changeJobNotify
      setPrevStartDate(LineDate);
      setPrevLineId(LineId);
      setPrevJobId(planId.split("/")[4]);

      setDragLinePlanId(planId.split("/")[3]);
      setDragLineJobId(planId.split("/")[4]);
      setDragLineId(LineId);
      setDragLineDate(LineDate);
      if (ev.target.parentNode.id) {
        document.getElementById(ev.target.parentNode.id).style.backgroundColor =
          "#ebedef";
        document.getElementById(ev.target.parentNode.id).style.overflow =
          "hidden";
      }
    } else {
      setDragPlanner(parseInt(planId.split("/")[5]));
      if (parseInt(planId.split("/")[5]) === parseInt(globalValue.userid)) {
        var LineId = planId.split("/")[0];
        var LineDate = planId.split("/")[1];

        //changeJobNotify
        setPrevStartDate(LineDate);
        setPrevLineId(LineId);
        setPrevJobId(planId.split("/")[4]);

        setDragLinePlanId(planId.split("/")[3]);
        setDragLineJobId(planId.split("/")[4]);
        setDragLineId(LineId);
        setDragLineDate(LineDate);
        if (ev.target.parentNode.id) {
          document.getElementById(
            ev.target.parentNode.id
          ).style.backgroundColor = "#ebedef";
          document.getElementById(ev.target.parentNode.id).style.overflow =
            "hidden";
        }
      } else {
        toast.warn("This job is created by others so you can not change it..");
        return;
      }
    }
  }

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
      return "-webkit-linear-gradient(black, rgb(19, 69, 207),rgb(84, 122, 224),rgb(251, 255, 211),  #d3edff, #d3edff,#d3edff,rgb(84, 122, 224), rgb(19, 69, 207), black)";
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

  const SendDataToHo = (planid) => {
    debugger;
    if (planid) {
      return instance
        .post(`hoRequisition/get_SOSL_Sample_Planing_Data/${planid}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          console.log(result);
        });
    }
  };

  function drop(ev) {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    ////debugger;
    if (
      parseInt(dragPlanner) === parseInt(globalValue.userid) ||
      !dragPlanner
    ) {
      ev.preventDefault();
      // document.getElementById(ev.target.parentNode.id).style.overflow = "auto";

      // var ev.target =ev.target.innerText;
      var backgroundColor = ev.target.style.backgroundColor;
      if (backgroundColor === "red" || backgroundColor === "yellow") {
        toast.error("Sorry! You can not Plan on offday.");
        return;
      } else {
        //#ebedef

        // $(dragNode).css('background-color', 'white');
        //dragNode.style.backgroundColor="white";
        // if (ev.target.style.backgroundColor === "rgb(235, 237, 239)") {
        ////debugger
        var data = ev.dataTransfer.getData("text");
        var JobPlan = data.split("/");
        var JobId;
        var P_PlanId;
        if (JobPlan.length === 2) {
          P_PlanId = JobPlan[0];
          JobId = JobPlan[1];
        } else {
          JobId = data;
          P_PlanId = null;
        }

        var PLineDate = dragLineDate;
        var PLineId = dragLineId;

        //--------------remove------------------------
        // ev.target.appendChild(document.getElementById(data));
        // ev.target.style.backgroundColor = "green";
        //--------------remove------------------------

        var planId = ev.target.id;

        if (planId === "") {
          return;
        }

        var lineId = planId.split("/")[0];
        var PlanDate = planId.split("/")[1];
        var startHour = planId.split("/")[2];

        setCurrStartDate(PlanDate);

        var status = "Plan";
        instance
          .post(
            `SamplePlanning/deliverydate_status_check/${encodeURIComponent(
              JobId
            )}/${encodeURIComponent(PlanDate)}/${encodeURIComponent(
              startHour
            )}/${encodeURIComponent(PlanDate)}`
          )
          .then((res) => {
            // //debugger
            var result = JSON.parse(res.data.res);
            var resultSewing = result[0].res;
            if (resultSewing === "Go") {
              instance
                .post(
                  `SamplePlanning/get_all_duration_enddate/${encodeURIComponent(
                    JobId
                  )}/${encodeURIComponent(PlanDate)}/${encodeURIComponent(
                    startHour
                  )}/${encodeURIComponent(PlanDate)}`
                )
                .then((res) => {
                  var isplanned = false;

                  var result = res.data.res;
                  var Duration = result.split("/")[0];
                  var EndDate = result.split("/")[1];
                  var EndHour = result.split("/")[2];
                  var ProdEndDate = result.split("/")[3];
                  var realData = [];
                  productionBoardData.forEach((linedata) => {
                    if (parseInt(linedata.LineId) === parseInt(lineId)) {
                      linedata.CalenderList.forEach((calenderData) => {
                        if (
                          calenderData.Date >= PlanDate &&
                          calenderData.Date <= EndDate
                        ) {
                          if (
                            calenderData.Date === PlanDate &&
                            calenderData.workingHour >= parseInt(startHour) &&
                            PlanDate != EndDate
                          ) {
                            realData.push(calenderData);
                          }
                          if (
                            calenderData.Date > PlanDate &&
                            calenderData.Date < EndDate &&
                            PlanDate != EndDate
                          ) {
                            realData.push(calenderData);
                          }
                          if (
                            calenderData.Date === EndDate &&
                            calenderData.workingHour <= parseInt(EndHour) &&
                            PlanDate != EndDate
                          ) {
                            realData.push(calenderData);
                          }
                          if (
                            calenderData.Date === PlanDate &&
                            calenderData.workingHour >= parseInt(startHour) &&
                            calenderData.workingHour <= parseInt(EndHour) &&
                            PlanDate === EndDate
                          ) {
                            realData.push(calenderData);
                          }
                        }
                      });
                    }
                  });
                  realData.forEach((element) => {
                    if (element.PlanId > 0) {
                      isplanned = true;
                      return;
                    } else {
                      isplanned = true;
                    }
                  });
                  if (isplanned === true) {
                    if (
                      parseInt(planId.split("/")[4]) !== 0 &&
                      parseInt(planId.split("/")[4]) !== parseInt(dragLineJobId)
                    ) {
                      toast.error("Already Planned");
                      return;
                    }
                    if (lineId && PlanDate && JobId) {
                      // //debugger;
                      var fdata = {
                        p_TR: "N",
                        p_Line_ID: selectedSampleLine.value,
                        p_Line_Group_ID: lineId,
                        p_START_DATE: PlanDate,
                        p_START_Hour: startHour,
                        p_Job_Id: JobId,
                        P_Plan_Id: P_PlanId,
                        ...globalValue,
                      };
                      instance
                        .post(
                          "SamplePlanning/CreatePlan",
                          JSON.stringify(fdata)
                        )
                        .then((res) => {
                          var result = res.data.res;

                          if (result === "Already Planned") {
                            toast.error("Already Planned this job....!!!");
                          } else if (result === "Already") {
                            toast.error("You Can Not Plan here.");
                          } else if (result === "MP_NOK") {
                            toast.error("ManPower Not available...!!!");
                          } else {
                            if (P_PlanId) {
                              productionBoardData.forEach((linedata) => {
                                if (
                                  parseInt(linedata.LineId) ===
                                  parseInt(PLineId)
                                ) {
                                  linedata.CalenderList.forEach(
                                    (calenderData) => {
                                      if (
                                        parseInt(calenderData.PlanId) ===
                                        parseInt(P_PlanId)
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
                            SendDataToHo(result.split("/")[0]);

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
                                        calenderData.Date === PlanDate &&
                                        calenderData.workingHour >=
                                          parseInt(startHour) &&
                                        PlanDate != EndDate
                                      ) {
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(startHour)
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
                                            parseInt(startHour)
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
                                        calenderData.Date > PlanDate &&
                                        calenderData.Date < EndDate &&
                                        PlanDate != EndDate
                                      ) {
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(startHour)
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
                                            parseInt(startHour)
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
                                        PlanDate != EndDate
                                      ) {
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(startHour)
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
                                            parseInt(startHour)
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
                                        calenderData.Date === PlanDate &&
                                        calenderData.workingHour >=
                                          parseInt(startHour) &&
                                        calenderData.workingHour <=
                                          parseInt(EndHour) &&
                                        PlanDate === EndDate
                                      ) {
                                        if (
                                          calenderData.Date === StartDate &&
                                          calenderData.workingHour ===
                                            parseInt(startHour)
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
                                            parseInt(startHour)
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

                            setProductionBoardData([]);
                            setProductionBoardData((prevMovies) => [
                              ...productionBoardData,
                            ]);
                            $("div.fixTableHead").scrollLeft(left);
                            $("div.fixTableHead").scrollTop(top);

                            // if (imageCheck) {
                            //   $(".Image").show();
                            // } else {
                            //   $(".Image").hide();
                            // }

                            toast.info("Successfully Planned");
                            GetJobData(selectedSampleLine.value);
                          }
                        })
                        .catch((error) => console.log(error));
                    }
                  } else {
                    toast.error(
                      "You Cannot Plan with this JobId Due To Others Plan Already exist on this Duration."
                    );
                  }
                })
                .catch((error) => {
                  console.log(error);
                });
            } else {
              toast.error(resultSewing);
            }
          });

        // } else {
        //   toast.info("You Already Planned here. Can't plan here again");
        // }
      }
    } else {
      return;
    }
  }

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          style={{ backgroundColor: "#b6e2b6" }}
          className="card-body form-row p-0 m-0 pt-2"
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
                          GetJobData(val.value),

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
                          {element.CalenderList.map((elem, idx) => {
                            return (
                              <td
                                ref={(el) => (cellRefs.current[idx] = el)}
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
                                onDrop={drop}
                                onDragOver={allowDrop}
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
                                    elem.HolidayType === "Smvnotfound" ||
                                    elem.HolidayType === "smvnotmatched" ||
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
                                    onDragStart={drag}
                                    id={elem.PlanId + "/" + elem.JobId}
                                  >
                                    <a className="snapchat">
                                      <span
                                        className="spanjob"
                                        style={{
                                          color:
                                            elem.IsReadyForCutting === "1" ||
                                            elem.IsReadyForCutting === 1
                                              ? "blue"
                                              : "Black",
                                        }}
                                        title={elem.Tooltrip}
                                        onClick={(e) =>
                                          handleClicks(
                                            e,
                                            elem.RequisitionId,
                                            elem.JobId,
                                            elem.PlanId,
                                            element.LineId,
                                            elem.Planner,
                                            element.LineName,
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
              <div className="form-row col-md-12 mt-2">
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right text-sm">
                      <label className="control-label required">From : </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="syncFromDate"
                        id="syncFromDate"
                        value={syncFromDate}
                        // value={fromdate}
                        onChange={(e) => {
                          setSyncFromDate(e.target.value);
                          fdata.p_END_DATE = e.target.value;
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right  text-sm">
                      <label className="control-label required">To : </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="syncToDate"
                        id="syncToDate"
                        value={syncToDate}
                        // value={fromdate}
                        onChange={(e) => {
                          setSyncToDate(e.target.value);
                          fdata.p_END_DATE = e.target.value;
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-4">
                  <div className="form-horizontal">
                    <div className="row form-group text-left text-sm">
                      <label className="col-md-5  control-label required">
                        Company :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="company"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={company}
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
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row col-md-12 mt-2">
                <div className="form-group col-md-9"></div>
                <div className="form-group col-md-3 d-flex pull-right">
                  <ul className="list-inline mb-1 pull-right d-flex">
                    <li className="list-inline-item">
                      <Button
                        variant="success"
                        className="sync"
                        onClick={() =>
                          handleSync(
                            syncFromDate,
                            syncToDate,
                            selectedCompany.value
                          )
                        }
                      >
                        Sync <i className="fas fa-sync"></i>
                      </Button>
                    </li>
                    <li className="list-inline-item">
                      <Button
                        variant="primary"
                        className="loadJob"
                        onClick={() => GetJobData(selectedSampleLine.value)}
                      >
                        Load job
                      </Button>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                style={{
                  width: "100%",
                  height: "431px",
                  overflow: "auto",
                  border: "1px solid black",
                }}
                className="fixTableHead"
              >
                <table
                  className="table table-bordered mytable1"
                  style={{ background: "white" }}
                  id="SearchTable"
                >
                  <thead
                    style={{
                      position: "sticky",
                      top: 0,
                      borderTop: "1px solid #911191",
                      background: "#3c8dbc",
                      verticalAlign: "middle",
                      textAlign: "center",
                      fontSize: "10px",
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
                        }}
                      >
                        Job <br />
                        <input
                          type="text"
                          id="myInput0"
                          className="myInput"
                          onKeyUp={() => {
                            myFunction("myInput0", 0);
                          }}
                          placeholder="Search.."
                        />
                      </th>
                      <th
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          fontSize: "13px",
                        }}
                      >
                        Buyer
                        <br />
                        <input
                          type="text"
                          id="myInput1"
                          className="myInput"
                          onKeyUp={() => {
                            myFunction("myInput1", 1);
                          }}
                          placeholder="Search.."
                        />
                      </th>
                      <th
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          fontSize: "13px",
                        }}
                      >
                        Season
                        <br />
                        <input
                          type="text"
                          id="myInput2"
                          className="myInput"
                          onKeyUp={() => {
                            myFunction("myInput2", 2);
                          }}
                          placeholder="Search.."
                        />
                      </th>

                      <th
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          fontSize: "13px",
                        }}
                      >
                        Style
                        <br />
                        <input
                          type="text"
                          id="myInput2"
                          className="myInput"
                          onKeyUp={() => {
                            myFunction("myInput2", 2);
                          }}
                          placeholder="Search.."
                        />
                      </th>
                      <th
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          fontSize: "10px",
                        }}
                      >
                        Manpower
                        <br />
                        <input
                          type="text"
                          id="myInput3"
                          className="myInput"
                          onKeyUp={() => {
                            myFunction("myInput3", 3);
                          }}
                          placeholder="Search.."
                        />
                      </th>
                      <th
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          fontSize: "10px",
                        }}
                      >
                        W.H
                        <br />
                        {/* <input
                          type="text"
                          id="myInput4"
                          className="myInput"
                          onKeyUp={() => {
                            myFunction("myInput4", 4);
                          }}
                          placeholder="Search.."
                        /> */}
                      </th>

                      <th
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          fontSize: "10px",
                        }}
                      >
                        SMV
                        <br />
                      </th>

                      {/* <th
                        style={{
                          verticalAlign: "middle",
                          textAlign: "left",
                          fontSize: "13px",
                        }}
                      >
                        Action
                        <br />

                      </th> */}
                    </tr>
                  </thead>
                  <tbody>
                    {jobData ? (
                      jobData.map((job, index) => (
                        <tr data-index={index} key={index}>
                          <td
                            key={job.Id + "/+" + job.JobTitle + "/+" + index}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "12px",
                              fontWeight: "700",
                              // color: getJobColor(job.JobTitle),
                            }}
                          >
                            <span
                              draggable="true"
                              onDragStart={drag}
                              id={job.Id}
                            >
                              {job.JobTitle}
                              {/* <span onClick={() => handleJobDetails(job.Id)}>
                                {job.JobTitle}
                              </span> */}
                            </span>
                          </td>
                          <td
                            key={
                              job.Id +
                              "/+" +
                              job.JobTitle +
                              "/+" +
                              index +
                              "/+" +
                              "1000"
                            }
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            {job.BuyerName}
                          </td>
                          <td
                            key={
                              job.Id +
                              "/+" +
                              job.JobTitle +
                              "/+" +
                              index +
                              "/+" +
                              "2000"
                            }
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            {job.SeasonName}
                          </td>
                          <td
                            key={
                              job.Id +
                              "/+" +
                              job.JobTitle +
                              "/+" +
                              index +
                              "/+" +
                              "3000"
                            }
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            {job.style}
                          </td>
                          <td
                            key={
                              job.Id +
                              "/+" +
                              job.JobTitle +
                              "/+" +
                              index +
                              "/+" +
                              "4000"
                            }
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            {job.Manpower}
                          </td>

                          <td
                            key={
                              job.Id +
                              "/+" +
                              job.JobTitle +
                              "/+" +
                              index +
                              "/+" +
                              "5000"
                            }
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            {job.WorkingHour}
                          </td>

                          <td
                            key={
                              job.Id +
                              "/+" +
                              job.JobTitle +
                              "/+" +
                              index +
                              "/+" +
                              "6000"
                            }
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            {job.smv}
                          </td>

                          {/* <td
                            key={
                              job.Id +
                              "/+" +
                              job.JobTitle +
                              "/+" +
                              index +
                              "/+" +
                              "7000"
                            }
                            style={{
                              paddingLeft:"5px",
                              paddingTop:"5px",
                              paddingRight:"2px"
                            }}
                          >
                             <ul className="list-inline m-0">
                                <li className="list-inline-item">


                                <button
                                   className="btn btn-success m-0 rounded-0"
                                   style={{ 
                               
                                    width:'45%',
                                    padding: '.5rem .4rem',
                                    fontSize: '.875rem',
                                    lineHeight: '.5',
                                    borderRadius: '.2rem'}}
                                 onClick={() => handleEdit(job)}
                                   type="button"
                                  data-toggle="tooltip"
                                  data-placement="top"
                                  title="Edit"
                                >
                                  <i className="fa fa-edit"></i>{" "}
                                </button>
                                  <button
                                     className="btn btn-danger m-0 rounded-0"
                                     style={{ 
                                    
                                    width:'45%',
                                    marginLeft:'.5rem',
                                    padding: '.5rem .4rem',
                                    fontSize: '.875rem',
                                    lineHeight: '.5',
                                    borderRadius: '.2rem'}}
                                    onClick={() => handleDelete(job)}
                                    type="button"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                  >
                                    <i className="fa fa-trash"></i>
                                  </button>

                              </li>



                            </ul>


                          </td> */}
                        </tr>
                      ))
                    ) : (
                      <tr>
                        {" "}
                        <td colSpan="6">
                          <div
                            style={{ textAlign: "center", fontSize: "13px" }}
                          >
                            <span style={{ color: "red" }}>No Data Found</span>
                          </div>{" "}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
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

          {parseInt(callPlannerId) === parseInt(globalValue.userid) ? (
            <div id="contextmenu">
              <button id="x" onClick={closeContextMenu}>
                X
              </button>
              <ul>
                <li onClick={deletePlan}>
                  <i
                    className="fa fa-undo"
                    aria-hidden="true"
                    style={{ color: "red" }}
                  ></i>{" "}
                  Return Job
                </li>

                <li
                  onClick={() => {
                    releaseManPower();
                    setReleaseManPowerModal(true);
                    // setShowModalProp(true);
                    // handleProperties();
                    // $("#contextmenu").hide();
                  }}
                >
                  {" "}
                  <i
                    className="fa fa-minus"
                    aria-hidden="true"
                    style={{ color: "green" }}
                  ></i>{" "}
                  Release Man
                </li>
                <li
                  onClick={() => {
                    addManPower();
                    setAddManPowerModal(true);
                    // setShowModalProp(true);
                    // handleProperties();
                    // $("#contextmenu").hide();
                  }}
                >
                  {" "}
                  <i
                    className="fa fa-plus"
                    aria-hidden="true"
                    style={{ color: "green" }}
                  ></i>{" "}
                  Add Man
                </li>
                <li
                  onClick={() => {
                    allowShortLeave();

                    // setShowModalProp(true);
                    // handleProperties();
                    // $("#contextmenu").hide();
                  }}
                >
                  {" "}
                  <i
                    className="fa fa-random"
                    aria-hidden="true"
                    style={{ color: "red" }}
                  ></i>{" "}
                  Allow Short Leave
                </li>
                <li
                  onClick={() => {
                    const win = window.open(
                      "/#/sample/planning/jobs-edit/" + callJobId,
                      "_blank"
                    );
                    win.focus();
                    $("#contextmenu").hide();
                  }}
                >
                  {" "}
                  <i
                    className="fa fa-retweet"
                    aria-hidden="true"
                    style={{ color: "#c439c5" }}
                  ></i>{" "}
                  (+/-)Others Person
                </li>

                <li
                  onClick={() => {
                    setShowJobSplitModal(true);
                    GetByID();
                    $("#contextmenu").hide();
                  }}
                >
                  {" "}
                  <i
                    className="fa fa-scissors"
                    aria-hidden="true"
                    style={{ color: "#c439c5" }}
                  ></i>{" "}
                  Split Job
                </li>

                <li
                  onClick={() => {
                    handleLineTransfer();

                    // setShowModalProp(true);
                    // handleProperties();
                    // $("#contextmenu").hide();
                  }}
                >
                  {" "}
                  <i
                    className="fa fa-random"
                    aria-hidden="true"
                    style={{ color: "black" }}
                  ></i>{" "}
                  Line Transfer
                </li>
                {showResuffle === 1 && (
                  <li
                    onClick={() => {
                      handleResuffleSMV();
                      // setShowModalProp(true);
                      // handleProperties();
                      // $("#contextmenu").hide();
                    }}
                  >
                    <i
                      className="fa fa-refresh"
                      aria-hidden="true"
                      style={{ color: "black" }}
                    ></i>{" "}
                    Resuffle SMV
                  </li>
                )}

                {/* <li
                  onClick={() => {
                    setShowModalPropGraph(true);
                    handleGraph();
                    $("#contextmenu").hide();
                  }}
                >
                  {" "}
                  <i
                    className="	fa fa-bar-chart"
                    aria-hidden="true"
                    style={{ color: "#daa520" }}
                  ></i>{" "}
                  Properties Graph
                </li> */}
                {/* <li
                  onClick={() => {
                    setShowModalPO(true);
                    calbills();
                    $("#contextmenu").hide();
                  }}
                >
                  <i
                    className="fa fa-refresh"
                    aria-hidden="true"
                    style={{ color: "blue" }}
                  ></i>{" "}
                  PO Wise Production
                </li> */}
                {/* <li
                  onClick={() => {
                    setShowModalStyleImage(true);
                    getStyleImageByJobId();
                    $("#contextmenu").hide();
                  }}
                >
                  <i
                    className="fa fa-picture-o"
                    aria-hidden="true"
                    style={{ color: "#32a852" }}
                  ></i>{" "}
                  Style Image
                </li> */}
                {/* <li
                  onClick={() => {
                    setShowModal(true);
                    PomasterById();
                    $("#contextmenu").hide();
                  }}
                >
                  <i
                    className="fa fa-scissors"
                    aria-hidden="true"
                    style={{ color: "#cc66ff" }}
                  ></i>{" "}
                  Split
                </li> */}

                <li style={{ color: "red" }} onClick={closeContextMenu}>
                  <i
                    className="fa fa-window-close"
                    aria-hidden="true"
                    style={{ color: "red" }}
                  ></i>{" "}
                  Close
                </li>
              </ul>
            </div>
          ) : null}
        </>
      ) : (
        <LoaderBar />
      )}

      {loaderShow ? <LoaderBar /> : ""}

      <React.Fragment>
        <Modal
          show={addManPowerModal}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setAddManPowerModal(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Add Sample Man to Job</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="alert alert-success">
              <div className="header"></div>
              <div className="form-row">
                <div className="form-group col-md-5">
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
                        defaultValue={addManPowerFromDate}
                        onChange={(e) => {
                          setAddManPowerFromDate(e.target.value);
                          fdata.p_START_DATE = e.target.value;
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-5 pb-0">
                  <div className="row p-0">
                    <div className="col-md-5 text-right pb-0">
                      <label className="control-label required">
                        From Hour:
                      </label>
                    </div>
                    <div className="col-md-7 pb-0">
                      <input
                        min={0}
                        type="number"
                        style={inputStyle}
                        name="fromhour"
                        defaultValue={fromhour}
                        onChange={(e) => {
                          getSampleEmployee(
                            "Sample",
                            callJobId,
                            fdata.p_START_DATE,
                            e.target.value,
                            "0"
                          );
                          setFromHour(parseInt(e.target.value));
                          fdata.p_START_Hour = e.target.value;
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2 pb-0">
                  <div className="row p-0">
                    <div className="col-md-5 text-right pb-0">
                      <label className="control-label">M.P:</label>
                    </div>
                    <div className="col-md-7 pb-0">
                      <input
                        readOnly
                        min={0}
                        type="number"
                        style={inputStyle}
                        name="manpower"
                        value={parseInt(newManpowerList.length)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-5">
                  <div className="row">
                    <div className="col-md-5 text-right">
                      <label className="control-label">Sample Man:</label>
                    </div>

                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="styleid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            // options={availableSampleEmployeeList}
                            options={sampleEmployeeList}
                            onChange={(e) => {
                              setSelectedSampleEmployee({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedSampleEmployee.value,
                              label: selectedSampleEmployee.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <ul className="list-inline m-0">
                    <li
                      className="list-inline-item"
                      style={{ marginTop: "8px" }}
                    >
                      <button
                        style={{
                          borderRadius: "4px",
                          width: "50px",
                        }}
                        className="fa fa-arrow-right"
                        onClick={() => addManpowerToJob()}
                        type="button"
                      ></button>
                    </li>
                  </ul>
                </div>

                <div className="form-group col-md-5">
                  <div>
                    <Grid container spacing={1}>
                      <Grid item xs={12}>
                        <MaterialTable
                          columns={addEmployeeColumns}
                          data={newManpowerList}
                          icons={tableIcons}
                          options={{
                            filtering: false,
                            selection: false,
                            search: false,
                            toolbar: false,
                            paging: false,
                            headerStyle: {
                              position: "sticky",
                              top: "0",
                              backgroundColor: "#3c8dbc",
                              color: "#fff",
                              height: 5,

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
                  </div>
                  {/* ) : (
                     ""
                   )} */}
                </div>
              </div>
              <div className="d-flex justify-content-between"></div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            {/* <Button variant="primary" onClick={addSizeToList}>
              Add to List
            </Button> */}

            <button
              className="btn btn-success"
              onClick={() => {
                //debugger;
                if (
                  fdata.P_Man_Power &&
                  fdata.p_START_DATE &&
                  fdata.p_START_Hour
                ) {
                  instance
                    .post("SamplePlanning/CreatePlan", JSON.stringify(fdata))
                    .then((res) => {
                      var result = res.data.res;
                      if (result) {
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
                        var lineGroupId = result
                          .split("/")[10]
                          .split("----")[0];
                        var tooltrip = result
                          .split("/")[10]
                          .split("----")[1]
                          .replaceAll("++++", "/");

                        var masterData = {};
                        masterData.id = JobId ? JobId : 0;
                        masterData.fromdate = fdata.p_START_DATE;
                        masterData.fromhour = parseInt(fdata.p_START_Hour);
                        masterData.todate = EndDate;
                        masterData.tohour = parseInt(EndHour);
                        // masterData.detailsData = selectedEmployeeList;
                        masterData.detailsData = newManpowerList;
                        const newEmployee = { ...masterData, ...globalValue };

                        //debugger;
                        instance
                          .post(
                            "SamplePlanning/ReleaseJobEmployee",
                            JSON.stringify(newEmployee)
                          )
                          .then((res) => {})
                          .catch((error) => console.log(error));

                        if (result) {
                          productionBoardData.forEach((linedata) => {
                            if (
                              parseInt(linedata.LineId) ===
                              parseInt(lineGroupId)
                            ) {
                              linedata.CalenderList.forEach((calenderData) => {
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
                              });
                            }
                          });
                        }
                        productionBoardData.forEach((linedata) => {
                          if (linedata.LineId === parseInt(lineGroupId)) {
                            linedata.CalenderList.forEach((calenderData) => {
                              if (
                                new Date(calenderData.Date) >=
                                  new Date(StartDate) &&
                                new Date(calenderData.Date) <= new Date(EndDate)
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

                                  if (calenderData.HolidayType === "Weekend") {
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

                                  if (calenderData.HolidayType === "Weekend") {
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

                                  if (calenderData.HolidayType === "Weekend") {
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

                                  if (calenderData.HolidayType === "Weekend") {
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

                        toast.success("Successfully Added Manpower..");
                      } else {
                        toast.error("Something error..");
                      }
                    })
                    .catch((error) => console.log(error))
                    .finally(() => {
                      //debugger;

                      setNewManpowerList([]);
                      setSampleEmployeeList([]);
                      setSelectedSampleEmployee({ label: "", value: 0 });
                      // onClose();
                      setFromHour();
                      setAddManPowerFromDate();
                      setManpowerQty();
                      setAddManPowerModal(false);
                    });
                } else {
                  toast.error("Please enter all required fields...");
                }
              }}
            >
              Yes, Add Manpower!
            </button>

            <Button
              variant="danger"
              onClick={(e) => {
                setNewManpowerList([]);
                setSampleEmployeeList([]);
                setSelectedSampleEmployee({ label: "", value: 0 });
                setNewManpowerList([]);
                setFromHour();
                setAddManPowerFromDate();
                setManpowerQty();
                setAddManPowerModal(false);
              }}
            >
              Close
            </Button>

            {/* <Button variant="danger">Reset</Button> */}
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      {/* ----------------------- Release Manporwer  start */}
      <React.Fragment>
        <Modal
          show={releaseManPowerModal}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setReleaseManPowerModal(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Release Man From Job</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="alert alert-success">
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
                        type="text"
                        style={inputStyle}
                        name="manpowerQty"
                        defaultValue={totalReleasedMan}
                        value={totalReleasedMan}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {releaseManList.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        onSelectionChange={handleSelectChange}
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
                      />
                    </Grid>
                  </Grid>
                </div>
              ) : (
                ""
              )}
            </div>
          </Modal.Body>
          <Modal.Footer>
            <button
              className="btn btn-success"
              onClick={() => {
                debugger;
                fdata.P_Man_Power = totalReleasedMan;
                fdata.p_TR = "R_MP";
                fdata.p_Line_ID = selectedSampleLine.value;
                fdata.p_Line_Group_ID = callLineId;
                fdata.p_Job_Id = callJobId;
                fdata.P_Plan_Id = callPlanId;
                fdata.P_Man_Power = totalReleasedMan;
                fdata.userid = globalValue.userid;
                fdata.adloginid = globalValue.adloginid;
                if (
                  fdata.P_Man_Power &&
                  fdata.p_START_DATE &&
                  fdata.p_START_Hour
                ) {
                  instance
                    .post("SamplePlanning/CreatePlan", JSON.stringify(fdata))
                    .then((res) => {
                      var result = res.data.res;
                      if (result) {
                        var result = res.data.res;
                        if (result) {
                          //debugger;

                          var masterData = {};
                          masterData.id = callJobId ? callJobId : 0;
                          masterData.fromdate = fdata.p_START_DATE;
                          masterData.fromhour = parseInt(fdata.p_START_Hour);
                          masterData.todate = "0";
                          masterData.tohour = parseInt(0);

                          // masterData.detailsData = selectedEmployeeList;
                          masterData.detailsData = releaseManPowerList;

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
                              linedata.CalenderList.forEach((calenderData) => {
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
                              });
                            }
                          });
                        }
                        productionBoardData.forEach((linedata) => {
                          if (linedata.LineId === parseInt(lineGroupId)) {
                            linedata.CalenderList.forEach((calenderData) => {
                              if (
                                new Date(calenderData.Date) >=
                                  new Date(StartDate) &&
                                new Date(calenderData.Date) <= new Date(EndDate)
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

                                  if (calenderData.HolidayType === "Weekend") {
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

                                  if (calenderData.HolidayType === "Weekend") {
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

                                  if (calenderData.HolidayType === "Weekend") {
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

                                  if (calenderData.HolidayType === "Weekend") {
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
                        toast.success("Successfully Released Manpower..");
                      } else {
                        toast.error("Something error..");
                      }
                    })
                    .catch((error) => console.log(error))
                    .finally(() => {
                      //debugger;

                      setReleaseManPowerModal(false);
                      setFromHour();
                      setReleaseManPowerFromDate();
                      setManpowerQty();
                      setTotalReleasedMan(0);
                      setReleaseManList([]);
                      setReleaseManPowerList([]);
                    });
                } else {
                  toast.error("Please enter all required fields...");
                }
              }}
            >
              Yes, Release Manpower!
            </button>
            <button
              className="btn btn-danger"
              onClick={(e) => {
                setReleaseManPowerModal(false);
                setFromHour();
                setReleaseManPowerFromDate();
                setManpowerQty();
                setTotalReleasedMan(0);
                setReleaseManList([]);
                setReleaseManPowerList([]);
              }}
            >
              Close
            </button>{" "}
          </Modal.Footer>
        </Modal>
      </React.Fragment>
      {/* --------------------------- Release Manpower End*/}

      {reqHeaderData && (
        <Modal
          dialogClassName="my-modal"
          show={showJobSplitModal}
          onHide={() => handleCloseModal(true)}
          backdrop="static"
          keyboard={false}
          size="lg"
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Split Job</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="card">
              <div
                className="card-body"
                style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
              >
                <div className="form-row pt-1">
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Requisition Date:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <input
                          type="text"
                          readOnly
                          style={inputStyle}
                          name="requisitionDate"
                          defaultValue={reqHeaderData.requisitionDate}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label required">
                          Sample Type:
                        </label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <Controller
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              value={{
                                value: reqHeaderData.SampleTypId,
                                label: reqHeaderData.SampleType,
                              }}
                              isDisabled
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
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Ass. Company:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              value={{
                                value: reqHeaderData.CompanyId,
                                label: reqHeaderData.ShortName,
                              }}
                              isDisabled
                            />
                          )}
                          name="buyer"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label">Requisition No:</label>
                      </div>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="text"
                          style={inputStyle}
                          name="requisitionNo"
                          defaultValue={reqHeaderData.RequisitionNo}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label required">Buyer:</label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <Controller
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              value={{
                                value: reqHeaderData.buyerid,
                                label: reqHeaderData.buyer,
                              }}
                              isDisabled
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
                  <div className="form-group col-md-3 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">Brand:</label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <Controller
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              value={{
                                value: reqHeaderData.brandId,
                                label: reqHeaderData.brand,
                              }}
                              isDisabled
                            />
                          )}
                          name="brandid"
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
                        <label className="col-md-4  control-label">Year:</label>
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
                                value={{
                                  value: reqHeaderData.Year,
                                  label: reqHeaderData.Year,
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
                                value={{
                                  value: reqHeaderData.SeasonId,
                                  label: reqHeaderData.season,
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
                          Style/CC :
                        </label>
                        <div className="col-md-8 ">
                          <Controller
                            control={control}
                            name="styleid"
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                value={{
                                  value: reqHeaderData.StyleId,
                                  label: reqHeaderData.Style,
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
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Style Status:
                        </label>
                      </div>
                      <div className="col-md-8 ">
                        <Controller
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              value={{
                                value: reqHeaderData.StyleStatus,
                                label: reqHeaderData.StyleStatus,
                              }}
                              isDisabled
                            />
                          )}
                          name="itemgroupid"
                          control={control}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Buyer Delivery Date:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="datetime-local"
                          style={inputStyle}
                          name="BuyerTentativeDate"
                          // value={data.BuyerTentativeDate}
                          defaultValue={reqHeaderData.BuyerTentativeDate}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>

                  <div hidden className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">Stage:</label>
                      </div>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="text"
                          style={inputStyle}
                          name="stage"
                          value={reqHeaderData.stage}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Trim Card H/O Date:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="datetime-local"
                          style={inputStyle}
                          name="trimcarddate"
                          value={reqHeaderData.trimcarddate}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Materials H/O Date:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="datetime-local"
                          style={inputStyle}
                          name="materialdate"
                          value={reqHeaderData.materialdate}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Sample Option:
                        </label>
                      </div>
                      <div className="col-md-8 ">
                        <Controller
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              value={{
                                value: reqHeaderData.Id,
                                label: reqHeaderData.sampleoption,
                              }}
                              isDisabled
                            />
                          )}
                          name="itemgroupid"
                          control={control}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label">Remarks:</label>
                      </div>
                      <div className="col-md-8">
                        <textarea
                          readOnly
                          rows="4"
                          type="text"
                          style={inputStyle}
                          name="Remarks"
                          // value={data.Remarks}
                          defaultValue={reqHeaderData.Remarks}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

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
                    className={` ${sizeBlinkCount > 0 ? "blink" : ""}`}
                    style={{
                      backgroundColor: "#e6f2ff",
                      fontWeight: "bolder",
                      fontSize: "16px",
                    }}
                    label="Size Details"
                    {...a11yProps(0)}
                  />
                </Tabs>
              </AppBar>

              <div className="form-group col-md-12">
                {styleTypeDetailData.length > 0 ? (
                  <div>
                    <Grid container spacing={1}>
                      <Grid item xs={12}>
                        <MaterialTable
                          icons={tableIcons}
                          // title="Size List"
                          // nodeRef={nodeRef}
                          columns={addToListColumns}
                          data={styleTypeDetailData}
                          options={{
                            filtering: false,
                            selection: false,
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
                              height: 15,
                              textAlign: "center",
                              // paddingLeft:"5px",
                              fontWeight: "boalder",
                            },
                            rowStyle: {
                              height: 15,
                              padding: 2,
                            },

                            width: "600px",
                            maxBodyHeight: "480px",
                            overflowY: "inherit",
                            overflowX: "inherit",
                            actionsColumnIndex: -1,
                            addRowPosition: "first",
                          }}
                        />
                      </Grid>
                    </Grid>
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            {/* <Button variant="primary" onClick={postAllData}>Split Job</Button> */}
            <Button variant="danger" onClick={() => handleCloseModal(true)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  );
}
export default PlanningDashboard;
