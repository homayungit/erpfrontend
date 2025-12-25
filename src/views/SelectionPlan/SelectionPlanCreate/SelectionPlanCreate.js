import React, { useState, useEffect, useContext } from "react";
import Grid from "@material-ui/core/Grid";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";

require("../SelectionPlanCreate/PlanningBoard.css");

function SelectionPlanCreate() {
  const [imageCheck, setImageCheck] = useState(true);
  const [prevStartDate, setPrevStartDate] = useState("");
  const [currStartDate, setCurrStartDate] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showStyleDetailsModal, setShowStyleDetailsModal] = useState(false);

  const [prevLineId, setPrevLineId] = useState();
  const [prevJobId, setPrevJobId] = useState();
  const [currLineId, setCurrLineId] = useState();
  const [currJobId, setCurrJobId] = useState();

  const [isShow, setTIsShow] = useState(false);
  const [fromdate, setFromDate] = useState();
  const [todate, setToDate] = useState();
  const [data, setData] = useState([]);
  const [podata, setPodata] = useState([]);
  const [plandata, setPlandata] = useState([]);
  const [poFindingDate, setPoFindingDate] = useState();

  const [optionData, setOptionData] = useState([]);
  const [jobDataForSplit, setJobDataForSplit] = useState([]);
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

  const [productionBoardData, setProductionBoardData] = useState([]);
  const [jobData, setJobData] = useState([]);

  const [styleInfoData, setStyleInfoData] = useState([]);
  const [sizeData, setSizeData] = useState([]);
  // const [aditionData, setAditionData] = useState([]);
  const [styleTotalSmv, setStyleTotalSmv] = useState(0);
  const [jobDetailsList, setJobDetailsList] = useState([]);
  const getOptionData = () => {
    var array = [
      { value: 1, label: "All" },
      { value: 2, label: "Others" },
    ];
    setOptionData(array);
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

  function calbills() {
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

  const [planner, setPlanner] = useState("");
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  useEffect(() => {
    loadUnitName();
    loadFromdateTodate();
    calbills();
    getOptionData();
    setImageCheck(true);
    setPlanner(globalValue.userid);
    setTimeout(function () {
      $("#Search").trigger("click");
    }, 500);
  }, []);

  const loadUnitName = () => {
    return instance.post(`Common/GetDropDownFloorName`).then((res) => {
      setSelectedUnit(res.data.res[0]);
      setUnitData(res.data.res);
      loadFloorName(res.data.res[0].label);
      GetJobData();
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

  const [callPlanId, setCallPlanId] = useState(null);
  const [callJobId, setCallJobId] = useState(null);
  const [callLineId, setCallLineId] = useState(null);
  const [callPlannerId, setCallPlannerId] = useState(null);
  const [callLineName, setCallLineName] = useState(null);

  const closeContextMenu = (e) => {
    $("#contextmenu").hide();
  };

  const singleClick = (JobId, PlanId, LineId, Planner, LineName) => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();
    setCallPlanId(PlanId);
    setCallJobId(JobId);
    setCallLineId(LineId);
    setCallLineName(LineName);

    setData([]);
    setPlandata([]);

    instance
      .post(
        `SelectionOrders/GetPlanDetailsByPlanId/${encodeURIComponent(PlanId)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        var achive = 0;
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

  const handleClicks = (e, JobId, PlanId, LineId, planners, LineName) => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    setCallPlannerId(planners);
    var ClickCount = clickCount + 1;
    setClickCount(ClickCount);
    if (ClickCount === 1) {
      setSingleClickTimer(
        setTimeout(
          function () {
            setClickCount(0);
            singleClick(JobId, PlanId, LineId, planner, LineName);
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

  $(".fixTableHead").scroll(function () {
    $("#contextmenu").hide();
  });

  const handleCloseModal = (value) => {
    ////debugger;
    if (value === true) {
      setShowModal(false);
    }
  };

  const handleCloseStyleModal = (value) => {
    ////debugger;
    if (value === true) {
      setShowStyleDetailsModal(false);
    }
    setStyleInfoData([]);
    setSizeData([]);
    // setAditionData([]);
  };

  const getJobDetailsByJobId = () => {
    handleCloseModal(false);
    instance
      .post(`SelectionOrders/GetJobDetailsId/${encodeURIComponent(callJobId)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res)?.[0];
        if (result) {
          setJobDataForSplit(result);
          setJobDetailsList(
            result.detailsList.map((val) => ({
              ...val,
              tableData: { checked: true },
            }))
          );
        }
        setShowModal(true);
      });
  };

  const handleSelectChange = (row) => {
    var eff = jobDataForSplit.efficiency || 0,
      sm = jobDataForSplit.smv || 0,
      qt = 0;
    jobDetailsList.forEach((element) => {
      if (element.tableData.checked == true) {
        eff = eff < element.efficiency ? element.efficiency : eff;
        sm = sm < element.smv ? element.smv : sm;
        qt += parseInt(element.takeQty || 0);
      } else {
        element.takeQty = "";
      }
    });
    setJobDataForSplit({
      ...jobDataForSplit,
      efficiency: eff,
      smv: sm,
      quantity: parseInt(qt),
    });
    setJobDetailsList((jobDetailsList) => [...jobDetailsList]);
  };

  // ---------------New code added by mahedi--------------

  var jobColumns = [
    { title: "projSelDetailsId", field: "projSelDetailsId", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    { title: "Brand", field: "brandName" },
    { title: "Zone", field: "zoneName" },
    { title: "Model", field: "model" },
    { title: "Style", field: "styleName" },
    { title: "Gmt Item", field: "gmtItem" },
    { title: "SMV", field: "smv", type: "numeric" },
    { title: "Efficiency", field: "efficiency", type: "numeric" },
    { title: "Job Qty", field: "planQty", type: "numeric" },
    { title: "Available Qty", field: "avlQty", type: "numeric" },
    { title: "Buy Date", field: "buyDate" },
    { title: "Shipment Date", field: "shipmentDate" },
    { title: "Material In House", field: "materialInHouseDate" },
    { title: "Unit Price", field: "unitPrice", type: "currency" },
    { title: "CM", field: "cm", type: "numeric" },
    { title: "PPM", field: "ppm", type: "numeric" },
    { title: "Projection Type", field: "projectionType" },
    { title: "Version No", field: "versionNo" },
  ];

  var columns = [
    { title: "projSelDetailsId", field: "projSelDetailsId", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    { title: "Brand", field: "brandName" },
    { title: "Zone", field: "zoneName" },
    { title: "Model", field: "model" },
    { title: "Style", field: "styleName" },
    { title: "Gmt Item", field: "gmtItem" },
    { title: "SMV", field: "smv", type: "numeric" },
    { title: "Efficiency", field: "efficiency", type: "numeric" },
    { title: "Selection Qty", field: "totalSelectionQty", type: "numeric" },
    { title: "Total Plan Qty", field: "ttlPlanedQty", type: "numeric" },
    { title: "UnPlaned Qty", field: "unPlanedQty", type: "numeric" },
    { title: "Plan Qty", field: "planQty", type: "numeric" },
    { title: "Available Qty", field: "avlQty", type: "numeric" },
    {
      title: "Take Qty",
      field: "takeQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.takeQty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              if (!props.tableData.checked) {
                jobDetailsList.forEach((element) => {
                  if (element.projSelDetailsId === props.projSelDetailsId) {
                    element.takeQty = "";
                  }
                });
                setJobDetailsList((jobDetailsList) => [...jobDetailsList]);
                toast.error("Select List Item First !");
                return;
              } else if (parseInt(e.target.value) > parseInt(props.avlQty)) {
                toast.error("Value can't be more than available quantity !");
                return;
              } else {
                var qt = 0;
                jobDetailsList.forEach((element) => {
                  if (element.projSelDetailsId === props.projSelDetailsId) {
                    element.takeQty = parseInt(e.target.value);
                  }
                  if (element.tableData.checked) {
                    qt += element.takeQty || 0;
                  }
                });
                setJobDataForSplit({
                  ...jobDataForSplit,
                  quantity: parseInt(qt),
                });
                setJobDetailsList((jobDetailsList) => [...jobDetailsList]);
              }
            }}
          />
        );
      },
    },
    { title: "Buy Date", field: "buyDate" },
    { title: "Shipment Date", field: "shipmentDate" },
    { title: "Material In House", field: "materialInHouseDate" },
    { title: "Unit Price", field: "unitPrice", type: "currency" },
    { title: "CM", field: "cm", type: "numeric" },
    { title: "PPM", field: "ppm", type: "numeric" },
    { title: "Projection Type", field: "projectionType" },
    { title: "Version No", field: "versionNo" },
  ];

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
        `SelectionOrders/get_style_md_for_view_json/${encodeURIComponent(
          PlanId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result != null) {
          setStyleInfoData(result);

          const filteredSizeList =
            result?.[0]?.sizegrouplist?.[0]?.sizelist
              ?.filter((item) => item.iscommon === 1 && item.active === 1)
              ?.sort((a, b) => a.slno - b.slno) || [];

          setSizeData(filteredSizeList);
          result?.[0]?.itemdetails?.map((e) => {
            vStyleTotalSmv = parseFloat(vStyleTotalSmv) + parseFloat(e.smv);
          });

          setStyleTotalSmv(parseFloat(vStyleTotalSmv).toFixed(2));
        }
        setShowStyleDetailsModal(true);
      });
  };

  const deletePlan = () => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();
    $("#contextmenu").hide();

    var fdata = {
      p_TR: "D",
      p_Line_ID: callLineId,
      P_Unit_Id: selectedUnit.value,
      p_START_DATE: null,
      p_Job_Id: callJobId,
      P_Plan_Id: callPlanId,
      ...globalValue,
    };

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
                if (callPlanId) {
                  instance
                    .post(
                      "SelectionOrders/CreateSelectionPlan",
                      JSON.stringify(fdata)
                    )
                    .then((res) => {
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
                      }
                      setProductionBoardData([]);
                      setProductionBoardData((prevMovies) => [
                        ...productionBoardData,
                      ]);
                      $("div.fixTableHead").scrollLeft(left);
                      $("div.fixTableHead").scrollTop(top);
                      toast.info("Successfully returned");
                      setPlandata([]);
                      setData([]);
                      GetJobData();
                      instance.post(
                        `SelectionOrders/get_selection_planed_list_notification/${encodeURIComponent(
                          JobId
                        )}/${encodeURIComponent(2)}`
                      );
                    })
                    .catch((error) => console.log(error))
                    .finally();
                  onClose();
                }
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
  const CreatePPH = (mp, eff, smv) => {
    var pph =
      (parseInt(mp) * (parseInt(eff) / parseInt(100)) * parseInt(60)) /
      parseFloat(smv);
    return pph;
  };

  const postAllSplitData = () => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();
    //jobDataForSplit
    //jobDetailsList
    if (
      !jobDataForSplit.newJobNong ||
      !jobDataForSplit.manPower ||
      !jobDataForSplit.machines ||
      !jobDataForSplit.workhr ||
      !jobDataForSplit.efficiency ||
      !jobDataForSplit.smv ||
      jobDataForSplit.manPower == 0 ||
      jobDataForSplit.machines == 0 ||
      jobDataForSplit.workhr == 0 ||
      jobDataForSplit.efficiency == 0 ||
      jobDataForSplit.smv == 0
    ) {
      toast.error("Enter Required Fields !");
      return;
    } else if (
      !jobDetailsList.some((item) => item.tableData.checked) ||
      jobDetailsList.some((item) => item.tableData.checked && !item.takeQty) ||
      !jobDataForSplit.quantity ||
      jobDataForSplit.quantity === 0
    ) {
      toast.error("Select List And Enter Quantity  !");
      return;
    }

    var detailsData = [];
    var newJobData = [];
    jobDetailsList.map((val) => {
      detailsData.push({
        id: val.id,
        projSelDetailsId: val.projSelDetailsId || null,
        brandId: val.brandId || null,
        brandName: val.brandName || null,
        zoneId: val.zoneId || null,
        zoneName: val.zoneName || null,
        model: val.model || null,
        styleName: val.styleName || null,
        gmtItem: val.gmtItem || null,
        smv: val.smv || null,
        efficiency: val.efficiency || null,
        takeQty: val.tableData.checked ? val.takeQty : val.planQty || null,
        buyDate: val.buyDate || null,
        shipmentDate: val.shipmentDate || null,
        materialInHouseDate: val.materialInHouseDate || null,
        unitPrice: val.unitPrice || null,
        cm: val.cm || null,
        ppm: val.ppm || null,
        projectionType: val.projectionType || null,
        versionNo: val.versionNo || null,
        active: val.tableData.checked ? 1 : 2,
      });
      if (val.tableData.checked && val.planQty - (val.takeQty || 0) > 0)
        newJobData.push({
          id: 0,
          projSelDetailsId: val.projSelDetailsId || null,
          brandId: val.brandId || null,
          brandName: val.brandName || null,
          zoneId: val.zoneId || null,
          zoneName: val.zoneName || null,
          model: val.model || null,
          styleName: val.styleName || null,
          gmtItem: val.gmtItem || null,
          smv: val.smv || null,
          efficiency: val.efficiency || null,
          takeQty: val.planQty - (val.takeQty || 0) || null,
          buyDate: val.buyDate || null,
          shipmentDate: val.shipmentDate || null,
          materialInHouseDate: val.materialInHouseDate || null,
          unitPrice: val.unitPrice || null,
          cm: val.cm || null,
          ppm: val.ppm || null,
          projectionType: val.projectionType || null,
          versionNo: val.versionNo || null,
          active: 1,
        });
    });

    var masterJob = {
      id: parseInt(callJobId),
      buyerId: jobDataForSplit.buyerId || null,
      brandId: jobDataForSplit.brandId || null,
      yearId: jobDataForSplit.yearId || null,
      seasonId: jobDataForSplit.seasonId || null,
      monthId: jobDataForSplit.monthId || null,
      zoneId: jobDataForSplit.zoneId || null,
      styleName: jobDataForSplit.styleName || null,
      model: jobDataForSplit.model || null,
      jobNo: jobDataForSplit.newJobNong || null,
      manPower: jobDataForSplit.manPower || null,
      machines: jobDataForSplit.machines || null,
      workhr: jobDataForSplit.workhr || null,
      efficiency: jobDataForSplit.efficiency || null,
      smv: jobDataForSplit.smv || null,
      quantity: jobDataForSplit.quantity || null,
      pph: CreatePPH(
        jobDataForSplit.manPower,
        jobDataForSplit.efficiency,
        jobDataForSplit.smv
      ),
      learningCurve: 100,
      active: 1,
      detaildata: [...detailsData, ...newJobData],
      ...globalValue,
    };
    if ([...detailsData, ...newJobData].length > 0) {
      instance
        .post(`SelectionOrders/GetSplitJob`, JSON.stringify(masterJob))
        .then((res) => {
          var result = res.data.res;
          if (callPlanId) {
            productionBoardData.forEach((linedata) => {
              if (parseInt(linedata.LineId) === parseInt(callLineId)) {
                linedata.CalenderList.forEach((calenderData) => {
                  if (parseInt(calenderData.PlanId) === parseInt(callPlanId)) {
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
          }
          // SendDataToHo(result.split("/")[0]);
          var PlanId = result.split("/")[0];
          var JobId = result.split("/")[1];
          var StartDate = result.split("/")[2];
          var EndDate = result.split("/")[3];
          var Duration = result.split("/")[4];
          var LineId = result.split("/")[5];
          var Title = result.split("/")[6];
          var ProdEndDate = result.split("/")[7];
          var ProdPCD = result.split("/")[8];
          var planner = result.split("/")[9];
          var IsReadyForCutting = result.split("/")[10];
          productionBoardData.forEach((linedata) => {
            if (linedata.LineId === parseInt(LineId)) {
              linedata.CalenderList.forEach((calenderData) => {
                if (
                  new Date(calenderData.Date) >= new Date(StartDate) &&
                  new Date(calenderData.Date) <= new Date(EndDate)
                ) {
                  if (calenderData.Date === StartDate) {
                    calenderData.Tooltrip = Title;
                    calenderData.Planner = planner;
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
                  calenderData.IsReadyForCutting = IsReadyForCutting;
                  calenderData.PlanId = PlanId;
                  calenderData.JobId = JobId;
                  if (calenderData.Date === StartDate) {
                    calenderData.PlanStatus = "StartDate";
                  } else if (calenderData.Date === EndDate) {
                    calenderData.PlanStatus = "EndDate";
                  } else {
                    calenderData.PlanStatus = "Others";
                  }
                }
              });
            }
          });

          setProductionBoardData([]);
          setProductionBoardData((prevMovies) => [...productionBoardData]);
          $("div.fixTableHead").scrollLeft(left);
          $("div.fixTableHead").scrollTop(top);
          setShowModal(false);
          toast.info("Successfully Job Splitted and Planned");
          GetJobData();
          instance.post(
            `SelectionOrders/get_selection_planed_list_notification/${encodeURIComponent(
              JobId
            )}/${encodeURIComponent(1)}`
          );
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please Confirm Transfer Qty");
    }
  };

  const GetJobData = () => {
    instance
      .post(`SelectionOrders/GetJobListForPlan`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setJobData(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleJobDetails = (JobId) => {
    setData([]);
    setPlandata([]);
    return instance
      .post(`SelectionOrders/GetJobDetailsId/${encodeURIComponent(JobId)}`)
      .then((res) => {
        var val = JSON.parse(res.data.res);
        if (val) {
          setData(val);
          debugger;
        } else {
          toast.error("No Job details Found !");
        }
      });
  };

  const productionBoardFind = () => {
    setImageCheck(true);
    if (selectedUnit.value && fromdate && todate) {
      if (Date.parse(fromdate) > Date.parse(todate)) {
        toast.error("From Date Can not be greater than  ToDate...!!!");
        return false;
      } else {
        setTIsShow(false);
        setProductionBoardData([]);
        debugger;
        instance
          .post(
            `SelectionOrders/GetSelectionPlanningBoardPlan/${encodeURIComponent(
              selectedUnit.label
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
    // if (status === "PcddateOverFlow") {
    //   return "-webkit-linear-gradient(black, rgb(163 53 209), rgb(142 89 165), #d3edff,  #d3edff, #d3edff,#d3edff, rgb(142 89 165), rgb(163 53 209), black)";
    // }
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
    // if (status === "PcddateOverFlowOverProduction") {
    //   return "-webkit-linear-gradient(black, rgb(163 53 209), rgb(142 89 165), #d3edff,  yellow,yellow,#d3edff, rgb(142 89 165), rgb(163 53 209), black)";
    // }
    // if (status === "PcddateOverFlowLowProduction") {
    //   return "-webkit-linear-gradient(black, rgb(163 53 209), rgb(142 89 165), #d3edff, red,red,#d3edff, rgb(142 89 165), rgb(163 53 209), black)";
    // }
    // if (status === "PcddateOverFlowRightProduction") {
    //   return "-webkit-linear-gradient(black, rgb(163 53 209), rgb(142 89 165), #d3edff, #07f307,#07f307,#d3edff, rgb(142 89 165), rgb(163 53 209), black)";
    // }
    if (status === "DeletedProductionOrder") {
      return "-webkit-linear-gradient(top, black, rgb(1 10 14), rgb(6 24 23), rgb(211, 237, 255), rgb(211, 237, 255), rgb(211, 237, 255), rgb(211, 237, 255), rgb(2 24 23), rgb(2 10 14), black)";
    }

    return "#ebedef";
  };

  const [dragLineId, setDragLineId] = useState();
  const [dragLineDate, setDragLineDate] = useState();
  const [dragLinePlanId, setDragLinePlanId] = useState();
  const [dragLineJobId, setDragLineJobId] = useState();
  const [dragPlanner, setDragPlanner] = useState();

  function drag(ev) {
    $(".Image").hide();
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();
    ev.dataTransfer.setData("text", ev.target.id);
    var planId = ev.target.parentNode.id;

    if (planId === "") {
      setDragPlanner(null);

      var LineId = planId.split("/")[0];
      var LineDate = planId.split("/")[1];
      setPrevStartDate(LineDate);
      setPrevLineId(LineId);
      setPrevJobId(planId.split("/")[3]);

      setDragLinePlanId(planId.split("/")[2]);
      setDragLineJobId(planId.split("/")[3]);
      setDragLineId(LineId);
      setDragLineDate(LineDate);
      if (ev.target.parentNode.id) {
        document.getElementById(ev.target.parentNode.id).style.backgroundColor =
          "#ebedef";
        document.getElementById(ev.target.parentNode.id).style.overflow =
          "hidden";
      }
    } else {
      setDragPlanner(parseInt(planId.split("/")[4]));
      if (parseInt(planId.split("/")[4]) === parseInt(globalValue.userid)) {
        var LineId = planId.split("/")[0];
        var LineDate = planId.split("/")[1];

        //changeJobNotify
        setPrevStartDate(LineDate);
        setPrevLineId(LineId);
        setPrevJobId(planId.split("/")[3]);

        setDragLinePlanId(planId.split("/")[2]);
        setDragLineJobId(planId.split("/")[3]);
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

  function drop(ev) {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();
    if (
      parseInt(dragPlanner) === parseInt(globalValue.userid) ||
      !dragPlanner
    ) {
      ev.preventDefault();
      var backgroundColor = ev.target.style.backgroundColor;
      if (backgroundColor === "red" || backgroundColor === "yellow") {
        toast.error("Sorry! You can not Plan on offday.");
        return;
      } else {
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
        var planId = ev.target.id;
        if (planId === "") {
          return;
        }
        var lineId = planId.split("/")[0];
        var PlanDate = planId.split("/")[1];

        setCurrStartDate(PlanDate);
        setCurrLineId(lineId);
        setCurrJobId(JobId);
        var status = "Plan";

        debugger;
        instance
          .post(
            `SelectionOrders/GetSelectionPlanDurationEndDate/${encodeURIComponent(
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

            productionBoardData.forEach((linedata) => {
              if (parseInt(linedata.LineId) === parseInt(lineId)) {
                linedata.CalenderList.forEach((calenderData) => {
                  if (
                    calenderData.Date >= PlanDate &&
                    calenderData.Date <= EndDate
                  ) {
                    if (calenderData.PlanId > 0) {
                      isplanned = true;
                      return;
                    } else {
                      isplanned = true;
                    }
                  }
                });
              }
            });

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

                instance
                  .post(
                    "SelectionOrders/CreateSelectionPlan",
                    JSON.stringify(fdata)
                  )
                  .then((res) => {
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
                      var planner = result.split("/")[9];
                      var IsReadyForCutting = result.split("/")[10];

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
                                calenderData.Planner = planner;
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
                                calenderData.HolidayType = "Planned";
                              }
                              calenderData.IsReadyForCutting =
                                IsReadyForCutting;

                              calenderData.PlanId = PlanId;
                              calenderData.JobId = JobId;
                              if (calenderData.Date === StartDate) {
                                calenderData.PlanStatus = "StartDate";
                              } else if (calenderData.Date === EndDate) {
                                calenderData.PlanStatus = "EndDate";
                              } else {
                                calenderData.PlanStatus = "Others";
                              }
                            }
                          });
                        }
                      });

                      setProductionBoardData([]);
                      setProductionBoardData((prevMovies) => [
                        ...productionBoardData,
                      ]);
                      $("div.fixTableHead").scrollLeft(left);
                      $("div.fixTableHead").scrollTop(top);
                      GetJobData();
                      instance.post(
                        `SelectionOrders/get_selection_planed_list_notification/${encodeURIComponent(
                          JobId
                        )}/${encodeURIComponent(1)}`
                      );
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
      }
    } else {
      return;
    }
  }

  function allowDrop(ev) {
    ev.preventDefault();
  }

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
                                setSelectedUnit({
                                  label: val.label,
                                  value: val.value,
                                })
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

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Start Date:{" "}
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
                        // readOnly
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        End Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-8">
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
                    ></div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <ul className="list-inline mb-0 pull-right">
                    <li className="list-inline-item">
                      <button
                        style={{ borderRadius: "4px" }}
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
                        style={{ borderRadius: "4px" }}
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
                        style={{ borderRadius: "4px" }}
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
                      Due Prod.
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
                              // onClick={() => {
                              //   {
                              //     debugger;
                              //     element.DueProd !== 0 &&
                              //       setShowModalProp(false);
                              //     // setShowModalPropGraph(true);
                              //     if (
                              //       parseInt(callPlannerId) ===
                              //       parseInt(globalValue.userid)
                              //     ) {
                              //       handleProperties();
                              //       setShowModalProp(true);
                              //       $("#contextmenu").hide();
                              //     }
                              //   }
                              // }}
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
                                  elem.JobId +
                                  "/" +
                                  elem.Planner
                                }
                                onDrop={drop}
                                onDragOver={allowDrop}
                                key={
                                  id +
                                  "/" +
                                  element.LineId +
                                  "/" +
                                  elem.Date +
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
                                    elem.HolidayType ===
                                      "DeletedProductionOrder"
                                      ? "none"
                                      : "solid",
                                  zIndex:
                                    elem.HolidayType === "Planned" ||
                                    elem.HolidayType === "Others"
                                      ? ""
                                      : "+10",
                                }}
                              >
                                {elem.Title !== "" ? (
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
                                            elem.HolidayType ===
                                            "DeletedProductionOrder"
                                              ? "red"
                                              : elem.IsReadyForCutting === "1"
                                              ? "blue"
                                              : "Black",
                                        }}
                                        // onMouseOver={(e) => {
                                        //   setStyleImageData((f) => []);
                                        //   instance
                                        //     .post(`PlanningDashboard/GetJobStyleImage/${encodeURIComponent(elem.JobId)}`)
                                        //     .then((res) => {
                                        //       setStyleImageData(JSON.parse(res.data.res));
                                        //     });
                                        // }}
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
                                        {/* {elem.HolidayType ===
                                        "DeletedProductionOrder" ? (
                                          <del>{elem.Title}</del>
                                        ) : (
                                          elem.Title
                                        )} */}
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
          <span>
            <br></br>
          </span>

          <div className="form-row" style={{ marginTop: "-18px" }}>
            <div className="form-group col-md-6">
              <Button
                variant="primary"
                className="loadJob"
                onClick={() => GetJobData()}
              >
                Load job
              </Button>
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
                          fontSize: "13px",
                        }}
                      >
                        GMT.Qty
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
                          fontSize: "13px",
                        }}
                      >
                        PM
                        <br />
                        <input
                          type="text"
                          id="myInput4"
                          className="myInput"
                          onKeyUp={() => {
                            myFunction("myInput4", 4);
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
                        SMV
                        <br />
                        <input
                          type="text"
                          id="myInput5"
                          className="myInput"
                          onKeyUp={() => {
                            myFunction("myInput5", 5);
                          }}
                          placeholder="Search.."
                        />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobData ? (
                      jobData.map((job, index) => (
                        <tr data-index={index} key={index}>
                          <td
                            key={job.id + "/+" + job.JobTitle + "/+" + index}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "12px",
                              fontWeight: "700",
                              //color: getJobColor(job.JobTitle),
                            }}
                          >
                            <span
                              draggable="true"
                              onDragStart={drag}
                              id={job.id}
                            >
                              <span onClick={() => handleJobDetails(job.id)}>
                                {job.jobNo}
                              </span>
                            </span>
                          </td>
                          <td
                            key={
                              job.id +
                              "/+" +
                              job.jobNo +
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
                            {job.buyerName}
                          </td>
                          <td
                            key={
                              job.id +
                              "/+" +
                              job.jobNo +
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
                            {job.styleName}
                          </td>
                          <td
                            key={
                              job.id +
                              "/+" +
                              job.jobNo +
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
                            {job.quantity}
                          </td>
                          <td
                            key={
                              job.id +
                              "/+" +
                              job.jobNo +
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
                            {job.manPower}
                          </td>
                          <td
                            key={
                              job.id +
                              "/+" +
                              job.jobNo +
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
                            {job.smv}
                          </td>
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
              {data.length > 0 && (
                <div>
                  <div
                    style={{ border: "1px solid black", marginBottom: "10px" }}
                  >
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
                            Job : {data[0].jobNo}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Buyer : {data[0].buyerName}
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Season : {data[0].seasonName}
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Style : {data[0].styleName}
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
                            MP : {data[0].manPower}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Machines : {data[0].machines}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            WH : {data[0].workhr}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Eff : {data[0].efficiency}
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
                            SMV : {data[0].smv}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Qty : {data[0].quantity}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            PPH : {data[0].pph}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          ></th>
                        </tr>
                      </thead>
                    </table>
                  </div>
                  <MaterialTable
                    title="Job Details List"
                    columns={jobColumns}
                    data={data[0]?.detailsList}
                    icons={tableIcons}
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      overflowX: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      selection: false,
                      showTitle: false,
                      toolbar: false,
                      search: false,
                      paging: false,
                      headerStyle: {
                        position: "static",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,
                        width: 10,
                        padding: "2px 10px 2px 10px",
                        fontSize: "12px",
                        overflow: "hidden",
                        textAlign: "center",
                      },
                      cellStyle: {
                        backgroundColor: "#05AABE",
                        color: "#fff",
                        height: "15px",
                        padding: "1px",
                        textAlign: "center",
                      },
                      rowStyle: {
                        fontSize: "13px",
                        border: "none",
                        height: "10px",
                        padding: "1px",
                      },
                      width: "600px",
                      maxBodyHeight: "400px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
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
                            MP : {plandata[0].Manpower}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Machines : {plandata[0].Machines}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Eff : {plandata[0].Efficiency}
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
                            GMT.Qty : {plandata[0].JobQty}
                          </th>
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
                            Line Name: {callLineName}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            {/* Target Qty(Till Now) : {plandata[0].TotalTgt}
                            <br></br>
                            Achive Qty : {plandata[0].achive} */}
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
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Day
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Plan Date
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Target %
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Target Qty
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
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
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Achieve
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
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

          {/* {parseInt(callPlannerId) === parseInt(globalValue.userid) ? ( */}
          <div id="contextmenu" style={{ width: "110px" }}>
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
                Return
              </li>
              <li
                onClick={() => {
                  setShowStyleDetailsModal(true);
                  //  handleProperties();
                  GetStyleInfoSingleClick(
                    "JobId",
                    callPlanId,
                    "LineId",
                    "planner",
                    "LineName"
                  );
                  $("#contextmenu").hide();
                }}
              >
                {" "}
                <i
                  className="fa fa-bars"
                  aria-hidden="true"
                  style={{ color: "green" }}
                ></i>{" "}
                Style Details
              </li>
              <li
                onClick={() => {
                  setShowModal(true);
                  getJobDetailsByJobId();
                  $("#contextmenu").hide();
                }}
              >
                <i
                  className="fa fa-scissors"
                  aria-hidden="true"
                  style={{ color: "#cc66ff" }}
                ></i>{" "}
                Split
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
          {/* ) : null} */}
        </>
      ) : (
        <LoaderBar />
      )}

      {/* -------------split job modal------- */}

      {showModal && (
        <div
          onClick={() => handleCloseModal(true)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 5000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#fff",
              padding: 20,
              borderRadius: 6,
              overflowY: "auto",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              position: "relative",
              width: "90vw",
              maxHeight: "90vh",
            }}
          >
            <h3>Split Job</h3>
            <div className="card">
              <div
                className="card-body"
                style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
              >
                <div className="form-row pt-2">
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">Buyer:</label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              isDisabled
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              value={{
                                value: jobDataForSplit.buyerId,
                                label: jobDataForSplit.buyerName,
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
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">Brand:</label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              isDisabled
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              value={{
                                value: jobDataForSplit.brandId,
                                label: jobDataForSplit.brandName,
                              }}
                            />
                          )}
                          name="brand"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4  control-label required">
                          Year :
                        </label>
                        <div className="col-md-8 ">
                          <Controller
                            control={control}
                            name="season"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                isDisabled
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                value={{
                                  value: jobDataForSplit.yearId,
                                  label: jobDataForSplit.yearName,
                                }}
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4  control-label required">
                          Season :
                        </label>
                        <div className="col-md-8 ">
                          <Controller
                            control={control}
                            name="season"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                isDisabled
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                value={{
                                  value: jobDataForSplit.seasonId,
                                  label: jobDataForSplit.seasonName,
                                }}
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label
                          className={`col-md-4 control-label ${
                            jobDataForSplit.buyerId === null ||
                            jobDataForSplit.buyerId == 1
                              ? ""
                              : "required"
                          }`}
                        >
                          Month:
                        </label>
                        <div className="col-md-8">
                          <Controller
                            control={control}
                            name="zone"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                isDisabled
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                value={{
                                  value: jobDataForSplit.monthId,
                                  label: jobDataForSplit.monthName,
                                }}
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className={`col-md-4 control-label`}>
                          Zone:
                        </label>
                        <div className="col-md-8">
                          <Controller
                            control={control}
                            name="zone"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                isDisabled
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                value={{
                                  value: jobDataForSplit.zoneId,
                                  label: jobDataForSplit.zoneName,
                                }}
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label
                          // className={`col-md-4 control-label ${
                          //   isByrDKT ? "required" : ""
                          // }`}
                          className={`col-md-4 control-label required`}
                        >
                          Style:
                        </label>
                        <div className="col-md-8">
                          <Controller
                            control={control}
                            name="styleId"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                isDisabled
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                value={{
                                  value: jobDataForSplit.styleId,
                                  label: jobDataForSplit.styleName,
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
                      <div className="col-lg-4 text-right">
                        <label
                          className={`control-label ${
                            jobDataForSplit.buyerId == 1 ? "required" : ""
                          }`}
                        >
                          Model:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          control={control}
                          name="itemId"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              isDisabled
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              value={{
                                value: jobDataForSplit.model,
                                label: jobDataForSplit.model,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="form-row"
                  style={{
                    backgroundColor: "rgb(95 184 193 / 50%)",
                    paddingTop: "10px",
                    paddingBottom: "0px",
                  }}
                >
                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          Job No:
                        </label>
                        <div className="col-md-8">
                          <input
                            disabled
                            type="text"
                            style={inputStyle}
                            name="jobNo"
                            value={jobDataForSplit.newJobNong}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className={`col-md-4 control-label required`}>
                          MP:
                        </label>
                        <div className="col-md-8">
                          <input
                            //disabled={jobNo ? false : true}
                            type="number"
                            style={inputStyle}
                            name="manPower"
                            min="0"
                            step="0.01"
                            value={jobDataForSplit.manPower}
                            onChange={(e) => {
                              // jobDataForSplit.manPower=parseFloat(e.target.value)
                              setJobDataForSplit({
                                ...jobDataForSplit,
                                manPower: parseFloat(e.target.value),
                              });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className={`col-md-4 control-label required`}>
                          Machines:
                        </label>
                        <div className="col-md-8">
                          <input
                            disabled={jobDataForSplit.jobNo ? false : true}
                            type="number"
                            style={inputStyle}
                            name="machines"
                            min="0"
                            step="0.01"
                            value={jobDataForSplit.machines}
                            onChange={(e) => {
                              // setMachines(parseInt(e.target.value));
                              setJobDataForSplit({
                                ...jobDataForSplit,
                                machines: parseFloat(e.target.value),
                              });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label
                          className={`col-md-4 control-label ${
                            jobDataForSplit.buyerId != 1 ? "required" : ""
                          }`}
                        >
                          Work.Hr:
                        </label>
                        <div className="col-md-8">
                          <input
                            type="number"
                            style={inputStyle}
                            name="workhr"
                            min="0"
                            step="0.01"
                            value={jobDataForSplit.workhr}
                            ref={register({ required: true })}
                            onChange={(e) => {
                              // setWorkhr(parseFloat(e.target.value));
                              setJobDataForSplit({
                                ...jobDataForSplit,
                                workhr: parseFloat(e.target.value),
                              });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label
                          className={`col-md-4 control-label ${
                            jobDataForSplit.buyerId != 1 ? "required" : ""
                          }`}
                        >
                          Efficiency %:
                        </label>
                        <div className="col-md-8">
                          <input
                            type="number"
                            style={inputStyle}
                            name="efficiency"
                            min="0"
                            step="0.01"
                            value={jobDataForSplit.efficiency}
                            ref={register({ required: true })}
                            onChange={(e) => {
                              // setEfficiency(parseFloat(e.target.value));
                              setJobDataForSplit({
                                ...jobDataForSplit,
                                efficiency: parseFloat(e.target.value),
                              });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          SMV:
                        </label>
                        <div className="col-md-8">
                          <input
                            //disabled={jobNo ? false : true}
                            type="number"
                            style={inputStyle}
                            name="smv"
                            min="0"
                            step="0.01"
                            value={jobDataForSplit.smv}
                            ref={register({ required: true })}
                            onChange={(e) => {
                              // var val = e.target.value;
                              // setSMV(parseFloat(val));
                              setJobDataForSplit({
                                ...jobDataForSplit,
                                smv: parseFloat(e.target.value),
                              });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label
                          className={`col-md-4 control-label ${
                            jobDataForSplit.buyerId == 1 ? "required" : ""
                          }`}
                        >
                          Total Qty:
                        </label>
                        <div className="col-md-8">
                          <input
                            type="number"
                            style={inputStyle}
                            name="quantity"
                            value={jobDataForSplit.quantity}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <MaterialTable
              title="Po List"
              onSelectionChange={handleSelectChange}
              columns={columns}
              data={jobDetailsList}
              icons={tableIcons}
              style={{
                whiteSpace: "pre",
                overflowY: "auto",
                overflowX: "auto",
                textOverflow: "ellipsis",
              }}
              options={{
                selection: true,
                showTitle: false,
                toolbar: true,
                search: true,
                paging: false,
                headerStyle: {
                  position: "static",
                  top: "0",
                  backgroundColor: "#3c8dbc",
                  color: "#fff",

                  height: 10,
                  width: 10,
                  fontSize: "12px",
                  overflow: "hidden",
                  textAlign: "center",
                },
                cellStyle: {
                  backgroundColor: "#05AABE",
                  color: "#fff",
                  height: "15px",
                  padding: "1px",
                  textAlign: "center",
                },
                rowStyle: {
                  fontSize: "13px",
                  border: "none",
                  height: "10px",
                  padding: "1px",
                },
                width: "600px",
                maxBodyHeight: "400px",
                overflowY: "inherit",
                overflowX: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}
            />
            <div className="d-flex justify-content-end align-items-end mt-3">
              <Button
                className="btn-primary rounded"
                onClick={() => postAllSplitData()}
              >
                Split Job
              </Button>
              <Button
                className="btn-danger rounded"
                onClick={() => handleCloseModal(true)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* -------------split job modal------- */}

      {/* -------------style details modal------- */}
      {/* -------------new code added by mahedi------- */}
      <Modal
        dialogClassName="my-modal"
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
        <Modal.Body style={{ backgroundColor: "#EBF4FA" }}>
          <div className="form-row">
            <div className="col-md-6">
              <h4>
                <span>
                  <strong>
                    Cont. Buyer : {styleInfoData[0]?.contructualbuyername}{" "}
                  </strong>
                </span>
              </h4>
              <hr />
              <h4>
                <span>
                  <strong>Style : {styleInfoData[0]?.stylename} </strong>
                </span>
              </h4>
              <hr />
              <h4>
                <span>
                  <strong> Article : {styleInfoData[0]?.articlename} </strong>
                </span>
              </h4>
              <hr />
              <h4>
                <span>
                  <strong>
                    Descriptions : {styleInfoData[0]?.descriptions}
                  </strong>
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
                    Size Group :{" "}
                    {styleInfoData[0]?.sizegrouplist[0]?.sizegroupname}
                  </strong>
                </span>
              </h4>
              <hr />
              <MaterialTable
                columns={sizeColumns}
                data={sizeData}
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
                  minBodyHeight: "250px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  selection: false,
                }}
              />
            </div>
            <div className="col-md-6">
              {styleInfoData[0]?.itemdetails?.map((m, index) => (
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
                    data={m?.operationlist}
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
                      maxBodyHeight: "120px",
                      minBodyHeight: "120px",
                      overflowY: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                      selection: false,
                    }}
                  />
                  {/* <hr style={{ width: "50%" }} /> */}
                </div>
              ))}
            </div>
          </div>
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

export default SelectionPlanCreate;
