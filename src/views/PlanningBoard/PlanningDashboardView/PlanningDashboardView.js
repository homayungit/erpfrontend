import React, { useState, useEffect, useContext } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import ImageBaseURL from "src/axios/ImageUrl";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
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
require("../PlanningDashboardView/PlanningBoard.css");

function PlanningDashboardView() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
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
  const [poFindingDate, setPoFindingDate] = useState();
  const [capTypeGroup, setCapTypeGroup] = useState("");
  const [workhr, setWorkhr] = useState(10);
  const [isDisabled, setIsDisabled] = useState(true);
  const [isShow, setTIsShow] = useState(false);
  const [fromdate, setFromDate] = useState();
  const [todate, setToDate] = useState();
  const [data, setData] = useState([]);
  const [podata, setPodata] = useState([]);
  const [plandata, setPlandata] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showModalProp, setShowModalProp] = useState(false);
  const [showModalPO, setShowModalPO] = useState(false);
  const [styleImageData, setStyleImageData] = useState([]);
  const [showModalStyleImage, setShowModalStyleImage] = useState(false);
  const [imageCheck, setImageCheck] = useState(true);
  const [propertiesData, setPropertiesData] = useState([]);
  const [selectedOption, setSelectedption] = useState({
    label: "",
    value: "",
  });
  const [optionData, setOptionData] = useState([]);
  const [totalAchive, setTotalAchive] = useState(0);
  const [selectedUnit, setSelectedUnit] = useState({
    label: "",
    value: "",
  });
  const [selectedFloor, setSelectedFloor] = useState({
    label: "",
    value: "",
  });
  const [chartDataList, setChartDatalist] = useState([]);
  const [unitData, setUnitData] = useState();
  const [floorData, setFloorData] = useState();

  const [productionBoardData, setProductionBoardData] = useState([]);
  const [jobData, setJobData] = useState([]);

  const [poChangeHistory, setPoChangeHistory] = useState([]);
  const [showPoChangeHistory, setShowPoChangeHistory] = useState(false);
  const [fromdatePoChange, setFromDatePoChange] = useState();
  const [todatePoChange, setToDatePoChange] = useState();
  const [showStyleDetailsModal, setShowStyleDetailsModal] = useState(false);
  const [styleInfoData, setStyleInfoData] = useState([]);
  const [sizeData, setSizeData] = useState([]);
  // const [aditionData, setAditionData] = useState([]);
  const [styleTotalSmv, setStyleTotalSmv] = useState(0);

  const getOptionData = () => {
    var array = [
      { value: 1, label: "All" },
      { value: 2, label: "Others" },
    ];
    setOptionData(array);
  };
  const defaultImageSrc = "/img/Blank.jpg";
  const handleCloseModal = (value) => {
    debugger;
    if (value === true) {
      setShowModal(false);
    }

    setJobDataForSplit([]);
    setPoListDataForSplit([]);
    setjobNo("");
    setSMV(0);
    setPPH(0);
    setQuantity(0);
    setYearValue(null);
    setSelecteYear({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setpoOption(null);
    setSelectedPo({ label: "", value: "" });
    setOperationValue(null);
    setColorOption(null);
    setSelectedColor({ label: "", value: "" });
    setMcNo(0);
    setlearningCurve(null);
    setSelectelearningCurve({ label: "", value: "" });
    setManPower(48);
    setPercent(0);
    setEffeciency(75);
    setMasterId(0);
    setPcddate(null);
    //  setSelectedPOList({ label: "", value: "" });
  };
  const handleCloseProp = () => {
    setShowModalProp(false);
    setPropertiesData([]);
    setWorkingHour(0);
    setSelectedption({ label: "All", value: 1 });
    setIsDisabled(true);
  };
  const getStyleImageByJobId = () => {
    debugger;
    instance
      .post(
        `PlanningDashboard/GetJobStyleImage/${encodeURIComponent(callJobId)}`
      )
      .then((res) => {
        var result = res.data.res;
        console.log("Style Image Data", result);
        setStyleImageData(JSON.parse(res.data.res));
        setShowModalStyleImage(true);
      });
  };
  const handleClosePropGraph = () => {
    setShowModalPropGraph(false);
    setPropertiesData([]);
    setWorkingHour(0);
    setSelectedption({ label: "All", value: 1 });
    setIsDisabled(true);
  };
  const handleClosePO = () => {
    setShowModalPO(false);
    setProductionPOData([]);
  };
  const handleCloseStyleImage = () => {
    setShowModalStyleImage(false);
    setStyleImageData([]);
  };
  const handelFromDateChange = (e) => {
    setFromDate(e.target.value);
    console.clear();
  };
  const handelPODateChange = (e) => {
    setPoFindingDate(e.target.value);
    console.clear();
  };

  const handelToDateChange = (e) => {
    setToDate(e.target.value);
    console.clear();
  };
  const handleImage = (e) => {
    setImageCheck(e.target.checked);
    if (e.target.checked) {
      $(".Image").show();
    } else {
      $(".Image").hide();
    }
  };
  // ------------------------ Split start -----------------
  const [jobDataForSplit, setJobDataForSplit] = useState([]);
  const [poListDataForSplit, setPoListDataForSplit] = useState([]);
  const [sizeListDataForSplit, setSizeListDataForSplit] = useState([]);
  const [jobNo, setjobNo] = useState("");
  const [smv, setSMV] = useState(0);
  const [pph, setPPH] = useState(null);
  const [workingHour, setWorkingHour] = useState(0);

  const [quantity, setQuantity] = useState(null);
  const [yearValue, setYearValue] = useState(null);
  const [selectedYear, setSelecteYear] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [poOption, setpoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [mcNo, setMcNo] = useState(0);
  const [learningCurve, setlearningCurve] = useState(null);
  const [selectedlearningCurve, setSelectelearningCurve] = useState({
    label: "",
    value: "",
  });
  const [manPower, setManPower] = useState(48);
  const [percent, setPercent] = useState(0);
  const [prepercent, setPrePercent] = useState(0);
  const [effeciency, setEffeciency] = useState(75);
  const [masterId, setMasterId] = useState(null);
  const [pcddate, setPcddate] = useState(null);
  const [producationEndDate, setProducationEndDate] = useState(null);
  const [selectedPOList, setSelectedPOList] = useState([]);
  const [showModalPropGraph, setShowModalPropGraph] = useState(false);
  const [poChangeView, setPoChangeView] = useState(0);
  const [productionPOData, setProductionPOData] = useState([]);

  const calculatePPH = (man, eff) => {
    var result = Math.ceil(
      (parseInt(man) * (parseInt(eff) / 100) * 60) / parseInt(smv)
    );
    setPPH(result);
  };

  var pocolumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

    {
      title: "PO",
      field: "po",
    },

    {
      title: "Color",
      field: "color",
    },

    {
      title: "Size",
      field: "sizeName",
    },

    {
      title: "Qty",
      field: "planned",
    },

    {
      title: "Ship Date",
      field: "shipdate",
    },
    {
      title: "PCD Date",
      field: "pcddate",

      render: (props, olddata) => {
        return (
          <input
            type="date"
            style={inputStyle}
            name="pcddate"
            id="pcddate"
            defaultValue={props.pcddate}
            onChange={(e) => {
              props.pcddate = e.target.value;
            }}
            ref={register}
          />
        );
      },
    },
  ];

  var POColumns = [
    {
      title: "Po No",
      field: "Po",
    },
    {
      title: "Color",
      field: "Color",
    },

    {
      title: "Size",
      field: "Size",
    },

    {
      title: "Production Qty",
      field: "ProductionQty",
    },
    {
      title: "Sample Qty.",
      field: "Sample",
    },
  ];
  var propColumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "DayNo",
      field: "DayNo",
    },
    {
      title: "PlanDate",
      field: "PlanDate",
    },

    {
      title: "Target %",
      field: "lCurve",
    },

    {
      title: "Working Hr.",
      field: "NoOfHour",
    },
    {
      title: "MP",
      field: "Manpower",
    },
    {
      title: "Effeciency",
      field: "Effeciency",
    },
    {
      title: "PPH",
      field: "PPH",
    },
    {
      title: "Target Qty.",
      field: "DayTarget",
    },
    {
      title: "Achieve",
      field: "Achievement",
    },
    {
      title: "Day Bal.",
      field: "DayBal",
    },
    {
      title: "Total Bal.",
      field: "TotalBal",
    },
  ];

  var PoChangeHistoryColumns = [
    {
      title: "Buyer",
      field: "buyer",
    },
    {
      title: "Season",
      field: "season",
    },
    {
      title: "Style",
      field: "style",
    },
    {
      title: "Previous PO",
      field: "PreviousPo",
    },

    {
      title: "Previous Color",
      field: "PreviousColor",
    },

    {
      title: "Previous Size",
      field: "PreviousSize",
    },

    {
      title: "Previous Shipdate",
      field: "PreviousShipDate",
    },

    {
      title: "Previous Destination",
      field: "PreviousDestinationPlace",
    },

    {
      title: "Previous Qty",
      field: "previousQty",
    },
    {
      title: "Job Title",
      field: "jobTitle",
    },
    {
      title: "Current PO",
      field: "CurrentPo",
      cellStyle: { backgroundColor: "#e0f7fa" },
      headerStyle: { backgroundColor: "rgb(217 166 93 / 73%)" },
    },
    {
      title: "Current Color",
      field: "CurrentColor",
      cellStyle: { backgroundColor: "#e0f7fa" },
      headerStyle: { backgroundColor: "rgb(217 166 93 / 73%)" },
    },
    {
      title: "Current Size",
      field: "CurrentSize",
      cellStyle: { backgroundColor: "#e0f7fa" },
      headerStyle: { backgroundColor: "rgb(217 166 93 / 73%)" },
    },
    {
      title: "Current Shipdate",
      field: "CurrentShipdate",
      cellStyle: { backgroundColor: "#e0f7fa" },
      headerStyle: { backgroundColor: "rgb(217 166 93 / 73%)" },
    },
    {
      title: "Current Destination",
      field: "CurrentDestinationPlace",
      cellStyle: { backgroundColor: "#e0f7fa" },
      headerStyle: { backgroundColor: "rgb(217 166 93 / 73%)" },
    },
    {
      title: "Current Qty",
      field: "currentQty",
      cellStyle: { backgroundColor: "#e0f7fa" },
      headerStyle: { backgroundColor: "rgb(217 166 93 / 73%)" },
    },
  ];
  const activeFindButton = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedOperation.value &&
      selectedYear.label &&
      percent &&
      pph &&
      mcNo
    ) {
      return true;
    } else {
      return false;
    }
  };
  function calbill(date) {
    const [day, month, year] = date.split("-");
    const dateObj = { month, day, year };
    //console.log('dateObj:', dateObj);
    return year + "-" + month + "-" + day;
  }

  const handleSelectChange = (row) => {
    var pnt = parseInt(percent) - parseInt(prepercent);
    var totalQty = 0;
    row.forEach((element) => {
      if (element.tableData.checked == true) {
        totalQty +=
          parseInt(element.planned) +
          (parseInt(element.planned) / 100) * parseInt(pnt);
        //parseInt(percent);
        // + (parseInt(element.Qty) / 100) * parseInt(percent);
      }
    });
    setQuantity(Math.ceil(totalQty));
    setSelectedPOList(row);
    //console.log(data);
  };

  // ----------------------  Split by PO ---------------
  const PomasterById = () => {
    handleCloseModal(false);
    setJobDataForSplit([]);
    instance
      .post(
        `Planning_unit/get_job_color_details_by_job_id/${encodeURIComponent(
          callJobId
        )}`
      )
      .then((res) => {
        var result = res.data.res;
        setJobDataForSplit(JSON.parse(res.data.res));
        setShowModal(true);
      });

    poDetails("jd.PONo");
  };

  const poDetails = (param) => {
    setPoListDataForSplit([]);
    return instance
      .post(
        `Planning_unit/get_job_by_id_order_by/${encodeURIComponent(
          callJobId
        )}/${encodeURIComponent(param)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setPoListDataForSplit(result);
        //setSelectedPOList(result);
        setWorkingHour(result[0].workinghour);
        setCapTypeGroup(result[0].capTypeGroup);
        setMasterId(result[0].jobId);
        setjobNo(result[0].jobtitle + result[0].newtitleNo);
        setSMV(result[0].SMV);
        setPercent(result[0].AddQtyPctg);
        setPrePercent(result[0].AddQtyPctg);
        setQuantity(result[0].JobQty);
        setPPH(result[0].PPH);
        setMcNo(result[0].NoOfMachine);
        setPcddate(result[0].pcddate);

        setProducationEndDate(result[0].shipdate);
        setSelectelearningCurve({
          label:
            result[0].learningCurve == undefined ? 0 : result[0].learningCurve,
          value:
            result[0].learningCurveId == undefined
              ? 0
              : result[0].learningCurveId,
        });
        setSelecteYear({
          label: result[0].Year == undefined ? 0 : result[0].Year,
          value: result[0].Year == undefined ? 0 : result[0].Year,
        });
        setSelectedBuyer({ label: result[0].buyer, value: result[0].BuyerId });
        setSelectedSeason({
          label: result[0].season,
          value: result[0].SeasonId,
        });
        setSelectedStyle({
          label: result[0].style == undefined ? "" : result[0].style,
          value: result[0].StyleId == undefined ? 0 : result[0].StyleId,
        });
        setSelectedOperation({
          label: result[0].Operation,
          value: result[0].OperationId,
        });
        setSelectedColor({
          label: result[0].jobColor,
          value: result[0].jobColor,
        });
        // loadYear();
        loadLearningCurve();
      });
  };
  const findPOWiseProduction = () => {
    if (poFindingDate) {
      instance
        .post(
          `PlanningDashboard/GetPOValue/${encodeURIComponent(
            poFindingDate
          )}/${encodeURIComponent(callJobId)}/${encodeURIComponent(callLineId)}`
        )
        .then((res) => {
          setProductionPOData([]);
          var result = res.data.res;
          if (result === null) {
            toast.error("No Data Found!!!");
          } else {
            var res = JSON.parse(result);
            var sample = 0;
            var production = 0;

            res.forEach((element) => {
              sample += element.Sample;
              production += element.ProductionQty;
            });
            var total = sample + production;
            var res1 = {
              sample: sample,
              production: production,
              Total: total,
            };
            res[0] = { ...res[0], ...res1 };
            setProductionPOData(res);
            //console.log(res);
          }
        });
    } else {
      toast.error("Please Select Date...");
    }
  };
  const FindDayTarget = () => {
    var data = getValues();
    data.learningCurve = selectedlearningCurve.value;

    if (data.Manpower === "") {
      toast.error("Please Input Manpower");
      return;
    }
    if (data.Efficiency === "") {
      toast.error("Please Input Efficiency");
      return;
    }
    if (data.workingHour === "") {
      toast.error("Please Input Working Hour");
      return;
    }

    instance
      .post(
        `PlanningDashboard/GetPropertiesvalue/${encodeURIComponent(
          callPlanId
        )}/${encodeURIComponent(callJobId)}/${encodeURIComponent(
          data.Manpower
        )}/${encodeURIComponent(data.Efficiency)}/${encodeURIComponent(
          data.PPH
        )}/${encodeURIComponent(data.workingHour)}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        propertiesData[0].EndDate = result[result.length - 1].PlanDate;
        propertiesData[0].PlanDetails = result;
        // toast.success(result);
        setPropertiesData((prevMovies) => [...propertiesData]);
      });
    //console.log(fData)
  };

  const changeProperties = () => {
    var data = getValues();
    data.learningCurve = selectedlearningCurve.value;

    if (data.Manpower === "") {
      toast.error("Please Input Manpower");
      return;
    }
    if (data.Efficiency === "") {
      toast.error("Please Input Efficiency");
      return;
    }
    if (data.workingHour === "") {
      toast.error("Please Input Working Hour");
      return;
    }

    instance
      .post(
        `PlanningDashboard/ChangeProperties/${encodeURIComponent(
          callPlanId
        )}/${encodeURIComponent(callJobId)}/${encodeURIComponent(
          data.Manpower
        )}/${encodeURIComponent(data.Efficiency)}/${encodeURIComponent(
          data.PPH
        )}/${encodeURIComponent(data.workingHour)}`
      )
      .then((res) => {
        var result = res.data.res;
        debugger;
        if (result === "Next") {
          toast.error("Next Plan Overflowing. Move next Plan Then tryc again.");
        } else {
          if (callPlanId) {
            productionBoardData.forEach((linedata) => {
              if (parseInt(linedata.LineId) === parseInt(callLineId)) {
                linedata.CalenderList.forEach((calenderData) => {
                  if (parseInt(calenderData.PlanId) === parseInt(callPlanId)) {
                    calenderData.Title = "";
                    calenderData.Tooltrip = "";
                    calenderData.PlanId = 0;
                    calenderData.JobId = 0;
                    calenderData.HolidayType = calenderData.Status;
                  }
                });
              }
            });
          }
          var PlanId = result.split("/")[0];
          var JobId = result.split("/")[1];
          var StartDate = result.split("/")[2];
          var EndDate = result.split("/")[3];
          var Duration = result.split("/")[4];
          var LineId = result.split("/")[5];
          var Title = result.split("/")[6];
          var ProdEndDate = result.split("/")[7];
          var ProdPCD = result.split("/")[8];
          productionBoardData.forEach((linedata) => {
            if (linedata.LineId === parseInt(LineId)) {
              linedata.CalenderList.forEach((calenderData) => {
                if (
                  new Date(calenderData.Date) >= new Date(StartDate) &&
                  new Date(calenderData.Date) <= new Date(EndDate)
                ) {
                  if (calenderData.Date === StartDate) {
                    calenderData.Tooltrip = Title;
                    var startDate = new Date(StartDate);
                    var endDate = new Date(EndDate);
                    var diffDays =
                      parseInt(
                        (endDate - startDate) / (1000 * 60 * 60 * 24),
                        10
                      ) + 1;
                    if (diffDays <= 2) {
                      calenderData.Title = Title.substr(0, 2) + "..";
                    } else if (diffDays <= 5) {
                      calenderData.Title = Title.substr(0, 8) + "..";
                    } else if (diffDays <= 7) {
                      calenderData.Title = Title.substr(0, 10) + "..";
                    } else if (diffDays <= 8) {
                      calenderData.Title = Title.substr(0, 15) + "..";
                    } else {
                      calenderData.Title = Title;
                    }
                  }

                  if (calenderData.HolidayType === "Weekend") {
                    calenderData.HolidayType = "Weekend";
                  } else if (calenderData.HolidayType === "Others") {
                    calenderData.HolidayType = "Others";
                  } else {
                    if (EndDate > ProdEndDate) {
                      calenderData.HolidayType = "ShipdateOverFlow";
                    } else if (StartDate < ProdPCD) {
                      calenderData.HolidayType = "PcddateOverFlow";
                    } else {
                      calenderData.HolidayType = "Planned";
                    }
                  }

                  calenderData.PlanId = PlanId;
                  calenderData.JobId = JobId;
                }
              });
            }
          });

          setProductionBoardData([]);
          setProductionBoardData((prevMovies) => [...productionBoardData]);
          toast.info("Successfully Changed Properties...!!!");

          GetJobData(selectedUnit.value);
        }
        setShowModalProp(false);
      });
    //console.log(fData)
  };

  const postAllDataPO = () => {
    if (selectedPOList.length > 0) {
      var shipdateArray = [];
      var pcdArray = [];
      selectedPOList.forEach((element) => {
        shipdateArray.push(element.shipdate);
        pcdArray.push(element.pcddate);
      });

      const shipDate = shipdateArray.reduce((acc, date) => {
        return acc && new Date(acc) < new Date(date) ? acc : date;
      }, "");
      const pcdDate = pcdArray.reduce((acc, date) => {
        return acc && new Date(acc) < new Date(date) ? acc : date;
      }, "");

      //if (poListDataForSplit.length > 0) {

      const masterData = {};
      masterData.id = 0;
      masterData.refJobId = masterId;
      masterData.jobtitle = jobNo;
      masterData.year = 0;
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.styleName = selectedStyle.label;
      masterData.operationid = selectedOperation.value;
      masterData.color = selectedColor.value;
      masterData.smv = smv;
      masterData.jobqty = quantity;
      masterData.addqtypctg = parseInt(percent);
      // masterData.pcd = "01-01-2021";
      // masterData.prodenddate = "01-01-2021";

      masterData.pcd = pcdDate;
      masterData.prodenddate = calbill(shipDate);

      masterData.pph = parseInt(pph);
      masterData.noofmachine = parseInt(mcNo);
      masterData.isplanned = 1;
      masterData.active = 1;
      masterData.learningCurveID = selectedlearningCurve.value;
      masterData.effeciency = effeciency;
      masterData.manpower = manPower;
      masterData.workingHour = workhr;
      masterData.capTypeId = capTypeGroup;
      masterData.isapproved = 0;
      masterData.splitStatus = 0;
      masterData.ischeck = 1;

      //console.log("Master Data" + masterData);

      const ratioData = {};

      const master = { ...masterData, ...globalValue };
      var len = data.length - 1;

      instance
        .post("Planning_unit/Pp_Jobs_Insert_Split", JSON.stringify(master))
        .then((res) => {
          if (res.data.res === "Duplicate found") {
            toast.error("Duplicate Found");
          } else {
            setMasterId(parseInt(res.data.res));
            // toast.success(`Successfully Saved`)

            // if (jobDataForSplit.length > 0) {
            if (poListDataForSplit.length > 0) {
              productionBoardData.forEach((linedata) => {
                if (parseInt(linedata.LineId) === parseInt(callLineId)) {
                  linedata.CalenderList.forEach((calenderData) => {
                    if (
                      parseInt(calenderData.PlanId) === parseInt(callPlanId)
                    ) {
                      calenderData.Title = "";
                      calenderData.Tooltrip = "";
                      calenderData.PlanId = 0;
                      calenderData.JobId = 0;
                      calenderData.HolidayType = calenderData.Status;
                    }
                  });
                }
              });
              var fdata = {
                p_TR: "N",
                p_Line_ID: callLineId,
                P_Unit_Id: selectedUnit.value,
                p_START_DATE: jobDataForSplit[0].StartDate,
                p_Job_Id: callJobId,
                P_Plan_Id: callPlanId,
                ...globalValue,
              };
              //console.log(fdata);
              instance
                .post(
                  "PlanningDashboard/CreatePlanSplit",
                  JSON.stringify(fdata)
                )
                .then((res) => {
                  if (callPlanId) {
                    productionBoardData.forEach((linedata) => {
                      if (parseInt(linedata.LineId) === parseInt(callLineId)) {
                        linedata.CalenderList.forEach((calenderData) => {
                          if (
                            parseInt(calenderData.PlanId) ===
                            parseInt(callPlanId)
                          ) {
                            calenderData.Title = "";
                            calenderData.Tooltrip = "";
                            calenderData.PlanId = 0;
                            calenderData.JobId = 0;
                            calenderData.HolidayType = calenderData.Status;
                          }
                        });
                      }
                    });
                  }
                  var result = res.data.res;
                  var PlanId = result.split("/")[0];
                  var JobId = result.split("/")[1];
                  var StartDate = result.split("/")[2];
                  var EndDate = result.split("/")[3];
                  var Duration = result.split("/")[4];
                  var LineId = result.split("/")[5];
                  var Title = result.split("/")[6];
                  var ProdEndDate = result.split("/")[7];
                  var ProdPCD = result.split("/")[8];
                  productionBoardData.forEach((linedata) => {
                    if (linedata.LineId === parseInt(LineId)) {
                      linedata.CalenderList.forEach((calenderData) => {
                        if (
                          new Date(calenderData.Date) >= new Date(StartDate) &&
                          new Date(calenderData.Date) <= new Date(EndDate)
                        ) {
                          if (calenderData.Date === StartDate) {
                            calenderData.Tooltrip = Title;
                            var startDate = new Date(StartDate);
                            var endDate = new Date(EndDate);
                            var diffDays =
                              parseInt(
                                (endDate - startDate) / (1000 * 60 * 60 * 24),
                                10
                              ) + 1;
                            if (diffDays <= 2) {
                              calenderData.Title = Title.substr(0, 2) + "..";
                            } else if (diffDays <= 5) {
                              calenderData.Title = Title.substr(0, 8) + "..";
                            } else if (diffDays <= 7) {
                              calenderData.Title = Title.substr(0, 10) + "..";
                            } else if (diffDays <= 8) {
                              calenderData.Title = Title.substr(0, 15) + "..";
                            } else {
                              calenderData.Title = Title;
                            }
                          }

                          if (calenderData.HolidayType === "Weekend") {
                            calenderData.HolidayType = "Weekend";
                          } else if (calenderData.HolidayType === "Others") {
                            calenderData.HolidayType = "Others";
                          } else {
                            if (EndDate > ProdEndDate) {
                              calenderData.HolidayType = "ShipdateOverFlow";
                            } else if (StartDate < ProdPCD) {
                              calenderData.HolidayType = "PcddateOverFlow";
                            } else {
                              calenderData.HolidayType = "Planned";
                            }
                          }

                          calenderData.PlanId = PlanId;
                          calenderData.JobId = JobId;
                        }
                      });
                    }
                  });

                  setProductionBoardData([]);
                  setProductionBoardData((prevMovies) => [
                    ...productionBoardData,
                  ]);
                  toast.info("Successfully Job Splitted and Planned");

                  GetJobData(selectedUnit.value);
                })
                .catch((error) => console.log(error));

              poListDataForSplit.forEach((data) => {
                if (data.tableData.checked) {
                  instance
                    .post(
                      "Planning_unit/Pp_Jobs_PO_Insert",
                      JSON.stringify({
                        id: data.jobdetailid,
                        jobid: parseInt(res.data.res),
                        pono: data.po,
                        color: data.color,
                        sizeId: data.sizeId,
                        sizeName: data.sizeName,
                        qty: data.planned,
                        pcd: data.pcddate,
                        shipdate: data.shipdate,
                        active: 1,
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                    )
                    .then((res) => {});
                }
              });
              handleCloseModal(true);
            } else {
              toast.error(`Details data not found`);
            }
          }
        });
    } else {
      toast.error("Please select a Color");
    }
  };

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

  const getColor = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(
        `Common/get_po_color_by_buyer_season_style/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const getSMV = (val) => {
    var style = selectedStyle.value;
    setSMV(0);
    return instance
      .post(
        `Planning_unit/style_smv_by_operation/${encodeURIComponent(
          style
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setSMV(res.data.res[0].smv);
      });
  };

  const loadPoOptions = (val) => {
    return instance
      .post(
        `Common/PObyBuyerSeasonStyle/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          val
        )}`
      )
      .then((res) => {
        setpoOption(res.data.res);
      });
  };
  const loadLearningCurve = () => {
    return instance.post("Common/get_learning_curve").then((res) => {
      setlearningCurve(res.data.res);
    });
  };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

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

  // const loadYear = () => {
  //   return instance.post("Common/GetYear").then((res) => {
  //     setYearValue(res.data.res);
  //     var currentYear = new Date().getFullYear();

  //     res.data.res.filter((element) => {
  //       if (element.label == currentYear) {
  //         setSelecteYear({ label: element.label, value: element.value });
  //       }
  //     });
  //   });
  // };

  // ------------------------ Split End -----------------

  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "white",
  };
  const tableStyle = {
    fontSize: "15px",
    fontWeight: "700",
  };
  useEffect(() => {
    // const reloadCount = localStorage.getItem("planningBoard");
    // if (reloadCount < 1) {
    //   localStorage.setItem("planningBoard", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("planningBoard");
    // }
    loadUnitName();
    loadFromdateTodate();
    calbill();
    getOptionData();
    setTimeout(function () {
      $("#Search").trigger("click");
    }, 500);
  }, []);

  function calbill() {
    var myDate = new Date();
    //console.log(myDate);
    var d = myDate.getDate();
    var m = myDate.getMonth();
    m += 1;
    var y = myDate.getFullYear();

    var newdate = y + "-" + m + "-" + d;
    setPoFindingDate(newdate);
    return newdate;
  }
  const loadUnitName = () => {
    debugger;
    return instance.post(`Common/GetDropDownFloorName`).then((res) => {
      setSelectedUnit(res.data.res[0]);
      GetJobData(res.data.res[0].value);
      setUnitData(res.data.res);
      loadFloorName(res.data.res[0].label);
    });
  };
  const loadFloorName = (label) => {
    return instance
      .post(`PlanningDashboard/GetFloorByUnit/${encodeURIComponent(label)}`)
      .then((res) => {
        setSelectedFloor(res.data.res[0]);
        setFloorData(res.data.res);
      });
  };
  const loadFromdateTodate = () => {
    return instance.post(`PlanningDashboard/GetFromDateTodate`).then((res) => {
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
  const [CalLineId, setCalLineId] = useState(null);
  const [callPlanId, setCallPlanId] = useState(null);
  const [callJobId, setCallJobId] = useState(null);
  const [callLineId, setCallLineId] = useState(null);
  const [callLineName, setCallLineName] = useState(null);

  const closeContextMenu = (e) => {
    $("#contextmenu").hide();
  };

  const singleClick = (JobId, PlanId, LineId, LineName) => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();
    setCallPlanId(PlanId);
    setCallJobId(JobId);
    setCallLineId(LineId);
    setCallLineName(LineName);
    setData([]);
    setPlandata([]);
    setPodata([]);
    instance
      .post(
        `Planning_unit/get_planndetails_by_plannid_for_dashboard/${encodeURIComponent(
          PlanId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        var achive = 0;
        debugger;
        result[0].PlannDetails.forEach((element) => {
          achive += element.Achievement;
        });
        var a = {
          achive: achive,
        };
        result[0] = {
          ...result[0],
          ...a,
        };
        setPlandata(result);
        $("div.fixTableHead").scrollLeft(left);
        $("div.fixTableHead").scrollTop(top);
        if (imageCheck) {
          $(".Image").show();
        } else {
          $(".Image").hide();
        }
      });
    debugger;
    instance
      .post(
        `Planning_unit/get_job_by_jobid_for_dashboard/${encodeURIComponent(
          JobId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        console.log(result);
        setPodata(result);
        $("div.fixTableHead").scrollLeft(left);
        $("div.fixTableHead").scrollTop(top);
        if (imageCheck) {
          $(".Image").show();
        } else {
          $(".Image").hide();
        }
      });

    instance
      .post(`PlanningDashboard/GetProperties/${encodeURIComponent(PlanId)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        // setDayBalanceData(result[0].PlanDetails[result[0].PlanDetails.length-1].TotalBal)
        // console.log(result[0].PlanDetails[result[0].PlanDetails.length-1].TotalBal);
        productionBoardData.forEach((element) => {
          debugger;
          if (parseInt(element.LineId) === parseInt(LineId)) {
            element.DueProd =
              result[0].PlanDetails[result[0].PlanDetails.length - 1].TotalBal;
          }
        });
        setProductionBoardData([]);
        setProductionBoardData((prevMovies) => [...productionBoardData]);
        $("div.fixTableHead").scrollLeft(left);
        $("div.fixTableHead").scrollTop(top);
        if (imageCheck) {
          $(".Image").show();
        } else {
          $(".Image").hide();
        }
      });
  };

  const handleDoubleClick = (eY, eX, JobId, PlanId, LineId, LineName) => {
    setCallPlanId(PlanId);
    setCallJobId(JobId);
    setCallLineId(LineId);
    setCallLineName(LineName);
    $("#contextmenu")
      .css({
        top: eY + "px",
        left: eX + "px",
      })
      .show();
  };

  const [clickCount, setClickCount] = useState(0);
  const [singleClickTimer, setSingleClickTimer] = useState("");

  const handleClicks = (e, JobId, PlanId, LineId, LineName) => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();
    var ClickCount = clickCount + 1;
    setClickCount(ClickCount);
    if (ClickCount === 1) {
      setSingleClickTimer(
        setTimeout(
          function () {
            setClickCount(0);
            singleClick(JobId, PlanId, LineId, LineName);
          }.bind(this),
          300
        )
      );
    } else if (ClickCount === 2) {
      clearTimeout(singleClickTimer);
      setClickCount(0);
      handleDoubleClick(e.pageY, e.pageX, JobId, PlanId, LineId, LineName);
      //toast.error("Plan Id=" + clickCount);
      return;
    }
  };
  $(".fixTableHead").scroll(function () {
    $("#contextmenu").hide();
  });

  const handleCloseStyleModal = (value) => {
    ////debugger;
    if (value === true) {
      setShowStyleDetailsModal(false);
    }
    setStyleInfoData([]);
    setSizeData([]);
    // setAditionData([]);
  };

  const deletePlan = () => {
    // console.log(CalLineId);

    $("#contextmenu").hide();

    //alert("Plan Id=" + callPlanId);
    var fdata = {
      p_TR: "D",
      p_Line_ID: callLineId,
      P_Unit_Id: selectedUnit.value,
      p_START_DATE: null,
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
                  .post("PlanningDashboard/CreatePlan", JSON.stringify(fdata))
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

                    if (result) {
                      productionBoardData.forEach((linedata) => {
                        if (parseInt(linedata.LineId) === parseInt(LineId)) {
                          linedata.CalenderList.forEach((calenderData) => {
                            if (
                              parseInt(calenderData.PlanId) === parseInt(PlanId)
                            ) {
                              calenderData.Title = "";
                              calenderData.Tooltrip = "";
                              calenderData.PlanId = 0;
                              calenderData.JobId = 0;
                              calenderData.HolidayType = calenderData.Status;
                            }
                          });
                        }
                      });
                    }

                    // console.log(result)

                    setProductionBoardData([]);
                    setProductionBoardData((prevMovies) => [
                      ...productionBoardData,
                    ]);
                    toast.info("Successfully returned");
                    setPlandata([]);
                    setData([]);
                    setPodata([]);
                    GetJobData(selectedUnit.value);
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

  const handleJobDetails = (JobId) => {
    setData([]);
    setPlandata([]);
    setPodata([]);
    return instance
      .post(
        `Planning_unit/get_job_by_jobid_for_dashboard/${encodeURIComponent(
          JobId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setData(result);
      });
  };

  // ---------------New code added by mahedi--------------
  var sizeColumns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) => rowData.tableData?.id + 1,
    },
    {
      title: "size",
      field: "sizename",
    },
  ];

  var aditionColumns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) => rowData.tableData?.id + 1,
    },
    {
      title: "Additional Information",
      field: "operationName",
    },
  ];

  const GetStyleInfoSingleClick = (
    JobId,
    PlanId,
    LineId,
    Planner,
    LineName
  ) => {
    debugger;
    //new code added by mahedi
    setStyleInfoData([]);
    setSizeData([]);
    // setAditionData([]);
    var vStyleTotalSmv = 0;
    instance
      .post(
        `PlanningDashboard/get_style_planing_board/${encodeURIComponent(JobId)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result != null) {
          setStyleInfoData(result);

          // const filteredSizeList =
          //   result?.[0]?.sizegrouplist?.[0]?.sizelist
          //     ?.filter((item) => item.iscommon === 1 && item.active === 1)
          //     ?.sort((a, b) => a.slno - b.slno) || [];

          // setSizeData(filteredSizeList);
          result?.[0]?.itemdetails?.map((e) => {
            vStyleTotalSmv = parseFloat(vStyleTotalSmv) + parseFloat(e.smv);
          });

          setStyleTotalSmv(parseFloat(vStyleTotalSmv).toFixed(2));
        }
        setShowStyleDetailsModal(true);
      });
  };
  // ---------------New code added by mahedi--------------

  const GetJobData = (value) => {
    instance
      .post(
        `PlanningDashboard/GetAllJobs/null/null/null/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setJobData(result);
        // console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const productionBoardFind = () => {
    setImageCheck(true);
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
            `PlanningDashboard/GetProductionDashboardView/${encodeURIComponent(
              selectedUnit.label
            )}/${encodeURIComponent(fromdate)}/${encodeURIComponent(
              todate
            )}/${encodeURIComponent(FloorName)}`
          )
          .then((res) => {
            var result = JSON.parse(res.data.res);
            // console.log(res.data.res);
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

  const [durationEndDate, setDurationEndDate] = useState("");

  function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
    var planId = ev.target.parentNode.id;
    var LineId = planId.split("/")[0];
    var LineDate = planId.split("/")[1];
    setDragLinePlanId(planId.split("/")[2]);
    setDragLineJobId(planId.split("/")[3]);
    setDragLineId(LineId);
    setDragLineDate(LineDate);
    if (ev.target.parentNode.id) {
      document.getElementById(ev.target.parentNode.id).style.backgroundColor =
        "#ebedef";
    }
  }
  const handleMaterialStatus = () => {
    debugger;
    const win = window.open(
      "/#/planning/material-status/" + callJobId,
      "_blank"
    );
    win.focus();

    // loadLearningCurve();
    // return instance
    //   .post(`PlanningDashboard/GetProperties/${callPlanId}`)
    //   .then((res) => {
    //     var result = JSON.parse(res.data.res);
    //     setEffeciency(result[0].Effeciency);
    //     setManPower(result[0].Manpower);
    //     setSMV(result[0].SMV);
    //     setPPH(result[0].PPH);
    //     setWorkingHour(result[0].WorkingHour);
    //     setSelectelearningCurve({
    //       label: result[0].Title == undefined ? 0 : result[0].Title,
    //       value:
    //         result[0].LearningCurveID == undefined
    //           ? 0
    //           : result[0].LearningCurveID,
    //     });
    //     debugger;
    //     setIsDisabled(result[0].PlanDetails[0].Type === 0 ? true : false);
    //     setPropertiesData(result);
    //     var total = 0;
    //     result[0].PlanDetails.forEach((element) => {
    //       total += element.Achievement;
    //     });
    //     setTotalAchive(total);
    //   });
  };
  const handleProperties = () => {
    loadLearningCurve();
    return instance
      .post(`PlanningDashboard/GetProperties/${encodeURIComponent(callPlanId)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setEffeciency(result[0].Effeciency);
        setManPower(result[0].Manpower);
        setSMV(result[0].SMV);
        setPPH(result[0].PPH);
        setWorkingHour(result[0].WorkingHour);
        setSelectelearningCurve({
          label: result[0].Title == undefined ? 0 : result[0].Title,
          value:
            result[0].LearningCurveID == undefined
              ? 0
              : result[0].LearningCurveID,
        });
        debugger;
        setIsDisabled(result[0].PlanDetails[0].Type === 0 ? true : false);
        setPropertiesData(result);
        var total = 0;
        result[0].PlanDetails.forEach((element) => {
          total += element.Achievement;
        });
        setTotalAchive(total);
      });
  };

  const handleGraph = () => {
    loadLearningCurve();
    return instance
      .post(`PlanningDashboard/GetProperties/${encodeURIComponent(callPlanId)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        // console.log("From Graph", result[0].PlanDetails[0].PlanDate);
        // console.log("From Graph", result[0].PlanDetails);
        setEffeciency(result[0].Effeciency);
        setManPower(result[0].Manpower);
        setSMV(result[0].SMV);
        setPPH(result[0].PPH);
        setWorkingHour(result[0].WorkingHour);
        setSelectelearningCurve({
          label: result[0].Title == undefined ? 0 : result[0].Title,
          value:
            result[0].LearningCurveID == undefined
              ? 0
              : result[0].LearningCurveID,
        });
        debugger;
        setIsDisabled(result[0].PlanDetails[0].Type === 0 ? true : false);
        setPropertiesData(result);
        var total = 0;
        result[0].PlanDetails.forEach((element) => {
          total += element.Achievement;
        });
        setTotalAchive(total);

        setChartDatalist(result);
      });
  };

  // const loadJobData = () => {

  //   console.log(callJobId, callPlanId);

  // }
  const getJobColor = (JobTitle) => {
    var color = JobTitle.split("/");
    if (color.length > 1) {
      return "Red";
    }
    return "Black";
  };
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
    if (status === "ShipdateOverFlow") {
      return "-webkit-linear-gradient(black, rgb(242 61 140),rgb(149 97 120), #d3edff,  #d3edff, #d3edff,#d3edff, rgb(149 97 120), rgb(242 61 140), black)";
    }
    if (status === "PcddateOverFlow") {
      return "-webkit-linear-gradient(black, rgb(163 53 209), rgb(142 89 165), #d3edff,  #d3edff, #d3edff,#d3edff, rgb(142 89 165), rgb(163 53 209), black)";
    }
    if (status === "PlannedOverProduction") {
      return "-webkit-linear-gradient(black, rgb(101 190 237),rgb(110 205 201), #d3edff, yellow,yellow,#d3edff, rgb(110 205 201), rgb(101 190 237), black)";
    }
    if (status === "PlannedLowProduction") {
      return "-webkit-linear-gradient(black, rgb(101 190 237),rgb(110 205 201), #d3edff, red,red,#d3edff, rgb(110 205 201), rgb(101 190 237), black)";
    }
    if (status === "PlannedRightProduction") {
      return "-webkit-linear-gradient(black, rgb(101 190 237),rgb(110 205 201), #d3edff, #07f307,#07f307,#d3edff, rgb(110 205 201), rgb(101 190 237), black)";
    }
    if (status === "ShipdateOverFlowOverProduction") {
      return "-webkit-linear-gradient(black, rgb(242 61 140),rgb(149 97 120), #d3edff,  yellow,yellow,#d3edff, rgb(149 97 120), rgb(242 61 140), black)";
    }
    if (status === "ShipdateOverFlowLowProduction") {
      return "-webkit-linear-gradient(black, rgb(242 61 140),rgb(149 97 120), #d3edff, red,red,#d3edff, rgb(149 97 120), rgb(242 61 140), black)";
    }
    if (status === "ShipdateOverFlowRightProduction") {
      return "-webkit-linear-gradient(black, rgb(242 61 140),rgb(149 97 120), #d3edff, #07f307,#07f307,#d3edff, rgb(149 97 120), rgb(242 61 140), black)";
    }
    if (status === "PcddateOverFlowOverProduction") {
      return "-webkit-linear-gradient(black, rgb(163 53 209), rgb(142 89 165), #d3edff,  yellow,yellow,#d3edff, rgb(142 89 165), rgb(163 53 209), black)";
    }
    if (status === "PcddateOverFlowLowProduction") {
      return "-webkit-linear-gradient(black, rgb(163 53 209), rgb(142 89 165), #d3edff, red,red,#d3edff, rgb(142 89 165), rgb(163 53 209), black)";
    }
    if (status === "PcddateOverFlowRightProduction") {
      return "-webkit-linear-gradient(black, rgb(163 53 209), rgb(142 89 165), #d3edff, #07f307,#07f307,#d3edff, rgb(142 89 165), rgb(163 53 209), black)";
    }
    if (status === "DeletedProductionOrder") {
      return "-webkit-linear-gradient(top, black, rgb(1 10 14), rgb(6 24 23), rgb(211, 237, 255), rgb(211, 237, 255), rgb(211, 237, 255), rgb(211, 237, 255), rgb(2 24 23), rgb(2 10 14), black)";
    }
    if (status === "FakePO") {
      return "-webkit-linear-gradient(top, black 0%, #757272ff 15%, #dad4d4ff 40%, #cfcfcf 50%, #cfcfcf 60%, #a3a3a3 75%, #dad4d4ff 85%, black 100%)";
    }
    return "#ebedef";
  };

  function drop(ev) {
    ev.preventDefault();

    var backgroundColor = ev.target.style.backgroundColor;
    if (backgroundColor === "red" || backgroundColor === "yellow") {
      toast.error("Sorry! You can not Plan on offday.");
      return;
    } else {
      //#ebedef

      // $(dragNode).css('background-color', 'white');
      //dragNode.style.backgroundColor="white";
      if (ev.target.style.backgroundColor === "rgb(235, 237, 239)") {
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

        instance
          .post(
            `PlanningDashboard/GetDurationEndDate/${encodeURIComponent(
              JobId
            )}/${encodeURIComponent(PlanDate)}`
          )
          .then((res) => {
            var isplanned = false;
            var result = res.data.res;
            var Duration = result.split("/")[0];
            var EndDate = result.split("/")[1];
            var BoardPlanId = result.split("/")[2];
            var ProdEndDate = result.split("/")[3];
            // if(parseInt(dragLineId)===parseInt(lineId) || dragLineDate === PlanDate){
            //   if(parseInt(dragLineId)===parseInt(lineId)){

            //   isplanned=true;
            // }else{
            productionBoardData.forEach((linedata) => {
              if (parseInt(linedata.LineId) === parseInt(lineId)) {
                linedata.CalenderList.forEach((calenderData) => {
                  if (
                    calenderData.Date >= PlanDate &&
                    calenderData.Date <= EndDate
                  ) {
                    if (calenderData.PlanId > 0) {
                      //  if(parseInt(dragLineJobId)===parseInt(JobId) || P_PlanId===BoardPlanId){
                      //  if(parseInt(dragLineId)===parseInt(lineId) || dragLineDate === PlanDate){
                      //   isplanned=true;
                      // }else{
                      //  isplanned=false
                      // }

                      // //  if(parseInt(dragLineJobId)===parseInt(JobId) || P_PlanId===BoardPlanId){
                      //   //  if(parseInt(dragLineId)===parseInt(lineId) || dragLineDate === PlanDate){
                      //   //   isplanned=true;
                      //   // }else{
                      //     isplanned=false
                      //     // }
                      isplanned = false;
                      return;
                    } else {
                      isplanned = true;
                    }
                  }
                });
              }
            });
            // }

            if (isplanned === true) {
              if (
                parseInt(planId.split("/")[3]) !== 0 &&
                parseInt(planId.split("/")[3]) !== parseInt(dragLineJobId)
              ) {
                toast.error("Already Planned");
                return;
              }
              if (lineId && PlanDate && JobId) {
                var fdata = {
                  p_TR: "N",
                  p_Line_ID: lineId,
                  P_Unit_Id: selectedUnit.value,
                  p_START_DATE: PlanDate,
                  p_Job_Id: JobId,
                  P_Plan_Id: P_PlanId,
                  ...globalValue,
                };
                //console.log(fdata);
                instance
                  .post("PlanningDashboard/CreatePlan", JSON.stringify(fdata))
                  .then((res) => {
                    //var s = res.data.res;
                    // productionBoardFind()

                    var result = res.data.res;

                    if (result === "Already Planned") {
                      toast.error("Already Planned this job....!!!");
                    } else if (result === "Already") {
                      toast.error("You Can Not Plan here.");
                    } else {
                      if (P_PlanId) {
                        productionBoardData.forEach((linedata) => {
                          if (parseInt(linedata.LineId) === parseInt(PLineId)) {
                            linedata.CalenderList.forEach((calenderData) => {
                              if (
                                parseInt(calenderData.PlanId) ===
                                parseInt(P_PlanId)
                              ) {
                                calenderData.Title = "";
                                calenderData.Tooltrip = "";
                                calenderData.PlanId = 0;
                                calenderData.JobId = 0;
                                calenderData.HolidayType = calenderData.Status;
                              }
                            });
                          }
                        });
                      }
                      var PlanId = result.split("/")[0];
                      var JobId = result.split("/")[1];
                      var StartDate = result.split("/")[2];
                      var EndDate = result.split("/")[3];
                      var Duration = result.split("/")[4];
                      var LineId = result.split("/")[5];
                      var Title = result.split("/")[6];
                      var ProdEndDate = result.split("/")[7];
                      var ProdPCD = result.split("/")[8];
                      // console.log(result)
                      productionBoardData.forEach((linedata) => {
                        if (linedata.LineId === parseInt(LineId)) {
                          linedata.CalenderList.forEach((calenderData) => {
                            if (
                              new Date(calenderData.Date) >=
                                new Date(StartDate) &&
                              new Date(calenderData.Date) <= new Date(EndDate)
                            ) {
                              if (calenderData.Date === StartDate) {
                                calenderData.Tooltrip = Title;
                                var startDate = new Date(StartDate);
                                var endDate = new Date(EndDate);
                                var diffDays =
                                  parseInt(
                                    (endDate - startDate) /
                                      (1000 * 60 * 60 * 24),
                                    10
                                  ) + 1;
                                if (diffDays <= 2) {
                                  calenderData.Title =
                                    Title.substr(0, 2) + "..";
                                } else if (diffDays <= 5) {
                                  calenderData.Title =
                                    Title.substr(0, 8) + "..";
                                } else if (diffDays <= 7) {
                                  calenderData.Title =
                                    Title.substr(0, 10) + "..";
                                } else if (diffDays <= 8) {
                                  calenderData.Title =
                                    Title.substr(0, 15) + "..";
                                } else {
                                  calenderData.Title = Title;
                                }
                              }

                              if (calenderData.HolidayType === "Weekend") {
                                calenderData.HolidayType = "Weekend";
                              } else if (
                                calenderData.HolidayType === "Others"
                              ) {
                                calenderData.HolidayType = "Others";
                              } else {
                                if (EndDate > ProdEndDate) {
                                  calenderData.HolidayType = "ShipdateOverFlow";
                                } else if (StartDate < ProdPCD) {
                                  calenderData.HolidayType = "PcddateOverFlow";
                                } else {
                                  calenderData.HolidayType = "Planned";
                                }
                              }

                              calenderData.PlanId = PlanId;
                              calenderData.JobId = JobId;
                            }
                          });
                        }
                      });

                      setProductionBoardData([]);
                      setProductionBoardData((prevMovies) => [
                        ...productionBoardData,
                      ]);
                      toast.info("Successfully Planned");
                      GetJobData(selectedUnit.value);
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
        toast.info("You Already Planned here. Can't plan here again");
      }
    }
  }

  const loadChangeHistory = () => {
    debugger;
    return instance
      .post(
        `PlanningDashboard/get_po_changes_history/${encodeURIComponent(
          fromdatePoChange
        )}/${encodeURIComponent(todatePoChange)}/${encodeURIComponent(
          selectedUnit.value
        )}/${2}`
      )

      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setPoChangeHistory(result);
          setPoChangeView(1);
        } else {
          toast.error("No Changes Found");
          setPoChangeView(0);
        }
      });
  };

  const handleViewAanotherPage = () => {
    debugger;
    const win = window.open(
      `/#/planning-visual-board-view-new/${encodeURIComponent(
        fromdate
      )}/${encodeURIComponent(todate)}`,
      "_blank"
    );
  };

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div
            id="collapseOne"
            className="collapse show"
            aria-labelledby="headingOne"
            data-parent="#accordion"
          >
            <div className="card-body">
              <div
                style={{
                  backgroundColor: "#b6e2b6",
                  paddingTop: "5px",
                  //   color: "White",
                }}
                className="form-row"
              >
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required"> Floor: </label>
                    </div>
                    <div className="col-lg-8">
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
                            options={unitData ? unitData : []}
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                GetJobData(val.value),
                                setSelectedUnit({
                                  label: val.label,
                                  value: val.value,
                                }),

                                setTimeout(function () {
                                  $("#Search").trigger("click");
                                }, 500),
                                setSelectedFloor({
                                  label: "",
                                  value: "",
                                }),
                                loadFloorName(val.label)
                              );
                            }}
                            value={{
                              label: selectedUnit.label,
                              value: selectedUnit.value,
                            }}
                            defaultValue={{
                              label: selectedUnit.label,
                              value: selectedUnit.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        From Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        defaultValue={fromdate}
                        value={fromdate || ""}
                        onChange={handelFromDateChange}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                {/* <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label required">
                        To Date:{" "}
                      </label>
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
                  </div>
                </div> */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-3 text-right">
                      <label className="control-label required">
                        To Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-6">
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
                    <div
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
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-5">
                  <ul className="list-inline mb-1 pull-right">
                    <li className="list-inline-item">
                      <button
                        style={{ borderRadius: "4px" }}
                        id="viewChanges"
                        type="button"
                        className="btn btn-light"
                        // style={{backgroundColor:"#73cbdf"}}
                        onClick={(e) => {
                          setPoChangeHistory([]);
                          setShowPoChangeHistory(true);
                          setFromDatePoChange(fromdate);
                          setToDatePoChange(todate);
                        }}
                        data-placement="top"
                        title="View Changes"
                      >
                        <i className="fa fa-plus"></i>
                        View Changes
                      </button>
                    </li>
                    <li className="list-inline-item">
                      <button
                        style={{ borderRadius: "4px" }}
                        id="viewChanges"
                        type="button"
                        className="btn btn-warning"
                        onClick={() => handleViewAanotherPage()}
                      >
                        <i className="fa fa-plus"></i>
                        Visual Board
                      </button>
                    </li>

                    <li className="list-inline-item">
                      <button
                        id="Search"
                        type="button"
                        className="btn btn-primary"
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
                        className="btn btn-danger"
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
                        className="btn btn-info"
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
                          <b style={{ whiteSpace: "nowrap" }}>Line Name:</b>
                        </h5>
                      </th>
                    ) : null}
                    <th
                      key={500 + 1}
                      style={{
                        verticalAlign: "middle",
                        textAlign: "center",
                        fontSize: "10px",
                        fontWeight: "700",
                        background: "blue",
                        color: "white",
                      }}
                      rowSpan={3}
                      className="linetext sticky-col second-col"
                    >
                      {" "}
                    </th>
                    {productionBoardData[0] &&
                      productionBoardData[0].CalenderList.map(
                        (element, idx, arr) => {
                          return (
                            // element.Day == arr[element.Colspan - 3].Day
                            element.Date == element.HasDate && (
                              <th
                                colSpan={element.Colspan}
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
                                    {element.DayMonth}
                                  </b>
                                </h5>
                              </th>
                            )
                          );
                        }
                      )}
                  </tr>
                  <tr style={{ textAlign: "center" }} key={2}>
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
                  </tr>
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
                                <b>{element.DayName}</b>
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
                            }}
                          >
                            <span
                              style={{
                                fontSize: "10px",
                                fontWeight: "bold",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {element.LineName}
                            </span>
                          </td>
                          <td
                            key={idx + 1000}
                            className="sticky-col second-col"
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
                                  element.DueProd !== 0 &&
                                    setShowModalProp(true);
                                  handleProperties();
                                  $("#contextmenu").hide();
                                }
                              }}
                            >
                              {" "}
                              <u>{element.DueProd}</u>{" "}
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
                                id={
                                  element.LineId +
                                  "/" +
                                  elem.Date +
                                  "/" +
                                  elem.PlanId +
                                  "/" +
                                  elem.JobId
                                }
                                key={
                                  id +
                                  "/" +
                                  element.LineId +
                                  "/" +
                                  elem.Date +
                                  "/" +
                                  elem.PlanId +
                                  "/" +
                                  elem.JobId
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
                                    elem.HolidayType === "ShipdateOverFlow" ||
                                    elem.HolidayType === "PcddateOverFlow" ||
                                    elem.HolidayType ===
                                      "PlannedOverProduction" ||
                                    elem.HolidayType ===
                                      "PlannedLowProduction" ||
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
                                      "PcddateOverFlowRightProduction" ||
                                    elem.HolidayType === "FakePO" ||
                                    elem.HolidayType ===
                                      "DeletedProductionOrder"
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
                                  <span
                                    style={{ position: "relative" }}
                                    id={elem.PlanId + "/" + elem.JobId}
                                  >
                                    <a
                                      className="snapchat"
                                      style={{ margin: "5px 5px 0 -2px;" }}
                                    >
                                      <span
                                        className="spanjob"
                                        style={{
                                          color:
                                            elem.HolidayType ===
                                            "DeletedProductionOrder"
                                              ? "red"
                                              : elem.IsReadyForCutting ===
                                                  "1" ||
                                                elem.IsReadyForCutting === "1"
                                              ? "blue"
                                              : "Black",
                                        }}
                                        onMouseOver={(e) => {
                                          setStyleImageData((f) => []);
                                          instance
                                            .post(
                                              `PlanningDashboard/GetJobStyleImage/${encodeURIComponent(
                                                elem.JobId
                                              )}`
                                            )
                                            .then((res) => {
                                              setStyleImageData((f) => []);
                                              var result = res.data.res;
                                              console.log(
                                                "Style Image Data",
                                                result,
                                                elem.JobId
                                              );

                                              setStyleImageData(
                                                JSON.parse(res.data.res)
                                              );
                                            });
                                        }}
                                        title={elem.Tooltrip}
                                        onClick={(e) =>
                                          handleClicks(
                                            e,
                                            elem.JobId,
                                            elem.PlanId,
                                            element.LineId,
                                            element.LineName
                                          )
                                        }
                                      >
                                        {elem.HolidayType ===
                                        "DeletedProductionOrder" ? (
                                          <del>{elem.Title}</del>
                                        ) : (
                                          elem.Title
                                        )}
                                      </span>
                                      <img
                                        className="Image"
                                        src={
                                          styleImageData &&
                                          styleImageData.length > 0
                                            ? ImageBaseURL +
                                              styleImageData[0].FrontImageSrc
                                            : defaultImageSrc
                                        }
                                      />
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
              {/* <Button
                variant="primary"
                className="loadJob"
                onClick={() => GetJobData(selectedUnit.value)}
              >
                Load job
              </Button> */}
              {podata.length > 0 && (
                <div>
                  <div style={{ border: "1px solid black" }}>
                    <span>
                      <h3 className="jobDetails">Job Details</h3>
                    </span>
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
                            textAlign: "left",
                            fontSize: "10px",
                          }}
                        >
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Job : {podata[0].jobtitle}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Buyer : {podata[0].buyer}
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            {/* PCD : {podata[0].pcd} */}
                            Eff : {podata[0].Effeciency}
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            {/* End Date : {podata[0].ProdEndDate} */}
                            Extra % : {podata[0].AddQtyPctg}
                          </th>
                        </tr>
                        <tr
                          style={{
                            verticalAlign: "middle",
                            textAlign: "left",
                            fontSize: "10px",
                          }}
                        >
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Style : {podata[0].Style}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            SMV : {podata[0].SMV}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            PPH : {podata[0].PPH}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Qty : {podata[0].JobQty}
                          </th>
                        </tr>
                        <tr
                          style={{
                            verticalAlign: "middle",
                            textAlign: "left",
                            fontSize: "10px",
                          }}
                        >
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            L-Curve : {podata[0].learningCurve}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            MP : {podata[0].Manpower}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Line Name : {callLineName}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Operation : {podata[0].OperationId}
                          </th>
                        </tr>
                        <tr
                          style={{
                            verticalAlign: "middle",
                            textAlign: "left",
                            width: "100%",
                            fontSize: "10px",
                          }}
                        >
                          <th
                            Colspan={4}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Style Description :{" "}
                            {podata[0]?.jobDetails[0]?.Proto}
                            {/* Style Name : {podata[0].Proto} */}
                          </th>
                        </tr>
                      </thead>
                    </table>
                  </div>

                  {/* )}
           
           {data.length>0 &&(   */}

                  <div
                    style={{
                      width: "100%",
                      height: "300px",
                      overflow: "auto",
                      border: "1px solid black",
                    }}
                    className="fixTableHead"
                  >
                    <table
                      className="table table-bordered mytable1"
                      style={{ background: "white" }}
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
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            PO
                          </th>

                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Color
                          </th>
                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Size
                          </th>
                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            PO.Qty
                          </th>
                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Buy Date
                          </th>
                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            PCD
                          </th>
                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Ship Date
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {podata[0].jobDetails.length > 0 ? (
                          podata[0].jobDetails.map((job, index) => (
                            <tr data-index={index} key={index}>
                              <td
                                key={
                                  job.Id + "/+" + job.JobTitle + "/+" + index
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {job.PONo}
                              </td>

                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.Color +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "2000"
                                }
                                style={{
                                  fontWeight: "700",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                }}
                              >
                                {job.Color}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.Color +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "100000"
                                }
                                style={{
                                  fontWeight: "700",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                }}
                              >
                                {job.SizeName}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.qty +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "3000"
                                }
                                style={{
                                  fontWeight: "700",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                }}
                              >
                                {job.qty}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.PoPcd +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "4000000"
                                }
                                style={{
                                  fontWeight: "700",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                }}
                              >
                                {job.BuyDate}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.PoPcd +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "4000"
                                }
                                style={{
                                  fontWeight: "700",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                }}
                              >
                                {job.PoPcd}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.PoShipDate +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "5000"
                                }
                                style={{
                                  fontWeight: "700",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                }}
                              >
                                {job.PoShipDate}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            {" "}
                            <td colSpan="6">
                              <div
                                style={{
                                  fontWeight: "700",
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

              <br></br>
              {podata.length > 0 && (
                <div>
                  <div style={{ border: "1px solid black" }}>
                    <span>
                      <h3 className="jobDetails">Color Wise Total Quantity</h3>
                    </span>
                  </div>

                  <div
                    style={{
                      //width: "100%",
                      //height: "300px",
                      overflow: "auto",
                      border: "1px solid black",
                    }}
                    className="fixTableHead"
                  >
                    <table
                      className="table table-bordered mytable1"
                      style={{ background: "white" }}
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
                        ></tr>
                      </thead>
                      <tbody>
                        {podata[0].jobColorDetails.length > 0 ? (
                          podata[0].jobColorDetails.map((job, index) => (
                            <tr data-index={index} key={index}>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.Color +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "2000"
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "left",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {job.Color}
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
            <div className="form-group col-md-6">
              {data.length > 0 && (
                <div>
                  <div style={{ border: "1px solid black" }}></div>

                  {/* )}
           
           {data.length>0 &&(   */}

                  <div
                    style={{
                      width: "100%",
                      height: "300px",
                      overflow: "auto",
                      border: "1px solid black",
                    }}
                    className="fixTableHead"
                  >
                    <table
                      className="table table-bordered mytable1"
                      style={{ background: "white" }}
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
                            PO
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Color
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Size
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            PO.Qty
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            PCD
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Ship Date
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {data[0].jobDetails.length > 0 ? (
                          data[0].jobDetails.map((job, index) => (
                            <tr data-index={index} key={index}>
                              <td
                                key={
                                  job.Id + "/+" + job.JobTitle + "/+" + index
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {job.PONo}
                              </td>

                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.Color +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "2000"
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "10px",
                                }}
                              >
                                {job.Color}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.Color +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "9000"
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "10px",
                                }}
                              >
                                {job.SizeName}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.qty +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "3000"
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "10px",
                                }}
                              >
                                {job.qty}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.PoPcd +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "4000"
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "10px",
                                }}
                              >
                                {job.PoPcd}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.PoShipDate +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "5000"
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "10px",
                                }}
                              >
                                {job.PoShipDate}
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

              {plandata.length > 0 && (
                <div>
                  <div style={{ border: "1px solid black" }}>
                    <span>
                      <h3 className="planDetails">Plan Details</h3>
                    </span>
                    <table
                      className="table table-bordered mytable1"
                      style={{ background: "white" }}
                    >
                      <thead
                        style={{
                          position: "sticky",
                          top: 0,
                          // borderTop: "1px solid #911191",
                          background: "rgb(16 36 90)",
                          verticalAlign: "middle",
                          textAlign: "center",
                          fontSize: "10px",
                          color: "white",
                        }}
                      >
                        <tr
                          style={{
                            verticalAlign: "middle",
                            textAlign: "left",
                            fontSize: "10px",
                          }}
                        >
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Job : {plandata[0].jobtitle}
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Buyer : {plandata[0].buyer}
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Start Date : {plandata[0].StartDate}
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            End Date : {plandata[0].EndDate}
                          </th>
                        </tr>
                        <tr
                          style={{
                            verticalAlign: "middle",
                            textAlign: "left",
                            fontSize: "10px",
                          }}
                        >
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Style : {plandata[0].Style}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Actual Pcs : {plandata[0].ActualPcs}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Ext % Pcs : {plandata[0].ExtraPcs}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            GMT.Qty : {plandata[0].JobQty} &nbsp; (With{" "}
                            {plandata[0].AddQtyPctg} % Extra)
                          </th>
                        </tr>
                        <tr
                          style={{
                            verticalAlign: "middle",
                            textAlign: "left",
                            fontSize: "10px",
                          }}
                        >
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            L-Curve : {plandata[0].learningCurve}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            MP : {plandata[0].Manpower}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Eff : {plandata[0].Effeciency}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Target Qty(Till Now) : {plandata[0].TotalTgt}
                            <br></br>
                            Achive Qty : {plandata[0].achive}
                          </th>
                        </tr>
                        <tr
                          style={{
                            verticalAlign: "middle",
                            textAlign: "left",
                            fontSize: "10px",
                          }}
                        >
                          <th
                            Colspan={2}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            CreatedOn : {plandata[0].createdon}
                            {/* Style Name : {podata[0].Proto} */}
                          </th>
                          <th
                            Colspan={2}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            LastModifiedOn: {plandata[0].LastModifiedOn}
                            {/* Style Name : {podata[0].Proto} */}
                          </th>
                        </tr>
                      </thead>
                    </table>
                  </div>

                  {/* )}
           
           {data.length>0 &&(   */}

                  <div
                    style={{
                      width: "100%",
                      height: "300px",
                      overflow: "auto",
                      border: "1px solid black",
                    }}
                    className="fixTableHead"
                  >
                    <table
                      className="table table-bordered mytable1"
                      style={{ background: "white" }}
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
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Day
                          </th>

                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Plan Date
                          </th>

                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Target %
                          </th>
                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Target Qty
                          </th>
                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Working Hour
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Line Act. WH
                          </th>
                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Achieve
                          </th>
                          <th
                            style={{
                              fontWeight: "bold",
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                            }}
                          >
                            Balance
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {plandata[0].PlannDetails.length > 0 ? (
                          plandata[0].PlannDetails.map((job, index) => (
                            <tr data-index={index} key={index}>
                              <td
                                key={
                                  job.Id + "/+" + job.JobTitle + "/+" + index
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {job.DayNo}
                              </td>

                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.PlanDate +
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
                                {job.PlanDate}
                              </td>

                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.lCurve +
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
                                {job.lCurve}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.DayTarget +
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
                                {job.DayTarget}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.NoOfHour +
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
                                {job.NoOfHour}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.TotalWH +
                                  "/+" +
                                  index +
                                  "/+" +
                                  "40000"
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
                                }}
                              >
                                {job.TotalWH}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.Achievement +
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
                                {job.Achievement}
                              </td>
                              <td
                                key={
                                  job.Id +
                                  "/+" +
                                  job.PoShipDate +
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
                                {job.Achievement - job.DayTarget}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            {" "}
                            <td colSpan="6">
                              <div
                                style={{
                                  fontWeight: "700",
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

          <div id="contextmenu">
            <button id="x" onClick={closeContextMenu}>
              X
            </button>
            <ul>
              <li
                onClick={() => {
                  // setShowModalProp(true);
                  handleMaterialStatus();
                  $("#contextmenu").hide();
                }}
              >
                {" "}
                <i
                  className="fa fa-industry"
                  aria-hidden="true"
                  style={{ color: "coral" }}
                ></i>{" "}
                Material Status
              </li>
              <li
                onClick={() => {
                  setShowModalProp(true);
                  handleProperties();
                  $("#contextmenu").hide();
                }}
              >
                {" "}
                <i
                  className="fa fa-bars"
                  aria-hidden="true"
                  style={{ color: "green" }}
                ></i>{" "}
                Properties
              </li>
              <li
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
              </li>
              <li
                onClick={() => {
                  setShowModalPO(true);
                  calbill();
                  $("#contextmenu").hide();
                }}
              >
                <i
                  className="fa fa-refresh"
                  aria-hidden="true"
                  style={{ color: "blue" }}
                ></i>{" "}
                PO Wise Production
              </li>

              <li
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
              </li>

              <li
                onClick={() => {
                  setShowStyleDetailsModal(true);
                  //  handleProperties();
                  GetStyleInfoSingleClick(
                    callJobId,
                    "PlanId",
                    "LineId",
                    "planner",
                    "LineName"
                  );
                  $("#contextmenu").hide();
                }}
              >
                <i
                  class="fa fa-window-restore"
                  aria-hidden="true"
                  style={{ color: "blue" }}
                ></i>{" "}
                Style Details
              </li>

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
        </>
      ) : (
        <LoaderBar />
      )}

      {/* ------------Prooperties Modal------------------------------------ */}
      <Modal
        dialogClassName="my-modal"
        show={showModalProp}
        onHide={() => handleCloseProp()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <i
              className="fa fa-bars"
              aria-hidden="true"
              style={{ color: "green" }}
            ></i>{" "}
            &nbsp;&nbsp;&nbsp;&nbsp; Properties
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Grid item xs={12}>
              <div className="card">
                <div>
                  <div
                    className="card-body"
                    style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
                  >
                    <div className="form-row">
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Job No:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="jobNo"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].JobTitle
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label ">
                              GMT Qty:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="GMTQty"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].MasterJobQty
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              {/* PCD: */}
                            </label>
                            <div className="col-md-7">
                              {/* <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="PCD"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].PCD
                                }
                                ref={register({ required: true })}
                              /> */}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label">
                              SMV:
                            </label>
                            <div className="col-md-6">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="SMV"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].SMV
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="form-row  pt-2">
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label ">Buyer:</label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              name="Buyer"
                              value={
                                propertiesData[0] == undefined
                                  ? ""
                                  : propertiesData[0].BuyerName
                              }
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label ">Extra %:</label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              name="Extra"
                              value={
                                propertiesData[0] == undefined
                                  ? ""
                                  : propertiesData[0].Extra
                              }
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4  control-label ">
                              {/* Delivery Date : */}
                            </label>
                            <div className="col-md-7 ">
                              {/* <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="DeliveryDate"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].ProdEndDate
                                }
                                ref={register({ required: true })}
                              /> */}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label required">
                              Manpower:
                            </label>
                            <div className="col-md-6">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Manpower"
                                defaultValue={
                                  propertiesData[0] == undefined ? "" : manPower
                                }
                                onChange={(e) => {
                                  setManPower(e.target.value);
                                  calculatePPH(e.target.value, effeciency);
                                }}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label required">
                              Option:
                            </label>
                            <div className="col-md-7">
                              <Controller
                                render={({ onChange, value }) => (
                                  <Select
                                    styles={{
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    options={optionData}
                                    onChange={(e) => {
                                      onChange(e.label);
                                      setSelectedption(null)
                                      setSelectedption({
                                        label: e.label,
                                        value: e.value,
                                      });
                                      if(e.value===1){
                                        setIsDisabled(true);
                                      }else{
                                        setIsDisabled(false);
                                      }

                                    }}
                                    value={{
                                      value: selectedOption.value,
                                      label: selectedOption.label,
                                    }}

                                    // isDisabled
                                  />
                                )}
                                name="option"
                                control={control}
                              />
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>

                    <div className="form-row">
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label ">Season:</label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              name="Season"
                              value={
                                propertiesData[0] == undefined
                                  ? ""
                                  : propertiesData[0].SeasonName
                              }
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>

                      <div
                        className="form-group col-md-3"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label">Plan Qty:</label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              name="PlanQty"
                              value={
                                propertiesData[0] == undefined
                                  ? ""
                                  : propertiesData[0].JobQty
                              }
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label required">
                              Learning Curve:
                            </label>
                          </div>
                          <div className="col-lg-7">
                            <Controller
                              render={({ onChange, value }) => (
                                <Select
                                  styles={{
                                    menu: (provided) => ({
                                      ...provided,
                                      zIndex: 9999,
                                    }),
                                  }}
                                  options={learningCurve}
                                  onChange={(e) => {
                                    onChange(e.label);
                                    setSelectelearningCurve({
                                      label: e.label,
                                      value: e.value,
                                    });
                                  }}
                                  value={{
                                    value: selectedlearningCurve.value,
                                    label: selectedlearningCurve.label,
                                  }}
                                  isDisabled
                                />
                              )}
                              name="learningCurve"
                              control={control}
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label required">
                              Efficiency %:
                            </label>
                            <div className="col-md-6">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Efficiency"
                                defaultValue={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : effeciency
                                }
                                onChange={(e) => {
                                  setEffeciency(e.target.value);
                                  calculatePPH(manPower, e.target.value);
                                }}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4  control-label required ">
                              From Day :
                            </label>
                            <div className="col-md-7 ">
                              <input
                                type="text"
                                style={inputStyle}
                                name="fromDay"
                                ref={register({ required: true })}
                                disabled={isDisabled === true ? true : false}
                              />
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>

                    <div className="form-row">
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Style:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Style"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].StyleName
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-3"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label ">
                              Total Target(Till Now):
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Item"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].TotalTgt
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Start Date:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="StartDate"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].StartDate
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6  control-label required">
                              Working Hour :
                            </label>
                            <div className="col-md-6 ">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="workingHour"
                                defaultValue={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : workingHour
                                }
                                onChange={(e) => {
                                  setWorkingHour(e.target.value);
                                }}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4  control-label required ">
                              To Day :
                            </label>
                            <div className="col-md-7 ">
                              <input
                                type="text"
                                style={inputStyle}
                                name="toDay"
                                ref={register({ required: true })}
                                disabled={isDisabled === true ? true : false}
                              />
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>
                    <div className="form-row">
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label ">
                              Item:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Item"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].ItemName
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div
                        className="form-group col-md-3"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Total Achive Qty:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Style"
                                value={totalAchive}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label ">
                              End Date:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="EndDate"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].EndDate
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label">
                              PPH:
                            </label>
                            <div className="col-md-6">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="PPH"
                                value={
                                  propertiesData[0] == undefined ? "" : pph
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Unit:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Unit"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].UnitName
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Floor:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Floor"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].FloorName
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Line:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Line"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].LineName
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <div className="col-md-12"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid container spacing={1}>
              <Grid item xs={8}>
                {propertiesData[0] ? (
                  <MaterialTable
                    title="Details"
                    // onChange={handleRowClick}
                    // onSelectionChange={handleSelectChange}
                    columns={propColumns}
                    data={
                      propertiesData[0] == undefined
                        ? ""
                        : propertiesData[0].PlanDetails
                    }
                    icons={tableIcons}
                    options={{
                      // filtering:true,
                      paging: false,
                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#066791",
                        color: "#fff",
                        fontSize: "10px",
                      },
                      maxBodyHeight: "300px",

                      // selection: true,
                    }}
                  />
                ) : null}
              </Grid>
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={() => handleCloseProp()}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------Prooperties Modal------------------------------------ */}

      {/* Properties Graph Modal  */}
      <Modal
        dialogClassName="my-modal"
        show={showModalPropGraph}
        onHide={() => handleClosePropGraph()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <i
              className="fa fa-bars"
              aria-hidden="true"
              style={{ color: "green" }}
            ></i>{" "}
            &nbsp;&nbsp;&nbsp;&nbsp; Properties Graph
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Grid item xs={12}>
              <div className="card">
                <div>
                  <div
                    className="card-body"
                    style={{
                      backgroundColor: "#b6e2b6",
                      // paddingTop: "1px",
                      // height: "300px",
                    }}
                  >
                    <div className="form-row">
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Job No:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="jobNo"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].JobTitle
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-5 control-label ">
                              GMT Qty:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="GMTQty"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].MasterJobQty
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* 
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              PCD:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="PCD"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].PCD
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div> */}

                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Floor:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Floor"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].FloorName
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label">
                              SMV:
                            </label>
                            <div className="col-md-6">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="SMV"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].SMV
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="form-row  pt-2">
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label ">Buyer:</label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              name="Buyer"
                              value={
                                propertiesData[0] == undefined
                                  ? ""
                                  : propertiesData[0].BuyerName
                              }
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-5 text-right">
                            <label className="control-label ">Extra %:</label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              name="Extra"
                              value={
                                propertiesData[0] == undefined
                                  ? ""
                                  : propertiesData[0].Extra
                              }
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Line:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Line"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].LineName
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4  control-label ">
                              Delivery Date :
                            </label>
                            <div className="col-md-7 ">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="DeliveryDate"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].ProdEndDate
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div> */}
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label required">
                              Manpower:
                            </label>
                            <div className="col-md-6">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Manpower"
                                defaultValue={
                                  propertiesData[0] == undefined ? "" : manPower
                                }
                                onChange={(e) => {
                                  setManPower(e.target.value);
                                  calculatePPH(e.target.value, effeciency);
                                }}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label required">
                              Option:
                            </label>
                            <div className="col-md-7">
                              <Controller
                                render={({ onChange, value }) => (
                                  <Select
                                    styles={{
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    options={optionData}
                                    onChange={(e) => {
                                      onChange(e.label);
                                      setSelectedption(null)
                                      setSelectedption({
                                        label: e.label,
                                        value: e.value,
                                      });
                                      if(e.value===1){
                                        setIsDisabled(true);
                                      }else{
                                        setIsDisabled(false);
                                      }

                                    }}
                                    value={{
                                      value: selectedOption.value,
                                      label: selectedOption.label,
                                    }}

                                    // isDisabled
                                  />
                                )}
                                name="option"
                                control={control}
                              />
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>

                    <div className="form-row">
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label ">Season:</label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              name="Season"
                              value={
                                propertiesData[0] == undefined
                                  ? ""
                                  : propertiesData[0].SeasonName
                              }
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>

                      <div
                        className="form-group col-md-3"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="row">
                          <div className="col-lg-5 text-right">
                            <label className="control-label">Plan Qty:</label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              name="PlanQty"
                              value={
                                propertiesData[0] == undefined
                                  ? ""
                                  : propertiesData[0].JobQty
                              }
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label required">
                              Learning Curve:
                            </label>
                          </div>
                          <div className="col-lg-7">
                            <Controller
                              render={({ onChange, value }) => (
                                <Select
                                  styles={{
                                    menu: (provided) => ({
                                      ...provided,
                                      zIndex: 9999,
                                    }),
                                  }}
                                  options={learningCurve}
                                  onChange={(e) => {
                                    onChange(e.label);
                                    setSelectelearningCurve({
                                      label: e.label,
                                      value: e.value,
                                    });
                                  }}
                                  value={{
                                    value: selectedlearningCurve.value,
                                    label: selectedlearningCurve.label,
                                  }}
                                  isDisabled
                                />
                              )}
                              name="learningCurve"
                              control={control}
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label required">
                              Efficiency %:
                            </label>
                            <div className="col-md-6">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Efficiency"
                                defaultValue={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : effeciency
                                }
                                onChange={(e) => {
                                  setEffeciency(e.target.value);
                                  calculatePPH(manPower, e.target.value);
                                }}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4  control-label required ">
                              From Day :
                            </label>
                            <div className="col-md-7 ">
                              <input
                                type="text"
                                style={inputStyle}
                                name="fromDay"
                                ref={register({ required: true })}
                                disabled={isDisabled === true ? true : false}
                              />
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>

                    <div className="form-row">
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Style:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Style"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].StyleName
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-3"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "5px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-5 control-label ">
                              Total Target(Till Now):
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Item"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].TotalTgt
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label">
                              Start Date:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="StartDate"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].StartDate
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "5px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6  control-label required">
                              Working Hour :
                            </label>
                            <div className="col-md-6 ">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="workingHour"
                                defaultValue={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : workingHour
                                }
                                onChange={(e) => {
                                  setWorkingHour(e.target.value);
                                }}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4  control-label required ">
                              To Day :
                            </label>
                            <div className="col-md-7 ">
                              <input
                                type="text"
                                style={inputStyle}
                                name="toDay"
                                ref={register({ required: true })}
                                disabled={isDisabled === true ? true : false}
                              />
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>
                    <div className="form-row">
                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label ">
                              Item:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Item"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].ItemName
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div
                        className="form-group col-md-3"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-5 control-label">
                              Total Achive Qty:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="Style"
                                value={totalAchive}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-3">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label ">
                              End Date:
                            </label>
                            <div className="col-md-7">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="EndDate"
                                value={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].EndDate
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label">
                              PPH:
                            </label>
                            <div className="col-md-6">
                              <input
                                disabled
                                type="text"
                                style={inputStyle}
                                name="PPH"
                                value={
                                  propertiesData[0] == undefined ? "" : pph
                                }
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-row"></div>
                  </div>
                </div>
              </div>
            </Grid>
            {/* Graph Here  */}

            {chartDataList[0]?.PlanDetails && (
              <Chart
                paddingTop={"0px"}
                width={"100%"}
                // height={"460px"}
                height={"50vh"}
                chartType="ComboChart"
                loader={<div>Loading Chart</div>}
                // data={chartDataList}
                data={[
                  ["", "Target", "Achieve"],

                  ...chartDataList[0].PlanDetails.map((d) => [
                    d.PlanDate,
                    d.DayTarget,
                    d.Achievement,
                  ]),
                ]}
                options={{
                  // title: "Properties Graph",
                  // vAxis: {
                  //   title: "Achieve & Quantity",
                  // },
                  hAxis: {
                    title: "Plan Date",
                    direction: 1,
                    slantedText: true,
                    slantedTextAngle: 40,
                  },
                  seriesType: "bars",
                  series: { 2: { type: "line" }, 3: { type: "line" } },
                }}
                rootProps={{ "data-testid": "1" }}
              />
            )}
          </div>
        </Modal.Body>
        <Modal.Footer>
          {isDisabled === true ? (
            <h4 style={{ color: "red", fontWeight: "700" }}></h4>
          ) : null}
          {/* {isDisabled === false ? (
            <Button variant="primary" onClick={() => changeProperties()}>
              Change Properties
            </Button>
          ) : null} */}

          <Button variant="danger" onClick={() => handleClosePropGraph()}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------PO Modal------------------------------------ */}
      <Modal
        dialogClassName="my-modal"
        show={showModalPO}
        onHide={() => handleClosePO()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <i
              className="fa fa-bars"
              aria-hidden="true"
              style={{ color: "green" }}
            ></i>{" "}
            &nbsp;&nbsp;&nbsp;&nbsp; PO Summary
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Grid item xs={12}>
              <div className="card">
                <div>
                  <div
                    className="card-body"
                    style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
                  >
                    <div className="form-row">
                      <div className="form-group col-md-6">
                        <div className="row">
                          <div className="col-lg-5 text-right">
                            <label className="control-label required">
                              Production Date:{" "}
                            </label>
                          </div>
                          <div className="col-lg-4">
                            <input
                              type="date"
                              style={inputStyle}
                              name="poFindingDate"
                              id="poFindingDate"
                              defaultValue={poFindingDate}
                              value={poFindingDate || ""}
                              onChange={handelPODateChange}
                              ref={register}
                            />
                          </div>
                          <div className="col-lg-3 text-right">
                            <button
                              type="button"
                              id="FindChngJob"
                              onClick={() => findPOWiseProduction()}
                              className="btn btn-info"
                            >
                              {" "}
                              <i className="fa fa-search"></i> Find{" "}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="form-row"
                      style={{
                        backgroundColor: "#0c1e7466",
                        paddingTop: "10px",
                        paddingBottom: "13px",
                      }}
                    >
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label ">
                              Buyer Name:{" "}
                            </label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              defaultValue={
                                productionPOData[0]
                                  ? productionPOData[0].BuyerName
                                  : ""
                              }
                              ref={register}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label ">
                              Season Name:{" "}
                            </label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              defaultValue={
                                productionPOData[0]
                                  ? productionPOData[0].SeasonName
                                  : ""
                              }
                              ref={register}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label ">
                              Style Name:{" "}
                            </label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              defaultValue={
                                productionPOData[0]
                                  ? productionPOData[0].Style
                                  : ""
                              }
                              ref={register}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label ">
                              Operation:{" "}
                            </label>
                          </div>
                          <div className="col-lg-7">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              defaultValue={
                                productionPOData[0]
                                  ? productionPOData[0].Operation
                                  : ""
                              }
                              ref={register}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-row">
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "yellow",
                          paddingTop: "10px",
                          paddingBottom: "13px",
                        }}
                      >
                        <div className="row">
                          <div className="col-lg-6 text-right">
                            <label className="control-label ">
                              Planned Qty:{" "}
                            </label>
                          </div>
                          <div className="col-lg-6">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              defaultValue={
                                productionPOData[0]
                                  ? productionPOData[0].PlannedQty
                                  : ""
                              }
                              ref={register}
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "yellow",
                          paddingTop: "10px",
                          paddingBottom: "13px",
                        }}
                      >
                        <div className="row">
                          <div className="col-lg-6 text-right">
                            <label className="control-label ">
                              Production:{" "}
                            </label>
                          </div>
                          <div className="col-lg-6">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              defaultValue={
                                productionPOData[0]
                                  ? productionPOData[0].production
                                  : ""
                              }
                              ref={register}
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-2"
                        style={{
                          backgroundColor: "yellow",
                          paddingTop: "10px",
                          paddingBottom: "13px",
                        }}
                      >
                        <div className="row">
                          <div className="col-lg-6 text-right">
                            <label className="control-label ">Sample: </label>
                          </div>
                          <div className="col-lg-6">
                            <input
                              disabled
                              type="text"
                              style={inputStyle}
                              defaultValue={
                                productionPOData[0]
                                  ? productionPOData[0].Sample
                                  : ""
                              }
                              ref={register}
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="form-group col-md-6"
                        style={{
                          backgroundColor: "rgb(40 78 215)",
                          paddingTop: "10px",
                          paddingBottom: "13px",
                          color: "white",
                        }}
                      >
                        <div className="row">
                          <div className="col-lg-3 text-right">
                            <label className="control-label ">
                              Total Target:{" "}
                            </label>
                          </div>
                          <div className="col-lg-3">
                            <input
                              disabled
                              type="text"
                              style={inputStyle1}
                              defaultValue={
                                productionPOData[0]
                                  ? productionPOData[0].TargetQty
                                  : ""
                              }
                              ref={register}
                            />
                          </div>
                          <div className="col-lg-3 text-right">
                            <label className="control-label ">
                              Total Production:{" "}
                            </label>
                          </div>
                          <div className="col-lg-3">
                            <input
                              disabled
                              type="text"
                              style={inputStyle1}
                              defaultValue={
                                productionPOData[0]
                                  ? productionPOData[0].Total
                                  : ""
                              }
                              ref={register}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid container spacing={1}>
              <Grid item xs={8}>
                {productionPOData[0] ? (
                  <MaterialTable
                    title="Details"
                    // onChange={handleRowClick}
                    // onSelectionChange={handleSelectChange}
                    columns={POColumns}
                    data={productionPOData}
                    icons={tableIcons}
                    options={{
                      // filtering:true,
                      paging: false,
                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#066791",
                        color: "#fff",
                        fontSize: "10px",
                      },
                      maxBodyHeight: "300px",

                      // selection: true,
                    }}
                  />
                ) : null}
              </Grid>
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={() => handleClosePO()}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------PO Modal------------------------------------ */}

      {/* ------------Style Image Modal------------------------------------ */}
      <Modal
        size="lg"
        // dialogClassName="my-modal"
        show={showModalStyleImage}
        onHide={() => handleCloseStyleImage()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <i
              className="fa fa-bars"
              aria-hidden="true"
              style={{ color: "green" }}
            ></i>{" "}
            &nbsp;&nbsp;&nbsp;&nbsp; <b>Style Images</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Grid container spacing={1}>
              <table className="table">
                <thead>
                  <tr className="col-md-12 d-flex bg-info">
                    <th
                      className="col-md-4 justify-content-center"
                      style={tableStyle}
                      scope="col"
                    >
                      Style
                    </th>
                    <th
                      className="col-md-4 justify-content-center"
                      style={tableStyle}
                      scope="col"
                    >
                      Front Part
                    </th>
                    <th
                      className="col-md-4 justify-content-center"
                      style={tableStyle}
                      scope="col"
                    >
                      Back Part
                    </th>
                  </tr>
                </thead>

                {styleImageData ? (
                  styleImageData && (
                    <tbody>
                      {styleImageData.map((data) => {
                        console.log(data, "Style Data SIngle");
                        return (
                          <>
                            <tr className="col-md-12 d-flex">
                              <td
                                className="col-md-4  d-flex align-items-center"
                                style={tableStyle}
                              >
                                {data.StyleName}
                              </td>
                              <td
                                className="col-md-4 justify-content-center"
                                style={tableStyle}
                              >
                                <img
                                  style={{ width: "150px", height: "180px" }}
                                  src={
                                    data.FrontImageSrc
                                      ? ImageBaseURL + data.FrontImageSrc
                                      : defaultImageSrc
                                  }
                                />
                              </td>
                              <td
                                className="col-md-4 justify-content-center"
                                style={tableStyle}
                              >
                                <img
                                  style={{ width: "150px", height: "180px" }}
                                  src={
                                    data.BackImageSrc
                                      ? ImageBaseURL + data.BackImageSrc
                                      : defaultImageSrc
                                  }
                                />
                              </td>
                            </tr>
                          </>
                        );
                      })}
                    </tbody>
                  )
                ) : (
                  <p className="d-flex justify-content-center text-danger font-weight-bold">
                    No Data Found
                  </p>
                )}
              </table>
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseStyleImage()}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------End Style Image Modal------------------------------------ */}

      {/* ------------------------------ Change history ---------------------------- */}
      <Modal
        show={showPoChangeHistory}
        // onHide={handleCloseMeasurement}
        dialogClassName="fullscreen-modal"
        size="xl"
      >
        <Modal.Header
          closeButton
          style={{ backgroundColor: "rgb(5 140 17)" }}
          onClick={(e) => setShowPoChangeHistory(false)}
        >
          <Modal.Title>
            <h1
              style={{ color: "white", fontWeight: "bold" }}
              className="text-center p-0"
            >
              <u>Order Change History</u>
            </h1>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body
          style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-5 text-right">
                  <label className="control-label required"> Unit: </label>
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
                        options={unitData ? unitData : []}
                        onChange={(val) => {
                          onChange(
                            (val.value, val.label),
                            GetJobData(val.value),
                            setSelectedUnit({
                              label: val.label,
                              value: val.value,
                            }),

                            setTimeout(function () {
                              $("#Search").trigger("click");
                            }, 500),
                            setSelectedFloor({
                              label: "",
                              value: "",
                            }),
                            loadFloorName(val.label)
                          );
                        }}
                        value={{
                          label: selectedUnit.label,
                          value: selectedUnit.value,
                        }}
                        defaultValue={{
                          label: selectedUnit.label,
                          value: selectedUnit.value,
                        }}
                        isDisabled
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-5 text-right">
                  <label className="control-label required">From Date: </label>
                </div>
                <div className="col-lg-7">
                  <input
                    type="date"
                    style={inputStyle}
                    name="fromdatePoChange"
                    id="fromdatePoChange"
                    defaultValue={fromdatePoChange}
                    value={fromdatePoChange || ""}
                    onChange={(e) => {
                      setFromDatePoChange(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-5 text-right">
                  <label className="control-label required">To Date: </label>
                </div>
                <div className="col-lg-7">
                  <input
                    type="date"
                    style={inputStyle}
                    defaultValue={todatePoChange}
                    name="todatePoChange"
                    id="todatePoChange"
                    value={todatePoChange || ""}
                    onChange={(e) => {
                      setToDatePoChange(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="pull-left">
                <button
                  className="btn btn-primary"
                  onClick={(e) => {
                    loadChangeHistory();
                  }}
                  // onClick={ loadChangeHistory()}
                >
                  <i className="fa fa-search"> </i> Find
                </button>
              </div>
            </div>
          </div>
          {poChangeHistory.length > 0 ? (
            //  <Grid container spacing={1}>
            //  <Grid item xs={12}>
            //      <MaterialTable
            //              columns={PoChangeHistoryColumns}
            //              title={'Detail List'}
            //              icons={tableIcons}
            //               data={poChangeHistory}
            //               style={{
            //                 whiteSpace: "pre",
            //                 overflowY: "auto",
            //                 overflowX: "auto",
            //                 textOverflow: "ellipsis",
            //               }}
            //              localization={{
            //                  toolbar: {
            //                  exportCSVName: "Export Excel",
            //                  exportPDFName: "Export PDF",
            //                  },
            //              }}
            //              options={{
            //               filtering: true,
            //               selection: false,
            //               showTitle: false,
            //               toolbar: false,
            //               search: false,
            //               paging: false,

            //               headerStyle: {

            //                 position: "sticky",
            //                 top: "0",
            //                 backgroundColor: "#3c8dbc",
            //                 color: "#fff",
            //                 height: 10,

            //                 fontSize: "12px",
            //                 textAlign: "center",
            //               },
            //                  cellStyle: {
            //                    color: "#000000",
            //                    height: 25,
            //                    width: 5,
            //                    padding: 2,
            //                    textAlign: "center",
            //                  },
            //                  rowStyle: {

            //                    height: 25,
            //                    padding: 2,
            //                  },
            //                  width: "600px",
            //                 maxBodyHeight: "800px",
            //                 overflowY: "inherit",
            //                 overflowX: "inherit",
            //                 actionsColumnIndex: -1,
            //                 addRowPosition: "first",
            //                }}

            //              />
            //          </Grid>
            // </Grid>

            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={PoChangeHistoryColumns}
                  title={"Detail List"}
                  icons={tableIcons}
                  data={poChangeHistory}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    overflowX: "auto",
                    textOverflow: "ellipsis",
                  }}
                  localization={{
                    toolbar: {
                      exportCSVName: "Export Excel",
                      exportPDFName: "Export PDF",
                    },
                  }}
                  options={{
                    //  filtering: true,
                    //  selection: false,
                    //  showTitle: true,
                    //  toolbar: false,
                    //  search: true,
                    //  paging: false,
                    //  exportButton: true,
                    //  exportAllData: true,

                    exportButton: true,
                    exportAllData: true,
                    paging: false,
                    selection: true,
                    filtering: true,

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
                      //  backgroundColor: "#05AABE",
                      //  color: "#fff",
                      height: 25,
                      width: 5,
                      padding: 2,
                      textAlign: "center",
                    },
                    rowStyle: {
                      // fontSize: "13px",
                      // border: "none",
                      height: 25,
                      padding: 2,
                    },
                    width: "600px",
                    maxBodyHeight: "650px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                />
              </Grid>
            </Grid>
          ) : poChangeView == 1 && poChangeHistory.length == 0 ? (
            <LoaderBar />
          ) : (
            ""
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="danger"
            onClick={(e) => {
              setShowPoChangeHistory(false);
              setPoChangeView(0);
            }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* -------------new code added by mahedi------- */}
      <Modal
        dialogClassName="my-modal_m"
        show={showStyleDetailsModal}
        onHide={() => handleCloseStyleModal(true)}
        backdrop="static"
        keyboard={false}
        size="sm"
        centered
      >
        <Modal.Header
          closeButton
          style={{ backgroundColor: "#03A6A1", color: "white" }}
        >
          <Modal.Title
            style={{ textAlign: "center", textDecoration: "underline" }}
          >
            STYLE DETAILS
          </Modal.Title>
        </Modal.Header>
        <Modal.Body
          className="modal-body_m"
          style={{ backgroundColor: "#EBF4FA" }}
        >
          {styleInfoData?.map((e, styleIndex) => (
            <div key={styleIndex}>
              {styleInfoData?.length > 1 &&
                (() => {
                  debugger;
                  return (
                    <h4 style={{ paddingTop: "5px" }}>
                      <span
                        style={{
                          backgroundColor: "yellow",
                          borderRadius: "3px",
                        }}
                      >
                        <strong
                          style={{ fontSize: "18px", fontWeight: "bold" }}
                        >
                          # {styleIndex + 1}.{" "}
                        </strong>
                        <hr
                          style={{
                            border: "1px solid #B8CFCE",
                          }}
                        />
                      </span>
                    </h4>
                  );
                })()}

              <div className="form-row">
                <div className="col-md-6">
                  <h4>
                    <span>
                      <strong>Cont. Buyer : {e.contructualbuyername} </strong>
                    </span>
                  </h4>
                  <hr />
                  <h4>
                    <span>
                      <strong>Style : {e.stylename} </strong>
                    </span>
                  </h4>
                  <hr />
                  <h4>
                    <span>
                      <strong> Article : {e.articlename} </strong>
                    </span>
                  </h4>
                  <hr />
                  <h4>
                    <span>
                      <strong>Descriptions : {e.descriptions}</strong>
                    </span>
                  </h4>
                  <hr />
                  <h4>
                    <span>
                      <strong>Style SMV : {styleTotalSmv}</strong>
                    </span>
                  </h4>
                  <hr />
                  <h4>
                    <span>
                      <strong>
                        Size Group id: {e.sizegrouplist[0]?.sizegroupname}
                      </strong>
                    </span>
                  </h4>
                  <hr />
                  <MaterialTable
                    columns={sizeColumns}
                    data={e.sizegrouplist[0]?.sizelist}
                    icons={tableIcons}
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      paging: false,
                      search: false,
                      toolbar: false,
                      headerStyle: {
                        height: 10,
                        width: "10%",
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#6DCBCC",
                        color: "#263946",
                        fontSize: "12px",
                        fontWeight: "bold",
                        textTransform: "Uppercase",
                        padding: "5px",
                        textAlign: "left",
                      },
                      cellStyle: {
                        backgroundColor: "white",
                        color: "black",
                        height: "10px",
                        width: "10%",
                        padding: "1px 8px 1px 8px",
                        textAlign: "left",
                        fontSize: "12px",
                        fontWeight: "bold",
                      },
                      rowStyle: {
                        fontSize: "13px",
                        border: "none",
                        height: "10px",
                        width: "10%",
                        padding: "1px",
                        textAlign: "center",
                      },
                      width: "900px",
                      maxBodyHeight: "250px",
                      minBodyHeight: "150px",
                      overflowY: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                      selection: false,
                    }}
                  />
                </div>
                <div className="col-md-6">
                  {e.itemdetails?.map((m, index) => (
                    <div
                      style={{
                        borderLeft: "1px solid #0ABAB5",
                        paddingLeft: "5px",
                        borderRadius: "1px",
                      }}
                    >
                      <h4 key={index}>
                        <span>
                          <strong>Style Type : {m.styletypename}</strong>
                        </span>
                      </h4>
                      <hr />
                      <h4>
                        <span>
                          <strong>GMT. Type : {m.gmttypename}</strong>
                        </span>
                      </h4>
                      <hr />
                      <h4>
                        <span>
                          <strong>GMT. Sub. Type : {m.gmtsubtypename}</strong>
                        </span>
                      </h4>
                      <hr />
                      <h4>
                        <span>
                          <strong>Ratio : {m.ratio}</strong>
                        </span>
                      </h4>
                      <hr />
                      <h4>
                        <span>
                          <strong>SMV: {m.smv}</strong>
                        </span>
                      </h4>
                      <hr />
                      <MaterialTable
                        columns={aditionColumns}
                        data={m.operationlist || ""}
                        icons={tableIcons}
                        style={{
                          whiteSpace: "pre",
                          overflowY: "auto",
                          textOverflow: "ellipsis",
                        }}
                        options={{
                          paging: false,
                          search: false,
                          toolbar: false,
                          headerStyle: {
                            height: 10,
                            width: "10%",
                            position: "sticky",
                            top: "0",
                            backgroundColor: "#6DCBCC",
                            color: "#263946",
                            fontSize: "12px",
                            fontWeight: "bold",
                            textTransform: "Uppercase",
                            padding: "5px",
                            textAlign: "left",
                          },
                          cellStyle: {
                            backgroundColor: "white",
                            color: "black",
                            height: "10px",
                            width: "10%",
                            padding: "1px 8px 1px 8px",
                            textAlign: "left",
                            fontSize: "12px",
                            fontWeight: "bold",
                          },
                          rowStyle: {
                            fontSize: "13px",
                            border: "none",
                            height: "10px",
                            width: "10%",
                            padding: "1px",
                            textAlign: "center",
                          },
                          width: "900px",
                          maxBodyHeight: "200px",
                          minBodyHeight: "120px",
                          overflowY: "inherit",
                          actionsColumnIndex: -1,
                          addRowPosition: "first",
                          selection: false,
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: "#03A6A1" }}>
          <Button
            variant="danger"
            onClick={() => handleCloseStyleModal(true)}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* -------------style details modal------- */}
    </>
  );
}

export default PlanningDashboardView;
