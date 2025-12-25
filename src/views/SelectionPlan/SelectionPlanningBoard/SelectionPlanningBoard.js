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
require("../SelectionPlanningBoard/SelectionPlanningBoard.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}
function SelectionPlanningBoard() {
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
  const [buyerSMV, setBuyerSMV] = useState("");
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
  const [plandata, setPlandata] = useState([]);
  const [styleInfoData, setStyleInfoData] = useState([]);
  const [sizeData, setSizeData] = useState([]);
  // const [aditionData, setAditionData] = useState([]);
  const [lineName, setLineName] = useState("");
  const [styleTotalSmv, setStyleTotalSmv] = useState(0);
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
        //setSeasonOption(res.data.res);

        var data = res.data.res;
        data.unshift({ value: 0, label: " All " });
        setSeasonOption(res.data.res);
        setSelectedSeason(data[0]);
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

  const findData = async () => {
    var buyerId = selectedBuyer.value;
    var brandId = selectedBrand.value;
    var seasonId = selectedSeason.value;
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
          )}/${encodeURIComponent(gmtTypeId)}/${encodeURIComponent(
            gmtSubTypeId
          )}`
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
    setBuyerSMV("");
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
    StartDate
  ) => {
    const V_PPH = PPH ? PPH.toString() : "";
    const V_WorkingHour = WorkingHour ? WorkingHour.toString() : "";
    const V_QTY = QTY ? QTY.toString() : "";
    const V_LineId = LineId ? LineId.toString() : "";
    const V_StartDate = StartDate ? StartDate.toString() : "";
    var result = {};

    await instance
      .post(
        `CapacityPlanning/Validate_plan_duration/${encodeURIComponent(
          V_PPH
        )}/${encodeURIComponent(V_WorkingHour)}/${encodeURIComponent(
          V_QTY
        )}/${encodeURIComponent(V_LineId)}/${encodeURIComponent(V_StartDate)}`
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
    return list.some(
      (entry) =>
        entry.line === newItem.line &&
        newItem.startdate <= entry.startdate &&
        newItem.enddate >= entry.enddate
    );
  };

  const addToList = async (selectedLine, lineFromdate, qty, pph) => {
    if (capcityData.length <= 0) {
      toast.error("Find Capacity Data First...!!!");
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
      capcityData[0].WH,
      qty,
      selectedLine.value,
      lineFromdate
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
      ppd: parseInt(pph) * parseInt(capcityData[0].WH),
    };
    if (buyerOrderQty < totalQty) {
      toast.error("Total Qty is more then Order Qty...!!!");
      return;
    } else if (planValid.Response !== "Go") {
      toast.error("Date is overlaped...!!!");
      return;
    } else if (isOverlap(newItem, capacityList)) {
      toast.error("Date is overlaped in selected Line...!!!");
      return;
    } else {
      setCapacityList((prevList) =>
        [...prevList, newItem].sort((a, b) => a.line.localeCompare(b.line))
      );
    }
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
    setPPH(Math.ceil(pphcal));
  };

  const submitCapacityList = async () => {
    var totalQty = capacityList.reduce(
      (sum, item) => parseInt(sum) + parseInt(item.qty),
      0
    );

    if (capcityData.length === 0) {
      toast.error("No Capacity Data selected...!!!");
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
        MasterJobQty: buyerOrderQty.toString(),
        MasterLineQty: "0",
        NoOfMachine: "0",
        Effeciency: capcityData[0].Efficiency.toString(),
        Manpower: capcityData[0].MP.toString(),
        WorkingHour: capcityData[0].WH.toString(),
        SMV: buyerSMV.toString(),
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

  const [lineWiseBuyerSMV, setLineWiseBuyerSMV] = useState("");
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

  const findLineWiseData = async () => {
    var buyerId = lineWiseSelectedBuyer.value;
    var brandId = lineWiseSelectedBrand.value;
    var seasonId = lineWiseSelectedSeason.value;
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
          )}/${encodeURIComponent(gmtTypeId)}/${encodeURIComponent(
            gmtSubTypeId
          )}`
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
          lineWiseCapcityData[0].MP ? lineWiseCapcityData[0].MP : 0,
          lineWiseCapcityData[0].WH ? lineWiseCapcityData[0].WH : 0,
          lineWiseCapcityData[0].Efficiency
            ? lineWiseCapcityData[0].Efficiency
            : 0,
          lineWiseCapcityData[0].AvgSMV ? lineWiseCapcityData[0].AvgSMV : 0,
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
    setLineWiseSelectedGmtType({
      label: "",
      value: "",
    });
    setLineWiseSelectedGmtSubType({
      label: "",
      value: "",
    });
    setLineWiseSelectedBrand({
      label: "",
      value: "",
    });
    setLineWiseBuyerSMV("");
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
    pph
  ) => {
    if (lineWiseCapcityData.length <= 0) {
      toast.error("Find Capacity Data First...!!!");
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
      lineWiseCapcityData[0].WH,
      qty,
      lineWiseSelectedLine.value,
      lineFromdate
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
      ppd: parseInt(pph) * parseInt(lineWiseCapcityData[0].WH),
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
    } else if (isOverlap(newItem, lineWiseCapacityList)) {
      toast.error("Date is overlaped in selected Line...!!!");
      return;
    } else {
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
    qtycal = Math.ceil(Math.ceil(qtycal) * workingDays);
    if (workingDays === 1) setLineWiseQtyPerday(qtycal);
    setLineWiseLineOrderQty(qtycal);
  };

  const LineWisePphCalculation = (manPower, effeciency, smv) => {
    var pphcal =
      (parseInt(manPower) *
        (parseInt(effeciency) / parseInt(100)) *
        parseInt(60)) /
      parseFloat(smv);
    setLineWisePPH(Math.ceil(pphcal));
  };

  const submitLineWiseCapacityList = async () => {
    if (lineWiseCapacityList.length === 0) {
      toast.error("No Capacity Data selected...!!!");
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
        MasterJobQty: "0",
        MasterLineQty: "0",
        NoOfMachine: "0",
        Effeciency: lineWiseCapcityData[0].Efficiency.toString(),
        Manpower: lineWiseCapcityData[0].MP.toString(),
        WorkingHour: lineWiseCapcityData[0].WH.toString(),
        SMV: lineWiseBuyerSMV.toString(),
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
    height: "35px",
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
    loadLine();
    loadLineWiseLine();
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

  ///////////////------------------------------Right Click Menu Handle---------------------------------------//////////////////////

  const planningBoardFind = () => {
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
            `SelectionOrders/GetSelectionDashboardView/${encodeURIComponent(
              selectedUnit.label
            )}/${encodeURIComponent(fromdate)}/${encodeURIComponent(todate)}`
          )
          .then((res) => {
            var result = JSON.parse(res.data.res);
            debugger;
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

  const singleClick = (JobId, PlanId, LineId, Planner, LineName) => {
    debugger;
    setPlandata([]);
    setStyleInfoData([]);
    setSizeData([]);
    // setAditionData([]);
    instance
      .post(
        `SelectionOrders/GetPlanDetailsByPlanId/${encodeURIComponent(PlanId)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setPlandata(result);
      });
  };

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
      });
  };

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
    {
      title: "remarks",
      field: "remarks",
    },
  ];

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
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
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
                  </div>
                </div>
                <div className="form-group col-md-6">
                  <ul className="list-inline mb-1 pull-right">
                    <li className="list-inline-item">
                      <button
                        id="Search"
                        type="button"
                        className="btn btn-primary"
                        onClick={planningBoardFind}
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
                                        onClick={(e) => {
                                          setLineName(element.LineName);
                                          singleClick(
                                            elem.JobId,
                                            elem.PlanId,
                                            elem.LineId,
                                            elem.planner,
                                            element.LineName
                                          );
                                          GetStyleInfoSingleClick(
                                            elem.JobId,
                                            elem.PlanId,
                                            elem.LineId,
                                            elem.planner,
                                            element.LineName
                                          );
                                        }}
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
        </>
      ) : (
        <LoaderBar />
      )}
      <br />

      <div className="form-row">
        {plandata?.length > 0 && (
          <div className="col-md-6">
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
                    background: "#EBEDEF",
                    verticalAlign: "middle",
                    textAlign: "center",
                    fontSize: "10px",
                    color: "black",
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
                      Eff : {plandata[0].Effeciency}
                    </th>
                    <th
                      style={{
                        verticalAlign: "middle",
                        textAlign: "left",
                        fontSize: "13px",
                      }}
                    >
                      GMT.Qty : {plandata[0].JobQty}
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
                      Line Name : {lineName}
                    </th>
                    <th
                      style={{
                        verticalAlign: "middle",
                        textAlign: "left",
                        fontSize: "13px",
                      }}
                    ></th>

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
                    background: "#3C8DBC",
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
                          key={job.Id + "/+" + job.JobTitle + "/+" + index}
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
                          <span style={{ color: "red" }}>No Data Found</span>
                        </div>{" "}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {/*///////////////------------------------------Tabs---------------------------------------//////////////////////*/}

        {/* -------------------------------------Show Style Information-------------------------------------- */}
        {styleInfoData?.length > 0 && (
          <div className="col-md-6">
            <div
              style={{
                border: "1px solid black",
                // background: "#67C1E5"
              }}
            >
              <span>
                <h3
                  style={{
                    backgroundColor: "#03A6A1",
                    textAlign: "center",
                    color: "white",
                    fontWeight: "bold",
                  }}
                >
                  Style Details
                </h3>
              </span>
              <div style={{ padding: "0px 4px 0px 4px" }}>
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
                        <strong>
                          {" "}
                          Article : {styleInfoData[0]?.articlename}{" "}
                        </strong>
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
              </div>
            </div>
          </div>
        )}
      </div>
      {/* -------------------------------------End-------------------------------------- */}
    </>
  );
}

export default SelectionPlanningBoard;
