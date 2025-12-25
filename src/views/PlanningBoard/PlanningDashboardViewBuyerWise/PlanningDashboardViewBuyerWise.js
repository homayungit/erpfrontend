import React, { useState, useEffect, useContext, useRef } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ImageBaseURL from "src/axios/ImageUrl";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import Chart from "react-google-charts";

require("../PlanningDashboardViewBuyerWise/PlanningBoard.css");

function PlanningDashboardViewBuyerWise() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const defaultImageSrc = "/img/Blank.jpg";
  const tableRef = useRef();
  const tableStyle = {
    fontSize: "15px",
    fontWeight: "700",
  };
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
  const [imageCheck, setImageCheck] = useState(true);
  const [showModalPropGraph, setShowModalPropGraph] = useState(false);
  const [chartDataList, setChartDatalist] = useState([]);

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

  const [unitData, setUnitData] = useState();
  const [floorData, setFloorData] = useState();

  const [poChangeHistory, setPoChangeHistory] = useState([]);
  const [showPoChangeHistory, setShowPoChangeHistory] = useState(false);
  const [fromdatePoChange, setFromDatePoChange] = useState();
  const [todatePoChange, setToDatePoChange] = useState();

  const [productionBoardData, setProductionBoardData] = useState([]);
  const [jobData, setJobData] = useState([]);
  const [lsdList, setLsdList] = useState([]);
  const [isShowLsd, setIsShowLsd] = useState(false);
  const [sumofJobQty, setSumofJobQty] = useState(0);
  const getOptionData = () => {
    var array = [
      { value: 1, label: "All" },
      { value: 2, label: "Others" },
    ];
    setOptionData(array);
  };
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
  const handleCloseStyleImage = () => {
    setShowModalStyleImage(false);
    setStyleImageData([]);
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
  const handleImage = (e) => {
    setImageCheck(e.target.checked);
    if (e.target.checked) {
      $(".Image").show();
    } else {
      $(".Image").hide();
    }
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
  const handelFromDateChange = (e) => {
    loadBuyerOptions(e.target.value, todate);

    setFromDate(e.target.value);
    handlePOLoad(
      "0",
      selectedBuyer.value,
      selectedSeason.value ? selectedSeason.value : "0",
      selectedStyle.value ? selectedStyle.value : "0"
    );
    console.clear();
  };
  const handelPODateChange = (e) => {
    setPoFindingDate(e.target.value);

    console.clear();
  };

  const handelToDateChange = (e) => {
    loadBuyerOptions(fromdate, e.target.value);

    setToDate(e.target.value);
    handlePOLoad(
      "0",
      selectedBuyer.value,
      selectedSeason.value ? selectedSeason.value : "0",
      selectedStyle.value ? selectedStyle.value : "0"
    );
    console.clear();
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
  const [styleImageData, setStyleImageData] = useState([]);
  const [showModalStyleImage, setShowModalStyleImage] = useState(false);
  const [poChangeView, setPoChangeView] = useState(0);
  const [productionPOData, setProductionPOData] = useState([]);
  const [totalData, setTotalData] = useState([]);

  const calculatePPH = (man, eff) => {
    var result = Math.ceil(
      (parseInt(man) * (parseInt(eff) / 100) * 60) / parseInt(smv)
    );
    setPPH(result);
  };

  const handleChangeBuyer = (fromdate, todate, value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = value;
    instance
      .post(
        `PlanningDashboard/get_planned_buyer_season/${encodeURIComponent(
          fromdate
        )}/${encodeURIComponent(todate)}/${encodeURIComponent(buyer)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setSeason(result);
      });
  };

  const handleMaterialStatus = () => {
    debugger;
    const win = window.open(
      "/#/planning/material-status/" + callJobId,
      "_blank"
    );
    win.focus();
  };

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
  var LSDColumns = [
    {
      title: "Job Title",
      field: "JobTitle",
    },
    {
      title: "Floor",
      field: "FloorName",
    },
    {
      title: "Line",
      field: "LineName",
    },
    {
      title: "Buyer",
      field: "BuyerName",
    },
    {
      title: "Season",
      field: "SeasonName",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Start Date",
      field: "StartDate",
    },
    {
      title: "End Date",
      field: "EndDate",
    },
    {
      title: "PO",
      field: "PONo",
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Job Qty",
      field: "JobQty",
    },
    {
      title: "Order Qty",
      field: "OrderQty",
    },
  ];

  function calbill(date) {
    const [day, month, year] = date.split("-");
    const dateObj = { month, day, year };
    //console.log('dateObj:', dateObj);
    return year + "-" + month + "-" + day;
  }

  // ----------------------  Split by PO ---------------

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

  const loadLearningCurve = () => {
    return instance.post("Common/get_learning_curve").then((res) => {
      setlearningCurve(res.data.res);
    });
  };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `PlanningDashboard/get_planned_buyer_season_style/${encodeURIComponent(
          fromdate
        )}/${encodeURIComponent(todate)}/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setStyleOption(null);
        setStyleOption(result);
      });
  };

  const handleChangeStyle = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;
    instance
      .post(
        `Common/get_po_buyer_wise_plan_board/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(fromdate)}/${encodeURIComponent(todate)}`
      )
      .then((res) => setpoOption(res.data.res));
  };

  const handlePOLoad = (value, buyers, seasons, styles) => {
    var buyerid = buyers;
    instance
      .post(
        `Common/get_po_buyer_wise_plan_board_date_wise/${encodeURIComponent(
          value
        )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
          fromdate
        )}/${encodeURIComponent(todate)}/${encodeURIComponent(
          seasons
        )}/${encodeURIComponent(styles)}`
      )
      .then((res) => {
        setpoOption([]);
        setpoOption(res.data.res);
      });
  };

  const handleChangePO = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value ? selectedSeason.value : "0";
    var styleid = selectedStyle.value ? selectedStyle.value : "0";
    var po = value;

    instance
      .post(
        `Common/get_po_color_buyer_wise_plan_board/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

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
  useEffect(() => {
    // loadBuyerOptions();
    loadUnitName();
    // const reloadCount = localStorage.getItem("planningBoard");
    // if (reloadCount < 1) {
    //   localStorage.setItem("planningBoard", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("planningBoard");
    // }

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

  const loadFromdateTodate = () => {
    return instance.post(`PlanningDashboard/GetFromDateTodate`).then((res) => {
      var result = JSON.parse(res.data.res);
      // console.log(result);
      setFromDate(result[0].FromDate);
      setToDate(result[0].Todate);
      loadBuyerOptions(result[0].FromDate, result[0].Todate);
    });
  };

  const loadBuyerOptions = (fromdate, todate) => {
    return instance
      .post(
        `PlanningDashboard/get_planned_buyer/${encodeURIComponent(
          fromdate
        )}/${encodeURIComponent(todate)}`
      )

      .then((res) => {
        var result = JSON.parse(res.data.res);
        setBuyerOption(result);
        setSelectedBuyer({
          label: result[0].label,
          value: result[0].value,
        });
        const value = result[0].value;
        handleChangeBuyer(fromdate, todate, value);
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

    setBuyerOption(null);
    setSeason(null);
    setStyleOption(null);
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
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

    instance
      .post(
        `Planning_unit/get_job_by_jobid_for_dashboard/${encodeURIComponent(
          JobId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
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

  ///////////////------------------------------Right Click Menu Handle---------------------------------------//////////////////////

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
    debugger;
    handlePOLoad(
      "0",
      selectedBuyer.value,
      selectedSeason.value ? selectedSeason.value : "0",
      selectedStyle.value ? selectedStyle.value : "0"
    );
    setImageCheck(true);
    var SeasonId = selectedSeason?.value;
    var StyleId = selectedStyle?.value;
    var PO = selectedPo?.label;
    var Color = selectedColor?.label;

    if (
      selectedSeason?.value == null ||
      selectedSeason?.value == "" ||
      selectedSeason?.value == undefined ||
      selectedSeason?.value == "undefined"
    ) {
      SeasonId = 0;
    }

    if (
      selectedStyle?.value == null ||
      selectedStyle?.value == "" ||
      selectedStyle?.value == undefined ||
      selectedStyle?.value == "undefined"
    ) {
      StyleId = 0;
    }
    if (
      selectedPo?.label == null ||
      selectedPo?.label == "" ||
      selectedPo?.label == undefined ||
      selectedPo?.label == "undefined"
    ) {
      PO = 0;
    }
    if (
      selectedColor?.label == null ||
      selectedColor?.label == "" ||
      selectedColor?.label == undefined ||
      selectedColor?.label == "undefined"
    ) {
      Color = 0;
    }

    if (selectedBuyer?.value && fromdate && todate) {
      if (Date.parse(fromdate) > Date.parse(todate)) {
        toast.error("From Date Can not be greater than ToDate...!!!");
        return false;
      } else {
        setTIsShow(false);
        setProductionBoardData([]);
        // .post(
        //   `PlanningDashboard/GetProductionDashboardView/${selectedUnit.label}/${fromdate}/${todate}/${FloorName}`
        // )
        instance
          .post(
            `PlanningDashboard/GetProductionDashboardBuyerWiseView/${encodeURIComponent(
              selectedBuyer?.value
            )}/${encodeURIComponent(SeasonId)}/${encodeURIComponent(
              StyleId
            )}/${encodeURIComponent(fromdate)}/${encodeURIComponent(
              todate
            )}/${encodeURIComponent(PO)}/${encodeURIComponent(Color)}`
          )
          .then((res) => {
            debugger;

            if (res.data.res) {
              var result = JSON.parse(res.data.res);

              setProductionBoardData(result);
              setTIsShow(true);
            } else {
              toast.error("No Data Found.....!!!");
            }
            // console.log(res.data.res);
          })
          .catch((error) => {
            console.log(error);
          });

        instance
          .post(
            `Common/get_planned_total/${encodeURIComponent(
              fromdate
            )}/${encodeURIComponent(todate)}/${encodeURIComponent(
              selectedBuyer.value
            )}/${encodeURIComponent(
              selectedSeason.value ? selectedSeason.value : "0"
            )}/${encodeURIComponent(StyleId)}/${encodeURIComponent(
              PO
            )}/${encodeURIComponent(Color)}`
          )
          .then((res) => {
            debugger;

            if (res.data.res) {
              var result = JSON.parse(res.data.res);

              setTotalData(result);
            } else {
              toast.error("No Data Found.....!!!");
            }
            // console.log(res.data.res);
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

  const gettdBackgroundColor = (status, jobid) => {
    if (jobid !== 0) {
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
      return "#ebedef";
    } else {
      if (status === "Weekend") {
        return "yellow";
      }
      if (status === "Others") {
        return "red";
      }
      return "#ebedef";
    }
  };

  const loadChangeHistory = () => {
    debugger;
    return instance
      .post(
        `PlanningDashboard/get_po_changes_history/${encodeURIComponent(
          fromdatePoChange
        )}/${encodeURIComponent(todatePoChange)}/${encodeURIComponent(
          selectedBuyer.value
        )}/${3}`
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

  const handleViewAanotherPage = () => {
    debugger;
    const win = window.open(
      `/#/planning-visual-board-view-new/${encodeURIComponent(
        fromdate
      )}/${encodeURIComponent(todate)}`,
      "_blank"
    );
  };

  const loadLSD = async () => {
    setIsShowLsd(true);
    var fdate = fromdate || "0";
    var tdate = todate || "0";
    var buyerId = selectedBuyer.value || "0";
    var seasonId = selectedSeason.value || "0";
    var styleid = selectedStyle.value || "0";
    var po = selectedPo.label || "0";
    var colorName = selectedColor.label || "0";
    await instance
      .post(
        `Common/get_planned_total_history/${encodeURIComponent(
          fdate
        )}/${encodeURIComponent(tdate)}/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(po)}/${encodeURIComponent(colorName)}`
      )
      .then((res) => {
        var val = JSON.parse(res.data.res);
        if (val) setLsdList(val);
      });
  };

  const handleFilterChange = () => {
    var jobSum = 0;
    (tableRef.current?.dataManager?.filteredData || []).forEach(
      (val) => (jobSum = jobSum + parseInt(val.JobQty))
    );
    setSumofJobQty(jobSum);
  };

  const closeLSDModal = () => {
    setIsShowLsd(false);
    setLsdList([]);
    setSumofJobQty(0);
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
                }}
                className="form-row"
              >
                <div className="form-group col-md-2">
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

                <div className="form-group col-md-2">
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
                        id="todate"
                        value={todate || ""}
                        onChange={handelToDateChange}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4 row p-2 pl-5">
                  <div className="ml-2 mr-2">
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
                  <label
                    htmlFor="TotalLine"
                    className="bg-success rounded p-2 ml-3"
                  >
                    <strong>Total Line: {totalData[0]?.LineCount}</strong>
                  </label>

                  <label htmlFor="TotalQty" className="bg-danger rounded p-2">
                    <strong>Total Qty: {totalData[0]?.TotalQty}</strong>
                  </label>
                </div>

                <div className="form-group col-md-4">
                  <ul className="list-inline mb-1 pull-right">
                    <li className="list-inline-item">
                      <button
                        style={{ borderRadius: "4px" }}
                        id="viewChanges"
                        type="button"
                        className="btn btn-success p-2"
                        onClick={(e) => {
                          loadLSD();
                        }}
                        data-placement="top"
                        title="View Changes"
                      >
                        LSD
                      </button>
                    </li>
                    <li className="list-inline-item">
                      <button
                        style={{ borderRadius: "4px" }}
                        id="viewChanges"
                        type="button"
                        className="btn btn-light p-2"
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
                        className="btn btn-warning p-2"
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
                        className="btn btn-primary p-2"
                        onClick={() => productionBoardFind()}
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
                        className="btn btn-danger p-2"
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
                        className="btn btn-info p-2"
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
                    <div className="col-lg-5 text-right">
                      <label className="control-label required">Buyer:</label>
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
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              handleChangeBuyer(fromdate, todate, e.value);
                              handlePOLoad("0", e.value, "0", "0");
                              //setSizeOption(null);

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setSeason([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setpoOption([]);
                              setSelectedPo({ label: "", value: "" });
                              setSelectedColor({ label: "", value: "" });
                              setColorOption([]);

                              // setSelectedOperation([]);
                              // setOperationValue(null);

                              // setSelectedPo([]);
                              // setPoOption(null);
                              // setColorOption([]);
                              // setSelectedColor([]);
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-5  control-label">
                        Season :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="season"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={season}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                handlePOLoad(
                                  "0",
                                  selectedBuyer.value,
                                  e.value,
                                  "0"
                                );
                                loadStyleOptions(e.value);
                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
                                setpoOption([]);
                                setSelectedPo({ label: "", value: "" });
                                setSelectedColor({ label: "", value: "" });
                                setColorOption([]);
                                // setSelectedOperation([]);
                                // setOperationValue(null);
                                // setSelectedPo([]);
                                // setPoOption(null);
                                // setSizeOption(null);
                                // setColorOption([]);
                                // setSelectedColor([]);
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-3 text-right">
                      <label className="control-label">Style:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="styleId"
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
                            options={styleOption ? styleOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                }),

                                setSelectedPo({ label: "", value: "" }),
                                setSelectedColor({ label: "", value: "" }),
                                setColorOption([]),
                                setpoOption([]),
                                handleChangeStyle(val.value),
                                handlePOLoad(
                                  "0",
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  val.value
                                )
                                // setSelectedPo([]),
                                // setPoOption(null),
                                // setColorOption([]),
                                // setSelectedColor([]),
                                // setSelectedOperation([]),
                                // setOperationValue(null),
                                // setSizeOption(null)
                              )
                            }
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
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
                    <div className="col-lg-3 text-right">
                      <label className="control-label">PO:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="styleId"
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
                            options={poOption ? poOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedPo({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedColor({ label: "", value: "" }),

                                handleChangePO(val.label)
                                // setSelectedPo([]),
                                // setPoOption(null),
                                // setColorOption([]),
                                // setSelectedColor([]),
                                // setSelectedOperation([]),
                                // setOperationValue(null),
                                // setSizeOption(null)
                              )
                            }
                            value={{
                              label: selectedPo.label,
                              value: selectedPo.value,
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
                    <div className="col-lg-3 text-right">
                      <label className="control-label">Color/Model:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="styleId"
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
                            options={colorOption ? colorOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedColor({
                                  label: val.label,
                                  value: val.value,
                                })
                                // handleChangeStyle(val.value)
                                // setSelectedPo([]),
                                // setPoOption(null),
                                // setColorOption([]),
                                // setSelectedColor([]),
                                // setSelectedOperation([]),
                                // setOperationValue(null),
                                // setSizeOption(null)
                              )
                            }
                            value={{
                              label: selectedColor.label,
                              value: selectedColor.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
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
                      {""}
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
                      console.log(
                        "Check---" + JSON.stringify(element, null, "\t")
                      );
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
                            key={idx + 10100}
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
                                    elem.HolidayType,
                                    elem.JobId
                                  ),
                                  cursor:
                                    elem.HolidayType === "Planned"
                                      ? "move"
                                      : "auto",
                                  borderStyle: "solid",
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
                                            elem.IsReadyForCutting === "1" ||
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
                                        {elem.Title}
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

          <span>
            <br></br>
          </span>
          <div className="form-row" style={{ marginTop: "-18px" }}>
            <div className="form-group col-md-6">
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
                      </thead>
                    </table>
                  </div>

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
                      </thead>
                    </table>
                  </div>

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

      {/* Properties Graph  */}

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
                              style={{ color: "white" }}
                              disabled
                              type="text"
                              // style={inputStyle}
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
                              style={{ color: "white" }}
                              disabled
                              type="text"
                              // style={inputStyle}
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

      {/* ------------End Change history------------------------------------ */}

      {/* -------------- LSD ---------------------------- */}

      <Modal show={isShowLsd} dialogClassName="fullscreen-modal" size="xl">
        <Modal.Header
          closeButton
          style={{ backgroundColor: "rgb(5 140 17)" }}
          onClick={(e) => closeLSDModal()}
        >
          <Modal.Title>
            <h1
              style={{ color: "white", fontWeight: "bold" }}
              className="text-center p-0"
            >
              <u>Line Wise Details</u>
            </h1>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body
          style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}
        >
          {lsdList.length > 0 ? (
            <div>
              <div className="col-md-12 d-flex justify-content-end">
                <label className="bg-success rounded p-2 ml-3">
                  <strong>Total : {sumofJobQty}</strong>
                </label>
              </div>
              <MaterialTable
                tableRef={tableRef}
                columns={LSDColumns}
                title={"Detail List"}
                icons={tableIcons}
                data={lsdList}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  overflowX: "auto",
                  textOverflow: "ellipsis",
                }}
                onFilterChange={handleFilterChange}
                // localization={{
                //   toolbar: {
                //     exportCSVName: "Export Excel",
                //     exportPDFName: "Export PDF",
                //   },
                // }}
                options={{
                  // exportButton: true,
                  // exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  //selection: true,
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
                    height: 25,
                    width: 5,
                    padding: 2,
                    textAlign: "center",
                  },
                  filterCellStyle: {
                    position: "sticky",
                    top: 35,
                    zIndex: 3,
                    background: "#ffff",
                  },
                  rowStyle: {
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
            </div>
          ) : (
            <LoaderBar />
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={(e) => closeLSDModal()}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------------------------End  LSD ---------------------------- */}
    </>
  );
}

export default PlanningDashboardViewBuyerWise;
