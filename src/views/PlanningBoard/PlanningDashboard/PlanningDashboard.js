import React, { useState, useEffect, useContext, useMemo } from "react";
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
//import SplitJob from "../PlanningDashboard/SplitJob";

require("../PlanningDashboard/PlanningBoard.css");

// function PlanningDashboard() {
const PlanningDashboard = React.memo(() => {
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
  const [prevEndDate, setPrevEndDate] = useState("");

  const [currStartDate, setCurrStartDate] = useState("");
  const [currEndDate, setCurrEndDate] = useState("");

  const [changePropData, setChangePropData] = useState(null);

  const [prevLineId, setPrevLineId] = useState();
  const [prevJobId, setPrevJobId] = useState();
  const [currLineId, setCurrLineId] = useState();
  const [currJobId, setCurrJobId] = useState();
  const [planQty, setPlanQty] = useState(0);
  const [cuttingQty, setCuttingQty] = useState(0);
  const [issueQty, setIssueQty] = useState(0);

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
  const [showPoManagementModal, setShowPoManagementModal] = useState(false);
  const [showAddPoModal, setShowAddPoModal] = useState(false);
  const [showPoReleaseModal, setShowPoReleaseModal] = useState(false);
  const [showModalProp, setShowModalProp] = useState(false);
  const [showModalPropGraph, setShowModalPropGraph] = useState(false);
  const [showModalPO, setShowModalPO] = useState(false);
  const [propertiesData, setPropertiesData] = useState([]);
  const [productionPOData, setProductionPOData] = useState([]);
  const [poFindingDate, setPoFindingDate] = useState();
  const [styleImageData, setStyleImageData] = useState([]);
  const [showModalStyleImage, setShowModalStyleImage] = useState(false);
  const [showPoChangeHistory, setShowPoChangeHistory] = useState(false);
  const [fromdatePoChange, setFromDatePoChange] = useState();
  const [todatePoChange, setToDatePoChange] = useState();
  const [poChangeHistory, setPoChangeHistory] = useState([]);
  const [poChangeView, setPoChangeView] = useState(0);
  const [selectedOption, setSelectedption] = useState({
    label: "",
    value: "",
  });
  const [optionData, setOptionData] = useState([]);

  const [selectedUnit, setSelectedUnit] = useState({
    label: "",
    value: "",
  });
  const [selectedFloor, setSelectedFloor] = useState({
    label: "",
    value: "",
  });

  const [chartDataList, setChartDatalist] = useState([]);
  const [totalAchive, setTotalAchive] = useState(0);

  const [unitData, setUnitData] = useState();
  const [floorData, setFloorData] = useState();

  const [productionBoardData, setProductionBoardData] = useState([]);
  const [jobData, setJobData] = useState([]);
  const [poMasterValue, setPoMasterValue] = useState("");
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
  const handleCloseModal = (value) => {
    ////debugger;
    if (value === true) {
      setShowModal(false);
    }

    setPoMasterValue("");
    setManPower(48);
    setEffeciency(75);
    setJobDataForSplit([]);
    setPoListDataForSplit([]);
    // setjobNo("");
    // setSMV(0);
    // setPPH(0);
    // setQuantity(0);
    // setYearValue(null);
    // setSelecteYear({ label: "", value: "" });
    // setStyleOption(null);
    // setSelectedStyle({ label: "", value: "" });
    // setSeason(null);
    // setSelectedSeason({ label: "", value: "" });
    // setSelectedBuyer({ label: "", value: "" });
    // setpoOption(null);
    // setSelectedPo({ label: "", value: "" });
    // setOperationValue(null);
    // setColorOption(null);
    // setSelectedColor({ label: "", value: "" });
    // setMcNo(0);
    // setlearningCurve(null);
    // setSelectelearningCurve({ label: "", value: "" });
    // setManPower(48);
    // setPercent(0);
    // setEffeciency(75);
    // setMasterId(0);
    // setPcddate(null);
    //  setSelectedPOList({ label: "", value: "" });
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

  const handleCloseStyleModal = (value) => {
    ////debugger;
    if (value === true) {
      setShowStyleDetailsModal(false);
    }
    setStyleInfoData([]);
    setSizeData([]);
    // setAditionData([]);
  };
  // ---------------New code added by mahedi--------------

  const handleClosePoManagementModal = (value) => {
    ////debugger;
    if (value === true) {
      setShowPoManagementModal(false);
    }
    setPoMasterValue("");
    setManPower(48);
    setEffeciency(75);
    setJobDataForSplit([]);
    setPoListDataForSplit([]);

    // setjobNo("");
    // setSMV(0);
    // setPPH(0);
    // setQuantity(0);
    // setYearValue(null);
    // setSelecteYear({ label: "", value: "" });
    // setStyleOption(null);
    // setSelectedStyle({ label: "", value: "" });
    // setSeason(null);
    // setSelectedSeason({ label: "", value: "" });
    // setSelectedBuyer({ label: "", value: "" });
    // setpoOption(null);
    // setSelectedPo({ label: "", value: "" });
    // setOperationValue(null);
    // setColorOption(null);
    // setSelectedColor({ label: "", value: "" });
    // setMcNo(0);
    // setlearningCurve(null);
    // setSelectelearningCurve({ label: "", value: "" });
    // setManPower(48);
    // setPercent(0);
    // setEffeciency(75);
    // setMasterId(0);
    // setPcddate(null);
    //  setSelectedPOList({ label: "", value: "" });
  };

  const handleCloseAddPoModal = (value) => {
    ////debugger;
    if (value === true) {
      setShowAddPoModal(false);
    }
    setPoMasterValue("");
    setManPower(48);
    setEffeciency(75);
    setJobDataForSplit([]);
    setPoListDataForSplit([]);

    // setJobDataForSplit([]);
    // setPoListDataForSplit([]);
    // setjobNo("");
    // setSMV(0);
    // setPPH(0);
    // setQuantity(0);
    // setYearValue(null);
    // setSelecteYear({ label: "", value: "" });
    // setStyleOption(null);
    // setSelectedStyle({ label: "", value: "" });
    // setSeason(null);
    // setSelectedSeason({ label: "", value: "" });
    // setSelectedBuyer({ label: "", value: "" });
    // setpoOption(null);
    // setSelectedPo({ label: "", value: "" });
    // setOperationValue(null);
    // setColorOption(null);
    // setSelectedColor({ label: "", value: "" });
    // setMcNo(0);
    // setlearningCurve(null);
    // setSelectelearningCurve({ label: "", value: "" });
    // setManPower(48);
    // setPercent(0);
    // setEffeciency(75);
    // setMasterId(0);
    // setPcddate(null);
    //  setSelectedPOList({ label: "", value: "" });
  };

  const handleCloseReleasePoModal = (value) => {
    if (value === true) {
      setShowPoReleaseModal(false);
    }
    setPoMasterValue("");
    setManPower(48);
    setEffeciency(75);
    setJobDataForSplit([]);
    setPoListDataForSplit([]);

    // setJobDataForSplit([]);
    // setPoListDataForSplit([]);
    // setjobNo("");
    // setSMV(0);
    // setPPH(0);
    // setQuantity(0);
    // setYearValue(null);
    // setSelecteYear({ label: "", value: "" });
    // setStyleOption(null);
    // setSelectedStyle({ label: "", value: "" });
    // setSeason(null);
    // setSelectedSeason({ label: "", value: "" });
    // setSelectedBuyer({ label: "", value: "" });
    // setpoOption(null);
    // setSelectedPo({ label: "", value: "" });
    // setOperationValue(null);
    // setColorOption(null);
    // setSelectedColor({ label: "", value: "" });
    // setMcNo(0);
    // setlearningCurve(null);
    // setSelectelearningCurve({ label: "", value: "" });
    // setManPower(48);
    // setPercent(0);
    // setEffeciency(75);
    // setMasterId(0);
    // setPcddate(null);
    //  setSelectedPOList({ label: "", value: "" });
  };

  const handleCloseProp = () => {
    setShowModalProp(false);
    setPropertiesData([]);
    setPoMasterValue({ ...poMasterValue, workinghour: 0 });
    setSelectedption({ label: "All", value: 1 });
    setIsDisabled(true);
  };

  const getStyleImageByJobId = () => {
    //debugger;
    instance
      .post(
        `PlanningDashboard/GetJobStyleImage/${encodeURIComponent(callJobId)}`
      )
      .then((res) => {
        var result = res.data.res;
        // console.log("Style Image Data", result);
        setStyleImageData(JSON.parse(res.data.res));
        setShowModalStyleImage(true);
      });
  };
  const handleClosePropGraph = () => {
    setShowModalPropGraph(false);
    setPropertiesData([]);
    setPoMasterValue({ ...poMasterValue, workinghour: 0 });
    setSelectedption({ label: "All", value: 1 });
    setIsDisabled(true);
  };
  const handelFromDateChange = (e) => {
    setFromDate(e.target.value);
    console.clear();
  };
  const handelToDateChange = (e) => {
    setToDate(e.target.value);
    console.clear();
  };
  const handleClosePO = () => {
    setShowModalPO(false);
    setProductionPOData([]);
  };

  const handleCloseStyleImage = () => {
    setShowModalStyleImage(false);
    setStyleImageData([]);
  };
  const handelPODateChange = (e) => {
    setPoFindingDate(e.target.value);
    console.clear();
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
            //console.log("Item", res);
            // console.log(res);
          }
        });
    } else {
      toast.error("Please Select Date...");
    }
  };
  // ------------------------ Split start -----------------
  const [jobDataForSplit, setJobDataForSplit] = useState([]);
  const [poListDataForSplit, setPoListDataForSplit] = useState([]);
  const [newPoList, setNewPoList] = useState([]);
  const [extractionPoList, setExtractionPoList] = useState([]);
  const [releasePoList, setReleasePoList] = useState([]);
  const [sizeListDataForSplit, setSizeListDataForSplit] = useState([]);
  const [jobNo, setjobNo] = useState("");
  const [jobTitle, setTitle] = useState("");
  const [smv, setSMV] = useState(0);
  const [pph, setPPH] = useState(null);
  const [workingHour, setWorkingHour] = useState(0);
  const [dayBalanceData, setDayBalanceData] = useState(0);

  const [quantity, setQuantity] = useState(null);
  const [quantityAddPo, setQuantityAddPo] = useState(null);
  const [yearValue, setYearValue] = useState(null);
  const [selectedYear, setSelecteYear] = useState({
    label: "",
    value: "",
  });

  const handleImage = (e) => {
    setImageCheck(e.target.checked);
    if (e.target.checked) {
      $(".Image").show();
    } else {
      $(".Image").hide();
    }
  };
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

  const calculatePPH = (man, eff) => {
    var result = Math.ceil(
      (parseInt(man) * (parseInt(eff) / 100) * 60) / parseInt(poMasterValue.SMV)
    );
    setPoMasterValue({ ...poMasterValue, PPH: result });
  };

  const calculatePPHProperties = (man, eff, smv) => {
    var result = Math.ceil(
      (parseInt(man) * (parseInt(eff) / 100) * 60) / parseInt(smv)
    );
    setPoMasterValue({ ...poMasterValue, PPH: result });
  };

  const onChangeTest = (props, newVal) => {
    var qty = 0;
    // qty = quantity + (parseInt(newVal) - parseInt(prev));
    if (
      props.tableData.checked == true &&
      // props.extqty >= parseInt(props.planned) + parseInt(newVal)
      parseInt(props.planned) >= parseInt(newVal)
    ) {
      var prvQty = props.takeQty;

      qty = poMasterValue.quantity + (parseInt(newVal) - parseInt(prvQty));
      setPoMasterValue({ ...poMasterValue, quantity: qty });
    }
  };

  const onChangeExtraction = (props, newVal) => {
    var qty = 0;

    if (
      props.tableData.checked == true &&
      parseInt(props.unplanned) >= parseInt(newVal)
    ) {
      var prvQty = props.qty;

      qty = poMasterValue.quantity + (parseInt(newVal) - parseInt(prvQty));

      // setQuantity(qty);
      setPoMasterValue({ ...poMasterValue, quantityAddPo: qty });
    }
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
      title: "Style",
      field: "Style",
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
      title: "Planned Qty",
      field: "planned",
    },
    {
      title: "Stock Qty",
      field: "StockQty",
    },
    {
      title: "Issue Qty",
      field: "IssueQty",
    },
    {
      title: "Kill + Missing Qty",
      field: "killMissQty",
    },
    {
      title: "Available Qty",
      field: "availableQty",
    },
    {
      title: "Take Qty",
      field: "takeQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.takeQty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              debugger;
              var take = 0;
              take = e.target.value = "" ? 0 : e.target.value;

              if (parseInt(take) > props.availableQty) {
                props.takeQty = parseInt(props.availableQty);
                e.target.value = parseInt(props.availableQty);
                props.takeQty = parseInt(props.availableQty);
                onChangeTest(props, parseInt(props.availableQty));
                toast.error("Take qty can't greater than available qty...");
              } else {
                if (
                  parseInt(take) <=
                  parseInt(props.planned) - parseInt(props.IssueQty)
                ) {
                  onChangeTest(props, parseInt(e.target.value));

                  poListDataForSplit.forEach((element) => {
                    if (element.tableData.id === props.tableData.id) {
                      element.takeQty = parseInt(e.target.value);
                    }
                  });
                  setPoListDataForSplit((data) => [...poListDataForSplit]);
                } else {
                  props.takeQty = parseInt(props.takeQty);
                  onChangeTest(props, parseInt(props.takeQty));
                  setPoListDataForSplit((data) => [...poListDataForSplit]);

                  toast.error(
                    "Unplanned value cannot be more than total quantity"
                  );
                  return;
                }
              }
            }}
          />
        );
      },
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
    {
      title: "Buy Date",
      field: "buydate",
    },
    {
      title: "Proto No",
      field: "protono",
    },

    {
      title: "Set Code",
      field: "setCode",
    },
    {
      title: "Item Number",
      field: "itemNumber",
    },
    {
      title: "Destination Place",
      field: "destinationPlace",
    },
    {
      title: "Delivery Place",
      field: "deliveryPlace",
    },
  ];

  var pocolumnsNew = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Style",
      field: "style",
    },
    {
      title: "PO",
      field: "pono",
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
      title: "Planned Qty",
      field: "planned",
    },

    {
      title: "Unplanned Qty",
      field: "unplanned",
    },

    {
      title: "Take Qty",
      field: "qty",
      render: (props, olddata) => {
        return (
          <input
            readOnly={props.tableData.checked == true}
            type="number"
            style={inputStyle}
            value={props.qty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              debugger;
              var take = 0;
              take = e.target.value = "" ? 0 : e.target.value;

              if (parseInt(take) <= parseInt(props.unplanned)) {
                onChangeExtraction(props, parseInt(e.target.value));

                extractionPoList.forEach((element) => {
                  if (element.tableData.id === props.tableData.id) {
                    element.qty = parseInt(e.target.value);
                  }
                });
                setExtractionPoList((data) => [...extractionPoList]);
              } else {
                props.qty = parseInt(props.qty);
                onChangeExtraction(props, parseInt(props.qty));
                setExtractionPoList((data) => [...extractionPoList]);

                toast.error(
                  "Unplanned value cannot be more than total quantity"
                );
                return;
              }
            }}
          />
        );
      },
    },

    {
      title: "Ship Date",
      field: "shipdate",
    },
    {
      title: "PCD Date",
      field: "pcd",

      // render: (props, olddata) => {
      //   return (
      //     <input
      //       type="date"
      //       style={inputStyle}
      //       name="pcddate"
      //       id="pcddate"
      //       defaultValue={props.pcddate}
      //       onChange={(e) => {
      //         props.pcddate = e.target.value;
      //       }}
      //       ref={register}
      //     />
      //   );
      // },
    },
    {
      title: "Buy Date",
      field: "buydate",
    },
    {
      title: "Proto No",
      field: "protoNo",
    },

    {
      title: "Set Code",
      field: "setCode",
    },
    {
      title: "Item Number",
      field: "itemNumber",
    },
    {
      title: "Destination Place",
      field: "destinationPlace",
    },
    {
      title: "Delivery Place",
      field: "deliveryPlace",
    },
  ];

  var releasePocolumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Style",
      field: "style",
    },
    {
      title: "PO",
      field: "pono",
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
      title: "Planned Qty",
      field: "planned",
    },

    {
      title: "Ship Date",
      field: "shipdate",
    },
    {
      title: "PCD Date",
      field: "pcd",
    },
    {
      title: "Buy Date",
      field: "buydate",
    },
    {
      title: "Proto No",
      field: "protoNo",
    },

    {
      title: "Set Code",
      field: "setCode",
    },
    {
      title: "Item Number",
      field: "itemNumber",
    },
    {
      title: "Destination Place",
      field: "destinationPlace",
    },
    {
      title: "Delivery Place",
      field: "deliveryPlace",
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

  var jobspocolumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      width: 10,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Style",
      field: "Style",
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
      title: "Planned Qty",
      field: "planned",
    },
    // {
    //   title: "Stock Qty",
    //   field: "StockQty",
    // },
    // {
    //   title: "Issue Qty",
    //   field: "IssueQty",
    // },
    // {
    //   title: "Kill + Missing Qty",
    //   field: "killMissQty",
    // },
    // {
    //   title: "Available Qty",
    //   field: "availableQty",
    // },
    // {
    //   title: "Take Qty",
    //   field: "takeQty",
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         defaultValue={props.takeQty}
    //         min="0"
    //         step="1"
    //         max="100"
    //         onChange={(e) => {
    //           debugger;
    //           var take = 0;
    //           take = e.target.value = "" ? 0 : e.target.value;

    //           if (parseInt(take) > props.availableQty) {
    //             props.takeQty = parseInt(props.availableQty);
    //             e.target.value = parseInt(props.availableQty);
    //             props.takeQty = parseInt(props.availableQty);
    //             onChangeTest(props, parseInt(props.availableQty));
    //             toast.error("Take qty can't greater than available qty...");
    //           } else {
    //             if (
    //               parseInt(take) <=
    //               parseInt(props.planned) - parseInt(props.IssueQty)
    //             ) {
    //               onChangeTest(props, parseInt(e.target.value));

    //               poListDataForSplit.forEach((element) => {
    //                 if (element.tableData.id === props.tableData.id) {
    //                   element.takeQty = parseInt(e.target.value);
    //                 }
    //               });
    //               setPoListDataForSplit((data) => [...poListDataForSplit]);
    //             } else {
    //               props.takeQty = parseInt(props.takeQty);
    //               onChangeTest(props, parseInt(props.takeQty));
    //               setPoListDataForSplit((data) => [...poListDataForSplit]);

    //               toast.error(
    //                 "Unplanned value cannot be more than total quantity"
    //               );
    //               return;
    //             }
    //           }
    //         }}
    //       />
    //     );
    //   },
    // },

    {
      title: "Ship Date",
      field: "shipdate",
    },
    // {
    //   title: "PCD Date",
    //   field: "pcddate",

    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="date"
    //         style={inputStyle}
    //         name="pcddate"
    //         id="pcddate"
    //         defaultValue={props.pcddate}
    //         onChange={(e) => {
    //           props.pcddate = e.target.value;
    //         }}
    //         ref={register}
    //       />
    //     );
    //   },
    // },
    {
      title: "Buy Date",
      field: "buydate",
    },
    {
      title: "Proto No",
      field: "protono",
    },

    {
      title: "Set Code",
      field: "setCode",
    },
    {
      title: "Item Number",
      field: "itemNumber",
    },
    {
      title: "Destination Place",
      field: "destinationPlace",
    },
    {
      title: "Delivery Place",
      field: "deliveryPlace",
    },
  ];

  const activeFindButton = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedOperation.value &&
      selectedYear.label &&
      poMasterValue.percent &&
      poMasterValue.PPH &&
      poMasterValue.NoOfMachine
    ) {
      return true;
    } else {
      return false;
    }
  };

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
  function calbill(date) {
    const [day, month, year] = date.split("-");
    const dateObj = { month, day, year };
    //console.log('dateObj:', dateObj);
    return year + "-" + month + "-" + day;
  }

  const handleSelectChange = (row) => {
    var pnt =
      parseInt(poMasterValue.percent) - parseInt(poMasterValue.prepercent);
    var totalQty = 0;
    row.forEach((element) => {
      if (element.tableData.checked == true) {
        // totalQty +=
        //   parseInt(element.planned) +
        //   (parseInt(element.planned) / 100) * parseInt(pnt);

        totalQty +=
          parseInt(element.takeQty) +
          (parseInt(element.takeQty) / 100) * parseInt(pnt);
      }
    });
    setPoMasterValue({ ...poMasterValue, quantity: Math.ceil(totalQty) });
    setSelectedPOList(row);
    //console.log(data);
  };

  const handelchangeaddpo = (row) => {
    debugger;
    var pnt =
      parseInt(poMasterValue.percent) - parseInt(poMasterValue.prepercent);
    var totalQty = 0;
    extractionPoList.forEach((element) => {
      if (element.tableData.checked == true) {
        totalQty +=
          parseInt(element.qty) + (parseInt(element.qty) / 100) * parseInt(pnt);
      }
    });

    var ttl = poMasterValue.quantity + Math.ceil(totalQty);
    setPoMasterValue({ ...poMasterValue, quantityAddPo: ttl });
    setSelectedPOList(row);
  };

  const handelchangeaddporelease = (row) => {
    debugger;
    var pnt =
      parseInt(poMasterValue.percent) - parseInt(poMasterValue.prepercent);
    var totalQty = 0;
    var totalQty2 = 0;
    releasePoList.forEach((element) => {
      if (element.tableData.checked == true) {
        totalQty += parseInt(element.planned);
      }
    });

    extractionPoList?.forEach((element) => {
      if (element.tableData.checked == true) {
        totalQty2 +=
          parseInt(element.qty) + (parseInt(element.qty) / 100) * parseInt(pnt);
      }
    });

    var ttl = poMasterValue.quantity + totalQty2 - Math.ceil(totalQty);
    setPoMasterValue({ ...poMasterValue, quantityAddPo: ttl });
    setSelectedPOList(row);
  };

  // ----------------------  Split by PO ---------------
  const PomasterById = () => {
    //debugger;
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
        // console.log(JSON.parse(result));
        setJobDataForSplit(JSON.parse(res.data.res));
        setShowModal(true);
      });

    poDetails("jd.PONo");
  };

  const PomasterById_For_Po_Management = () => {
    handleCloseModal(false);
    setNewPoList([]);
    instance
      .post(
        `Planning_unit/get_po_list_by_buyer_season_style_for_po_management/${encodeURIComponent(
          callJobId
        )}`
      )
      .then((res) => {
        var result = res.data.res;
        setNewPoList(JSON.parse(res.data.res));
        setShowPoManagementModal(true);
      });

    poDetails("jd.PONo");
    // getNewPoListByJobId(callJobId);
  };

  const extractionPoListToAddPo = () => {
    // handleCloseModal(false);
    setExtractionPoList([]);
    instance
      .post(
        `Planning_unit/get_extraction_po_list/${encodeURIComponent(callJobId)}`
      )
      .then((res) => {
        var result = res.data.res;
        setExtractionPoList(JSON.parse(res.data.res));
        setShowAddPoModal(true);
      });

    poDetails("jd.PONo");
    // getNewPoListByJobId(callJobId);
  };

  const releasePoListToAddPo = () => {
    // handleCloseModal(false);
    setReleasePoList([]);
    instance
      .post(
        `Planning_unit/get_deleted_po_list/${encodeURIComponent(callJobId)}`
      )
      .then((res) => {
        var result = res.data.res;
        setReleasePoList(JSON.parse(res.data.res));
        setShowPoReleaseModal(true);
      });

    poDetails("jd.PONo");
    // getNewPoListByJobId(callJobId);
  };

  const replacePoListToAddPo = () => {
    setExtractionPoList([]);
    instance
      .post(
        `Planning_unit/get_replace_po_list/${encodeURIComponent(callJobId)}`
      )
      .then((res) => {
        var result = res.data.res;
        setExtractionPoList(JSON.parse(res.data.res));
      });
  };

  const handleDelete = () => {
    //debugger;
    setShowPoManagementModal(false);
    // var finaldata = {}

    // var finaldata = {
    //     id: row.id,
    //     isCheck: 0,
    //     ...globalValue
    // };

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button
              className="btn btn-danger"
              onClick={(e) => {
                onClose();
                setShowPoManagementModal(true);
              }}
            >
              No
            </button>{" "}
            <button
              // onClick={()=>setShowPoManagementModal(true)}
              className="btn btn-success"
              onClick={() => {
                setShowPoManagementModal(true);
                selectedPOList.forEach((element) => {
                  instance
                    .post(
                      `Planning_unit/delete_job_Po_by_jobpoid/${element.jobdetailid}/${element.jobId}`
                    )
                    .then((res) => {
                      // var filteredArray = poListDataForSplit.filter(e => e.jobdetailid == element.jobdetailid)
                      var index = poListDataForSplit.indexOf(element);
                      if (index !== -1) {
                        poListDataForSplit.splice(index, 1);
                      }
                      setPoListDataForSplit((data) => [...poListDataForSplit]);
                      // setPoListDataForSplit(poListDataForSplit)
                      //  console.log("idenx" + poListDataForSplit);

                      //   const [poListDataForSplit, setPoListDataForSplit] = useState([]);
                      // if (res) {

                      //     toast.success("SuccessFully Deleted")

                      // }OID1005943802
                    })
                    .catch((error) => console.log(error))
                    .finally();
                });
                // setPoListDataForSplit((data) => [...poListDataForSplit]);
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

  const getNewPoListByJobId = (param) => {
    setNewPoList([]);
    instance
      .post(
        `Planning_unit/get_job_color_details_by_job_id/${encodeURIComponent(
          callJobId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setNewPoList(result);
      });
  };

  const poDetails = async (param) => {
    try {
      setPoMasterValue("");
      setPoListDataForSplit([]);
      const response = await instance.post(
        `Planning_unit/get_job_by_id_order_by/${encodeURIComponent(
          callJobId
        )}/${encodeURIComponent(param)}`
      );
      const result = JSON.parse(response.data.res);
      const firstResult = result[0];
      setPoMasterValue({
        ...firstResult,
        percent: firstResult.AddQtyPctg,
        prepercent: firstResult.AddQtyPctg,
        quantity: firstResult.JobQty,
        quantityAddPo: firstResult.JobQty,
      });
      setPoListDataForSplit(result);
      let plan = 0;
      let stock = 0;
      let issue = 0;
      result.forEach((dt) => {
        plan += dt.planned;
        stock += dt.StockQty;
        issue += dt.IssueQty;
      });
      setPlanQty(plan);
      setCuttingQty(stock);
      setIssueQty(issue);
      loadLearningCurve();
    } catch (error) {
      console.error(error);
    }
  };

  const FindDayTarget = () => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    var data = getValues();
    data.learningCurve = poMasterValue.learningCurveId;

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
        ////debugger;
        var result = JSON.parse(res.data.res);
        propertiesData[0].EndDate = result[result.length - 1].PlanDate;
        propertiesData[0].PlanDetails = result;
        // toast.success(result);
        setPropertiesData((prevMovies) => [...propertiesData]);
        // $( "div.fixTableHead" ).scrollLeft( dragScrollState );
        // $( "div.fixTableHead" ).scrollTop( dragScrollTopState );
        $("div.fixTableHead").scrollLeft(left);
        $("div.fixTableHead").scrollTop(top);
      });
    //console.log(fData)
  };

  const changeProperties = () => {
    var data = getValues();
    if (data.SMV === poMasterValue.SMV.toString()) {
      data.SMV = data.SMV;
      data.Option = "N";
    } else {
      data.SMV = poMasterValue.SMV;
      data.Option = "Y";
    }

    setChangePropData(data);
    setShowModalProp(false);
    confirmAlert({
      data: data,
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

                data.learningCurve = poMasterValue.learningCurveId;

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
                if (data.SMV === "") {
                  toast.error("Please Input SMV");
                  return;
                }
                instance
                  .post(
                    `PlanningDashboard/ChangeProperties/${encodeURIComponent(
                      callPlanId
                    )}/${encodeURIComponent(callJobId)}/${encodeURIComponent(
                      data.Manpower
                    )}/${encodeURIComponent(
                      data.Efficiency
                    )}/${encodeURIComponent(data.PPH)}/${encodeURIComponent(
                      data.workingHour
                    )}/${encodeURIComponent(data.SMV)}/${encodeURIComponent(
                      data.Option
                    )}/${encodeURIComponent(globalValue.userid)}`
                  )
                  .then((res) => {
                    var result = res.data.res;
                    ////debugger;
                    if (result === "Next") {
                      toast.error(
                        "Next Plan Overflowing. Move next Plan Then try again."
                      );
                    } else {
                      if (callPlanId) {
                        productionBoardData.forEach((linedata) => {
                          if (
                            parseInt(linedata.LineId) === parseInt(callLineId)
                          ) {
                            linedata.CalenderList.forEach((calenderData) => {
                              if (
                                parseInt(calenderData.PlanId) ===
                                parseInt(callPlanId)
                              ) {
                                calenderData.Planner = "";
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
                              calenderData.Planner = planner;
                              calenderData.PlanId = PlanId;
                              calenderData.JobId = JobId;
                              calenderData.IsReadyForCutting =
                                IsReadyForCutting;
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
                      setTimeout(function () {
                        $("#Search").trigger("click");
                      }, 500);
                      // $( "div.fixTableHead" ).scrollLeft( dragScrollState );
                      // $( "div.fixTableHead" ).scrollTop( dragScrollTopState );
                      $("div.fixTableHead").scrollLeft(left);
                      $("div.fixTableHead").scrollTop(top);
                      toast.info("Successfully Changed Properties...!!!");

                      GetJobData(selectedUnit.value);
                    }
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

  // const postAllDataPO = () => {
  //   var left = $("div.fixTableHead").scrollLeft();
  //   var top = $("div.fixTableHead").scrollTop();

  //   if (selectedPOList.length > 0) {
  //     var shipdateArray = [];
  //     var pcdArray = [];
  //     selectedPOList.forEach((element) => {
  //       shipdateArray.push(element.shipdate);
  //       pcdArray.push(element.pcddate);
  //     });

  //     const shipDate = shipdateArray.reduce((acc, date) => {
  //       return acc && new Date(acc) < new Date(date) ? acc : date;
  //     }, "");
  //     const pcdDate = pcdArray.reduce((acc, date) => {
  //       return acc && new Date(acc) < new Date(date) ? acc : date;
  //     }, "");

  //     //if (poListDataForSplit.length > 0) {

  //     const masterData = {};
  //     masterData.id = 0;
  //     masterData.refJobId = poMasterValue.jobId;
  //     masterData.jobtitle = poMasterValue.jobtitle + poMasterValue.newtitleNo;
  //     masterData.year = 0;
  //     masterData.buyerid = poMasterValue.BuyerId;
  //     masterData.seasonid = poMasterValue.SeasonId;
  //     masterData.styleid = poMasterValue.StyleId;
  //     masterData.styleName = poMasterValue.style;
  //     masterData.operationid = poMasterValue.OperationId;
  //     masterData.color = poMasterValue.jobColor;
  //     masterData.smv = poMasterValue.SMV;
  //     masterData.jobqty = poMasterValue.quantity;
  //     masterData.addqtypctg = parseInt(poMasterValue.percent);
  //     // masterData.pcd = "01-01-2021";
  //     // masterData.prodenddate = "01-01-2021";

  //     masterData.pcd = pcdDate;
  //     masterData.prodenddate = calbill(shipDate);
  //     masterData.pph = parseInt(poMasterValue.PPH);
  //     masterData.noofmachine = parseInt(poMasterValue.NoOfMachine);
  //     masterData.isplanned = 1;
  //     masterData.active = 1;
  //     masterData.learningCurveID = poMasterValue.learningCurveId;
  //     masterData.effeciency = effeciency;
  //     masterData.manpower = manPower;
  //     masterData.workingHour = workhr;
  //     masterData.capTypeId = poMasterValue.capTypeGroup;
  //     masterData.isapproved = 0;
  //     masterData.splitStatus = 0;
  //     masterData.ischeck = 1;

  //     //console.log("Master Data" + masterData);

  //     const ratioData = {};

  //     const master = { ...masterData, ...globalValue };
  //     var len = data.length - 1;
  //     debugger;
  //     instance
  //       .post("Planning_unit/Pp_Jobs_Insert_Split", JSON.stringify(master))
  //       .then((res) => {
  //         if (res.data.res === "Duplicate found") {
  //           toast.error("Duplicate Found");
  //         } else {
  //           debugger;
  //           setMasterId(parseInt(res.data.res));
  //           // toast.success(`Successfully Saved`)

  //           // if (jobDataForSplit.length > 0) {
  //           if (poListDataForSplit.length > 0) {
  //             productionBoardData.forEach((linedata) => {
  //               if (parseInt(linedata.LineId) === parseInt(callLineId)) {
  //                 linedata.CalenderList.forEach((calenderData) => {
  //                   if (
  //                     parseInt(calenderData.PlanId) === parseInt(callPlanId)
  //                   ) {
  //                     calenderData.Planner = "";
  //                     calenderData.Title = "";
  //                     calenderData.Tooltrip = "";
  //                     calenderData.PlanId = 0;
  //                     calenderData.JobId = 0;
  //                     calenderData.HolidayType = calenderData.Status;
  //                   }
  //                 });
  //               }
  //             });
  //             var fdata = {
  //               p_TR: "N",
  //               p_Line_ID: callLineId,
  //               P_Unit_Id: selectedUnit.value,
  //               p_START_DATE: jobDataForSplit[0].StartDate,
  //               p_Job_Id: callJobId,
  //               P_Plan_Id: callPlanId,
  //               ...globalValue,
  //             };
  //             //console.log(fdata);
  //             instance
  //               .post(
  //                 "PlanningDashboard/CreatePlanSplit",
  //                 JSON.stringify(fdata)
  //               )
  //               .then((res) => {
  //                 if (callPlanId) {
  //                   productionBoardData.forEach((linedata) => {
  //                     if (parseInt(linedata.LineId) === parseInt(callLineId)) {
  //                       linedata.CalenderList.forEach((calenderData) => {
  //                         if (
  //                           parseInt(calenderData.PlanId) ===
  //                           parseInt(callPlanId)
  //                         ) {
  //                           calenderData.Planner = "";
  //                           calenderData.Title = "";
  //                           calenderData.Tooltrip = "";
  //                           calenderData.PlanId = 0;
  //                           calenderData.JobId = 0;
  //                           calenderData.HolidayType = calenderData.Status;
  //                         }
  //                       });
  //                     }
  //                   });
  //                 }
  //                 var result = res.data.res;
  //                 SendDataToHo(result.split("/")[1]);
  //                 // SendDataToHo(result.split("/")[0]);
  //                 var PlanId = result.split("/")[0];
  //                 var JobId = result.split("/")[1];
  //                 var StartDate = result.split("/")[2];
  //                 var EndDate = result.split("/")[3];
  //                 var Duration = result.split("/")[4];
  //                 var LineId = result.split("/")[5];
  //                 var Title = result.split("/")[6];
  //                 var ProdEndDate = result.split("/")[7];
  //                 var ProdPCD = result.split("/")[8];
  //                 var planner = result.split("/")[9];
  //                 var IsReadyForCutting = result.split("/")[10];
  //                 productionBoardData.forEach((linedata) => {
  //                   if (linedata.LineId === parseInt(LineId)) {
  //                     linedata.CalenderList.forEach((calenderData) => {
  //                       if (
  //                         new Date(calenderData.Date) >= new Date(StartDate) &&
  //                         new Date(calenderData.Date) <= new Date(EndDate)
  //                       ) {
  //                         if (calenderData.Date === StartDate) {
  //                           calenderData.Tooltrip = Title;
  //                           calenderData.Planner = planner;
  //                           var startDate = new Date(StartDate);
  //                           var endDate = new Date(EndDate);
  //                           var diffDays =
  //                             parseInt(
  //                               (endDate - startDate) / (1000 * 60 * 60 * 24),
  //                               10
  //                             ) + 1;
  //                           if (diffDays <= 2) {
  //                             calenderData.Title = Title.substr(0, 2) + "..";
  //                           } else if (diffDays <= 5) {
  //                             calenderData.Title = Title.substr(0, 8) + "..";
  //                           } else if (diffDays <= 7) {
  //                             calenderData.Title = Title.substr(0, 10) + "..";
  //                           } else if (diffDays <= 8) {
  //                             calenderData.Title = Title.substr(0, 15) + "..";
  //                           } else {
  //                             calenderData.Title = Title;
  //                           }
  //                         }

  //                         if (calenderData.HolidayType === "Weekend") {
  //                           calenderData.HolidayType = "Weekend";
  //                         } else if (calenderData.HolidayType === "Others") {
  //                           calenderData.HolidayType = "Others";
  //                         } else {
  //                           if (EndDate > ProdEndDate) {
  //                             calenderData.HolidayType = "ShipdateOverFlow";
  //                           } else if (StartDate < ProdPCD) {
  //                             calenderData.HolidayType = "PcddateOverFlow";
  //                           } else {
  //                             calenderData.HolidayType = "Planned";
  //                           }
  //                         }
  //                         calenderData.IsReadyForCutting = IsReadyForCutting;
  //                         calenderData.PlanId = PlanId;
  //                         calenderData.JobId = JobId;
  //                         if (calenderData.Date === StartDate) {
  //                           calenderData.PlanStatus = "StartDate";
  //                         } else if (calenderData.Date === EndDate) {
  //                           calenderData.PlanStatus = "EndDate";
  //                         } else {
  //                           calenderData.PlanStatus = "Others";
  //                         }
  //                       }
  //                     });
  //                   }
  //                 });

  //                 setProductionBoardData([]);
  //                 setProductionBoardData((prevMovies) => [
  //                   ...productionBoardData,
  //                 ]);
  //                 // $( "div.fixTableHead" ).scrollLeft( dragScrollState );
  //                 // $( "div.fixTableHead" ).scrollTop( dragScrollTopState );
  //                 $("div.fixTableHead").scrollLeft(left);
  //                 $("div.fixTableHead").scrollTop(top);
  //                 toast.info("Successfully Job Splitted and Planned");

  //                 GetJobData(selectedUnit.value);
  //               })
  //               .catch((error) => console.log(error));

  //             poListDataForSplit.forEach((data) => {
  //               if (data.tableData.checked) {
  //                 //debugger;
  //                 instance
  //                   .post(
  //                     "Planning_unit/Pp_Jobs_PO_Insert",
  //                     JSON.stringify({
  //                       id: data.jobdetailid,
  //                       // id: 0,
  //                       jobid: parseInt(res.data.res),
  //                       styleId: data.JdStyleId,
  //                       pono: data.po,
  //                       color: data.color,
  //                       sizeId: data.sizeId,
  //                       sizeName: data.sizeName,
  //                       // qty: data.planned,
  //                       qty: data.takeQty,
  //                       pcd: data.pcddate,
  //                       shipdate: data.shipdate,
  //                       buydate: data.buydate,
  //                       protoNo: data.protono,
  //                       setCode: data.setCode,
  //                       itemNumber: data.itemNumber ? data.itemNumber : "",
  //                       orderId: data.orderId,
  //                       destinationPlace: data.destinationPlace,
  //                       deliveryPlace: data.deliveryPlace,
  //                       active: 1,
  //                       userid: globalValue.userid,
  //                       adloginid: globalValue.adloginid,
  //                     })
  //                   )
  //                   .then((res) => {});
  //               }
  //             });

  //             // Notification
  //             //debugger;
  //             const notificationData = {};

  //             notificationData.id = 0;
  //             notificationData.previousJobId = callJobId ? callJobId : null;
  //             notificationData.lineId = callLineId ? callLineId : null;
  //             notificationData.lineName = callLineName ? callLineName : null;
  //             // notificationData.newJobTitle = poListDataForSplit[0]?.jobtitle + poListDataForSplit[0]?.newtitleNo;
  //             notificationData.newJobTitle =
  //               poMasterValue.jobtitle + poMasterValue.newtitleNo
  //                 ? poMasterValue.jobtitle + poMasterValue.newtitleNo
  //                 : null;
  //             // notificationData.newJobTitle = jobNo ? `${jobNo}` : null;
  //             notificationData.previousJobQty = `${parseInt(
  //               poListDataForSplit[0]?.JobQty
  //             )}`;
  //             notificationData.newSplitJobQty = `${
  //               poMasterValue.quantity ? parseInt(poMasterValue.quantity) : null
  //             } `;

  //             notificationData.availableJobQty = `New Job Quantity is ${
  //               poListDataForSplit[0]?.JobQty - poMasterValue.quantity
  //             } and Job Title is ${
  //               poMasterValue.jobtitle + poMasterValue.newtitleNo
  //             }`;

  //             notificationData.notificationTypeId = 3;
  //             debugger;
  //             const notification = { ...notificationData, ...globalValue };
  //             instance
  //               .post(
  //                 "Planning_unit/Pp_Notification_Insert",
  //                 JSON.stringify(notification)
  //               )
  //               .then((res) => {
  //                 // toast.success("Notification saved");
  //               });

  //             handleCloseModal(true);
  //           } else {
  //             toast.error(`Details data not found`);
  //           }
  //         }
  //       });
  //   } else {
  //     toast.error("Please select a Color");
  //   }
  // };

  //   const postExtractionPoToAdd =()=>{

  //     var fdata = {
  //       detailData : selectedPOList,
  //       jobid: parseInt(callJobId),
  //       totalqty: parseInt(quantityAddPo),
  //       ...globalValue,
  //     };
  // if(callJobId && selectedPOList.length>0){
  //   instance
  //   .post("Planning_unit/Pp_Jobs_PO_Bulk_Insert_ExtractionPo", JSON.stringify(fdata))
  //   .then((res) => {
  //       var result = res.data.res
  //       if(result == 'Successfully Saved'){
  //         toast.success(result)
  //         handleCloseAddPoModal(true);

  //       }else{
  //         toast.error('Cannot Save Data');
  //       }
  //     })
  // }

  //   }


 const postAllDataPO = () => {
  debugger
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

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


var DetailArray = [];


      
              poListDataForSplit.forEach((data) => {
                if (data.tableData.checked && parseInt(data.takeQty)>0) {
          
                   DetailArray.push({
                        id: data.jobdetailid,
                        jobid: 0,
                        styleId: data.JdStyleId,
                        style: data.Style,
                        pono: data.po,
                        color: data.color,
                        sizeId: data.sizeId,
                        sizeName: data.sizeName,
                        qty: data.takeQty,
                        pcd: data.pcddate,
                        shipdate: data.shipdate,
                        buydate: data.buydate,
                        protoNo: data.protono,
                        setCode: data.setCode,
                        itemNumber: data.itemNumber ? data.itemNumber : "",
                        orderId: data.orderId,
                        destinationPlace: data.destinationPlace,
                        deliveryPlace: data.deliveryPlace,
                        active: 1,
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                }
              });



      //if (poListDataForSplit.length > 0) {

      const masterData = {};
      masterData.id = 0;
      masterData.refJobId = poMasterValue.jobId;
      masterData.jobtitle = poMasterValue.jobtitle + poMasterValue.newtitleNo;
      masterData.year = 0;
      masterData.buyerid = poMasterValue.BuyerId;
      masterData.seasonid = poMasterValue.SeasonId;
      masterData.styleid = poMasterValue.StyleId;
      masterData.styleName = poMasterValue.style;
      masterData.operationid = poMasterValue.OperationId;
      masterData.color = poMasterValue.jobColor;
      masterData.smv = poMasterValue.SMV;
      masterData.jobqty = poMasterValue.quantity;
      masterData.addqtypctg = parseInt(poMasterValue.percent);
      masterData.pcd = pcdDate;
      masterData.prodenddate = calbill(shipDate);
      masterData.pph = parseInt(poMasterValue.PPH);
      masterData.noofmachine = parseInt(poMasterValue.NoOfMachine);
      masterData.isplanned = 1;
      masterData.active = 1;
      masterData.learningCurveID = poMasterValue.learningCurveId;
      masterData.effeciency = effeciency;
      masterData.manpower = manPower;
      masterData.workingHour = workhr;
      masterData.capTypeId = poMasterValue.capTypeGroup;
      masterData.isapproved = 0;
      masterData.splitStatus = 0;
      masterData.ischeck = 1;
      masterData.detailData = DetailArray;
      const ratioData = {};

      const master = { ...masterData, ...globalValue };
      var len = data.length - 1;
      debugger;
      instance
        .post("Planning_unit/Pp_Jobs_PO_Split_Bulk_Insert", JSON.stringify(master))
        .then((res) => {
          if (res.data.res === "Duplicate found") {
            toast.error("Duplicate Found");
          } else {
            debugger;
            setMasterId(parseInt(res.data.res));
            
            if (poListDataForSplit.length > 0 && parseInt(res.data.res) > 0 )
               {
              
              productionBoardData.forEach((linedata) => {
                if (parseInt(linedata.LineId) === parseInt(callLineId)) {
                  linedata.CalenderList.forEach((calenderData) => {
                    if (
                      parseInt(calenderData.PlanId) === parseInt(callPlanId)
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
              var fdata = {
                p_TR: "N",
                p_Line_ID: callLineId,
                P_Unit_Id: selectedUnit.value,
                p_START_DATE: jobDataForSplit[0].StartDate,
                p_Job_Id: callJobId,
                P_Plan_Id: callPlanId,
                ...globalValue,
              };
              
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
                  var result = res.data.res;
                  SendDataToHo(result.split("/")[1]);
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
                  setProductionBoardData((prevMovies) => [
                    ...productionBoardData,
                  ]);
                
                  $("div.fixTableHead").scrollLeft(left);
                  $("div.fixTableHead").scrollTop(top);
                  toast.info("Successfully Job Splitted and Planned");

                  GetJobData(selectedUnit.value);
                })
                .catch((error) => console.log(error));

                 const notificationData = {};

              notificationData.id = 0;
              notificationData.previousJobId = callJobId ? callJobId : null;
              notificationData.lineId = callLineId ? callLineId : null;
              notificationData.lineName = callLineName ? callLineName : null;
              notificationData.newJobTitle =
                poMasterValue.jobtitle + poMasterValue.newtitleNo
                  ? poMasterValue.jobtitle + poMasterValue.newtitleNo
                  : null;
              notificationData.previousJobQty = `${parseInt(
                poListDataForSplit[0]?.JobQty
              )}`;
              notificationData.newSplitJobQty = `${
                poMasterValue.quantity ? parseInt(poMasterValue.quantity) : null
              } `;

              notificationData.availableJobQty = `New Job Quantity is ${
                poListDataForSplit[0]?.JobQty - poMasterValue.quantity
              } and Job Title is ${
                poMasterValue.jobtitle + poMasterValue.newtitleNo
              }`;

              notificationData.notificationTypeId = 3;
              debugger;
              const notification = { ...notificationData, ...globalValue };
              instance
                .post(
                  "Planning_unit/Pp_Notification_Insert",
                  JSON.stringify(notification)
                )
                .then((res) => {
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


  const postExtractionPoToAdd = () => {
    debugger;
    var rdata = [];
    var repdata = [];
    var fpdata = [];
    releasePoList.forEach((element) => {
      if (element.tableData.checked == true) {
        rdata.push(element);
      }
    });

    extractionPoList.forEach((element) => {
      if (element.tableData.checked == true) {
        repdata.push(element);
      }
    });

    fpdata = [...rdata, ...repdata];
    handleCloseAddPoModal(true);
    handleCloseReleasePoModal(true);
    var data = getValues();
    if (data.SMV === poMasterValue.SMV.toString()) {
      data.SMV = data.SMV;
      data.Option = "N";
    } else {
      data.SMV = poMasterValue.SMV;
      data.Option = "Y";
    }

    setChangePropData(data);

    // setShowModalProp(false);
    confirmAlert({
      data: data,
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
                // setShowModalProp(true);
              }}
            >
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                var left = $("div.fixTableHead").scrollLeft();
                var top = $("div.fixTableHead").scrollTop();

                data.learningCurve = poMasterValue.learningCurveId;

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
                if (data.SMV === "") {
                  toast.error("Please Input SMV");
                  return;
                }
                var fdata = {
                  // detailData : selectedPOList,
                  detailData: fpdata,
                  jobid: parseInt(callJobId),
                  totalqty: parseInt(poMasterValue.quantityAddPo),
                  ...globalValue,
                };

                if (callJobId && selectedPOList.length > 0) {
                  instance
                    .post(
                      "Planning_unit/Pp_Jobs_PO_Bulk_Insert_ExtractionPo",
                      JSON.stringify(fdata)
                    )
                    .then((res) => {
                      var result = res.data.res;
                      if (result) {
                        instance
                          .post(
                            `PlanningDashboard/ChangeProperties/${encodeURIComponent(
                              callPlanId
                            )}/${encodeURIComponent(
                              callJobId
                            )}/${encodeURIComponent(
                              data.manPower
                            )}/${encodeURIComponent(
                              data.effeciency
                            )}/${encodeURIComponent(
                              data.pph
                            )}/${encodeURIComponent(
                              data.workhr
                            )}/${encodeURIComponent(
                              data.SMV
                            )}/${encodeURIComponent(
                              data.Option
                            )}/${encodeURIComponent(globalValue.userid)}`
                          )
                          .then((res) => {
                            var result = res.data.res;
                            ////debugger;
                            if (result === "Next") {
                              toast.error(
                                "Next Plan Overflowing. Move next Plan Then try again."
                              );
                            } else {
                              if (callPlanId) {
                                productionBoardData.forEach((linedata) => {
                                  if (
                                    parseInt(linedata.LineId) ===
                                    parseInt(callLineId)
                                  ) {
                                    linedata.CalenderList.forEach(
                                      (calenderData) => {
                                        if (
                                          parseInt(calenderData.PlanId) ===
                                          parseInt(callPlanId)
                                        ) {
                                          calenderData.Planner = "";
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
                                  linedata.CalenderList.forEach(
                                    (calenderData) => {
                                      if (
                                        new Date(calenderData.Date) >=
                                          new Date(StartDate) &&
                                        new Date(calenderData.Date) <=
                                          new Date(EndDate)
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

                                        if (
                                          calenderData.HolidayType === "Weekend"
                                        ) {
                                          calenderData.HolidayType = "Weekend";
                                        } else if (
                                          calenderData.HolidayType === "Others"
                                        ) {
                                          calenderData.HolidayType = "Others";
                                        } else {
                                          if (EndDate > ProdEndDate) {
                                            calenderData.HolidayType =
                                              "ShipdateOverFlow";
                                          } else if (StartDate < ProdPCD) {
                                            calenderData.HolidayType =
                                              "PcddateOverFlow";
                                          } else {
                                            calenderData.HolidayType =
                                              "Planned";
                                          }
                                        }
                                        calenderData.Planner = planner;
                                        calenderData.PlanId = PlanId;
                                        calenderData.JobId = JobId;
                                        calenderData.IsReadyForCutting =
                                          IsReadyForCutting;
                                        if (calenderData.Date === StartDate) {
                                          calenderData.PlanStatus = "StartDate";
                                        } else if (
                                          calenderData.Date === EndDate
                                        ) {
                                          calenderData.PlanStatus = "EndDate";
                                        } else {
                                          calenderData.PlanStatus = "Others";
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
                              setTimeout(function () {
                                $("#Search").trigger("click");
                              }, 500);
                              // $( "div.fixTableHead" ).scrollLeft( dragScrollState );
                              // $( "div.fixTableHead" ).scrollTop( dragScrollTopState );
                              $("div.fixTableHead").scrollLeft(left);
                              $("div.fixTableHead").scrollTop(top);
                              toast.info(
                                "Successfully Changed Properties...!!!"
                              );

                              GetJobData(selectedUnit.value);
                            }
                            setShowModalProp(false);
                          });
                        onClose();
                      } else {
                        toast.error("Cannot Save Data");
                      }
                    });
                }
              }}
            >
              Yes, Re-Arrange it!
            </button>
          </div>
        );
      },
    });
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
    setPoMasterValue({ ...poMasterValue, SMV: 0 });
    return instance
      .post(
        `Planning_unit/style_smv_by_operation/${encodeURIComponent(
          style
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setPoMasterValue({ ...poMasterValue, SMV: res.data.res[0].smv });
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
  const [planner, setPlanner] = useState("");
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const inputStyle = {
    width: "100%",
    height: "37px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
  const inputStyleWhite = {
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
    calbills();
    getOptionData();
    setImageCheck(true);
    setPlanner(globalValue.userid);
    //console.log(globalValue.userid);
    setTimeout(function () {
      $("#Search").trigger("click");
    }, 500);
  }, []);

  const loadChangeHistory = () => {
    debugger;
    return instance
      .post(
        `PlanningDashboard/get_po_changes_history/${encodeURIComponent(
          fromdatePoChange
        )}/${encodeURIComponent(todatePoChange)}/${encodeURIComponent(
          selectedUnit.value
        )}/${1}`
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
    return instance
      .post(
        `PlanningDashboard/GetUnitName/${encodeURIComponent(
          globalValue.userid
        )}`
      )
      .then((res) => {
        debugger;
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
  const [callPlannerId, setCallPlannerId] = useState(null);
  const [callLineName, setCallLineName] = useState(null);

  const closeContextMenu = (e) => {
    $("#contextmenu").hide();
  };

  const singleClick = (JobId, PlanId, LineId, Planner, LineName) => {
    ////debugger;
    // setdDagScrollState($("div.fixTableHead").scrollLeft())
    // setdDagScrollTopState($("div.fixTableHead").scrollTop())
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
        ////debugger;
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
          ////debugger;
          if (parseInt(element.LineId) === parseInt(LineId)) {
            element.DueProd =
              result[0].PlanDetails[result[0].PlanDetails.length - 1].TotalBal;
          }
        });
        setProductionBoardData([]);
        setProductionBoardData((prevMovies) => [...productionBoardData]);
        // $( "div.fixTableHead" ).scrollLeft( dragScrollState );
        // $( "div.fixTableHead" ).scrollTop( dragScrollTopState );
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
    //debugger;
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

  // const handleClicks = (e, JobId, PlanId, LineId,planners) => {
  const handleClicks = (e, JobId, PlanId, LineId, planners, LineName) => {
    ////debugger;
    // setCallPlannerId(planners)
    // setdDagScrollState($("div.fixTableHead").scrollLeft())
    // setdDagScrollTopState($("div.fixTableHead").scrollTop())
    // var left= $("div.fixTableHead").scrollLeft();
    // var top= $("div.fixTableHead").scrollTop();

    setCallPlannerId(planners);
    var ClickCount = clickCount + 1;
    setClickCount(ClickCount);
    if (ClickCount === 1) {
      setSingleClickTimer(
        setTimeout(
          function () {
            setClickCount(0);
            // singleClick(JobId, PlanId,LineId,planners);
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

  const deletePlan = () => {
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    // console.log(CalLineId);

    $("#contextmenu").hide();
    var status = "delete";
    instance
      .post(
        `PlanningDashboard/GetSewingAndCuttingStatus/${encodeURIComponent(
          callJobId
        )}/${encodeURIComponent(callLineId)}/${encodeURIComponent(status)}`
      )
      .then((res) => {
        debugger;
        var resultsewing = JSON.parse(res.data.res);
        if (resultsewing[0].res === "GO") {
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
                        // instance
                        // .post(`PlanningDashboard/get_job_return_po_list_by_planid_for_ho/${callPlanId}`)
                        // .then((res) => {
                        //   var result = JSON.parse(res.data.res);

                        instance
                          .post(
                            "PlanningDashboard/CreatePlan",
                            JSON.stringify(fdata)
                          )
                          .then((res) => {
                            debugger;
                            //var s = res.data.res;
                            // productionBoardFind()

                            var result = res.data.res;
                            SendDataToHo(result.split("/")[1]);

                            var PlanId = result.split("/")[0];
                            var JobId = result.split("/")[1];
                            var StartDate = result.split("/")[2];
                            var EndDate = result.split("/")[3];
                            var Duration = result.split("/")[4];
                            var LineId = result.split("/")[5];
                            var Title = result.split("/")[6];

                            if (result) {
                              productionBoardData.forEach((linedata) => {
                                if (
                                  parseInt(linedata.LineId) === parseInt(LineId)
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
                            setPlandata([]);
                            setData([]);
                            setPodata([]);
                            GetJobData(selectedUnit.value);

                            //debugger;
                            const returnJobNotification = {};

                            returnJobNotification.id = 0;
                            returnJobNotification.notificationTypeId = 6;
                            returnJobNotification.previousStartDate = StartDate
                              ? StartDate
                              : "";
                            // jobChangeNotification.previousEndDate = prevEndDate
                            //   ? prevEndDate
                            //   : "";
                            returnJobNotification.previousLineId = parseInt(
                              LineId ? LineId : 0
                            );
                            returnJobNotification.previousJobId = parseInt(
                              JobId ? JobId : 0
                            );

                            returnJobNotification.currentStartDate =
                              result.split("/")[2];

                            // jobChangeNotification.currentEndDate =
                            //   result.split("/")[3];

                            returnJobNotification.currentLineId =
                              result.split("/")[5];

                            returnJobNotification.currentJobId =
                              result.split("/")[1];
                            returnJobNotification.currentEndDate =
                              result.split("/")[3];

                            const returnNotification = {
                              ...returnJobNotification,
                              ...globalValue,
                            };

                            instance
                              .post(
                                `PlanningDashboard/PP_Job_Change_Notification_Insert`,
                                JSON.stringify(returnNotification)
                              )
                              .then((res) => {
                                SendDataByEmail(
                                  result.split("/")[1],
                                  "Plan Returned"
                                );
                              });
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
        } else {
          toast.error(resultsewing[0].res);
        }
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
            `PlanningDashboard/GetProductionDashboard/${encodeURIComponent(
              selectedUnit.value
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
  const [dragPlanner, setDragPlanner] = useState();
  const [durationEndDate, setDurationEndDate] = useState("");

  function drag(ev) {
    // $(".snapchat").hide();
    $(".Image").hide();
    //debugger;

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

  const handleMaterialStatus = () => {
    debugger;
    const win = window.open(
      "/#/planning/material-status/" + callJobId,
      "_blank"
    );
    win.focus();
  };

  const handleProperties = () => {
    loadLearningCurve();
    return instance
      .post(`PlanningDashboard/GetProperties/${encodeURIComponent(callPlanId)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setEffeciency(result[0].Effeciency);
        setManPower(result[0].Manpower);
        setPoMasterValue({
          ...poMasterValue,
          SMV: result[0].SMV,
          PPH: result[0].PPH,
          workinghour: result[0].WorkingHour,
          learningCurveId:
            result[0].LearningCurveID == undefined
              ? 0
              : result[0].LearningCurveID,
          learningCurve: result[0].Title == undefined ? 0 : result[0].Title,
        });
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
        setPoMasterValue({
          ...poMasterValue,
          SMV: result[0].SMV,
          PPH: result[0].PPH,
          workinghour: result[0].WorkingHour,
          learningCurveId:
            result[0].LearningCurveID == undefined
              ? 0
              : result[0].LearningCurveID,
          learningCurve: result[0].Title == undefined ? 0 : result[0].Title,
        });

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

  // const getJobChangeStatus = (jobId) => {
  //   var color = JobTitle.split("/");
  //   if (color.length > 1) {
  //     return "Red";
  //   }
  //   return "Black";
  // };

  // const getJobChangeStatus = (jobId) => {

  //   instance
  //     .post(`PlanningDashboard/GetSewingAndCuttingStatus/${jobId}`)
  //     .then((res) => {
  //       //debugger
  //       var result = JSON.parse(res.data.res)
  //       return result[0].res;

  //     });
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

  const SendDataToHo = (jobid) => {
    debugger;
    if (jobid) {
      return instance
        .post(`PlanningDashboard/get_planned_po_list_by_planid_for_ho/${jobid}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          console.log(result);
          // if(result){
          //   instance
          //   .post("http://192.168.2.246:90/api/merchandising/FactoryPOPlan/PostPoPlanData", JSON.stringify(result))
          //   .then((res) => {
          //       console.log(res.data.res);
          //        console.log("data sent successfull")
          //   })
          // }
        });
    }
  };

  const SendDataByEmail = (jobid, status) => {
    debugger;

    // instance
    //   .post(`PlanningDashboard/get_job_details_for_email/${jobid}`)
    //   .then((res) => {
    //     var dt = res.data.res;
    //     var result = JSON.parse(res.data.res);
    //     var Data = result[0].NewJobDetails;
    //     var newData = JSON.stringify(result[0].NewJobDetails, null, 2);
    //     var oldData = JSON.stringify(result[0].OldJobDetails, null, 2);

    //     if (result) {
    //       const returnJobNotification = {};
    //       returnJobNotification.ToEmail = Data[0]?.ToEmail ==''|| Data[0]?.ToEmail == undefined?'':Data[0]?.ToEmail;
    //       returnJobNotification.JobTitle = Data[0].JobTitle;
    //       returnJobNotification.Company = Data[0].Company;
    //       returnJobNotification.LineName = Data[0].LineName;
    //       returnJobNotification.StartDate = Data[0].StartDate;
    //       returnJobNotification.EndDate = Data[0].EndDate;
    //       returnJobNotification.OrderQty = Data[0].OrderQty;
    //       returnJobNotification.PlanQty = Data[0].PlanQty;
    //       returnJobNotification.Status = status;
    //       returnJobNotification.Data = newData;
    //       returnJobNotification.OldData = oldData;
    //       const returnNotification = {
    //         ...returnJobNotification,

    //       };

    //       instance
    //         .post(`Email/SendEmail`, JSON.stringify(returnNotification))
    //         .then((res) => {});
    //     }
    //   });
  };

  // const SendDeletedDataToHo = async (planid)  => {
  //   debugger
  //   if(planid){
  //     await instance
  //     .post(`PlanningDashboard/get_job_return_po_list_by_planid_for_ho/${planid}`)
  //     .then((res) => {
  //       var result = JSON.parse(res.data.res);
  //       console.log(result)
  //       if(result){
  //            instance
  //         .post("http://192.168.2.246:90/api/merchandising/FactoryPOPlan/PostPoPlanData", JSON.stringify(result))
  //         .then((res) => {
  //             console.log(res.data.res);
  //              console.log("data sent successfull")
  //         })
  //      return result
  //       }

  //     });
  //   }

  // };

  function drop(ev) {
    debugger;
    var left = $("div.fixTableHead").scrollLeft();
    var top = $("div.fixTableHead").scrollTop();

    //debugger;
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

        setCurrStartDate(PlanDate);
        setCurrLineId(lineId);
        setCurrJobId(JobId);
        var status = "Plan";
        instance
          .post(
            `PlanningDashboard/GetSewingAndCuttingStatus/${encodeURIComponent(
              JobId
            )}/${encodeURIComponent(lineId)}/${encodeURIComponent(status)}`
          )
          .then((res) => {
            //debugger
            var result = JSON.parse(res.data.res);
            var resultSewing = result[0].res;
            if (resultSewing === "GO") {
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
                        // //debugger;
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
                            isplanned = true;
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
                        .post(
                          "PlanningDashboard/CreatePlan",
                          JSON.stringify(fdata)
                        )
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
                              debugger;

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
                            SendDataToHo(result.split("/")[1]);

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
                                linedata.CalenderList.forEach(
                                  (calenderData) => {
                                    if (
                                      new Date(calenderData.Date) >=
                                        new Date(StartDate) &&
                                      new Date(calenderData.Date) <=
                                        new Date(EndDate)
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

                                      if (
                                        calenderData.HolidayType === "Weekend"
                                      ) {
                                        calenderData.HolidayType = "Weekend";
                                      } else if (
                                        calenderData.HolidayType === "Others"
                                      ) {
                                        calenderData.HolidayType = "Others";
                                      } else {
                                        if (EndDate > ProdEndDate) {
                                          calenderData.HolidayType =
                                            "ShipdateOverFlow";
                                        } else if (StartDate < ProdPCD) {
                                          calenderData.HolidayType =
                                            "PcddateOverFlow";
                                        } else {
                                          calenderData.HolidayType = "Planned";
                                        }
                                      }
                                      calenderData.IsReadyForCutting =
                                        IsReadyForCutting;

                                      calenderData.PlanId = PlanId;
                                      calenderData.JobId = JobId;
                                      if (calenderData.Date === StartDate) {
                                        calenderData.PlanStatus = "StartDate";
                                      } else if (
                                        calenderData.Date === EndDate
                                      ) {
                                        calenderData.PlanStatus = "EndDate";
                                      } else {
                                        calenderData.PlanStatus = "Others";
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
                            if (imageCheck) {
                              $(".Image").show();
                            } else {
                              $(".Image").hide();
                            }
                            // $( "div.fixTableHead" ).scrollLeft( dragScrollState );
                            // $( "div.fixTableHead" ).scrollTop( dragScrollTopState );

                            // let $box = $('.fixTableHead');
                            // $box.animate({
                            //   left: ev.pageX
                            // })
                            toast.info("Successfully Planned");
                            GetJobData(selectedUnit.value);
                            //debugger;
                            const jobChangeNotification = {};

                            jobChangeNotification.id = 0;
                            jobChangeNotification.notificationTypeId = 1;
                            jobChangeNotification.previousStartDate =
                              prevStartDate ? prevStartDate : "";
                            // jobChangeNotification.previousEndDate = prevEndDate
                            //   ? prevEndDate
                            //   : "";
                            jobChangeNotification.previousLineId = parseInt(
                              prevLineId ? prevLineId : 0
                            );
                            jobChangeNotification.previousJobId = parseInt(
                              prevJobId ? prevJobId : 0
                            );

                            jobChangeNotification.currentStartDate =
                              result.split("/")[2];

                            // jobChangeNotification.currentEndDate =
                            //   result.split("/")[3];

                            jobChangeNotification.currentLineId =
                              result.split("/")[5];

                            jobChangeNotification.currentJobId =
                              result.split("/")[1];
                            jobChangeNotification.currentEndDate =
                              result.split("/")[3];

                            const changeNotification = {
                              ...jobChangeNotification,
                              ...globalValue,
                            };

                            instance
                              .post(
                                `PlanningDashboard/PP_Job_Change_Notification_Insert`,
                                JSON.stringify(changeNotification)
                              )
                              .then((res) => {
                                SendDataByEmail(
                                  result.split("/")[1],
                                  "New Plan Created"
                                );
                              });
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
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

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
                        // readOnly
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-3 text-right">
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
                  <ul className="list-inline mb-0 pull-right">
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
                        // style={{backgroundColor:"#73cbdf"}}
                        // onClick={(e) => {
                        //   setPoChangeHistory([]);
                        //   setShowPoChangeHistory(true);
                        //   setFromDatePoChange(fromdate);
                        //   setToDatePoChange(todate);
                        // }}

                        onClick={() => handleViewAanotherPage()}
                      >
                        <i className="fa fa-plus"></i>
                        Visual Board
                      </button>
                    </li>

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
                              onClick={() => {
                                {
                                  debugger;
                                  element.DueProd !== 0 &&
                                    setShowModalProp(false);
                                  // setShowModalPropGraph(true);
                                  if (
                                    parseInt(callPlannerId) ===
                                    parseInt(globalValue.userid)
                                  ) {
                                    handleProperties();
                                    setShowModalProp(true);
                                    $("#contextmenu").hide();
                                  }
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
                                      "FakePO" ||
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
                                              // console.log(
                                              //   "Style Image Data",
                                              //   result,
                                              //   elem.JobId
                                              // );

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
                                            elem.Planner,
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
              <Button
                variant="primary"
                className="loadJob"
                onClick={() => GetJobData(selectedUnit.value)}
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
                        PCD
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
                        Delivery Date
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
                            key={job.Id + "/+" + job.JobTitle + "/+" + index}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "12px",
                              fontWeight: "700",
                              color: getJobColor(job.JobTitle),
                            }}
                          >
                            <span
                              draggable="true"
                              onDragStart={drag}
                              id={job.Id}
                            >
                              <span onClick={() => handleJobDetails(job.Id)}>
                                {job.JobTitle}
                              </span>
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
                            {job.StyleName}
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
                            {job.JobQty}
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
                            {job.PCD}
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
                            {job.ProdEndDate}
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
                            Job : {data[0].jobtitle}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Buyer : {data[0].buyer}
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            {/* PCD : {data[0].pcd} */}
                            Extra % : {data[0].AddQtyPctg}
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            {/* End Date : {data[0].ProdEndDate} */}
                            Eff : {data[0].Effeciency}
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
                            Style : {data[0].Style}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            SMV : {data[0].SMV}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            PPH : {data[0].PPH}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            Qty : {data[0].JobQty}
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
                            L-Curve : {data[0].learningCurve}
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "left",
                              fontSize: "13px",
                            }}
                          >
                            MP : {data[0].Manpower}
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
                            Operation : {data[0].OperationId}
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
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            PO
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Color
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Size
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            PO.Qty
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            PCD
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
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
                                  fontSize: "12px",
                                  fontWeight: "700",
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
                                  fontSize: "12px",
                                  fontWeight: "700",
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
                                  fontSize: "12px",
                                  fontWeight: "700",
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
                                  fontSize: "12px",
                                  fontWeight: "700",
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
                                  fontSize: "12px",
                                  fontWeight: "700",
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
                            <tr>
                              <th
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "left",
                                  fontSize: "13px",
                                  border: "0px",
                                  borderRight: "2px solid white",
                                }}
                              >
                                Eff : {plandata[0].Effeciency}
                              </th>
                              <th
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "left",
                                  fontSize: "13px",
                                  border: "0px",
                                }}
                              >
                                Line Name: {callLineName}
                              </th>
                            </tr>
                            {/* Eff : {plandata[0].Effeciency} */}
                            {/* Line Name: {callLineName} */}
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
              <br />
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
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            PO
                          </th>

                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Color
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Size
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            PO.Qty
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Buy Date
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            PCD
                          </th>
                          <th
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              fontSize: "13px",
                              fontWeight: "700",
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
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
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
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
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
                                  fontSize: "12px",
                                  fontWeight: "700",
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
                                  "4000626161"
                                }
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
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
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  fontSize: "12px",
                                  fontWeight: "700",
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
                                  fontSize: "12px",
                                  fontWeight: "700",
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
          </div>
          {[parseInt(callPlannerId), 1, 7918].includes(
            parseInt(globalValue.userid)
          ) ? (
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
                    handleMaterialStatus();
                    $("#contextmenu").hide();
                  }}
                >
                  {" "}
                  <i
                    className="fas fa-truck-loading"
                    aria-hidden="true"
                    style={{ color: "#708090" }}
                  ></i>{" "}
                  Material Allocation
                </li>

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
                <li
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
                </li>
                <li
                  onClick={() => {
                    setShowPoManagementModal(true);
                    PomasterById_For_Po_Management();
                    $("#contextmenu").hide();
                  }}
                >
                  <i
                    className="fa fa-pencil-square-o"
                    aria-hidden="true"
                    style={{ color: "#cc66ff" }}
                  ></i>{" "}
                  Po Management
                </li>
                <li
                  onClick={() => {
                    setShowAddPoModal(true);
                    extractionPoListToAddPo();
                    $("#contextmenu").hide();
                  }}
                >
                  <i
                    className="fa fa-plus"
                    aria-hidden="true"
                    style={{ color: "#127db3" }}
                  ></i>{" "}
                  Add PO
                </li>
                <li
                  onClick={() => {
                    setShowPoReleaseModal(true);
                    releasePoListToAddPo();
                    replacePoListToAddPo();
                    $("#contextmenu").hide();
                  }}
                >
                  <i
                    className="fa fa-minus-circle"
                    aria-hidden="true"
                    style={{ color: "#cc66ff" }}
                  ></i>{" "}
                  PO Release/Replace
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
          ) : null}
        </>
      ) : (
        <LoaderBar />
      )}

      <Modal
        dialogClassName="my-modal"
        show={showModal}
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
          <>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <div className="card">
                  <div>
                    <div
                      className="card-body"
                      style={{
                        backgroundColor: "#b6e2b6",
                        paddingTop: "5px",
                      }}
                    >
                      <div
                        className="form-row"
                        style={{
                          backgroundColor: "#a9a89d",
                          paddingTop: "10px",
                          paddingBottom: "0px",
                        }}
                      >
                        <div className="form-group col-md-3">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4 control-label required">
                                Job No:
                              </label>
                              <div className="col-md-7">
                                <input
                                  readOnly
                                  type="text"
                                  style={inputStyle}
                                  name="jobNo"
                                  value={
                                    poMasterValue.newtitleNo == undefined
                                      ? ""
                                      : poMasterValue.jobtitle +
                                        poMasterValue.newtitleNo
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
                              <label className="col-md-4 control-label required">
                                SMV:
                              </label>
                              <div className="col-md-7">
                                <input
                                  readOnly
                                  type="text"
                                  style={inputStyle}
                                  name="smv"
                                  min="0"
                                  step="0.01"
                                  value={
                                    poMasterValue.SMV == undefined
                                      ? 0
                                      : poMasterValue.SMV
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
                              <label className="col-md-4 control-label required">
                                PPH:
                              </label>
                              <div className="col-md-7">
                                <input
                                  readOnly
                                  type="number"
                                  style={inputStyle}
                                  ref={register({ required: true })}
                                  name="pph"
                                  value={poMasterValue.PPH}
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="form-group col-md-3">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4 control-label required">
                                Total Qty:
                              </label>
                              <div className="col-md-7">
                                <input
                                  readOnly
                                  type="text"
                                  style={inputStyle}
                                  name="quantity"
                                  value={
                                    poMasterValue.quantity == undefined
                                      ? 0
                                      : poMasterValue.quantity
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
                              <label className="control-label required">
                                Buyer:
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
                                    value={{
                                      value: poMasterValue.BuyerId,
                                      label: poMasterValue.buyer,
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
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4  control-label required">
                                Season :
                              </label>
                              <div className="col-md-7 ">
                                <Controller
                                  control={control}
                                  name="season"
                                  render={() => (
                                    <Select
                                      value={{
                                        label: poMasterValue.season,
                                        value: poMasterValue.SeasonId,
                                      }}
                                      isDisabled
                                    />
                                  )}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="form-group col-md-3">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4  control-label">
                                Cap Type Group :
                              </label>
                              <div className="col-md-7 ">
                                <input
                                  style={inputStyle}
                                  id="percent"
                                  name="percent"
                                  value={poMasterValue.capTypeGroup}
                                  ref={register({ required: true })}
                                  readOnly
                                  // onChange={parcentCalculate
                                  // }
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="form-group col-md-3">
                          <div className="row">
                            <div className="col-lg-4 text-right">
                              <label className="control-label required">
                                Style:
                              </label>
                            </div>
                            <div className="col-lg-7">
                              <Controller
                                control={control}
                                name="styleId"
                                render={() => (
                                  <Select
                                    styles={{
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    value={{
                                      label: poMasterValue.style,
                                      value: poMasterValue.StyleId,
                                    }}
                                    isDisabled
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
                          <div className="row">
                            <div className="col-lg-4 text-right">
                              <label className="control-label required">
                                Operation:
                              </label>
                            </div>
                            <div className="col-lg-7">
                              <Controller
                                control={control}
                                name="itemId"
                                render={() => (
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
                                    value={{
                                      label: poMasterValue.Operation,
                                      value: poMasterValue.OperationId,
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
                            <div className="col-lg-4 text-right">
                              <label className="control-label">Color:</label>
                            </div>
                            <div className="col-lg-7">
                              <Controller
                                control={control}
                                name="PO"
                                render={() => (
                                  <Select
                                    styles={{
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    value={{
                                      label: poMasterValue.jobColor,
                                      value: poMasterValue.jobColor,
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
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4 control-label required">
                                No Of M/C:
                              </label>
                              <div className="col-md-7">
                                <input
                                  type="number"
                                  style={inputStyle}
                                  name="mcNo"
                                  min="0"
                                  step="0.01"
                                  value={poMasterValue.NoOfMachine}
                                  ref={register({ required: true })}
                                  onChange={(e) => {
                                    setPoMasterValue({
                                      ...poMasterValue,
                                      NoOfMachine: e.target.value,
                                    });
                                  }}
                                />
                              </div>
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
                                      setPoMasterValue({
                                        ...poMasterValue,
                                        learningCurveId: e.value,
                                        learningCurve: e.label,
                                      });
                                    }}
                                    value={{
                                      value: poMasterValue.learningCurveId,
                                      label: poMasterValue.learningCurve,
                                    }}
                                    // isDisabled
                                  />
                                )}
                                name="learningCurve"
                                control={control}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group col-md-3">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4 control-label required">
                                MP:
                              </label>
                              <div className="col-md-7">
                                <input
                                  type="text"
                                  style={inputStyle}
                                  name="manPower"
                                  min="0"
                                  step="0.01"
                                  value={manPower}
                                  ref={register({ required: true })}
                                  onChange={(e) => {
                                    setManPower(e.target.value);
                                    calculatePPH(e.target.value, effeciency);
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="form-group col-md-3">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4 control-label required">
                                Extra %:
                              </label>
                              <div className="col-md-7">
                                <input
                                  readOnly
                                  // readOnly={data.length == 0 ? false : true}
                                  type="number"
                                  style={inputStyle}
                                  id="percent"
                                  name="percent"
                                  min="0"
                                  max="100"
                                  step="0.01"
                                  value={poMasterValue.percent}
                                  ref={register({ required: true })}
                                  onChange={(e) => {
                                    setPoMasterValue({
                                      ...poMasterValue,
                                      percent: e.target.value,
                                    });
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="form-group col-md-3">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4 control-label required">
                                Effeciency %:
                              </label>
                              <div className="col-md-7">
                                <input
                                  type="text"
                                  style={inputStyle}
                                  name="effeciency"
                                  min="0"
                                  step="0.01"
                                  value={effeciency}
                                  ref={register({ required: true })}
                                  onChange={(e) => {
                                    setEffeciency(e.target.value);
                                    calculatePPH(manPower, e.target.value);
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="form-group col-md-3">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4 control-label required">
                                Work.Hr:
                              </label>
                              <div className="col-md-7">
                                <input
                                  // readOnly
                                  type="number"
                                  style={inputStyle}
                                  name="workhr"
                                  min="0"
                                  step="0.01"
                                  value={workhr}
                                  ref={register({ required: true })}
                                  onChange={(e) => {
                                    setWorkhr(e.target.value);
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="d-flex col-md-12">
                  <div className="col-md-3">
                    <Button
                      variant="success"
                      onClick={() => poDetails("jd.PONo")}
                    >
                      PO
                    </Button>
                    <Button
                      variant="warning"
                      onClick={() => poDetails("jd.Color")}
                    >
                      Color
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => poDetails("jd.SizeName")}
                    >
                      Size
                    </Button>
                  </div>
                  <div className="d-flex justify-content-center align-items-center col-md-3 bg-success">
                    <span className="m-2 font-weight-bold text-white ">
                      Planned Qty: {planQty ? planQty : 0}
                    </span>

                    <span className="m-2 font-weight-bold text-white ">
                      {" "}
                      Stock Qty: {cuttingQty ? cuttingQty : 0}
                    </span>

                    <span className="m-2 font-weight-bold text-white ">
                      {" "}
                      Issue Qty: {issueQty ? issueQty : 0}
                    </span>
                  </div>
                </div>
              </Grid>
            </Grid>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  title="Po List"
                  onSelectionChange={handleSelectChange}
                  columns={pocolumns}
                  data={poListDataForSplit}
                  icons={tableIcons}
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
                    exportButton: true,
                    exportAllData: true,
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
                    maxBodyHeight: "300px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                />
              </Grid>
            </Grid>

            <Button variant="primary" onClick={postAllDataPO}>
              Split Job
            </Button>
          </>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={() => handleCloseModal(true)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal
        dialogClassName="my-modal"
        show={showPoManagementModal}
        onHide={() => handleClosePoManagementModal(true)}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Po Management</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <div className={classes.root}>
              <AppBar position="static" color="default">
                <Tabs
                  value={value}
                  onChange={handleChange}
                  indicatorColor="primary"
                  textColor="primary"
                  aria-label="full width tabs example"
                >
                  <Tab label="Split" {...a11yProps(0)} onClick={PomasterById} />
                </Tabs>
              </AppBar>
              <TabPanel value={value} index={0} dir={theme.direction}>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <div className="card">
                      <div>
                        <div
                          className="card-body"
                          style={{
                            backgroundColor: "#b6e2b6",
                            paddingTop: "5px",
                          }}
                        >
                          <div
                            className="form-row"
                            style={{
                              backgroundColor: "#a9a89d",
                              paddingTop: "10px",
                              paddingBottom: "0px",
                            }}
                          >
                            <div className="form-group col-md-3">
                              <div className="form-horizontal">
                                <div className="row form-group">
                                  <label className="col-md-4 control-label required">
                                    Job No:
                                  </label>
                                  <div className="col-md-7">
                                    <input
                                      readOnly
                                      type="text"
                                      style={inputStyle}
                                      name="jobNo"
                                      value={
                                        poMasterValue.newtitleNo == undefined
                                          ? ""
                                          : poMasterValue.jobtitle +
                                            poMasterValue.newtitleNo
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
                                  <label className="col-md-4 control-label required">
                                    SMV:
                                  </label>
                                  <div className="col-md-7">
                                    <input
                                      readOnly
                                      type="text"
                                      style={inputStyle}
                                      name="smv"
                                      min="0"
                                      step="0.01"
                                      value={
                                        poMasterValue.SMV == undefined
                                          ? 0
                                          : poMasterValue.SMV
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
                                  <label className="col-md-4 control-label required">
                                    PPH:
                                  </label>
                                  <div className="col-md-7">
                                    <input
                                      readOnly
                                      type="number"
                                      style={inputStyle}
                                      ref={register({ required: true })}
                                      name="pph"
                                      value={poMasterValue.PPH}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="form-group col-md-3">
                              <div className="form-horizontal">
                                <div className="row form-group">
                                  <label className="col-md-4 control-label required">
                                    Total Qty:
                                  </label>
                                  <div className="col-md-7">
                                    <input
                                      readOnly
                                      type="text"
                                      style={inputStyle}
                                      name="quantity"
                                      value={
                                        poMasterValue.quantity == undefined
                                          ? 0
                                          : poMasterValue.quantity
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
                                  <label className="control-label required">
                                    Buyer:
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
                                        value={{
                                          value: poMasterValue.BuyerId,
                                          label: poMasterValue.buyer,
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
                              <div className="form-horizontal">
                                <div className="row form-group">
                                  <label className="col-md-4  control-label required">
                                    Season :
                                  </label>
                                  <div className="col-md-7 ">
                                    <Controller
                                      control={control}
                                      name="season"
                                      render={() => (
                                        <Select
                                          value={{
                                            label: poMasterValue.season,
                                            value: poMasterValue.SeasonId,
                                          }}
                                          isDisabled
                                        />
                                      )}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-3">
                              <div className="form-horizontal">
                                <div className="row form-group">
                                  <label className="col-md-4  control-label">
                                    Cap Type Group :
                                  </label>
                                  <div className="col-md-7 ">
                                    <input
                                      style={inputStyle}
                                      id="percent"
                                      name="percent"
                                      value={poMasterValue.capTypeGroup}
                                      ref={register({ required: true })}
                                      readOnly
                                      // onChange={parcentCalculate
                                      // }
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-3">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">
                                    Style:
                                  </label>
                                </div>
                                <div className="col-lg-7">
                                  <Controller
                                    control={control}
                                    name="styleId"
                                    render={() => (
                                      <Select
                                        styles={{
                                          menu: (provided) => ({
                                            ...provided,
                                            zIndex: 9999,
                                          }),
                                        }}
                                        value={{
                                          label: poMasterValue.style,
                                          value: poMasterValue.StyleId,
                                        }}
                                        isDisabled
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
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">
                                    Operation:
                                  </label>
                                </div>
                                <div className="col-lg-7">
                                  <Controller
                                    control={control}
                                    name="itemId"
                                    render={() => (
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
                                        value={{
                                          label: poMasterValue.Operation,
                                          value: poMasterValue.OperationId,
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
                                <div className="col-lg-4 text-right">
                                  <label className="control-label">
                                    Color:
                                  </label>
                                </div>
                                <div className="col-lg-7">
                                  <Controller
                                    control={control}
                                    name="PO"
                                    render={() => (
                                      <Select
                                        styles={{
                                          menu: (provided) => ({
                                            ...provided,
                                            zIndex: 9999,
                                          }),
                                        }}
                                        value={{
                                          label: poMasterValue.jobColor,
                                          value: poMasterValue.jobColor,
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
                              <div className="form-horizontal">
                                <div className="row form-group">
                                  <label className="col-md-4 control-label required">
                                    No Of M/C:
                                  </label>
                                  <div className="col-md-7">
                                    <input
                                      type="number"
                                      style={inputStyle}
                                      name="mcNo"
                                      min="0"
                                      step="0.01"
                                      value={poMasterValue.NoOfMachine}
                                      ref={register({ required: true })}
                                      onChange={(e) => {
                                        setPoMasterValue({
                                          ...poMasterValue,
                                          NoOfMachine: e.target.value,
                                        });
                                      }}
                                    />
                                  </div>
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
                                          setPoMasterValue({
                                            ...poMasterValue,
                                            learningCurveId: e.value,
                                            learningCurve: e.label,
                                          });
                                        }}
                                        value={{
                                          value: poMasterValue.learningCurveId,
                                          label: poMasterValue.learningCurve,
                                        }}
                                        // isDisabled
                                      />
                                    )}
                                    name="learningCurve"
                                    control={control}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="form-row">
                            <div className="form-group col-md-3">
                              <div className="form-horizontal">
                                <div className="row form-group">
                                  <label className="col-md-4 control-label required">
                                    MP:
                                  </label>
                                  <div className="col-md-7">
                                    <input
                                      type="text"
                                      style={inputStyle}
                                      name="manPower"
                                      min="0"
                                      step="0.01"
                                      value={manPower}
                                      ref={register({ required: true })}
                                      onChange={(e) => {
                                        setManPower(e.target.value);
                                        calculatePPH(
                                          e.target.value,
                                          effeciency
                                        );
                                      }}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="form-group col-md-3">
                              <div className="form-horizontal">
                                <div className="row form-group">
                                  <label className="col-md-4 control-label required">
                                    Extra %:
                                  </label>
                                  <div className="col-md-7">
                                    <input
                                      readOnly={data.length == 0 ? false : true}
                                      type="number"
                                      style={inputStyle}
                                      id="percent"
                                      name="percent"
                                      min="0"
                                      max="100"
                                      step="0.01"
                                      value={poMasterValue.percent}
                                      ref={register({ required: true })}
                                      onChange={(e) =>
                                        setPoMasterValue({
                                          ...poMasterValue,
                                          percent: e.target.value,
                                        })
                                      }
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="form-group col-md-3">
                              <div className="form-horizontal">
                                <div className="row form-group">
                                  <label className="col-md-4 control-label required">
                                    Effeciency %:
                                  </label>
                                  <div className="col-md-7">
                                    <input
                                      type="text"
                                      style={inputStyle}
                                      name="effeciency"
                                      min="0"
                                      step="0.01"
                                      value={effeciency}
                                      ref={register({ required: true })}
                                      onChange={(e) => {
                                        setEffeciency(e.target.value);
                                        calculatePPH(manPower, e.target.value);
                                      }}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-3">
                              <div className="form-horizontal">
                                <div className="row form-group">
                                  <label className="col-md-4 control-label required">
                                    Work.Hr:
                                  </label>
                                  <div className="col-md-7">
                                    <input
                                      // readOnly
                                      type="number"
                                      style={inputStyle}
                                      name="workhr"
                                      min="0"
                                      step="0.01"
                                      value={workhr}
                                      ref={register({ required: true })}
                                      onChange={(e) => {
                                        setWorkhr(e.target.value);
                                      }}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Grid>
                </Grid>

                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      title="Po List"
                      onSelectionChange={handleSelectChange}
                      columns={pocolumns}
                      data={poListDataForSplit}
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
                        maxBodyHeight: "300px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </Grid>
                </Grid>

                <Button
                  variant="danger"
                  onClick={() => handleDelete()}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Delete"
                >
                  <i
                    className="fa fa-arrow-down"
                    aria-hidden="true"
                    // style={{ color: "#cc66ff" }}
                  ></i>
                </Button>

                <Button className="pull-right" onClick={postAllDataPO}>
                  <i
                    className="fa fa-arrow-up"
                    aria-hidden="true"
                    // style={{ color: "#cc66ff", backgroundColor:'Red' }}
                  ></i>
                </Button>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      title="Po List New Po"
                      onSelectionChange={handleSelectChange}
                      columns={pocolumnsNew}
                      data={newPoList}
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
                        maxBodyHeight: "300px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </Grid>
                </Grid>
              </TabPanel>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          {/* <Button variant="primary" onClick={postAllData}>Split Job</Button> */}
          <Button
            variant="danger"
            onClick={() => handleClosePoManagementModal(true)}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ----------------------------------abd------------------------------------------------------------------------------------------------------------------------------------- */}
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
                                // disabled
                                type="text"
                                style={inputStyle}
                                name="SMV"
                                defaultValue={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : propertiesData[0].SMV
                                }
                                onChange={(e) => {
                                  setPoMasterValue({
                                    ...poMasterValue,
                                    SMV: e.target.value,
                                  });
                                  calculatePPHProperties(
                                    manPower,
                                    effeciency,
                                    e.target.value
                                  );
                                }}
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
                                type="text"
                                style={inputStyle}
                                name="Manpower"
                                defaultValue={
                                  propertiesData[0] == undefined ? "" : manPower
                                }
                                onChange={(e) => {
                                  setManPower(e.target.value);
                                  calculatePPHProperties(
                                    e.target.value,
                                    effeciency,
                                    poMasterValue.SMV
                                  );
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
                                    setPoMasterValue({
                                      ...poMasterValue,
                                      learningCurveId: e.value,
                                      learningCurve: e.label,
                                    });
                                  }}
                                  value={{
                                    value: poMasterValue.learningCurveId,
                                    label: poMasterValue.learningCurve,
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
                                  calculatePPHProperties(
                                    manPower,
                                    e.target.value,
                                    poMasterValue.SMV
                                  );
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
                                type="text"
                                style={inputStyle}
                                name="workingHour"
                                defaultValue={
                                  propertiesData[0] == undefined
                                    ? ""
                                    : poMasterValue.workinghour
                                }
                                onChange={(e) => {
                                  setPoMasterValue({
                                    ...poMasterValue,
                                    workinghour: e.target.value,
                                  });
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
                                  propertiesData[0] == undefined
                                    ? ""
                                    : poMasterValue.PPH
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
                            <div className="col-md-12">
                              {isDisabled === false ? (
                                <button
                                  type="button"
                                  id="FindChngJob"
                                  onClick={() => FindDayTarget()}
                                  className="btn btn-info"
                                >
                                  {" "}
                                  <i
                                    className="fa fa-hand-o-right"
                                    aria-hidden="true"
                                  ></i>
                                  Find
                                </button>
                              ) : null}
                            </div>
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
          {isDisabled === true ? (
            <h4 style={{ color: "red", fontWeight: "700" }}>
              N.B: Till Now Production Not Started or Learning curve achivement
              not reached at 100%. So You Not Change Properties.
            </h4>
          ) : null}
          {isDisabled === false ? (
            <Button variant="primary" onClick={() => changeProperties()}>
              Change Properties
            </Button>
          ) : null}

          <Button variant="danger" onClick={() => handleCloseProp()}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ----------------------------------abd------------------------------------------------------------------------------------------------------------------------------------- */}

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
                                    setPoMasterValue({
                                      ...poMasterValue,
                                      learningCurveId: e.value,
                                      learningCurve: e.label,
                                    });
                                  }}
                                  value={{
                                    value: poMasterValue.learningCurveId,
                                    label: poMasterValue.learningCurve,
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
                                    : poMasterValue.workinghour
                                }
                                onChange={(e) => {
                                  setPoMasterValue({
                                    ...poMasterValue,
                                    workinghour: e.target.value,
                                  });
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
                                  propertiesData[0] == undefined
                                    ? ""
                                    : poMasterValue.PPH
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
                              style={inputStyleWhite}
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
                              style={inputStyleWhite}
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
                        // console.log(data, "Style Data SIngle");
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
      {/* ---------------------------------------------- Add Po ----------------------- */}
      <Modal
        dialogClassName="my-modal"
        show={showAddPoModal}
        onHide={() => handleCloseAddPoModal(true)}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Add Po</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <div className={classes.root}>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <div className="card">
                    <div>
                      <div
                        className="card-body"
                        style={{
                          backgroundColor: "#b6e2b6",
                          paddingTop: "5px",
                        }}
                      >
                        <div
                          className="form-row"
                          style={{
                            backgroundColor: "#a9a89d",
                            paddingTop: "10px",
                            paddingBottom: "0px",
                          }}
                        >
                          <div className="form-group col-md-3">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4 control-label required">
                                  Job No:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="jobNo"
                                    value={
                                      poMasterValue.newtitleNo == undefined
                                        ? ""
                                        : poMasterValue.jobtitle +
                                          poMasterValue.newtitleNo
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
                                <label className="col-md-4 control-label required">
                                  SMV:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="smv"
                                    min="0"
                                    step="0.01"
                                    value={
                                      poMasterValue.SMV == undefined
                                        ? 0
                                        : poMasterValue.SMV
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
                                <label className="col-md-4 control-label required">
                                  PPH:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    readOnly
                                    type="number"
                                    style={inputStyle}
                                    ref={register({ required: true })}
                                    name="pph"
                                    value={poMasterValue.PPH}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="form-group col-md-3">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4 control-label required">
                                  Total Qty:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="quantity"
                                    value={
                                      poMasterValue.quantity == undefined
                                        ? 0
                                        : poMasterValue.quantity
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
                                <label className="control-label required">
                                  Buyer:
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
                                      value={{
                                        value: poMasterValue.BuyerId,
                                        label: poMasterValue.buyer,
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
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4  control-label required">
                                  Season :
                                </label>
                                <div className="col-md-7 ">
                                  <Controller
                                    control={control}
                                    name="season"
                                    render={() => (
                                      <Select
                                        value={{
                                          label: poMasterValue.season,
                                          value: poMasterValue.SeasonId,
                                        }}
                                        isDisabled
                                      />
                                    )}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-3">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4  control-label">
                                  Cap Type Group :
                                </label>
                                <div className="col-md-7 ">
                                  <input
                                    style={inputStyle}
                                    id="percent"
                                    name="percent"
                                    value={poMasterValue.capTypeGroup}
                                    ref={register({ required: true })}
                                    readOnly
                                    // onChange={parcentCalculate
                                    // }
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-3">
                            <div className="row">
                              <div className="col-lg-4 text-right">
                                <label className="control-label required">
                                  Style:
                                </label>
                              </div>
                              <div className="col-lg-7">
                                <Controller
                                  control={control}
                                  name="styleId"
                                  render={() => (
                                    <Select
                                      styles={{
                                        menu: (provided) => ({
                                          ...provided,
                                          zIndex: 9999,
                                        }),
                                      }}
                                      value={{
                                        label: poMasterValue.style,
                                        value: poMasterValue.StyleId,
                                      }}
                                      isDisabled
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
                            <div className="row">
                              <div className="col-lg-4 text-right">
                                <label className="control-label required">
                                  Operation:
                                </label>
                              </div>
                              <div className="col-lg-7">
                                <Controller
                                  control={control}
                                  name="itemId"
                                  render={() => (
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
                                      value={{
                                        label: poMasterValue.Operation,
                                        value: poMasterValue.OperationId,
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
                              <div className="col-lg-4 text-right">
                                <label className="control-label">Color:</label>
                              </div>
                              <div className="col-lg-7">
                                <Controller
                                  control={control}
                                  name="PO"
                                  render={() => (
                                    <Select
                                      styles={{
                                        menu: (provided) => ({
                                          ...provided,
                                          zIndex: 9999,
                                        }),
                                      }}
                                      value={{
                                        label: poMasterValue.jobColor,
                                        value: poMasterValue.jobColor,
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
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4 control-label required">
                                  No Of M/C:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    readOnly
                                    type="number"
                                    style={inputStyle}
                                    name="mcNo"
                                    min="0"
                                    step="0.01"
                                    value={poMasterValue.NoOfMachine}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setPoMasterValue({
                                        ...poMasterValue,
                                        NoOfMachine: e.target.value,
                                      });
                                    }}
                                  />
                                </div>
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
                                        setPoMasterValue({
                                          ...poMasterValue,
                                          learningCurveId: e.value,
                                          learningCurve: e.label,
                                        });
                                      }}
                                      value={{
                                        value: poMasterValue.learningCurveId,
                                        label: poMasterValue.learningCurve,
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
                        </div>

                        <div className="form-row">
                          <div className="form-group col-md-3">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4 control-label required">
                                  MP:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="manPower"
                                    min="0"
                                    step="0.01"
                                    value={manPower}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setManPower(e.target.value);
                                      calculatePPH(e.target.value, effeciency);
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="form-group col-md-3">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4 control-label required">
                                  Extra %:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    readOnly
                                    type="number"
                                    style={inputStyle}
                                    id="percent"
                                    name="percent"
                                    min="0"
                                    max="100"
                                    step="0.01"
                                    value={poMasterValue.percent}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setPoMasterValue({
                                        ...poMasterValue,
                                        percent: e.target.value,
                                      });
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="form-group col-md-3">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4 control-label required">
                                  Effeciency %:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="effeciency"
                                    min="0"
                                    step="0.01"
                                    value={effeciency}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setEffeciency(e.target.value);
                                      calculatePPH(manPower, e.target.value);
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-3">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4 control-label required">
                                  Work.Hr:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    readOnly
                                    type="number"
                                    style={inputStyle}
                                    name="workhr"
                                    min="0"
                                    step="0.01"
                                    value={workhr}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setWorkhr(e.target.value);
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Grid>
              </Grid>

              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title="Po List"
                    onSelectionChange={handleSelectChange}
                    columns={jobspocolumns}
                    data={poListDataForSplit}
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
                        fontSize: "12px",
                        overflow: "hidden",
                        textAlign: "center",
                      },
                      cellStyle: {
                        // backgroundColor: "#05AABE",
                        color: "black",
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
                      maxBodyHeight: "300px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
              {/* <label>New Po List</label> */}
              {/* <Button
                  variant="danger"
                  onClick={() => handleDelete()}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Delete"
                >
                  <i
                    className="fa fa-arrow-down"
                    aria-hidden="true"
              
                  ></i>
                </Button> */}

              {/* <Button className="pull-right" onClick={postAllDataPO}>
                  <i
                    className="fa fa-arrow-up"
                    aria-hidden="true"
                  
                  ></i>
                </Button> */}

              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title="New Po List"
                    onSelectionChange={handelchangeaddpo}
                    columns={pocolumnsNew}
                    data={extractionPoList}
                    icons={tableIcons}
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      overflowX: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      selection: true,
                      showTitle: true,
                      toolbar: true,
                      search: false,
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
                      maxBodyHeight: "300px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={postExtractionPoToAdd}>
            Add Po To Plan
          </Button>
          <Button variant="danger" onClick={() => handleCloseAddPoModal(true)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* --------------------------------------- Release PO ----------------------------- */}
      <Modal
        dialogClassName="my-modal"
        show={showPoReleaseModal}
        onHide={() => handleCloseReleasePoModal(true)}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>PO Release/Replace</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <div className={classes.root}>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <div className="card">
                    <div>
                      <div
                        className="card-body"
                        style={{
                          backgroundColor: "#b6e2b6",
                          paddingTop: "2px",
                        }}
                      >
                        <div
                          className="form-row"
                          style={{
                            backgroundColor: "#a9a89d",
                            paddingTop: "2px",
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
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="jobTitle"
                                    value={
                                      poMasterValue.newtitleNo == undefined
                                        ? ""
                                        : poMasterValue.jobtitle +
                                          poMasterValue.newtitleNo
                                    }
                                    ref={register({ required: true })}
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
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="smv"
                                    min="0"
                                    step="0.01"
                                    value={
                                      poMasterValue.SMV == undefined
                                        ? 0
                                        : poMasterValue.SMV
                                    }
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setPoMasterValue({
                                        ...poMasterValue,
                                        SMV: e.target.value,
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
                                  PPH:
                                </label>
                                <div className="col-md-8">
                                  <input
                                    readOnly
                                    type="number"
                                    style={inputStyle}
                                    ref={register({ required: true })}
                                    name="pph"
                                    value={poMasterValue.PPH}
                                    onChange={(e) => {
                                      setPoMasterValue({
                                        ...poMasterValue,
                                        PPH: e.target.value,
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
                                  No Of M/C:
                                </label>
                                <div className="col-md-8">
                                  <input
                                    readOnly
                                    type="number"
                                    style={inputStyle}
                                    name="mcNo"
                                    min="0"
                                    step="0.01"
                                    value={poMasterValue.NoOfMachine}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setPoMasterValue({
                                        ...poMasterValue,
                                        NoOfMachine: e.target.value,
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
                                  MP:
                                </label>
                                <div className="col-md-8">
                                  <input
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="manPower"
                                    min="0"
                                    step="0.01"
                                    value={manPower}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setManPower(e.target.value);
                                      calculatePPH(e.target.value, effeciency);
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
                                  Total Qty:
                                </label>
                                <div className="col-md-8">
                                  <input
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="quantityAddPo"
                                    value={
                                      poMasterValue.quantity == undefined
                                        ? 0
                                        : poMasterValue.quantity
                                    }
                                    ref={register({ required: true })}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="form-row  pt-1">
                          <div className="form-group col-md-2">
                            <div className="row">
                              <div className="col-lg-4 text-right">
                                <label className="control-label required">
                                  Buyer:
                                </label>
                              </div>
                              <div className="col-lg-8">
                                <input
                                  readOnly
                                  type="text"
                                  style={inputStyle}
                                  name="quantityAddPo"
                                  value={poMasterValue.buyer}
                                  ref={register({ required: true })}
                                />

                                {/* <Controller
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
                                          setSeason([]);
                                          setSelectedSeason({
                                            label: "",
                                            value: "",
                                          });
                                          setStyleOption([]);

                                          setSelectedPo({
                                            label: "",
                                            value: "",
                                          });
                                          setpoOption([]);
                                        }}
                                        value={{
                                          value: selectedBuyer.value,
                                          label: selectedBuyer.label,
                                        }}
                                        isDisabled
                                      />
                                    )}
                                    name="buyer"
                                    control={control}
                                  /> */}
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
                                  <input
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="quantityAddPo"
                                    value={poMasterValue.season}
                                    ref={register({ required: true })}
                                  />

                                  {/* <Controller
                                      control={control}
                                      name="season"
                                      render={({
                                        onChange,
                                        value,
                                        label,
                                        name,
                                        ref,
                                      }) => (
                                        <Select
                                          options={season}
                                          onChange={(e) => {
                                            onChange(e.label);
                                            setSelectedSeason({
                                              label: e.label,
                                              value: e.value,
                                            });
                                            loadStyleOptions(e.value);
                                            setStyleOption([]);
                                            setSelectedPo({
                                              label: "",
                                              value: "",
                                            });
                                            setpoOption([]);
                                          }}
                                          value={{
                                            value: selectedSeason.value,
                                            label: selectedSeason.label,
                                          }}
                                          isDisabled
                                        />
                                      )}
                                    /> */}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-2">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4  control-label">
                                  Cap Type Group :
                                </label>
                                <div className="col-md-8 ">
                                  <input
                                    style={inputStyle}
                                    id="percent"
                                    name="percent"
                                    value={poMasterValue.capTypeGroup}
                                    ref={register({ required: true })}
                                    readOnly
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-2">
                            <div className="row">
                              <div className="col-lg-4 text-right">
                                <label className="control-label required">
                                  Style:
                                </label>
                              </div>
                              <div className="col-lg-8">
                                <input
                                  style={inputStyle}
                                  id="percent"
                                  name="percent"
                                  value={poMasterValue.style}
                                  ref={register({ required: true })}
                                  readOnly
                                />

                                {/* <Controller
                                    control={control}
                                    name="styleId"
                                    render={({
                                      onChange,
                                      value,
                                      label,
                                      name,
                                      ref,
                                    }) => (
                                      <Select
                                        cacheOptions
                                        defaultOptions
                                        defaultValue={{
                                          label: selectedStyle.label,
                                          value: selectedStyle.value,
                                        }}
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
                                            handleChangeStyle(val.value),
                                            setSelectedStyle({
                                              label: val.label,
                                              value: val.value,
                                            }),
                                            setSelectedPo({
                                              label: "",
                                              value: "",
                                            }),
                                            setpoOption([])
                                          )
                                        }
                                        value={{
                                          label:
                                            selectedStyle.label == undefined
                                              ? ""
                                              : selectedStyle.label,
                                          value:
                                            selectedStyle.value == undefined
                                              ? 0
                                              : selectedStyle.value,
                                        }}
                                        isDisabled
                                      />
                                    )}
                                    rules={{ required: "Please Select" }}
                                  /> */}
                              </div>
                            </div>
                          </div>

                          <div className="form-group col-md-2">
                            <div className="row">
                              <div className="col-lg-4 text-right">
                                <label className="control-label required">
                                  Operation:
                                </label>
                              </div>
                              <div className="col-lg-8">
                                <input
                                  style={inputStyle}
                                  id="percent"
                                  name="percent"
                                  value={poMasterValue.Operation}
                                  ref={register({ required: true })}
                                  readOnly
                                />
                              </div>
                            </div>
                          </div>

                          <div className="form-group col-md-2">
                            <div className="row">
                              <div className="col-lg-4 text-right">
                                <label className="control-label">Color:</label>
                              </div>
                              <div className="col-lg-8">
                                <input
                                  style={inputStyle}
                                  id="percent"
                                  name="percent"
                                  value={poMasterValue.jobColor}
                                  ref={register({ required: true })}
                                  readOnly
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="form-row">
                          <div className="form-group col-md-2">
                            <div className="row">
                              <div className="col-lg-4 text-right">
                                <label className="control-label required">
                                  Learning Curve:
                                </label>
                              </div>
                              <div className="col-lg-8">
                                <input
                                  style={inputStyle}
                                  id="percent"
                                  name="percent"
                                  value={poMasterValue.learningCurve}
                                  ref={register({ required: true })}
                                  readOnly
                                />
                              </div>
                            </div>
                          </div>

                          <div className="form-group col-md-2">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4 control-label required">
                                  Extra %:
                                </label>
                                <div className="col-md-8">
                                  <input
                                    readOnly
                                    // readOnly={data.length == 0 ? false : true}
                                    type="number"
                                    style={inputStyle}
                                    id="percent"
                                    name="percent"
                                    min="0"
                                    max="100"
                                    step="0.01"
                                    value={poMasterValue.percent}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setPoMasterValue({
                                        ...poMasterValue,
                                        percent: e.target.value,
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
                                  Effeciency %:
                                </label>
                                <div className="col-md-8">
                                  <input
                                    readOnly
                                    type="text"
                                    style={inputStyle}
                                    name="effeciency"
                                    min="0"
                                    step="0.01"
                                    value={effeciency}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setEffeciency(e.target.value);
                                      calculatePPH(manPower, e.target.value);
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
                                  Work.Hr:
                                </label>
                                <div className="col-md-8">
                                  <input
                                    readOnly
                                    type="number"
                                    style={inputStyle}
                                    name="workhr"
                                    min="0"
                                    step="0.01"
                                    value={workhr}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setWorkhr(e.target.value);
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Grid>
              </Grid>

              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title="Po List"
                    onSelectionChange={handleSelectChange}
                    columns={jobspocolumns}
                    data={poListDataForSplit}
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
                        padding: "0PX",
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "12px",
                        textAlign: "center",
                      },
                      cellStyle: {
                        // backgroundColor: "#05AABE",
                        color: "black",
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
                      maxBodyHeight: "200px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
              {/* <label>New Po List</label> */}
              {/* <Button
                  variant="danger"
                  onClick={() => handleDelete()}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Delete"
                >
                  <i
                    className="fa fa-arrow-down"
                    aria-hidden="true"
              
                  ></i>
                </Button> */}

              {/* <Button className="pull-right" onClick={postAllDataPO}>
                  <i
                    className="fa fa-arrow-up"
                    aria-hidden="true"
                  
                  ></i>
                </Button> */}

              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title="Delated PO List"
                    onSelectionChange={handelchangeaddporelease}
                    columns={releasePocolumns}
                    data={releasePoList}
                    icons={tableIcons}
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      overflowX: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      selection: true,
                      showTitle: true,
                      toolbar: true,
                      search: false,
                      paging: false,

                      headerStyle: {
                        padding: "0PX",
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "12px",
                        textAlign: "center",
                      },
                      cellStyle: {
                        // backgroundColor: "#05AABE",
                        color: "black",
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
                      maxBodyHeight: "200px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>

              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title="New PO List"
                    onSelectionChange={handelchangeaddporelease}
                    columns={pocolumnsNew}
                    data={extractionPoList}
                    icons={tableIcons}
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      overflowX: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      selection: true,
                      showTitle: true,
                      toolbar: true,
                      search: false,
                      paging: false,

                      headerStyle: {
                        padding: "0PX",
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "12px",
                        textAlign: "center",
                      },
                      cellStyle: {
                        // backgroundColor: "#05AABE",
                        color: "black",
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
                      maxBodyHeight: "200px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={postExtractionPoToAdd}>
            Replace/Release Po To Plan
          </Button>
          <Button
            variant="danger"
            onClick={() => handleCloseReleasePoModal(true)}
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
});

export default PlanningDashboard;
