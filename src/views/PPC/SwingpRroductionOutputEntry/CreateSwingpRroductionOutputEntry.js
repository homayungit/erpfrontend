import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import $ from "jquery";

function CreateSwingpRroductionOutputEntry() {
  const history = useHistory();
  const [selectedRow, setSelectedRow] = useState(null);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const [totalDisplay, setTotalDisplay] = useState(false);

  const [masterId, setMasterId] = useState(null);
  const [smv, setSMV] = useState(0);

  const globalValue = useContext(GlobalValue);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [operationValue, setOperationValue] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  const [pooption, setpoOption] = useState(null);
  const [selectedPoOption, setSelectedPoOption] = useState({
    label: "",
    value: "",
  });

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [lineOption, setLineOption] = useState(null);
  const [selectedLineOption, setSelectedLineOption] = useState({
    label: "",
    value: "",
  });

  const [hourOption, setHourOption] = useState(null);
  const [selectedHourOption, setSelectedHourOption] = useState({
    label: "",
    value: "",
  });

  const [percent, setPercent] = useState(3);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [totalProduction, setTotalProduction] = useState(null);
  const [totalSample, setTotalSample] = useState(null);
  const [totalKilled, setTotalKilled] = useState(null);
  const [totalMissing, setTotalMissing] = useState(null);
  const [totalShading, setTotalShading] = useState(null);
  const [data, setData] = useState([]);
  const [selectedPOList, setSelectedPOList] = useState([]);

  const [currentDate, setCurrentDate] = useState(null);
  const [fromdate, setFromDate] = useState(null);

  const [jobs, setJobs] = useState([]);
  const [selectedJobs, setSelectedJobs] = useState({
    label: "",
    value: "",
  });

  const [submitBtnEnDis, setSubmitBtnEnDis] = useState(false);

  const handleChangeOperation = (value) => {
    setSelectedJobs({ label: "", value: "" });
    setJobs(null);
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;

    instance
      .post(
        `Common/get_planned_jobs/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => setJobs(res.data.res));
  };

  const handleChangeJob = (val) => {
    var date = fromdate;
    // var buyer = selectedBuyer.value;
    // var season = selectedSeason.value;
    // var style = selectedStyle.label;

    setSelectedColor({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(`ppc_linewise_output/get_po_planned_by_job/${date}/${val}`)
      .then((res) => {
        setpoOption(res.data.res);
      });
  };

  const handleChangePo = (val) => {
    var date = encodeURIComponent(fromdate);
    var job = encodeURIComponent(selectedJobs.value);
    var po = encodeURIComponent(val);

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(`ppc_linewise_output/get_color_planned_by_job/${date}/${job}/${po}`)
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const handleChangeColor = (val) => {
    var date = encodeURIComponent(fromdate);
    var job = encodeURIComponent(selectedJobs.value);
    var po = encodeURIComponent(selectedPo.label);
    var col = encodeURIComponent(val);

    setSelectedLineOption({ label: "", value: "" });
    setLineOption(null);
    return instance
      .post(
        `ppc_linewise_output/get_line_planned_by_job/${date}/${job}/${po}/${col}`
      )
      .then((res) => {
        setLineOption(res.data.res);
      });
  };
  //   $(function(){
  //     var dtToday = new Date();
  //     dtToday.setDate(dtToday.getDate() - 2);
  //     var month = dtToday.getMonth() + 1;
  //     var day = dtToday.getDate();
  //     var year = dtToday.getFullYear();
  //     if(month < 10)
  //         month = '0' + month.toString();
  //     if(day < 10)
  //         day = '0' + day.toString();

  //         var Today = new Date();
  //         var Todaymonth = Today.getMonth() + 1;
  //         var Todayday = Today.getDate();
  //         var Todayyear = Today.getFullYear();
  //         if(Todaymonth < 10)
  //         Todaymonth = '0' + Todaymonth.toString();
  //         if(Todayday < 10)
  //         Todayday = '0' + Todayday.toString();

  //     var minDate= year + '-' + month + '-' + day;
  //     var maxDate= Todayyear + '-' + Todaymonth + '-' + Todayday;

  //     $('#fromdate').attr('min', minDate);
  //     $('#fromdate').attr('max', maxDate);

  // });

  const loadSizeList = () => {
    if (checkMasterData()) {
      var date = encodeURIComponent(fromdate);
      var buyer = encodeURIComponent(selectedBuyer.value);
      var season = encodeURIComponent(selectedSeason.value);
      var style = encodeURIComponent(selectedStyle.label);
      var operation = encodeURIComponent(selectedOperation.label);
      var po = encodeURIComponent(selectedPo.label);
      var color = encodeURIComponent(selectedColor.label);
      var jobid = encodeURIComponent(selectedJobs.value);
      var line = encodeURIComponent(
        selectedLineOption.value ? selectedLineOption.value : 0
      );
      var hour = encodeURIComponent(
        selectedHourOption.value ? selectedHourOption.value : 0
      );

      return instance
        .post(
          `ppc_linewise_output/get_po_list_by_buyer_season_style/${date}/${buyer}/${season}/${style}/${operation}/${po}/${color}/${line}/${jobid}/${hour}`
        )
        .then((res) => {
          console.log("JobsPoId", res.data.res);
          if (res.data.res === "Sewing not Inputed it") {
            toast.error(res.data.res);
            return;
          }
          setSubmitBtnEnDis(false);
          var result = JSON.parse(res.data.res);
          if (result) {
            setData(result);

            var totalProductionQty = 0;
            var totalSample = 0;
            var totalKilled = 0;
            var totalMissing = 0;

            result.map(function (e) {
              totalProductionQty += parseInt(
                e.ProductionQty ? e.ProductionQty : 0
              );
              totalSample += parseInt(e.Sample ? e.Sample : 0);
              totalKilled += parseInt(e.KilledQty ? e.KilledQty : 0);
              totalMissing += parseInt(e.MissingQty ? e.MissingQty : 0);
            });
            setTotalProduction(totalProductionQty);
            setTotalSample(totalSample);
            setTotalKilled(totalKilled);
            setTotalMissing(totalMissing);

            totalDisplayShowHide();
          } else {
            toast.error("No Data Found!!!");
          }
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  useEffect(() => {
    getDate();
    loadHour();
  }, []);

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDate(today);
    loadBuyerOptions(today);
    setCurrentDate(today);
  };

  const loadHour = () => {
    return instance
      .post(`Common/get_production_hour`)
      .then((res) => setHourOption(res.data.res));
  };

  const loadBuyerOptions = (date) => {
    return instance
      .post(`ppc_linewise_output/get_buyer_planned/${date}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var date = fromdate;
    var buyer = value;
    setSelectedStyle([]);
    setStyleOption(null);

    instance
      .post(`ppc_linewise_output/get_season_planned/${date}/${buyer}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (season) => {
    var date = fromdate;
    var buyer = selectedBuyer.value;
    var season = season;

    return instance
      .post(`ppc_linewise_output/get_style_planned/${date}/${buyer}/${season}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    var date = fromdate;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `ppc_linewise_output/get_Operation_planned/${date}/${buyerid}/${seasonid}/${styleid}`
      )
      .then((res) => setOperationValue(res.data.res));
  };

  const checkMasterData = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedOperation.value &&
      selectedPo.label &&
      selectedColor.label &&
      selectedJobs.value &&
      selectedHourOption.value
    ) {
      return true;
    } else {
      return false;
    }
  };

  const postAllData = () => {
    var DetailArray = [];

    data.forEach((elem) => {
      if (
        elem.ProductionQty > 0 ||
        elem.PreProduction > 0 ||
        elem.Sample > 0 ||
        elem.PreSample > 0 ||
        elem.KilledQty > 0 ||
        elem.PreKilledQty > 0 ||
        elem.MissingQty > 0 ||
        elem.PreMissingQty > 0 ||
        elem.hwip > 0 ||
        elem.hwipadjust > 0 ||
        elem.ShadingKillQty > 0
      ) {
        DetailArray.push({
          id: 0,
          orderId: elem.OrderId,
          productionoutputid: 0,
          lineid: parseInt(elem.lineId),
          size: elem.sizeName,
          productionqty: parseInt(elem.ProductionQty),
          hwip: parseInt(elem.hwip),
          hwipadjust: parseInt(elem.hwipadjust),
          sample: parseInt(elem.Sample),
          killedqty: parseInt(elem.KilledQty),
          missingqty: parseInt(elem.MissingQty),
          shadingkillqty: parseInt(elem.ShadingKillQty),
          pcd: elem.pcd ? elem.pcd : null,
          shipDate: elem.shipDate ? elem.shipDate : null,
          buyDate: elem.buyDate ? elem.buyDate : null,
          protoNo: elem.protoNo,
          setCode: elem.setCode,
          itemNumber: elem.itemNumber,
          jobsPoId: elem.jobsPoId,
          destinationPlace: elem.destinationPlace,
          deliveryPlace: elem.deliveryPlace,
          active: 1,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    var masterData = {};
    masterData.id = 0;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.style = selectedStyle.label;
    masterData.styleId = selectedStyle.value;
    masterData.operation = selectedOperation.label;
    masterData.jobid = selectedJobs.value;
    masterData.po = selectedPo.label;
    masterData.color = selectedColor.label ? selectedColor.label : "";
    masterData.date = fromdate;
    masterData.hourId = selectedHourOption.value;
    masterData.active = 1;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (data.length > 0 && DetailArray.length > 0) {
      instance
        .post(
          "ppc_linewise_output/Ppc_Production_Output_Master_Insert_blk",
          JSON.stringify(master)
        )
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            sendProductionDataToKafka_CPM(
              fromdate,
              selectedBuyer.value,
              selectedSeason.value,
              selectedStyle.value
            );
            // sendProductionDataToKafka_HeadOffice(vMasterId);
            // setData((prevMovies) => []);
            // resetForm();

            setSelectedPo({ label: "", value: "" });
            // setpoOption(null);
            setSelectedLineOption({ label: "", value: "" });
            setLineOption(null);
            setColorOption(null);
            setSelectedColor({ label: "", value: "" });
            setMasterId(null);

            // setFromDate(null);
            // getDate();
            setData([]);
            setTotalProduction(null);
            setTotalSample(null);
            setTotalKilled(null);
            setTotalMissing(null);
            setTotalDisplay(false);

            toast.success(`Successfully Saved`);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      toast.error(`Details data not found`);
    }
  };

  const sendProductionDataToKafka_CPM = (date, buyer, season, style) => {
    if (date && buyer && season && style) {
      instance
        .post(
          `ppc_linewise_output/send_production_data_to_cmp/${date}/${buyer}/${season}/${style}`
        )
        .then((res) => console.log("Success"));
    } else {
      console.log("Error to call API");
    }
  };

  const sendProductionDataToKafka_HeadOffice = (MasterId) => {
    if (MasterId) {
      instance
        .post(
          `ppc_linewise_output/send_production_data_to_head_office/${encodeURIComponent(
            MasterId
          )}`
        )
        .then((res) => console.log("Success"));
    } else {
      console.log("Error to call API");
    }
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "LINE NAME",
      field: "lineName",
    },
    {
      title: "SIZE",
      field: "sizeName",
    },

    {
      title: "ORDER QTY",
      field: "orderQty",
    },

    {
      title: "PLANNED QTY",
      field: "plannedQty",
    },
    {
      title: "LINE INPUT",
      field: "totalLineInput",
    },

    {
      title: "LINE BALANCE",
      field: "lineBalance",
    },
    {
      title: "TOTAL PROD. QTY",
      field: "totalProductionQty",
    },
    {
      title: "TOTAL HWIP QTY",
      field: "totalHwipQty",
    },
    {
      title: "TOTAL HWIP Adjust QTY",
      field: "totalHwipQtyAdjust",
    },
    {
      title: "HWIP Balance",
      field: "hwipBalance",
    },
    {
      title: "TOTAL SAMPLE",
      field: "totalSample",
    },
    {
      title: "TOTAL KILLED QTY",
      field: "totalKilledQty",
    },

    {
      title: "TOTAL MISS QTY",
      field: "totalMissingQty",
    },
    {
      title: "TOTAL Shading kill QTY",
      field: "totalShadingKillQty",
    },
    {
      title: "PRODUCTION",
      field: "ProductionQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.ProductionQty}
            onChange={(e) => {
              if (parseInt(props.lineBalance) >= 0) {
                var produc = 0;

                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = 0;
                } else {
                  value = e.target.value;
                }
                if (
                  parseInt(value) +
                    parseInt(props.Sample ? props.Sample : 0) +
                    parseInt(props.KilledQty ? props.KilledQty : 0) +
                    parseInt(props.MissingQty ? props.MissingQty : 0) +
                    parseInt(props.hwip ? props.hwip : 0) +
                    parseInt(props.ShadingKillQty ? props.ShadingKillQty : 0) >
                  parseInt(props.todaylineBalance)
                ) {
                  e.target.value = props.ProductionQty;
                  toast.error(
                    "Sample Qty + Production Qty + Given Qty Can't Greater than Line Input + Killed + Missing Qty...!"
                  );
                } else {
                  produc =
                    (totalProduction ? totalProduction : 0) +
                    parseInt(value ? value : 0) -
                    parseInt(props.ProductionQty ? props.ProductionQty : 0);
                  setTotalProduction(produc);
                  props.ProductionQty = parseInt(value);
                  setData((data) => [...data]);
                }
              } else {
                toast.error("You do not have available line balance...!");
              }
            }}
          />
        );
      },
    },

    {
      title: " Prod. HWIP Qty",
      field: "hwip",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.hwip}
            onChange={(e) => {
              if (parseInt(props.lineBalance) >= 0) {
                var produc = 0;

                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = 0;
                } else {
                  value = e.target.value;
                }
                if (
                  parseInt(value) +
                    parseInt(props.ProductionQty ? props.ProductionQty : 0) +
                    parseInt(props.Sample ? props.Sample : 0) +
                    parseInt(props.KilledQty ? props.KilledQty : 0) +
                    parseInt(props.MissingQty ? props.MissingQty : 0) +
                    parseInt(props.ShadingKillQty ? props.ShadingKillQty : 0) >
                  parseInt(props.todaylineBalance)
                ) {
                  e.target.value = props.hwip;
                  toast.error(
                    "Sample Qty + hwip + Production Qty + Given Qty Can't Greater than Line Input + Killed + Missing Qty...!"
                  );
                } else {
                  // produc =
                  //   (totalProduction ? totalProduction : 0) +
                  //   parseInt(value ? value : 0) -
                  //   parseInt(props.ProductionQty ? props.ProductionQty : 0);
                  // setTotalProduction(produc);
                  props.hwip = parseInt(value);
                  setData((data) => [...data]);
                }
              } else {
                toast.error("You do not have available line balance...!");
              }
            }}
          />
        );
      },
    },

    {
      title: " Adjust HWIP Qty",
      field: "hwipadjust",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.hwipadjust}
            onChange={(e) => {
              if (parseInt(props.hwipBalance) >= 0) {
                var produc = 0;

                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = 0;
                } else {
                  value = e.target.value;
                }
                if (parseInt(value) > parseInt(props.hwipBalance)) {
                  e.target.value = props.hwipadjust;
                  toast.error("Adjust Qty cannot be greater than HWIP Balance");
                } else {
                  props.hwipadjust = parseInt(value);
                  setData((data) => [...data]);
                }
              } else {
                toast.error("You do not have available HWIP balance...!");
              }
            }}
          />
        );
      },
    },

    {
      title: "INTERNAL SMP TEST QTY",
      field: "Sample",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            onWheel={(e) => e.target.blur()}
            style={inputStyle}
            defaultValue={props.Sample}
            onChange={(e) => {
              var ttlsample = 0;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var checkSample = props.Sample;
              if (
                parseInt(value) +
                  (props.ProductionQty !== null
                    ? parseInt(props.ProductionQty)
                    : 0) +
                  parseInt(props.KilledQty ? props.KilledQty : 0) +
                  parseInt(props.MissingQty ? props.MissingQty : 0) +
                  parseInt(props.hwip ? props.hwip : 0) +
                  parseInt(props.ShadingKillQty ? props.ShadingKillQty : 0) >
                parseInt(props.todaylineBalance)
              ) {
                e.target.value = props.Sample;
                toast.error(
                  "Sample Qty + Production Qty + Total Production Qty Can't Greater than Line Input + Killed + Missing Qty...!"
                );
              } else {
                ttlsample =
                  (totalSample ? totalSample : 0) +
                  parseInt(value ? value : 0) -
                  parseInt(props.Sample ? props.Sample : 0);
                setTotalSample(ttlsample);
                props.Sample = parseInt(value);
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },

    {
      title: "KILLED",
      field: "KilledQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            onWheel={(e) => e.target.blur()}
            style={inputStyle}
            defaultValue={props.KilledQty}
            onChange={(e) => {
              var ttlkilled = 0;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }

              if (
                parseInt(value) +
                  parseInt(props.ProductionQty ? props.ProductionQty : 0) +
                  parseInt(props.Sample ? props.Sample : 0) +
                  parseInt(props.MissingQty ? props.MissingQty : 0) +
                  parseInt(props.hwip ? props.hwip : 0) +
                  parseInt(props.ShadingKillQty ? props.ShadingKillQty : 0) >
                parseInt(props.todaylineBalance)
              ) {
                e.target.value = props.KilledQty;
                toast.error(
                  "Sample Qty + Production Qty + Total Production Qty Can't Greater than Line Input + Killed + Missing Qty...!"
                );
              } else {
                ttlkilled =
                  (totalKilled ? totalKilled : 0) +
                  parseInt(value ? value : 0) -
                  parseInt(props.KilledQty ? props.KilledQty : 0);
                setTotalKilled(ttlkilled);
                props.KilledQty = parseInt(value);
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },

    {
      title: "MISSING",
      field: "MissingQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            onWheel={(e) => e.target.blur()}
            style={inputStyle}
            defaultValue={props.MissingQty}
            onChange={(e) => {
              var ttlmissing = 0;
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }

              if (
                parseInt(value) +
                  (props.ProductionQty !== null
                    ? parseInt(props.ProductionQty)
                    : 0) +
                  parseInt(props.KilledQty ? props.KilledQty : 0) +
                  parseInt(props.Sample ? props.Sample : 0) +
                  parseInt(props.hwip ? props.hwip : 0) +
                  parseInt(props.ShadingKillQty ? props.ShadingKillQty : 0) >
                parseInt(props.todaylineBalance)
              ) {
                e.target.value = props.MissingQty;
                toast.error(
                  "Sample Qty + Production Qty + Total Production Qty Can't Greater than Line Input + Killed + Missing Qty...!"
                );
              } else {
                ttlmissing =
                  (totalMissing ? totalMissing : 0) +
                  parseInt(value ? value : 0) -
                  parseInt(props.MissingQty ? props.MissingQty : 0);
                setTotalMissing(ttlmissing);
                props.MissingQty = parseInt(value);
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },
    {
      title: "Shading Kill",
      field: "ShadingKillQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            onWheel={(e) => e.target.blur()}
            style={inputStyle}
            defaultValue={props.ShadingKillQty}
            onChange={(e) => {
              debugger;
              var ttlShading = 0;
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }

              if (
                parseInt(value) +
                  (props.ProductionQty !== null
                    ? parseInt(props.ProductionQty)
                    : 0) +
                  parseInt(props.KilledQty ? props.KilledQty : 0) +
                  parseInt(props.hwip ? props.hwip : 0) +
                  parseInt(props.Sample ? props.Sample : 0) >
                //  +
                // parseInt(props.ShadingKillQty ? props.ShadingKillQty : 0)
                parseInt(props.todaylineBalance)
              ) {
                e.target.value = props.ShadingKillQty;
                toast.error(
                  "Sample Qty + Production Qty + Total Production Qty Can't Greater than Line Input + Killed + Missing Qty...!"
                );
              } else {
                ttlShading =
                  (totalShading ? totalShading : 0) +
                  parseInt(value ? value : 0) -
                  parseInt(props.ShadingKillQty ? props.ShadingKillQty : 0);
                setTotalShading(ttlShading);
                props.ShadingKillQty = parseInt(value);
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },

    {
      title: "Buy Date",
      field: "buyDate",
    },
    // {
    //   title: "PCD",
    //   field: "pcd",
    // },
    {
      title: "Ship Date",
      field: "shipDate",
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

  const resetForm = (e) => {
    // e.preventDefault();
    reset({ fromdate: currentDate });
    setColorOption(null);
    setSelectedColor({ label: "", value: "" });
    setMasterId(null);
    setSelectedJobs({ label: "", value: "" });
    setJobs([]);
    setSubmitBtnEnDis(false);

    setStyleOption(null);
    setSelectedStyle([]);
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setBuyerOption(null);
    setSelectedBuyer({ label: "", value: "" });
    setOperationValue(null);
    setSelectedOperation({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSelectedLineOption({ label: "", value: "" });
    setSelectedHourOption({ label: "", value: "" });
    setLineOption(null);
    setpoOption(null);
    setFromDate(null);
    getDate();
    setData([]);
    setTotalProduction(null);
    setTotalSample(null);
    setTotalKilled(null);
    setTotalMissing(null);
    setTotalDisplay(false);
  };

  const totalDisplayShowHide = () => {
    var e = 0;
    if (e == 0) {
      setTotalDisplay(true);
    } else {
      setTotalDisplay(false);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Production Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      disabled={
                        globalValue.userid === "141" ||
                        globalValue.userid === "142" ||
                        globalValue.userid === "143"
                          ? false
                          : true
                      }
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      defaultValue={fromdate}
                      // value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
                        loadBuyerOptions(e.target.value);
                        setBuyerOption([]);
                        setSelectedBuyer({ label: "", value: "" });
                        setSeason([]);
                        setSelectedSeason({ label: "", value: "" });
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: "" });
                        setOperationValue([]);
                        setSelectedOperation({ label: "", value: "" });
                        setSelectedPo({ label: "", value: "" });
                        setpoOption([]);
                        setColorOption([]);
                        setSelectedColor({ label: "", value: "" });
                        setLineOption([]);
                        setSelectedLineOption({ label: "", value: "" });
                        setData([]);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setOperationValue([]);
                            setSelectedOperation({ label: "", value: "" });
                            setSelectedPo({ label: "", value: "" });
                            setpoOption([]);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setLineOption([]);
                            setSelectedLineOption({ label: "", value: "" });
                            setSelectedJobs({ label: "", value: "" });
                            setJobs([]);
                            setData([]);
                            setTotalProduction(null);
                            setTotalSample(null);
                            setTotalKilled(null);
                            setTotalMissing(null);
                            setTotalDisplay(false);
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
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeSeason(e.value);

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setOperationValue([]);
                              setSelectedOperation({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setLineOption([]);
                              setSelectedLineOption({ label: "", value: "" });
                              setData([]);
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

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Style :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });

                              handleChangeStyle(e.value);

                              setOperationValue([]);
                              setSelectedOperation({ label: "", value: "" });
                              setJobs([]);
                              setSelectedJobs({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setLineOption([]);
                              setSelectedLineOption({ label: "", value: "" });
                              setData([]);
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={operationValue ? operationValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              handleChangeOperation(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),
                              setSelectedPo({ label: "", value: "" }),
                              setpoOption([]),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setLineOption([]),
                              setSelectedLineOption({ label: "", value: "" }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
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
                    <label className="control-label required">Jobs:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="jobs"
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
                          options={jobs ? jobs : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              handleChangeJob(val.value),

                              setSelectedJobs({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedJobs.label,
                            value: selectedJobs.value,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">PO:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={pooption ? pooption : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              // handleChangeOperation(val.value),
                              handleChangePo(val.label),

                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setLineOption([]),
                              setSelectedLineOption({ label: "", value: "" }),
                              setData([])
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.label,
                              }),
                              handleChangeColor(val.label),
                              setLineOption([]),
                              setSelectedLineOption({ label: "", value: "" }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.label : "",
                          }}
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
                    <label className="control-label">Line:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={lineOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedLineOption({
                              label: e.label,
                              value: e.value,
                            });
                            setData([]);
                          }}
                          value={{
                            value: selectedLineOption.value,
                            label: selectedLineOption.label,
                          }}
                        />
                      )}
                      name="line"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Hour:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={hourOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedHourOption({
                              label: e.label,
                              value: e.value,
                            });
                            setData([]);
                          }}
                          value={{
                            value: selectedHourOption.value,
                            label: selectedHourOption.label,
                          }}
                        />
                      )}
                      name="line"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-6">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    disabled={data.length != null && data.length > 0}
                    onClick={loadSizeList}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>

            {/* New Row Added  */}
            {totalDisplay && (
              <div className="form-row bg-info pt-4">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label ">
                        Total Production:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="totalProduction"
                        multiple
                        value={totalProduction}
                        onChange={(e) => {
                          // setMarkerNote(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">Total Sample:</label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="totalSample"
                        multiple
                        value={totalSample}
                        onChange={(e) => {
                          // setMarkerNote(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">Total Killed:</label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="totalKilled"
                        multiple
                        value={totalKilled}
                        onChange={(e) => {
                          // setMarkerNote(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Total Missing:</label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="totalMissing"
                        multiple
                        value={totalMissing}
                        onChange={(e) => {
                          // setMarkerNote(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {data.length > 0 ? (
        <div>
          {/* <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                columns={columns}
                data={data}
                onRowClick={((evt, selectedRow) => setSelectedRow(selectedRow.tableData.id))}
                icons={tableIcons}
                
                options={{
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    fontSize: "10px",
                  },
                  maxBodyHeight: "500px",
                  
                  rowStyle: rowData => ({
                    backgroundColor: (selectedRow === rowData.tableData.id) ? '#f2e6d9' : '#FFF'
                  })

                  
                }}
              />
            </Grid>
          </Grid> */}

          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                columns={columns}
                data={data}
                onRowClick={(evt, selectedRow) =>
                  setSelectedRow(selectedRow.tableData.id)
                }
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  toolbar: true,
                  search: true,
                  paging: false,

                  headerStyle: {
                    padding: "0px",
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                  },
                  cellStyle: {
                    backgroundColor: "white",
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
                  maxBodyHeight: "900px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  rowStyle: (rowData) => ({
                    backgroundColor:
                      selectedRow === rowData.tableData.id ? "#f2e6d9" : "#FFF",
                  }),
                }}
              />
            </Grid>
          </Grid>

          <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      setSubmitBtnEnDis(true);
                      postAllData();
                    }}
                    disabled={submitBtnEnDis}
                    // onClick={postAllData}
                    // disabled={masterId}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
export default CreateSwingpRroductionOutputEntry;
