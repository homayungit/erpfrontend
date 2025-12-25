import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import { Button } from "@material-ui/core";
import Grid from "@material-ui/core/Grid";
import { Modal } from "react-bootstrap";
import { Table, Container } from "react-bootstrap";
require("../CapacityPlanningBoard/CapacityPlanningBoard.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function CapacityPlanningBoard() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const [value, setValue] = useState(0);
  const theme = useTheme();
  const [isShow, setTIsShow] = useState(false);
  const [fromdate, setFromDate] = useState();
  const [todate, setToDate] = useState();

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
  const [linewiseDuration, setLinewiseDuration] = useState(0);

  const [productionBoardData, setProductionBoardData] = useState([]);

  ///////////////------------------------------QTY Wise---------------------------------------//////////////////////
  const [findBtnDisable, setFindBtnDisable] = useState(false);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [seasonRangeOption, setSeasonRangeOption] = useState([]);
  const [selectedSeasonRange, setSelectedSeasonRange] = useState({
    label: "",
    value: "",
  });

  const [gmtTypeOption, setGmtTypeOption] = useState([]);
  const [selectedGmtType, setSelectedGmtType] = useState({
    label: "",
    value: "",
  });

  const [gmtSubtypeOptions, setGmtSubTypeOptions] = useState([]);

  const [selectedGmtSubType, setSelectedGmtSubType] = useState({
    label: "",
    value: "",
  });
  const [selectedBuyerWiseCapacity, setSelectedBuyerWiseCapacity] = useState({
    label: "",
    value: "",
  });
  const [buyerMP, setBuyerMP] = useState({
    label: "",
    value: "",
  });
  const [buyerMC, setBuyerMC] = useState({
    label: "",
    value: "",
  });
  const [buyerEFF, setBuyerEFF] = useState({
    label: "",
    value: "",
  });
  const [buyerSMV, setBuyerSMV] = useState({
    label: "",
    value: "",
  });
  const [buyerWH, setBuyerWH] = useState({
    label: "",
    value: "",
  });
  // const [buyerSMV, setBuyerSMV] = useState("");
  const [buyerOrderQty, setBuyerOrderQty] = useState("");

  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
  });
  const [lineValue, setLineValue] = useState(null);
  const [pph, setPPH] = useState(null);
  const [lineOrderQty, setLineOrderQty] = useState("");
  const [lineFromdate, setLineFromDate] = useState();
  const [lineTodate, setLineToDate] = useState();

  const [capacityList, setCapacityList] = useState([]);

  const [capcityData, setCapcityData] = useState([]);

  const [companyData, setCompanyData] = useState();
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [floor, setFloor] = useState([]);
  const [selecteFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });
  const [showModalProp, setShowModalProp] = useState(false);
  const [propertiesData, setPropertiesData] = useState([]);
  const [poMasterValue, setPoMasterValue] = useState("");
  const [changePropData, setChangePropData] = useState(null);
  const [mPMCEFFSMV, setMPMCEFFSMV] = useState([]);

  const handleCloseProp = () => {
    setShowModalProp(false);
    setPropertiesData([]);
    setPoMasterValue({ ...poMasterValue, workinghour: 0 });
    // setSelectedption({ label: "All", value: 1 });
    // setIsDisabled(true);
  };

  const headerSticky = (top, left, zIndex = 1) => ({
    position: "sticky",
    top: top,
    left: left,
    backgroundColor: "rgb(70 75 72)",
    color: "white",
    fontWeight: "bold",
    fontSize: "14px",
    zIndex: zIndex,
    textAlign: "center",
    verticalAlign: "middle",
  });

  const subHeaderSticky = (top) => ({
    position: "sticky",
    top: top,
    backgroundColor: "#dddddd",
    fontWeight: "bold",
    fontSize: "12px",
    zIndex: 4,
    textAlign: "center",
  });

  const cellSticky = (left, zIndex = 1) => ({
    position: "sticky",
    left: left,
    backgroundColor: "#f8f9fa",
    zIndex: zIndex,
    fontWeight: "bold",
    fontSize: "12px",
  });
  let serialCounter = 1;
  const handleProperties = () => {
    // loadLearningCurve();
    return instance
      .post(
        `CapacityPlanning/compare_capacity_with_buyer_capacity/${encodeURIComponent(
          callPlanId
        )}/${encodeURIComponent(callLineId)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setPropertiesData(result);
        // var total = 0;
        // result[0].PlanDetails.forEach((element) => {
        //   total += element.Achievement;
        // });
        // setTotalAchive(total);
      });
  };

  const changeProperties = () => {
    // var data = getValues();
    // if (data.SMV === poMasterValue.SMV.toString()) {
    //   data.SMV = data.SMV;
    //   data.Option = "N";
    // } else {
    //   data.SMV = poMasterValue.SMV;
    //   data.Option = "Y";
    // }

    // setChangePropData(data);
    setShowModalProp(false);
    confirmAlert({
      // data: data,
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>
              It may reload and move job Plan for reschedule the board. It will
              take some times.
            </p>
            <p>Do You want to change the Property? </p>
            <button
              className="btn btn-danger"
              onClick={() => {
                onClose();
                setShowModalProp(true);
              }}
            >
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                var left = $("div.fixTableHead").scrollLeft();
                var top = $("div.fixTableHead").scrollTop();

                // data.learningCurve = poMasterValue.learningCurveId;

                // if (data.Manpower === "") {
                //   toast.error("Please Input Manpower");
                //   return;
                // }
                // if (data.Efficiency === "") {
                //   toast.error("Please Input Efficiency");
                //   return;
                // }
                // if (data.workingHour === "") {
                //   toast.error("Please Input Working Hour");
                //   return;
                // }
                // if (data.SMV === "") {
                //   toast.error("Please Input SMV");
                //   return;
                // }
                instance
                  .post(
                    `CapacityPlanning/adjust_buyer_with_company_capacity/${encodeURIComponent(
                      callPlanId
                    )}/${encodeURIComponent(callJobId)}/${encodeURIComponent(
                      globalValue.userid
                    )}`
                  )
                  .then((res) => {
                    var result = JSON.parse(res.data.res);
                    resetAll();
                    loadLineTable();
                    toast.info("Successfully Changed Properties...!!!");
                    // if (result === "Next") {
                    //   toast.error(
                    //     "Next Plan Overflowing. Move next Plan Then try again."
                    //   );
                    // } else {

                    //   resetAll();
                    //   loadLineTable();
                    //   toast.info("Successfully Changed Properties...!!!");

                    // }
                    setShowModalProp(false);
                  });
                onClose();
              }}
            >
              Yes, Re-Arrange it!
            </button>
          </div>
        );
      },
    });
  };

  const loadHCompanyOptions = () => {
    return instance.post("Common/GetDropDownCompany").then((res) => {
      setCompanyData(res.data.res);
    });
  };

  const loadFloor = (companyid) => {
    return instance
      .post(`Common/GetCompanyWiseFloow/${encodeURIComponent(companyid)}`)
      .then((res) => {
        setFloor(res.data.res);
      });
  };

  const loadLineFloorWise = (floorID) => {
    var companyId = selectedCompany.value || 0;
    return instance
      .post(
        `MasterLineInfo/get_line_by_floor_company_cascade/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorID)}`
      )
      .then((res) => {
        setLineValue(res.data.res);
      });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const loadBrand = (buyerId) => {
    instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => {
        //setBrandOption(res.data.res);

        var data = res.data.res;
        data.unshift({ value: 0, label: " All " });
        setBrandOption(res.data.res);
        setSelectedBrand(data[0]);
      });
    loadGmtTypeOptions();
    loadGmtTypeSubOptions("0");
  };

  const loadSeason = (buyerId, year) => {
    instance
      .post(
        `Common/Get_Buyer_Season_By_Year/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(0)}`
      )
      .then((res) => {
        var data = res.data.res;
        data.unshift({ value: 0, label: " All " });
        setSeasonOption(res.data.res);
        setSelectedSeason(data[0]);
      });
  };

  const loadSeasonRange = (seasonId) => {
    var buyerId = selectedBuyer.value || "0";
    var brandId = selectedBrand.value || "0";
    instance
      .post(
        `CapacityPlanning/get_cap_plan_season_range_by_buyer_brand_season/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        var v = res.data.res;
        if (v.length > 0) {
          setSeasonRangeOption(v);
          setSelectedSeasonRange({
            label: v[0].label,
            value: v[0].value,
            fromdate: v[0].label2,
            todate: v[0].label3,
          });
        }
      });
  };

  const loadGmtTypeOptions = () => {
    instance.post(`Common/get_gmtType`).then((res) => {
      //setGmtTypeOption(res.data.res);
      var data = res.data.res;
      data.unshift({ value: 0, label: " All " });
      setGmtTypeOption(res.data.res);
      setSelectedGmtType(data[0]);
    });
  };

  const loadGmtTypeSubOptions = (gmttypeid) => {
    // return instance.post("Common/GetDropDownItem").then((res) => res.data.res);
    return instance
      .post(`Common/get_gmtSubType/${encodeURIComponent(gmttypeid)}`)
      .then((res) => {
        //setGmtSubTypeOptions(res.data.res);

        var data = res.data.res;
        data.unshift({ value: 0, label: " All " });
        setGmtSubTypeOptions(res.data.res);
        setSelectedGmtSubType(data[0]);
      });
  };

  const load_MP_MC_EFF_SMV = (
    seasonId,
    rangeFromDate,
    rangeToDate,
    gmtTypeId,
    gmtSubTypeId
  ) => {
    var buyerId = selectedBuyer.value || "0";
    var brandId = selectedBrand.value || "0";
    //var seasonId = selectedSeason.value || "0";
    // var rangeFromDate = selectedSeasonRange.fromdate || "0";
    // var rangeToDate = selectedSeasonRange.todate || "0";
    // var gmtTypeId = selectedGmtType.value || "0";

    setMPMCEFFSMV([]);
    setSelectedBuyerWiseCapacity({
      label: "",
      value: "",
    });
    setBuyerMP({
      label: "",
      value: "",
    });
    setBuyerMC({
      label: "",
      value: "",
    });
    setBuyerEFF({
      label: "",
      value: "",
    });
    setBuyerSMV({
      label: "",
      value: "",
    });
    setBuyerWH({
      label: "",
      value: "",
    });
    instance
      .post(
        `CapacityPlanning/get_cap_plan_mp_mc_eff_smv/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(seasonId)}
        /${encodeURIComponent(rangeFromDate)}/${encodeURIComponent(rangeToDate)}
        /${encodeURIComponent(gmtTypeId)}/${encodeURIComponent(gmtSubTypeId)}`
      )
      .then((res) => {
        if (res.data.res) setMPMCEFFSMV(res.data.res);
      });
  };

  const findData = async () => {
    var buyerId = selectedBuyer.value;
    var brandId = selectedBrand.value;
    var seasonId = selectedSeason.value;
    var seasonRangeId = selectedSeasonRange.value;
    var gmtTypeId = selectedGmtType.value;
    var gmtSubTypeId = selectedGmtSubType.value;

    if (buyerId === "" || buyerId === null) {
      toast.error("Please select Buyer...!!!");
      return;
    } else if (brandId === "" || brandId === null) {
      toast.error("Please select Brand...!!!");
      return;
    } else if (seasonId === "" || seasonId === null) {
      toast.error("Please select Season...!!!");
      return;
    } else if (seasonRangeId === "" || seasonRangeId === null) {
      toast.error("Please select Season Range...!!!");
      return;
    } else if (gmtTypeId === "" || gmtTypeId === null) {
      toast.error("Please select GMT Type...!!!");
      return;
    } else if (gmtSubTypeId === "" || gmtSubTypeId === null) {
      toast.error("Please select GMT Sub Type...!!!");
      return;
    } else if (!buyerSMV) {
      toast.error("Please input SMV...!!!");
      return;
    } else if (!buyerOrderQty) {
      toast.error("Please input Order QTY...!!!");
      return;
    } else {
      await instance
        .post(
          `CapacityPlanning/get_buyer_wise_capacity_board/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
            seasonId
          )}/${encodeURIComponent(seasonRangeId)}/${encodeURIComponent(
            gmtTypeId
          )}/${encodeURIComponent(gmtSubTypeId)}`
        )
        .then((res) => {
          if (res.data.res) {
            setFindBtnDisable(true);
            var Dt = JSON.parse(res.data.res);
            setCapcityData(Dt);
            pphCalculation(
              Dt[0].MP ? Dt[0].MP : 0,
              Dt[0].Efficiency ? Dt[0].Efficiency : 0,
              Dt[0].AvgSMV ? Dt[0].AvgSMV : 0
            );
          } else {
            toast.error("No Data Found...!!!");
          }
        })
        .catch((err) => {});
    }
  };

  const loadLine = () => {
    return instance.post("Common/get_daily_issue_linewise_line").then((res) => {
      setLineValue(res.data.res);
    });
  };

  const resetLineQtyForm = () => {
    setSelectedLine({
      label: "",
      value: "",
    });
    // setLineFromDate("");
    // setLineToDate("");
    // setLineOrderQty("");
    //setPPH("");
  };

  const resetDetails = () => {
    setCapcityData([]);
    setSelectedCompany({ label: "", value: "" });
    setSelecteFloor({ label: "", value: "" });
    setSelectedLine({
      label: "",
      value: "",
    });
    setLineFromDate("");
    setLineToDate("");
    setLineOrderQty("");
    setPPH("");
    setCapacityList([]);
    setFindBtnDisable(false);
  };

  const resetAll = () => {
    setSelectedBuyer({
      label: "",
      value: "",
    });
    setSelectedBrand({
      label: "",
      value: "",
    });
    setSelectedSeason({
      label: "",
      value: "",
    });
    setSelectedSeasonRange({
      label: "",
      value: "",
    });

    setSeasonRangeOption([]);
    setSelectedGmtType({
      label: "",
      value: "",
    });
    setSelectedGmtSubType({
      label: "",
      value: "",
    });
    setSelectedBrand({
      label: "",
      value: "",
    });

    setMPMCEFFSMV([]);
    setSelectedBuyerWiseCapacity({
      label: "",
      value: "",
    });
    setBuyerMP({
      label: "",
      value: "",
    });
    setBuyerMC({
      label: "",
      value: "",
    });
    setBuyerEFF({
      label: "",
      value: "",
    });
    setBuyerSMV({
      label: "",
      value: "",
    });
    setBuyerWH({
      label: "",
      value: "",
    });

    setSelectedCompany({ label: "", value: "" });
    setSelecteFloor({ label: "", value: "" });
    setBuyerOrderQty("");
    setCapcityData([]);
    setSelectedLine({
      label: "",
      value: "",
    });
    setLineFromDate("");
    setLineToDate("");
    setLineOrderQty("");
    setPPH("");
    setCapacityList([]);
    setFindBtnDisable(false);

    setBrandOption([]);
    setSeasonOption([]);
    setGmtTypeOption([]);
    setGmtSubTypeOptions([]);
  };

  // const isOverlap = (newItem, list) => {
  //   for (const item of list) {
  //     if (item.line === newItem.line) {
  //       if (
  //         (newItem.startdate >= item.startdate &&
  //           newItem.startdate <= item.enddate) ||
  //         (newItem.enddate >= item.startdate &&
  //           newItem.enddate <= item.enddate) ||
  //         (newItem.startdate <= item.startdate &&
  //           newItem.enddate >= item.enddate)
  //       ) {
  //         return true;
  //       }
  //     }
  //   }
  //   return false;
  // };

  const Validate_plan_duration = async (
    PPH,
    WorkingHour,
    QTY,
    LineId,
    StartDate,
    smv
  ) => {
    const V_PPH = PPH ? PPH.toString() : "";
    const V_WorkingHour = WorkingHour ? WorkingHour.toString() : "";
    const V_QTY = QTY ? QTY.toString() : "";
    const V_LineId = LineId ? LineId.toString() : "";
    const V_StartDate = StartDate ? StartDate.toString() : "";
    const V_Smv = smv ? parseFloat(smv).toFixed(3) : 0;
    var result = {};

    await instance
      .post(
        `CapacityPlanning/Validate_capacity_plan_duration/${encodeURIComponent(
          V_PPH
        )}/${encodeURIComponent(V_WorkingHour)}/${encodeURIComponent(
          V_QTY
        )}/${encodeURIComponent(V_LineId)}/${encodeURIComponent(
          V_StartDate
        )}/${encodeURIComponent(V_Smv)}`
      )
      .then((res) => {
        if (res.data.res) {
          var Dt = JSON.parse(res.data.res);

          result = {
            Response: Dt[0].Response,
            EndDate: Dt[0].EndDate,
            Duration: Dt[0].Duration,
          };
        } else {
          toast.error("No Data Found...!!!");
        }
      })
      .catch((err) => {});
    return result;
  };

  const isOverlap = (newItem, list) => {
    // return list.some(
    //   (entry) =>
    //     entry.line === newItem.line &&
    //     newItem.startdate <= entry.startdate &&
    //     newItem.enddate >= entry.enddate
    // );
  };

  const addToList = async (selectedLine, lineFromdate, qty, pph, buyerSMV) => {
    if (
      !buyerMP.value ||
      !buyerMC.value ||
      !buyerEFF.value ||
      !buyerSMV ||
      !buyerWH.value ||
      !buyerOrderQty
    ) {
      toast.error("Capacity Data Missing...!!!");
      return;
    } else if (!lineFromdate || !qty || !selectedLine.value) {
      toast.error("Fill the required Fields...!!!");
      return;
    }
    resetLineQtyForm();
    var totalQty =
      capacityList.reduce(
        (sum, item) => parseInt(sum) + parseInt(item.qty),
        0
      ) + parseInt(qty);

    const planValid = await Validate_plan_duration(
      pph,
      buyerWH.label,
      qty,
      selectedLine.value,
      lineFromdate,
      buyerSMV
    );

    const newItem = {
      id: 0,
      line: selectedLine.label,
      lineId: selectedLine.value,
      startdate: lineFromdate,
      enddate: planValid.EndDate, //lineTodate,
      duration: planValid.Duration,
      qty: qty,
      pph: pph,
      ppd: parseInt(pph) * parseInt(buyerWH.label),
    };
    if (buyerOrderQty < totalQty) {
      toast.error("Total Qty is more then Order Qty...!!!");
      return;
    } else if (planValid.Response !== "Go") {
      toast.error("Date is overlaped...!!!");
      return;
    } else if (isDateExists(newItem, capacityList)) {
      toast.error("Date is overlaped in selected Line...!!!");
      return;
    } else {
      setCapacityList((prevList) =>
        [...prevList, newItem].sort((a, b) => a.line.localeCompare(b.line))
      );
    }
  };

  const isDateExists = (newItem, list) => {
    const start2 = new Date(newItem.startdate);
    const end2 = new Date(newItem.enddate);

    return list.some((item) => {
      if (item.lineId !== newItem.lineId) return false;

      const start1 = new Date(item.startdate);
      const end1 = new Date(item.enddate);

      // Check if date ranges overlap
      return start1 <= end2 && start2 <= end1;
    });
  };

  const handleRowDelete = (deletedData, resolve) => {
    const deleteData = [...capacityList];
    var index = deletedData.tableData.id;
    deleteData.splice(index, 1);
    setCapacityList([...deleteData]);
    toast.success("Deleted");
    resolve();
  };

  const pphCalculation = (manPower, effeciency, smv) => {
    var pphcal =
      (parseInt(manPower) *
        (parseInt(effeciency) / parseInt(100)) *
        parseInt(60)) /
      parseFloat(smv);
    setPPH(Math.floor(pphcal));
  };

  const submitCapacityList = async () => {
    var totalQty = capacityList.reduce(
      (sum, item) => parseInt(sum) + parseInt(item.qty),
      0
    );

    if (capacityList.length === 0) {
      toast.error("Capacity Data List Empty....!!!");
      return;
    } else if (
      buyerOrderQty === "" ||
      totalQty === 0 ||
      parseInt(buyerOrderQty) !== totalQty
    ) {
      toast.error("Total Qty doesn't Match With Order Qty...!!!");
      return;
    } else {
      var capacityJobList = [];
      capacityList.map((capacity, index) =>
        capacityJobList.push({
          Id: "0",
          JobTitle:
            selectedBuyer.label +
            "-" +
            selectedSeason.label +
            "-" +
            capacity.qty,
          LearningCurveID: "",
          LineId: capacity.lineId.toString(),
          StartDate: capacity.startdate.toString(),
          //EndDate: capacity.enddate.toString(),
          Duration: capacity.duration.toString(),
          JobQty: capacity.qty.toString(),
          JobLine: "",
          Active: "1",
          PPH: capacity.pph.toString(),
          PPD: capacity.ppd.toString(),
          IsPlanned: "0",
          Comments: "",
        })
      );

      var capJob = {
        Id: "0",
        BuyerId: selectedBuyer.value.toString(),
        BrandId: selectedBrand.value.toString(),
        SeasonId: selectedSeason.value.toString(),
        RangeFromDate: selectedSeasonRange.fromdate || "",
        RangeToDate: selectedSeasonRange.todate || "",
        MasterJobQty: buyerOrderQty.toString(),
        MasterLineQty: "0",
        NoOfMachine: "0",
        Effeciency: buyerEFF.label.toString(),
        Manpower: buyerMP.label.toString(),
        WorkingHour: buyerWH.label.toString(),
        SMV: buyerSMV.label.toString(),
        GmtTypeId: selectedGmtType.value.toString(),
        GmtSubTypeId: selectedGmtSubType.value.toString(),
        IsQtyWise: "1",
        CreatedBy: globalValue.userid.toString(),
        CreatedAdLoginID: globalValue.adloginid.toString(),
        Comments: "",
        CapacityJobList: capacityJobList,
      };

      await instance
        .post(
          "CapacityPlanning/QtyWiseCapacityJobInsertUpdate",
          JSON.stringify(capJob)
        )
        .then((res) => {
          var dt = res.data.res;
          if (dt === "Success") {
            toast.success("Succesfully Saved");
            resetAll();
            loadLineTable();
          } else {
            toast.error("Error");
          }
        })
        .catch((error) => toast.error(error));
    }
  };

  ///////////////------------------------------Line Wise---------------------------------------//////////////////////

  const [lineWiseFindBtnDisable, setLineWiseFindBtnDisable] = useState(false);
  const [lineWiseBuyerOption, setLineWiseBuyerOption] = useState([]);
  const [lineWiseSelectedBuyer, setLineWiseSelectedBuyer] = useState({
    label: "",
    value: "",
  });

  const [lineWiseBrandOption, setLineWiseBrandOption] = useState([]);
  const [lineWiseSelectedBrand, setLineWiseSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const [lineWiseSeasonOption, setLineWiseSeasonOption] = useState([]);
  const [lineWiseSelectedSeason, setLineWiseSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [lineWiseSeasonRangeOption, setLineWiseSeasonRangeOption] = useState(
    []
  );
  const [lineWiseSelectedSeasonRange, setLineWiseSelectedSeasonRange] =
    useState({
      label: "",
      value: "",
    });

  const [lineWiseGmtTypeOption, setLineWiseGmtTypeOption] = useState([]);
  const [lineWiseSelectedGmtType, setLineWiseSelectedGmtType] = useState({
    label: "",
    value: "",
  });

  const [lineWiseGmtSubtypeOptions, setLineWiseGmtSubTypeOptions] = useState(
    []
  );

  const [lineWiseSelectedGmtSubType, setLineWiseSelectedGmtSubType] = useState({
    label: "",
    value: "",
  });

  const [lineWiseTotalLine, setLineWiseTotalLine] = useState("");

  const [lineWiseSelectedLine, setLineWiseSelectedLine] = useState({
    label: "",
    value: "",
  });
  const [lineWiseLineValue, setLineWiseLineValue] = useState(null);
  const [lineWisePph, setLineWisePPH] = useState(null);
  const [lineWiseLineOrderQty, setLineWiseLineOrderQty] = useState("");
  const [lineWiseQtyPerday, setLineWiseQtyPerday] = useState("");
  const [lineWiseLineFromdate, setLineWiseLineFromDate] = useState();
  const [lineWiseLineTodate, setLineWiseLineToDate] = useState();

  const [lineWiseCapacityList, setLineWiseCapacityList] = useState([]);

  const [lineWiseCapcityData, setLineWiseCapcityData] = useState([]);

  const [lineWiseCompanyData, setLineWiseCompanyData] = useState();
  const [selectedLineWiseCompany, setSelectedLineWiseCompany] = useState({
    label: "",
    value: "",
  });
  const [lineWiseFloor, setLineWiseFloor] = useState([]);
  const [selecteLineWiseFloor, setSelecteLineWiseFloor] = useState({
    label: "",
    value: "",
  });
  const [lineWiseMPMCEFFSMV, setLineWiseMPMCEFFSMV] = useState([]);

  const [selectedLineWiseBuyerCapacity, setSelectedLineWiseBuyerCapacity] =
    useState({
      label: "",
      value: "",
    });
  const [lineWiseBuyerMP, setLineWiseBuyerMP] = useState({
    label: "",
    value: "",
  });
  const [lineWiseBuyerMC, setLineWiseBuyerMC] = useState({
    label: "",
    value: "",
  });
  const [lineWiseBuyerEFF, setLineWiseBuyerEFF] = useState({
    label: "",
    value: "",
  });
  const [lineWiseBuyerSMV, setLineWiseBuyerSMV] = useState({
    label: "",
    value: "",
  });
  const [lineWiseBuyerWH, setLineWiseBuyerWH] = useState({
    label: "",
    value: "",
  });

  const loadLineWiseCompanyOptions = () => {
    return instance.post("Common/GetDropDownCompany").then((res) => {
      setLineWiseCompanyData(res.data.res);
    });
  };

  const loadLineWiseFloor = (companyid) => {
    return instance
      .post(`Common/GetCompanyWiseFloow/${encodeURIComponent(companyid)}`)
      .then((res) => {
        setLineWiseFloor(res.data.res);
      });
  };

  const loadLineWiseLineFloorWise = (floorID) => {
    var companyId = selectedLineWiseCompany.value || 0;
    return instance
      .post(
        `MasterLineInfo/get_line_by_floor_company_cascade/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorID)}`
      )
      .then((res) => {
        setLineWiseLineValue(res.data.res);
      });
  };

  const loadLineWiseBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setLineWiseBuyerOption(res.data.res));
  };

  const loadLineWiseBrand = (buyerId) => {
    instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => {
        //setLineWiseBrandOption(res.data.res);

        var data = res.data.res;
        data.unshift({ value: 0, label: " All " });
        setLineWiseBrandOption(res.data.res);
        setLineWiseSelectedBrand(data[0]);
      });
    loadLineWiseGmtTypeOptions();
    loadLineWiseGmtTypeSubOptions("0");
  };

  const loadLineWiseSeason = (buyerId, year) => {
    instance
      .post(
        `Common/Get_Buyer_Season_By_Year/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(0)}`
      )
      .then((res) => {
        //setLineWiseSeasonOption(res.data.res);

        var data = res.data.res;
        data.unshift({ value: 0, label: " All " });
        setLineWiseSeasonOption(res.data.res);
        setLineWiseSelectedSeason(data[0]);
      });
  };
  const loadLineWiseSeasonRange = (seasonId) => {
    var buyerId = lineWiseSelectedBuyer.value || "0";
    var brandId = lineWiseSelectedBrand.value || "0";
    instance
      .post(
        `CapacityPlanning/get_cap_plan_season_range_by_buyer_brand_season/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        var v = res.data.res;
        if (v) {
          setLineWiseSeasonRangeOption(v);
          setLineWiseSelectedSeasonRange({
            label: v[0].label,
            value: v[0].value,
            fromdate: v[0].label2,
            todate: v[0].label3,
          });
        }
      });
  };

  const loadLineWiseGmtTypeOptions = () => {
    instance.post(`Common/get_gmtType`).then((res) => {
      //setLineWiseGmtTypeOption(res.data.res);

      var data = res.data.res;
      data.unshift({ value: 0, label: " All " });
      setLineWiseGmtTypeOption(res.data.res);
      setLineWiseSelectedGmtType(data[0]);
    });
  };

  const loadLineWiseGmtTypeSubOptions = (gmttypeid) => {
    // return instance.post("Common/GetDropDownItem").then((res) => res.data.res);
    return instance
      .post(`Common/get_gmtSubType/${encodeURIComponent(gmttypeid)}`)
      .then((res) => {
        //setLineWiseGmtSubTypeOptions(res.data.res);

        var data = res.data.res;
        data.unshift({ value: 0, label: " All " });
        setLineWiseGmtSubTypeOptions(res.data.res);
        setLineWiseSelectedGmtSubType(data[0]);
      });
  };

  const load_LineWise_MP_MC_EFF_SMV = (
    seasonId,
    rangeFromDate,
    rangeToDate,
    gmtTypeId,
    gmtSubTypeId
  ) => {
    var buyerId = lineWiseSelectedBuyer.value || "0";
    var brandId = lineWiseSelectedBrand.value || "0";
    //var seasonId = selectedSeason.value || "0";
    // var rangeFromDate = selectedSeasonRange.fromdate || "0";
    // var rangeToDate = selectedSeasonRange.todate || "0";
    // var gmtTypeId = selectedGmtType.value || "0";

    setLineWiseMPMCEFFSMV([]);
    setSelectedLineWiseBuyerCapacity({
      label: "",
      value: "",
    });
    setLineWiseBuyerMP({
      label: "",
      value: "",
    });
    setLineWiseBuyerMC({
      label: "",
      value: "",
    });
    setLineWiseBuyerEFF({
      label: "",
      value: "",
    });
    setLineWiseBuyerSMV({
      label: "",
      value: "",
    });
    setLineWiseBuyerWH({
      label: "",
      value: "",
    });
    instance
      .post(
        `CapacityPlanning/get_cap_plan_mp_mc_eff_smv/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(seasonId)}
        /${encodeURIComponent(rangeFromDate)}/${encodeURIComponent(rangeToDate)}
        /${encodeURIComponent(gmtTypeId)}/${encodeURIComponent(gmtSubTypeId)}`
      )
      .then((res) => {
        if (res.data.res) setLineWiseMPMCEFFSMV(res.data.res);
      });
  };

  const findLineWiseData = async () => {
    var buyerId = lineWiseSelectedBuyer.value;
    var brandId = lineWiseSelectedBrand.value;
    var seasonId = lineWiseSelectedSeason.value;
    var seasonRangeId = lineWiseSelectedSeasonRange.value;
    var gmtTypeId = lineWiseSelectedGmtType.value;
    var gmtSubTypeId = lineWiseSelectedGmtSubType.value;

    if (buyerId === "" || buyerId === null) {
      toast.error("Please select Buyer...!!!");
      return;
    } else if (brandId === "" || brandId === null) {
      toast.error("Please select Brand...!!!");
      return;
    } else if (seasonId === "" || seasonId === null) {
      toast.error("Please select Season...!!!");
      return;
    } else if (seasonRangeId === "" || seasonRangeId === null) {
      toast.error("Please select Season Range...!!!");
      return;
    } else if (gmtTypeId === "" || gmtTypeId === null) {
      toast.error("Please select GMT Type...!!!");
      return;
    } else if (gmtSubTypeId === "" || gmtSubTypeId === null) {
      toast.error("Please select GMT Sub Type...!!!");
      return;
    } else if (!lineWiseBuyerSMV) {
      toast.error("Please input SMV...!!!");
      return;
    } else if (!lineWiseTotalLine) {
      toast.error("Please input Line...!!!");
      return;
    } else {
      await instance
        .post(
          `CapacityPlanning/get_buyer_wise_capacity_board/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
            seasonId
          )}/${encodeURIComponent(seasonRangeId)}/${encodeURIComponent(
            gmtTypeId
          )}/${encodeURIComponent(gmtSubTypeId)}`
        )
        .then((res) => {
          if (res.data.res) {
            setLineWiseFindBtnDisable(true);
            var Dt = JSON.parse(res.data.res);
            setLineWiseCapcityData(Dt);
            LineWisePphCalculation(
              Dt[0].MP ? Dt[0].MP : 0,
              Dt[0].Efficiency ? Dt[0].Efficiency : 0,
              Dt[0].AvgSMV ? Dt[0].AvgSMV : 0
            );
            LineWiseQtyCalculation(
              Dt[0].MP ? Dt[0].MP : 0,
              Dt[0].WH ? Dt[0].WH : 0,
              Dt[0].Efficiency ? Dt[0].Efficiency : 0,
              Dt[0].AvgSMV ? Dt[0].AvgSMV : 0,
              1
            );
          } else {
            toast.error("No Data Found...!!!");
          }
        })
        .catch((err) => {});
    }
  };

  const loadLineWiseLine = () => {
    return instance.post("Common/get_daily_issue_linewise_line").then((res) => {
      setLineWiseLineValue(res.data.res);
    });
  };

  const loadLineWiseWorkingDay = (startDate, endDate) => {
    // return instance.post("Common/GetDropDownItem").then((res) => res.data.res);
    return instance
      .post(
        `CapacityPlanning/count_total_working_days/${encodeURIComponent(
          startDate
        )}/${encodeURIComponent(endDate)}`
      )
      .then((res) => {
        var totalDays = JSON.parse(res.data.res)[0].totalWorkingDays;
        setLinewiseDuration(totalDays);
        LineWiseQtyCalculation(
          lineWiseBuyerMP.label || 0,
          lineWiseBuyerWH.label || 0,
          lineWiseBuyerEFF.label || 0,
          lineWiseBuyerSMV.label || 0,
          parseInt(totalDays)
        );
      });
  };

  const resetLineWiseLineQtyForm = () => {
    setLineWiseSelectedLine({
      label: "",
      value: "",
    });
    // setLineWiseLineFromDate("");
    // setLineWiseLineToDate("");
    //setLineWiseLineOrderQty("");
    //setLineWisePPH("");
  };

  const resetLineWiseDetails = () => {
    setLineWiseCapcityData([]);
    setSelectedLineWiseCompany({ label: "", value: "" });
    setSelecteLineWiseFloor({ label: "", value: "" });
    setLineWiseSelectedLine({ label: "", value: "" });
    setLineWiseLineFromDate("");
    setLineWiseLineToDate("");
    setLineWiseLineOrderQty("");
    setLineWisePPH("");
    setLineWiseCapacityList([]);
    setLineWiseFindBtnDisable(false);
  };

  const resetLineWiseAll = () => {
    setLineWiseSelectedBuyer({
      label: "",
      value: "",
    });
    setLineWiseSelectedBrand({
      label: "",
      value: "",
    });
    setLineWiseSelectedSeason({
      label: "",
      value: "",
    });
    setLineWiseSelectedSeasonRange({
      label: "",
      value: "",
    });

    setLineWiseSeasonRangeOption([]);
    setLineWiseSelectedGmtType({
      label: "",
      value: "",
    });
    setLineWiseSelectedGmtSubType({
      label: "",
      value: "",
    });
    setLineWiseMPMCEFFSMV([]);
    setSelectedLineWiseBuyerCapacity({
      label: "",
      value: "",
    });
    setLineWiseBuyerMP({
      label: "",
      value: "",
    });
    setLineWiseBuyerMC({
      label: "",
      value: "",
    });
    setLineWiseBuyerEFF({
      label: "",
      value: "",
    });
    setLineWiseBuyerSMV({
      label: "",
      value: "",
    });
    setLineWiseBuyerWH({
      label: "",
      value: "",
    });
    setLineWiseSelectedBrand({
      label: "",
      value: "",
    });
    setLineWiseBuyerSMV("");
    setSelectedLineWiseCompany({ label: "", value: "" });
    setSelecteLineWiseFloor({ label: "", value: "" });
    setLineWiseTotalLine("");
    setLineWiseCapcityData([]);
    setLineWiseSelectedLine({
      label: "",
      value: "",
    });

    setLineWiseLineFromDate("");
    setLineWiseLineToDate("");
    setLineWiseLineOrderQty("");
    setLineWisePPH("");
    setLineWiseCapacityList([]);
    setLineWiseFindBtnDisable(false);

    setLineWiseBrandOption([]);
    setLineWiseSeasonOption([]);
    setLineWiseGmtTypeOption([]);
    setLineWiseGmtSubTypeOptions([]);
  };

  const addLineWiseToList = async (
    lineWiseSelectedLine,
    lineFromdate,
    lineTodate,
    qty,
    pph,
    smv
  ) => {
    if (
      !lineWiseBuyerMP.value ||
      !lineWiseBuyerMC.value ||
      !lineWiseBuyerEFF.value ||
      !smv ||
      !lineWiseBuyerWH.value ||
      !qty
    ) {
      toast.error("Capacity Data Missing....!!!");
      return;
    } else if (!lineWiseTotalLine) {
      toast.error("Enter total line first...!!!");
      return;
    } else if (!lineFromdate || !qty || !lineWiseSelectedLine.value) {
      toast.error("Fill the required Fields...!!!");
      return;
    }

    resetLineWiseLineQtyForm();
    const uniqueLines = new Set();
    lineWiseCapacityList.forEach((item) => {
      uniqueLines.add(item.line);
    });

    const planValid = await Validate_plan_duration(
      pph,
      lineWiseBuyerWH.label,
      qty,
      lineWiseSelectedLine.value,
      lineFromdate,
      smv
    );

    const newItem = {
      id: 0,
      line: lineWiseSelectedLine.label,
      lineId: lineWiseSelectedLine.value,
      startdate: lineFromdate,
      enddate: lineTodate,
      duration: linewiseDuration,
      qtyperday: lineWiseQtyPerday,
      qty: qty,
      pph: pph,
      ppd: parseInt(pph) * parseInt(lineWiseBuyerWH.label),
    };

    if (
      lineWiseTotalLine <= uniqueLines.size &&
      !uniqueLines.has(lineWiseSelectedLine.label)
    ) {
      toast.error("Selected Total Line is Added...!!!");
      return;
    } else if (planValid.Response !== "Go") {
      toast.error("Date is overlaped...!!!");
      return;
    } else if (isDateExists(newItem, lineWiseCapacityList)) {
      toast.error("Date is overlaped in selected Line...!!!");
      return;
    }
    // else if (isOverlap(newItem, lineWiseCapacityList)) {
    //   toast.error("Date is overlaped in selected Line...!!!");
    //   return;
    //   isDateExists
    // }
    else {
      setLineWiseCapacityList((prevList) =>
        [...prevList, newItem].sort((a, b) => a.line.localeCompare(b.line))
      );
    }
  };

  const handleLineWiseRowDelete = (deletedData, resolve) => {
    const deleteData = [...lineWiseCapacityList];
    var index = deletedData.tableData.id;
    deleteData.splice(index, 1);
    setLineWiseCapacityList([...deleteData]);
    toast.success("Deleted");
    resolve();
  };

  const LineWiseQtyCalculation = (
    manPower,
    workingHour,
    effeciency,
    smv,
    workingDays
  ) => {
    var qtycal =
      (parseInt(manPower) *
        (parseInt(60) * parseInt(workingHour)) *
        (parseInt(effeciency) / parseInt(100))) /
      parseFloat(smv);
    qtycal = Math.floor(Math.floor(qtycal) * workingDays);
    if (workingDays === 1) setLineWiseQtyPerday(qtycal);
    setLineWiseLineOrderQty(qtycal);
  };

  const LineWisePphCalculation = (manPower, effeciency, smv) => {
    debugger
    var pphcal =
      (parseInt(manPower) *
        (parseInt(effeciency) / parseInt(100)) *
        parseInt(60)) /
      parseFloat(smv);
    setLineWisePPH(Math.floor(pphcal));
      console.log(pphcal);
      
  };


  const submitLineWiseCapacityList = async () => {
    if (lineWiseCapacityList.length === 0) {
      toast.error("Capacity Data List Enpty....!!!");
      return;
    } else {
      var capacityJobList = [];
      lineWiseCapacityList.map((capacity, index) =>
        capacityJobList.push({
          Id: "0",
          JobTitle:
            lineWiseSelectedBuyer.label +
            "-" +
            lineWiseSelectedSeason.label +
            "-" +
            capacity.qty.toString(),
          LearningCurveID: "",
          LineId: capacity.lineId.toString(),
          StartDate: capacity.startdate.toString(),
          //EndDate: capacity.enddate.toString(),
          Duration: capacity.duration.toString(),
          JobQty: capacity.qty.toString(),
          JobLine: "",
          Active: "1",
          PPH: capacity.pph.toString(),
          PPD: capacity.ppd.toString(),
          IsPlanned: "0",
          Comments: "",
        })
      );

      var capJob = {
        Id: "0",
        BuyerId: lineWiseSelectedBuyer.value.toString(),
        BrandId: lineWiseSelectedBrand.value.toString(),
        SeasonId: lineWiseSelectedSeason.value.toString(),
        RangeFromDate: lineWiseSelectedSeasonRange.fromdate || "",
        RangeToDate: lineWiseSelectedSeasonRange.todate || "",
        MasterJobQty: "0",
        MasterLineQty: "0",
        NoOfMachine: "0",
        Effeciency: lineWiseBuyerEFF.label.toString(),
        Manpower: lineWiseBuyerMP.label.toString(),
        WorkingHour: lineWiseBuyerWH.label.toString(),
        SMV: lineWiseBuyerSMV.label.toString(),
        GmtTypeId: lineWiseSelectedGmtType.value.toString(),
        GmtSubTypeId: lineWiseSelectedGmtSubType.value.toString(),
        IsQtyWise: "0",
        CreatedBy: globalValue.userid.toString(),
        CreatedAdLoginID: globalValue.adloginid.toString(),
        Comments: "",
        CapacityJobList: capacityJobList,
      };

      await instance
        .post(
          "CapacityPlanning/QtyWiseCapacityJobInsertUpdate",
          JSON.stringify(capJob)
        )
        .then((res) => {
          var dt = res.data.res;
          if (dt === "Success") {
            toast.success("Succesfully Saved");
            resetLineWiseAll();
            loadLineTable();
          } else {
            toast.error("Error");
          }
        })
        .catch((error) => toast.error(error));
    }
  };

  const handelFromDateChange = (e) => {
    setFromDate(e.target.value);
    console.clear();
  };

  const handelToDateChange = (e) => {
    setToDate(e.target.value);
    console.clear();
  };

  // const handelLineFromDateChange = (e) => {
  //   setLineFromDate(e.target.value);
  //   console.clear();
  // };

  // const handelLIneToDateChange = (e) => {
  //   setLineToDate(e.target.value);
  //   console.clear();
  // };

  function calbill(date) {
    const [day, month, year] = date.split("-");
    const dateObj = { month, day, year };
    //console.log('dateObj:', dateObj);
    return year + "-" + month + "-" + day;
  }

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
    loadBuyerOptions();
    loadLineWiseBuyerOptions();
    // loadGmtTypeOptions();
    // loadLineWiseGmtTypeOptions();
    loadLineTable();
  }, []);

  const loadLineTable = () => {
    loadHCompanyOptions();
    loadLineWiseCompanyOptions();
    //loadLine();
    //loadLineWiseLine();
    setTimeout(function () {
      $("#Search").trigger("click");
    }, 500);
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  function calbill() {
    var myDate = new Date();
    //console.log(myDate);
    var d = myDate.getDate();
    var m = myDate.getMonth();
    m += 1;
    var y = myDate.getFullYear();

    var newdate = y + "-" + m + "-" + d;
    return newdate;
  }
  const loadUnitName = () => {
    return instance.post(`Common/GetDropDownFloorName`).then((res) => {
      setSelectedUnit(res.data.res[0]);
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

  $(".fixTableHead").scroll(function () {
    $("#contextmenu").hide();
  });
  ///////////////// -----------------------------Double Click -------------------------------------------------
  const [CalLineId, setCalLineId] = useState(null);
  const [callPlanId, setCallPlanId] = useState(null);
  const [callJobId, setCallJobId] = useState(null);
  const [callLineId, setCallLineId] = useState(null);
  const [callLineName, setCallLineName] = useState(null);
  const [clickCount, setClickCount] = useState(0);
  const [singleClickTimer, setSingleClickTimer] = useState("");

  const closeContextMenu = (e) => {
    $("#contextmenu").hide();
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
            // singleClick(JobId, PlanId, LineId, LineName);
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

  const deletePlan = () => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    // console.log(CalLineId);

    $("#contextmenu").hide();
    var status = "delete";

    var userid = globalValue.userid;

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
                //  SendDeletedDataToHo(callPlanId);

                if (callPlanId) {
                  instance
                    .post(
                      `CapacityPlanning/return_cap_plan/${callJobId}/${userid}`
                    )
                    .then((res) => {
                      productionBoardFind();
                    })
                    .catch((error) => console.log(error))
                    .finally();
                  onClose();

                  //  });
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
            `CapacityPlanning/GetCapacityDashboardView/${encodeURIComponent(
              selectedUnit.label
            )}/${encodeURIComponent(fromdate)}/${encodeURIComponent(todate)}`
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
    // if (status === "ShipdateOverFlow") {
    //   return "-webkit-linear-gradient(black, rgb(242 61 140),rgb(149 97 120), #d3edff,  #d3edff, #d3edff,#d3edff, rgb(149 97 120), rgb(242 61 140), black)";
    // }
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
  };

  var QtyWiseColumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Line",
      field: "line",
    },
    {
      title: "Start Date",
      field: "startdate",
    },
    {
      title: "End Date",
      field: "enddate",
    },
    {
      title: "Duration",
      field: "duration",
    },
    {
      title: "Qty",
      field: "qty",
    },
    {
      title: "PPH",
      field: "pph",
    },
    {
      title: "PPD",
      field: "ppd",
    },
  ];

  var LineWiseColumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Line",
      field: "line",
    },
    {
      title: "Start Date",
      field: "startdate",
    },
    {
      title: "End Date",
      field: "enddate",
    },
    {
      title: "Duration",
      field: "duration",
    },
    {
      title: "Qty/Day",
      field: "qtyperday",
    },
    {
      title: "Qty",
      field: "qty",
    },
    {
      title: "PPH",
      field: "pph",
    },
    {
      title: "PPD",
      field: "ppd",
    },
  ];

  // Flatten all capacityDetails
  const allDetails = propertiesData.flatMap(
    (entry) => entry.capacityDetails || []
  );

  // Calculate total minutes
  const totalCompanyMinutes = allDetails.reduce(
    (sum, item) => sum + (item.totalminutes || 0),
    0
  );
  const totalBuyerMinutes = allDetails.reduce(
    (sum, item) => sum + (item.buyeretotalminutes || 0),
    0
  );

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
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label required"> Floor: </label>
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

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label required">
                        Start Date:{" "}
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
                        End Date:{" "}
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
                </div>
                <div className="form-group col-md-3">
                  <ul className="list-inline mb-1 pull-right">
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
                height: "450px",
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
          <div id="contextmenu" style={{ width: "150px" }}>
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
              {/* <li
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
        </>
      ) : (
        <LoaderBar />
      )}
      <span>
        <br></br>
      </span>

      {/*///////////////------------------------------Tabs---------------------------------------//////////////////////*/}

      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#EEEEEE", paddingTop: "1px" }}
        >
          <div className="form-row pt-1">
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
                    backgroundColor: "#ffe699",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="QTY Wise"
                  {...a11yProps(0)}
                />
                <Tab
                  style={{
                    backgroundColor: "#ffbb99",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Line Wise"
                  {...a11yProps(1)}
                />{" "}
              </Tabs>
            </AppBar>

            <TabPanel
              value={value}
              index={0}
              dir={theme.direction}
              overflowY="hidden"
              style={{ width: "100%" }}
            >
              <div className="row">
                <div
                  className="col-md-3"
                  style={{
                    background: "#f3e85c",
                    paddingTop: "10px",
                    overflowY: "scroll",
                    height: "600px",
                  }}
                >
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">Buyer:</label>
                      </div>
                      <div className="col-lg-8">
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
                                setSelectedBuyer({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedSeason({ label: "", value: "" });
                                setSeasonOption([]);
                                setSelectedBrand({ label: "", value: "" });
                                setBrandOption([]);
                                setSelectedSeasonRange({
                                  label: "",
                                  value: "",
                                });
                                setSeasonRangeOption([]);
                                loadBrand(e.value);
                                loadSeason(e.value, "0");
                                resetDetails();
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
                        {errors.buyer && (
                          <span style={{ color: "hotpink" }}>
                            {errors.buyer.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">Brand:</label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={brandOption ? brandOption : []}
                              isDisabled={brandOption.length === 0}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedBrand({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedSeasonRange({
                                  label: "",
                                  value: "",
                                });
                                setSeasonRangeOption([]);
                                resetDetails();
                              }}
                              value={{
                                value: selectedBrand.value,
                                label: selectedBrand.label,
                              }}
                            />
                          )}
                          name="brand"
                          control={control}
                        />
                        {errors.brand && (
                          <span style={{ color: "hotpink" }}>
                            {errors.brand.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">
                          Season:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption ? seasonOption : []}
                              isDisabled={seasonOption.length === 0}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedSeasonRange({
                                  label: "",
                                  value: "",
                                });
                                setSeasonRangeOption([]);
                                loadSeasonRange(e.value);
                                load_MP_MC_EFF_SMV(
                                  e.value,
                                  e.label2 + "-01",
                                  e.label3 + "-01",
                                  "0",
                                  "0"
                                );
                                resetDetails();
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                            />
                          )}
                          name="season"
                          control={control}
                        />
                        {errors.season && (
                          <span style={{ color: "hotpink" }}>
                            {errors.season.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">Range:</label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonRangeOption || []}
                              // isDisabled={seasonRangeOption.length === 0}
                              isDisabled
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedSeasonRange({
                                  label: e.label,
                                  value: e.value,
                                  fromdate: e.label2,
                                  todate: e.label3,
                                });
                                resetDetails();
                              }}
                              value={{
                                value: selectedSeasonRange.value,
                                label: selectedSeasonRange.label,
                              }}
                            />
                          )}
                          name="range"
                          control={control}
                        />
                        {errors.range && (
                          <span style={{ color: "hotpink" }}>
                            {errors.range.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">
                          Gmt Type:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={gmtTypeOption ? gmtTypeOption : []}
                              isDisabled={gmtTypeOption.length === 0}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedGmtType({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedGmtSubType({ label: "", value: "" });
                                setGmtSubTypeOptions([]);
                                loadGmtTypeSubOptions(e.value);
                                load_MP_MC_EFF_SMV(
                                  selectedSeason.value,
                                  selectedSeasonRange.fromdate,
                                  selectedSeasonRange.todate,
                                  e.value,
                                  "0"
                                );
                                resetDetails();
                              }}
                              value={{
                                value: selectedGmtType.value,
                                label: selectedGmtType.label,
                              }}
                            />
                          )}
                          name="gmtType"
                          control={control}
                        />
                        {errors.gmtType && (
                          <span style={{ color: "hotpink" }}>
                            {errors.gmtType.message}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="row form-group">
                      <div className="col-lg-3  text-right">
                        <label className="control-label required">
                          Gmt Sub Type:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={
                                gmtSubtypeOptions ? gmtSubtypeOptions : []
                              }
                              isDisabled={gmtSubtypeOptions.length === 0}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedGmtSubType({
                                  label: e.label,
                                  value: e.value,
                                });
                                load_MP_MC_EFF_SMV(
                                  selectedSeason.value,
                                  selectedSeasonRange.fromdate,
                                  selectedSeasonRange.todate,
                                  selectedGmtType.value,
                                  e.value
                                );
                                resetDetails();
                              }}
                              value={{
                                value: selectedGmtSubType.value,
                                label: selectedGmtSubType.label,
                              }}
                            />
                          )}
                          name="gmtSubType"
                          control={control}
                        />
                        {errors.gmtSubType && (
                          <span style={{ color: "hotpink" }}>
                            {errors.gmtSubType.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-3  text-right">
                        <label className="control-label required">
                          Capacity:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={mPMCEFFSMV ? mPMCEFFSMV : []}
                              isDisabled={mPMCEFFSMV.length === 0}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedBuyerWiseCapacity({
                                  label: e.label,
                                  value: e.value,
                                });
                                setBuyerMP({
                                  label: e.label2,
                                  value: e.value,
                                });
                                setBuyerMC({
                                  label: e.label3,
                                  value: e.value,
                                });
                                setBuyerEFF({
                                  label: e.label4,
                                  value: e.value,
                                });
                                setBuyerSMV({
                                  label: e.label5,
                                  value: e.value,
                                });
                                setBuyerWH({
                                  label: e.label6,
                                  value: e.value,
                                });
                                resetDetails();
                              }}
                              value={{
                                value: selectedBuyerWiseCapacity.value,
                                label: selectedBuyerWiseCapacity.label,
                              }}
                            />
                          )}
                          name="gmtSubType"
                          control={control}
                        />
                        {errors.gmtSubType && (
                          <span style={{ color: "hotpink" }}>
                            {errors.gmtSubType.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          MP:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <Controller
                          control={control}
                          name="buyerMP"
                          render={({ onChange, value }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              //options={mPMCEFFSMV ? mPMCEFFSMV : []}
                              //isDisabled={mPMCEFFSMV.length === 0}
                              isDisabled
                              onChange={(e) => {
                                onChange(e.label);
                                setBuyerMP({
                                  label: e.label,
                                  value: e.value,
                                });
                                resetDetails();
                              }}
                              value={{
                                value: buyerMP.value,
                                label: buyerMP.label,
                              }}
                            />
                          )}
                        />
                      </div>
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          EFF:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <Controller
                          control={control}
                          name="buyerEFF"
                          render={({ onChange, value }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              // options={
                              //   mPMCEFFSMV.map(({ value, label3 }) => ({
                              //     value: value,
                              //     label: label3,
                              //   })) || []
                              // }
                              // isDisabled={mPMCEFFSMV.length === 0}
                              isDisabled
                              onChange={(e) => {
                                onChange(e.label);
                                setBuyerEFF({
                                  label: e.label,
                                  value: e.value,
                                });
                                resetDetails();
                              }}
                              value={{
                                value: buyerEFF.value,
                                label: buyerEFF.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                    <div className="row form-group">
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          SMV:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <Controller
                          control={control}
                          name="buyerSMV"
                          render={({ onChange, value }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              // options={
                              //   mPMCEFFSMV.map(({ value, label4 }) => ({
                              //     value: value,
                              //     label: label4,
                              //   })) || []
                              // }
                              // isDisabled={mPMCEFFSMV.length === 0}
                              isDisabled
                              onChange={(e) => {
                                onChange(e.label);
                                setBuyerSMV({
                                  label: e.label,
                                  value: e.value,
                                });
                                resetDetails();
                              }}
                              value={{
                                value: buyerSMV.value,
                                label: buyerSMV.label,
                              }}
                            />
                          )}
                        />
                      </div>
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          WH:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <Controller
                          control={control}
                          name="buyerWH"
                          render={({ onChange, value }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              // options={
                              //   mPMCEFFSMV.map(({ value, label5 }) => ({
                              //     value: value,
                              //     label: label5,
                              //   })) || []
                              // }
                              // isDisabled={mPMCEFFSMV.length === 0}
                              isDisabled
                              onChange={(e) => {
                                onChange(e.label);
                                setBuyerWH({
                                  label: e.label,
                                  value: e.value,
                                });
                                resetDetails();
                              }}
                              value={{
                                value: buyerWH.value,
                                label: buyerWH.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                    <div className="row form-group">
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          Order Qty:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <input
                          type="number"
                          style={inputStyle}
                          name="buyerOrderQty"
                          value={buyerOrderQty}
                          disabled={mPMCEFFSMV.length === 0}
                          // defaultValue={jobNo}
                          onChange={(e) => {
                            setBuyerOrderQty(e.target.value);
                            resetDetails();
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>

                    {/* <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label  required">SMV</label>
                      </div>
                      <div className="col-lg-3">
                        <input
                          type="number"
                          style={inputStyle}
                          name="buyerSMV"
                          value={buyerSMV}
                          disabled={findBtnDisable}
                          // defaultValue={jobNo}
                          onChange={(e) => {
                            setBuyerSMV(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          Order Qty:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <input
                          type="number"
                          style={inputStyle}
                          name="buyerOrderQty"
                          value={buyerOrderQty}
                          disabled={findBtnDisable}
                          // defaultValue={jobNo}
                          onChange={(e) => {
                            setBuyerOrderQty(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div> */}
                    {/* {capcityData &&
                      capcityData.map(
                        (capacity, index) =>
                          capacity.ConcatData && (
                            <label>{"* " + capacity.ConcatData}</label>
                          )
                      )} */}
                    <div className="row form-group">
                      <div className="col-lg-12 ">
                        <ul className="list-inline m-0 pull-right">
                          <li className="list-inline-item">
                            <button
                              type="button"
                              // onClick={findData}
                              onClick={() => {
                                if (
                                  !selectedBuyerWiseCapacity.label ||
                                  !buyerOrderQty
                                ) {
                                  toast.error("Enter Required Fields !");
                                  return;
                                }
                                pphCalculation(
                                  buyerMP.label || 0,
                                  buyerEFF.label || 0,
                                  buyerSMV.label || 0
                                );
                              }}
                              className="btn btn-info"
                              data-toggle="tooltip"
                              data-placement="Find"
                              title="Find"
                              disabled={findBtnDisable}
                            >
                              {/* <i className="fa fa-search"> </i>  */}
                              Calculate PPH
                            </button>
                            <button
                              type="reset"
                              onClick={() => {
                                resetAll();
                              }}
                              className="btn btn-danger"
                              data-toggle="tooltip"
                              data-placement="Reset"
                              title="Reset"
                            >
                              <i className="fa fa-repeat"> </i> Reset
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="row  col-md-9"
                  style={{
                    background: "rgb(243 204 92)",
                    paddingTop: "10px",
                    overflowY: "scroll",
                    height: "600px",
                  }}
                >
                  <div className="col-md-4">
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Company:</label>
                        </div>
                        <div className="col-lg-7">
                          <Controller
                            control={control}
                            name="styleId"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                classNamePrefix="select"
                                cacheOptions
                                isDisabled={!pph}
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={companyData || []}
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    setSelectedCompany({
                                      label: val.label,
                                      value: val.value,
                                    }),
                                    setSelecteFloor({ label: "", value: "" }),
                                    setSelectedLine({ label: "", value: "" }),
                                    loadFloor(val.value)
                                  )
                                }
                                value={{
                                  label: selectedCompany.label,
                                  value: selectedCompany.value,
                                }}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Floor:</label>
                        </div>
                        <div className="col-lg-7">
                          <Controller
                            control={control}
                            name="styleId"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                classNamePrefix="select"
                                cacheOptions
                                isDisabled={!pph}
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={floor ? floor : []}
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    setSelecteFloor({
                                      label: val.label,
                                      value: val.value,
                                    }),
                                    setSelectedLine({ label: "", value: "" }),
                                    loadLineFloorWise(val.value)
                                  )
                                }
                                value={{
                                  label: selecteFloor.label,
                                  value: selecteFloor.value,
                                }}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Line:</label>
                        </div>
                        <div className="col-lg-7">
                          <Controller
                            control={control}
                            name="styleId"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                classNamePrefix="select"
                                cacheOptions
                                isDisabled={!pph}
                                // defaultOptions
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                // getOptionLabel={(e) => e.label}
                                // getOptionValue={(e) => e.value}
                                options={lineValue ? lineValue : []}
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    setSelectedLine({
                                      label: val.label,
                                      value: val.value,
                                    })
                                  )
                                }
                                value={{
                                  label: selectedLine.label,
                                  value: selectedLine.value,
                                }}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label required">
                            Start Date:{" "}
                          </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="date"
                            style={inputStyle}
                            name="lineFromdate"
                            id="lineFromdate"
                            defaultValue={lineFromdate}
                            disabled={!pph}
                            value={lineFromdate || ""}
                            onChange={(e) => {
                              setLineFromDate(e.target.value);
                            }}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>
                    {/* <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label required">
                            End Date:{" "}
                          </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="date"
                            style={inputStyle}
                            defaultValue={lineTodate}
                            name="lineTodate"
                            id="lineTodate"
                            min={lineFromdate || ""}
                            disabled={lineFromdate ? false : true}
                            value={lineTodate || ""}
                            onChange={(e) => {
                              setLineToDate(e.target.value);
                            }}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div> */}
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label required">
                            Qty:{" "}
                          </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="number"
                            style={inputStyle}
                            name="lineOrderQty"
                            value={lineOrderQty}
                            disabled={!pph}
                            // defaultValue={jobNo}
                            onChange={(e) => {
                              setLineOrderQty(e.target.value);
                            }}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label required">
                            PPH:{" "}
                          </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="number"
                            style={inputStyle}
                            name="pph"
                            value={pph}
                            disabled
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="row form-group">
                      <div className="col-lg-12  text-right">
                        <button
                          type="button"
                          disabled={!pph}
                          onClick={() =>
                            addToList(
                              selectedLine,
                              lineFromdate,
                              //lineTodate,
                              lineOrderQty,
                              pph,
                              buyerSMV.label
                            )
                          }
                          style={{ marginRight: "45px" }}
                          className="btn btn-info"
                          data-toggle="tooltip"
                          data-placement="Add to List"
                          title="Add to List"
                        >
                          <i className="fa fa-plus"> </i>
                          Add to List
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-8">
                    {capacityList.length > 0 && (
                      <>
                        <MaterialTable
                          columns={QtyWiseColumns}
                          title="Capacity List"
                          //style={{ width: "68%", marginLeft: "5%" }}
                          icons={tableIcons}
                          data={capacityList}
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
                              width: 200,

                              fontSize: "11px",
                              textAlign: "center",
                              textTransform: "uppercase",
                              padding: "5px",
                            },
                            cellStyle: {
                              position: "sticky",
                              color: "#000000",
                              fontSize: "12px",
                              textAlign: "center",
                              //fontWeight: "bolder",
                            },
                            maxBodyHeight: 280,
                            actionsColumnIndex: -1,
                            addRowPosition: "last",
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
                        <div className="row form-group">
                          <div className="col-lg-12  text-right">
                            <button
                              type="button"
                              onClick={submitCapacityList}
                              className="btn btn-info"
                              data-toggle="tooltip"
                              data-placement="Submit"
                              title="Submit"
                            >
                              Submit
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </TabPanel>

            <TabPanel
              value={value}
              index={1}
              dir={theme.direction}
              style={{ width: "100%" }}
            >
              <div className="row">
                <div
                  className="col-md-3"
                  style={{
                    background: "#f3e85c",
                    paddingTop: "10px",
                    overflowY: "scroll",
                    height: "600px",
                  }}
                >
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">Buyer:</label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={lineWiseBuyerOption}
                              onChange={(e) => {
                                //onChange(e.label);
                                setLineWiseSelectedBuyer({
                                  label: e.label,
                                  value: e.value,
                                });
                                setLineWiseSelectedBrand({
                                  label: "",
                                  value: "",
                                });
                                setLineWiseBrandOption([]);
                                setLineWiseSelectedSeason({
                                  label: "",
                                  value: "",
                                });
                                setLineWiseSeasonOption([]);
                                setLineWiseSelectedSeasonRange({
                                  label: "",
                                  value: "",
                                });
                                setLineWiseSeasonRangeOption([]);
                                loadLineWiseBrand(e.value);
                                loadLineWiseSeason(e.value, "0");
                                resetLineWiseDetails();
                              }}
                              value={{
                                value: lineWiseSelectedBuyer.value,
                                label: lineWiseSelectedBuyer.label,
                              }}
                            />
                          )}
                          name="lineWisebuyer"
                          control={control}
                        />
                        {errors.lineWisebuyer && (
                          <span style={{ color: "hotpink" }}>
                            {errors.lineWisebuyer.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">Brand:</label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={
                                lineWiseBrandOption ? lineWiseBrandOption : []
                              }
                              isDisabled={lineWiseBrandOption.length === 0}
                              onChange={(e) => {
                                onChange(e.label);
                                setLineWiseSelectedBrand({
                                  label: e.label,
                                  value: e.value,
                                });
                                setLineWiseSelectedSeasonRange({
                                  label: "",
                                  value: "",
                                });
                                setLineWiseSeasonRangeOption([]);
                                resetLineWiseDetails();
                              }}
                              value={{
                                value: lineWiseSelectedBrand.value,
                                label: lineWiseSelectedBrand.label,
                              }}
                            />
                          )}
                          name="lineWiseBrand"
                          control={control}
                        />
                        {errors.lineWiseBrand && (
                          <span style={{ color: "hotpink" }}>
                            {errors.lineWiseBrand.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">
                          Season:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={
                                lineWiseSeasonOption ? lineWiseSeasonOption : []
                              }
                              isDisabled={lineWiseSeasonOption.length === 0}
                              onChange={(e) => {
                                onChange(e.label);
                                setLineWiseSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                setLineWiseSelectedSeasonRange({
                                  label: "",
                                  value: "",
                                });
                                setLineWiseSeasonRangeOption([]);
                                loadLineWiseSeasonRange(e.value);
                                load_LineWise_MP_MC_EFF_SMV(
                                  e.value,
                                  e.label2 + "-01",
                                  e.label3 + "-01",
                                  "0",
                                  "0"
                                );
                                resetLineWiseDetails();
                              }}
                              value={{
                                value: lineWiseSelectedSeason.value,
                                label: lineWiseSelectedSeason.label,
                              }}
                            />
                          )}
                          name="lineWiseseason"
                          control={control}
                        />
                        {errors.lineWiseseason && (
                          <span style={{ color: "hotpink" }}>
                            {errors.lineWiseseason.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">Range:</label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={lineWiseSeasonRangeOption || []}
                              // isDisabled={
                              //   lineWiseSeasonRangeOption.length === 0
                              // }
                              isDisabled
                              onChange={(e) => {
                                onChange(e.label);
                                setLineWiseSelectedSeasonRange({
                                  label: e.label,
                                  value: e.value,
                                  fromdate: e.label2,
                                  todate: e.label3,
                                });
                              }}
                              value={{
                                value: lineWiseSelectedSeasonRange.value,
                                label: lineWiseSelectedSeasonRange.label,
                              }}
                            />
                          )}
                          name="range"
                          control={control}
                        />
                        {errors.range && (
                          <span style={{ color: "hotpink" }}>
                            {errors.range.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">
                          Gmt Type:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={
                                lineWiseGmtTypeOption
                                  ? lineWiseGmtTypeOption
                                  : []
                              }
                              isDisabled={lineWiseGmtTypeOption.length === 0}
                              onChange={(e) => {
                                onChange(e.label);
                                setLineWiseSelectedGmtType({
                                  label: e.label,
                                  value: e.value,
                                });
                                setLineWiseSelectedGmtSubType({
                                  label: "",
                                  value: "",
                                });
                                setLineWiseGmtSubTypeOptions([]);
                                loadLineWiseGmtTypeSubOptions(e.value);
                                load_LineWise_MP_MC_EFF_SMV(
                                  selectedSeason.value,
                                  selectedSeasonRange.fromdate,
                                  selectedSeasonRange.todate,
                                  selectedGmtType.value,
                                  "0"
                                );
                                resetLineWiseDetails();
                              }}
                              value={{
                                value: lineWiseSelectedGmtType.value,
                                label: lineWiseSelectedGmtType.label,
                              }}
                            />
                          )}
                          name="lineWiseGmtType"
                          control={control}
                        />
                        {errors.lineWiseGmtType && (
                          <span style={{ color: "hotpink" }}>
                            {errors.lineWiseGmtType.message}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="row form-group">
                      <div className="col-lg-3  text-right">
                        <label className="control-label required">
                          Gmt Sub Type:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={
                                lineWiseGmtSubtypeOptions
                                  ? lineWiseGmtSubtypeOptions
                                  : []
                              }
                              isDisabled={
                                lineWiseGmtSubtypeOptions.length === 0
                              }
                              onChange={(e) => {
                                onChange(e.label);
                                setLineWiseSelectedGmtSubType({
                                  label: e.label,
                                  value: e.value,
                                });
                                load_LineWise_MP_MC_EFF_SMV(
                                  selectedSeason.value,
                                  selectedSeasonRange.fromdate,
                                  selectedSeasonRange.todate,
                                  selectedGmtType.value,
                                  e.value
                                );
                                resetLineWiseDetails();
                              }}
                              value={{
                                value: lineWiseSelectedGmtSubType.value,
                                label: lineWiseSelectedGmtSubType.label,
                              }}
                            />
                          )}
                          name="lineWiseGmtSubType"
                          control={control}
                        />
                        {errors.lineWiseGmtSubType && (
                          <span style={{ color: "hotpink" }}>
                            {errors.lineWiseGmtSubType.message}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="row form-group">
                      <div className="col-lg-3  text-right">
                        <label className="control-label required">
                          Capacity:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={
                                lineWiseMPMCEFFSMV ? lineWiseMPMCEFFSMV : []
                              }
                              isDisabled={lineWiseMPMCEFFSMV.length === 0}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedLineWiseBuyerCapacity({
                                  label: e.label,
                                  value: e.value,
                                });
                                setLineWiseBuyerMP({
                                  label: e.label2,
                                  value: e.value,
                                });
                                setLineWiseBuyerMC({
                                  label: e.label3,
                                  value: e.value,
                                });
                                setLineWiseBuyerEFF({
                                  label: e.label4,
                                  value: e.value,
                                });
                                setLineWiseBuyerSMV({
                                  label: e.label5,
                                  value: e.value,
                                });
                                setLineWiseBuyerWH({
                                  label: e.label6,
                                  value: e.value,
                                });
                                resetLineWiseDetails();
                              }}
                              value={{
                                value: selectedLineWiseBuyerCapacity.value,
                                label: selectedLineWiseBuyerCapacity.label,
                              }}
                            />
                          )}
                          name="gmtSubType"
                          control={control}
                        />
                        {errors.gmtSubType && (
                          <span style={{ color: "hotpink" }}>
                            {errors.gmtSubType.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="row form-group">
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          MP:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <Controller
                          control={control}
                          name="buyerMP"
                          render={({ onChange, value }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              // options={lineWiseMPMCEFFSMV || []}
                              // isDisabled={lineWiseMPMCEFFSMV.length === 0}
                              isDisabled
                              onChange={(e) => {
                                onChange(e.label);
                                setLineWiseBuyerMP({
                                  label: e.label,
                                  value: e.value,
                                });
                                resetLineWiseDetails();
                              }}
                              value={{
                                value: lineWiseBuyerMP.value,
                                label: lineWiseBuyerMP.label,
                              }}
                            />
                          )}
                        />
                      </div>
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          EFF:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <Controller
                          control={control}
                          name="buyerEFF"
                          render={({ onChange, value }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              // options={
                              //   lineWiseMPMCEFFSMV.map(({ value, label3 }) => ({
                              //     value: value,
                              //     label: label3,
                              //   })) || []
                              // }
                              // isDisabled={lineWiseMPMCEFFSMV.length === 0}
                              isDisabled
                              onChange={(e) => {
                                onChange(e.label);
                                setLineWiseBuyerEFF({
                                  label: e.label,
                                  value: e.value,
                                });
                                resetLineWiseDetails();
                              }}
                              value={{
                                value: lineWiseBuyerEFF.value,
                                label: lineWiseBuyerEFF.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                    <div className="row form-group">
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          SMV:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <Controller
                          control={control}
                          name="buyerSMV"
                          render={({ onChange, value }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              // options={
                              //   lineWiseMPMCEFFSMV.map(({ value, label4 }) => ({
                              //     value: value,
                              //     label: label4,
                              //   })) || []
                              // }
                              // isDisabled={lineWiseMPMCEFFSMV.length === 0}
                              isDisabled
                              onChange={(e) => {
                                onChange(e.label);
                                setLineWiseBuyerSMV({
                                  label: e.label,
                                  value: e.value,
                                });
                                resetLineWiseDetails();
                              }}
                              value={{
                                value: lineWiseBuyerSMV.value,
                                label: lineWiseBuyerSMV.label,
                              }}
                            />
                          )}
                        />
                      </div>
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          WH:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <Controller
                          control={control}
                          name="buyerWH"
                          render={({ onChange, value }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              // options={
                              //   lineWiseMPMCEFFSMV.map(({ value, label5 }) => ({
                              //     value: value,
                              //     label: label5,
                              //   })) || []
                              // }
                              // isDisabled={lineWiseMPMCEFFSMV.length === 0}
                              isDisabled
                              onChange={(e) => {
                                onChange(e.label);
                                setLineWiseBuyerWH({
                                  label: e.label,
                                  value: e.value,
                                });
                                resetLineWiseDetails();
                              }}
                              value={{
                                value: lineWiseBuyerWH.value,
                                label: lineWiseBuyerWH.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                    <div className="row form-group">
                      <div className="col-lg-2 text-right  p-0 m-0 pr-2">
                        <label className="control-label required  p-0 m-0">
                          Total Line:
                        </label>
                      </div>
                      <div className="col-lg-4 p-0 m-0 pr-1">
                        <input
                          type="number"
                          style={inputStyle}
                          name="totalLine"
                          value={lineWiseTotalLine}
                          disabled={lineWiseMPMCEFFSMV.length === 0}
                          // defaultValue={jobNo}
                          onChange={(e) => {
                            setLineWiseTotalLine(e.target.value);
                            resetLineWiseDetails();
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>

                    {/* <div className="row form-group">
                      <div className="col-lg-3 text-right">
                        <label className="control-label  required">SMV</label>
                      </div>
                      <div className="col-lg-3">
                        <input
                          type="number"
                          style={inputStyle}
                          name="lineWiseBuyerSMV"
                          value={lineWiseBuyerSMV}
                          disabled={lineWiseFindBtnDisable}
                          // defaultValue={jobNo}
                          onChange={(e) => {
                            setLineWiseBuyerSMV(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">
                          Total Line
                        </label>
                      </div>
                      <div className="col-lg-3">
                        <input
                          type="number"
                          style={inputStyle}
                          name="totalLine"
                          value={lineWiseTotalLine}
                          disabled={lineWiseFindBtnDisable}
                          // defaultValue={jobNo}
                          onChange={(e) => {
                            setLineWiseTotalLine(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                    {lineWiseCapcityData &&
                      lineWiseCapcityData.map(
                        (capacity, index) =>
                          capacity.ConcatData && (
                            <label>{"* " + capacity.ConcatData}</label>
                          )
                      )} */}

                    <div className="row form-group">
                      <div className="col-lg-12 ">
                        <ul className="list-inline m-0 pull-right">
                          <li className="list-inline-item">
                            <button
                              type="button"
                              // onClick={findLineWiseData}
                              onClick={() => {
                                if (
                                  !selectedLineWiseBuyerCapacity.label ||
                                  !lineWiseTotalLine
                                ) {
                                  toast.error("Enter Required Fields !");
                                  return;
                                }
                                LineWisePphCalculation(
                                  lineWiseBuyerMP.label || 0,
                                  lineWiseBuyerEFF.label || 0,
                                  lineWiseBuyerSMV.label || 0
                                );
                                LineWiseQtyCalculation(
                                  lineWiseBuyerMP.label || 0,
                                  lineWiseBuyerWH.label || 0,
                                  lineWiseBuyerEFF.label || 0,
                                  lineWiseBuyerSMV.label || 0
                                );
                              }}
                              className="btn btn-info"
                              data-toggle="tooltip"
                              data-placement="Find"
                              title="Find"
                              disabled={lineWiseFindBtnDisable}
                            >
                              {/* <i className="fa fa-search"> </i>  */}
                              Calculate PPH
                            </button>
                            <button
                              type="reset"
                              onClick={() => {
                                resetLineWiseAll();
                              }}
                              className="btn btn-danger"
                              data-toggle="tooltip"
                              data-placement="Reset"
                              title="Reset"
                            >
                              <i className="fa fa-repeat"> </i> Reset
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="row  col-md-9"
                  style={{
                    background: "rgb(243 204 92)",
                    paddingTop: "10px",
                    overflowY: "scroll",
                    height: "600px",
                  }}
                >
                  <div className="col-md-4">
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Company:</label>
                        </div>
                        <div className="col-lg-7">
                          <Controller
                            control={control}
                            name="styleId"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                classNamePrefix="select"
                                cacheOptions
                                isDisabled={!lineWisePph}
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={
                                  lineWiseCompanyData ? lineWiseCompanyData : []
                                }
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    setSelectedLineWiseCompany({
                                      label: val.label,
                                      value: val.value,
                                    }),
                                    setSelecteLineWiseFloor({
                                      label: "",
                                      value: "",
                                    }),
                                    setLineWiseSelectedLine({
                                      label: "",
                                      value: "",
                                    }),
                                    loadLineWiseFloor(val.value)
                                  )
                                }
                                value={{
                                  label: selectedLineWiseCompany.label,
                                  value: selectedLineWiseCompany.value,
                                }}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Floor:</label>
                        </div>
                        <div className="col-lg-7">
                          <Controller
                            control={control}
                            name="styleId"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                classNamePrefix="select"
                                cacheOptions
                                isDisabled={!lineWisePph}
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={lineWiseFloor ? lineWiseFloor : []}
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    setSelecteLineWiseFloor({
                                      label: val.label,
                                      value: val.value,
                                    }),
                                    setLineWiseSelectedLine({
                                      label: "",
                                      value: "",
                                    }),
                                    loadLineWiseLineFloorWise(val.value)
                                  )
                                }
                                value={{
                                  label: selecteLineWiseFloor.label,
                                  value: selecteLineWiseFloor.value,
                                }}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Line:</label>
                        </div>
                        <div className="col-lg-7">
                          <Controller
                            control={control}
                            name="styleId"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                classNamePrefix="select"
                                cacheOptions
                                // defaultOptions
                                isDisabled={!lineWisePph}
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                // getOptionLabel={(e) => e.label}
                                // getOptionValue={(e) => e.value}
                                options={
                                  lineWiseLineValue ? lineWiseLineValue : []
                                }
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    setLineWiseSelectedLine({
                                      label: val.label,
                                      value: val.value,
                                    })
                                  )
                                }
                                value={{
                                  label: lineWiseSelectedLine.label,
                                  value: lineWiseSelectedLine.value,
                                }}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label required">
                            Start Date:{" "}
                          </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="date"
                            style={inputStyle}
                            name="lineWiselineFromdate"
                            id="lineWiselineFromdate"
                            disabled={!lineWisePph}
                            defaultValue={lineWiseLineFromdate}
                            value={lineWiseLineFromdate || ""}
                            onChange={(e) => {
                              setLineWiseLineFromDate(e.target.value);
                              if (lineWiseLineTodate) {
                                loadLineWiseWorkingDay(
                                  e.target.value,
                                  lineWiseLineTodate
                                );
                              }
                            }}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label required">
                            End Date:{" "}
                          </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="date"
                            style={inputStyle}
                            defaultValue={lineWiseLineTodate}
                            name="lineWiselineTodate"
                            id="lineWiselineTodate"
                            min={lineWiseLineFromdate || ""}
                            disabled={lineWiseLineFromdate ? false : true}
                            value={lineWiseLineTodate || ""}
                            onChange={(e) => {
                              setLineWiseLineToDate(e.target.value);
                              loadLineWiseWorkingDay(
                                lineWiseLineFromdate,
                                e.target.value
                              );
                            }}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label required">
                            Qty:{" "}
                          </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="number"
                            style={inputStyle}
                            name="lineWiseLineOrderQty"
                            value={lineWiseLineOrderQty}
                            disabled
                            // defaultValue={jobNo}
                            // onChange={(e) => {
                            //   setLineWiseLineOrderQty(e.target.value);
                            // }}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label required">
                            PPH:{" "}
                          </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="number"
                            style={inputStyle}
                            name="lineWisePph"
                            value={lineWisePph}
                            disabled
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="row form-group">
                      <div className="col-lg-12  text-right">
                        <button
                          type="button"
                          disabled={!lineWisePph}
                          onClick={() =>
                            addLineWiseToList(
                              lineWiseSelectedLine,
                              lineWiseLineFromdate,
                              lineWiseLineTodate,
                              lineWiseLineOrderQty,
                              lineWisePph,
                              lineWiseBuyerSMV.label
                            )
                          }
                          style={{ marginRight: "45px" }}
                          className="btn btn-info"
                          data-toggle="tooltip"
                          data-placement="Add to List"
                          title="Add to List"
                        >
                          <i className="fa fa-plus"> </i>
                          Add to List
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-8">
                    {lineWiseCapacityList.length > 0 && (
                      <>
                        <MaterialTable
                          columns={LineWiseColumns}
                          title="Capacity List"
                          //style={{ width: "68%", marginLeft: "5%" }}
                          icons={tableIcons}
                          data={lineWiseCapacityList}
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
                              width: 200,

                              fontSize: "11px",
                              textAlign: "center",
                              textTransform: "uppercase",
                              padding: "5px",
                            },
                            cellStyle: {
                              position: "sticky",
                              color: "#000000",
                              fontSize: "12px",
                              textAlign: "center",
                              //fontWeight: "bolder",
                            },
                            maxBodyHeight: 280,
                            actionsColumnIndex: -1,
                            addRowPosition: "last",
                          }}
                          editable={{
                            onRowDelete: (deleteData) =>
                              new Promise((resolve, reject) => {
                                setTimeout(() => {
                                  handleLineWiseRowDelete(deleteData, resolve);
                                  resolve();
                                }, 700);
                              }),
                          }}
                        />
                        <div className="row form-group">
                          <div className="col-lg-12  text-right">
                            <button
                              type="button"
                              onClick={submitLineWiseCapacityList}
                              className="btn btn-info"
                              data-toggle="tooltip"
                              data-placement="Submit"
                              title="Submit"
                            >
                              Submit
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </TabPanel>
          </div>
        </div>
      </div>

      {/* ----------------------------------abd------------------------------------------------------------------------------------------------------------------------------------- */}
      <Modal
        dialogClassName="my-modal"
        show={showModalProp}
        onHide={handleCloseProp}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <i
              className="fa fa-bars"
              aria-hidden="true"
              style={{ color: "green" }}
            ></i>
            &nbsp;&nbsp;&nbsp;&nbsp; Properties
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div
            style={{
              padding: 0,
              height: "50vh",
              overflow: "auto",
              position: "relative",
            }}
          >
            <Table
              bordered
              className="text-center align-middle"
              style={{
                borderCollapse: "separate",
                borderSpacing: 0,
                tableLayout: "auto",
              }}
            >
              <colgroup>
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
              </colgroup>

              <thead>
                <tr>
                  <th rowSpan={2} style={headerSticky(0, 0, 1001)}>
                    SL.
                  </th>
                  <th rowSpan={2} style={headerSticky(0, 30, 1001)}>
                    Date
                  </th>
                  <th rowSpan={2} style={headerSticky(0, 30, 1001)}>
                    Day Target
                  </th>
                  <th
                    colSpan={4}
                    style={{
                      ...headerSticky(0, 0, 5),
                      borderRight: "5px solid #cb5d5d",
                    }}
                  >
                    Company Capacity
                  </th>
                  <th colSpan={4} style={headerSticky(0, 0, 5)}>
                    Buyer Plan Capacity
                  </th>
                </tr>
                <tr>
                  <th style={subHeaderSticky(45)}>Manpower</th>
                  <th style={subHeaderSticky(45)}>Working Hour</th>
                  <th style={subHeaderSticky(45)}>Efficiency</th>
                  <th
                    style={{
                      ...subHeaderSticky(45),
                      borderRight: "5px solid #cb5d5d",
                    }}
                  >
                    Total Minutes
                  </th>
                  <th style={subHeaderSticky(45)}>Manpower</th>
                  <th style={subHeaderSticky(45)}>Working Hour</th>
                  <th style={subHeaderSticky(45)}>Efficiency</th>
                  <th style={subHeaderSticky(45)}>Total Minutes</th>
                </tr>
              </thead>

              <tbody>
                {propertiesData.map((entry) =>
                  entry.capacityDetails.map((item, index) => {
                    return (
                      <tr key={`${entry.Line}-${item.date}`}>
                        <td style={cellSticky(0, 2)}>{serialCounter++}</td>
                        <td style={cellSticky(30, 2)}>{item.date}</td>
                        <td style={cellSticky(30, 2)}>{item.daytarget}</td>

                        <td style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {item.manpower || 0}
                        </td>
                        <td style={{ fontWeight: "bold" }}>
                          {item.workinghours || 0}
                        </td>
                        <td style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {item.efficiency || 0}
                        </td>
                        <td
                          style={{
                            borderRight: "5px solid #cb5d5d",
                            fontSize: "10px",
                            fontWeight: "bold",
                          }}
                        >
                          {item.totalminutes || 0}
                        </td>

                        <td style={{ fontWeight: "bold" }}>
                          {item.buyermanpower || 0}
                        </td>
                        <td style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {item.buyerworkinghours || 0}
                        </td>
                        <td style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {item.buyerefficiency || 0}
                        </td>
                        <td style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {item.buyeretotalminutes || 0}
                        </td>
                      </tr>
                    );
                  })
                )}
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      fontSize: "12px",
                      fontWeight: "bold",
                      textAlign: "right",
                      backgroundColor: "#e2e2e2",
                    }}
                  >
                    Total Company Minutes:
                  </td>
                  <td
                    style={{
                      fontSize: "12px",
                      fontWeight: "bold",
                      backgroundColor: "#e2e2e2",
                      borderRight: "5px solid #cb5d5d",
                    }}
                  >
                    {totalCompanyMinutes}
                  </td>
                  <td
                    colSpan={3}
                    style={{
                      fontSize: "12px",
                      fontWeight: "bold",
                      textAlign: "right",
                      backgroundColor: "#e2e2e2",
                    }}
                  >
                    Total Buyer Minutes:
                  </td>
                  <td
                    style={{
                      fontSize: "12px",
                      fontWeight: "bold",
                      backgroundColor: "#e2e2e2",
                    }}
                  >
                    {totalBuyerMinutes}
                  </td>
                </tr>
              </tbody>
            </Table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            className="btn btn-primary"
            style={{ color: "white", fontWeight: "bold", marginRight: "5px" }}
            variant="danger"
            onClick={changeProperties}
          >
            Adjust Buyer With Copmany Capacity
          </Button>
          <Button
            className="btn btn-danger"
            style={{ color: "white", fontWeight: "bold" }}
            variant="danger"
            onClick={handleCloseProp}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* ----------------------------------abd------------------------------------------------------------------------------------------------------------------------------------- */}
    </>
  );
}

export default CapacityPlanningBoard;
