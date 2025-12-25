import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";

function SwingInputReviseEntry() {
  const history = useHistory();

  const inputStyle = {
    // width: "100%",
    // height: "30px",
    // border: "1px solid #ced4da",
    // borderRadius: "0.25rem",
    // color: "black",
    // backgroundColor: "white",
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

  const [shadeTotalQty, setShadeTotalQty] = useState("");

  const [tableId, setTableId] = useState(null);
  const [masterId, setMasterId] = useState(null);
  const [smv, setSMV] = useState(0);
  const [todaysProduction, setToDaysProduction] = useState(false);
  const [nData, setnData] = useState();
  const [blankArray, setBlankArray] = useState([]);
  const [totalIssue, setTotalIssue] = useState(false);
  const [challanNo, setChallanNo] = useState(null);
  const [inputtime, setInputtime] = useState(null);
  const [sewingDetailsId, setSewingDetailsId] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const [shadewiseQtyShow, setShadewiseQtyShow] = useState(false);
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [shadeName, setShadeName] = useState("");
  const [shadeIssueQty, setShadeIssueQty] = useState(null);
  const [totalIssueQty, setTotalIssueQty] = useState(0);
  const [totalDisplay, setTotalDisplay] = useState(false);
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
  const [percent, setPercent] = useState(3);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [data, setData] = useState([]);
  const [shadewiseData, setShadewiseData] = useState([]);
  const [selectedPOList, setSelectedPOList] = useState([]);
  const [newData, setNewData] = useState([]);
  const [currentDate, setCurrentDate] = useState(null);
  const [fromdate, setFromDate] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [selectedJobs, setSelectedJobs] = useState({
    label: "",
    value: "",
  });
  const [challanNoOption, setChallanNoOption] = useState([]);
  const [selectedChallanNo, setSelectedChallanNo] = useState({
    label: "",
    value: "",
  });
  const [dateOption, setDateOption] = useState([]);
  const [selectedDate, setSelectedDate] = useState({
    label: "",
    value: "",
  });
  const [isFinal, setIsFinal] = useState(0);
  const [submitBtnEnDis, setSubmitBtnEnDis] = useState(false);
  const [jobDate, setJobDate] = useState();
  const [comments, setComments] = useState("");

  const loadSizeList = async () => {
    if (
      selectedChallanNo.value == null ||
      selectedChallanNo.value == undefined ||
      selectedChallanNo.value == ""
    ) {
      setToDaysProduction(false);
      setTotalIssue(true);
    } else {
      setToDaysProduction(true);
      setTotalIssue(false);
    }

    if (checkMasterData()) {
      var date = selectedDate.label;
      var buyer = selectedBuyer.value;
      var season = selectedSeason.value;
      var style = selectedStyle.value;
      var operation = selectedOperation.label;
      var chalanNo = selectedChallanNo.value;
      var jobId = selectedJobs.value;

      const res = await instance.post(
        //`sewing_line/get_size_list_swing_entry/${date}/${buyer}/${season}/${style}/${operation}/${chalanNo}` ///${po}/${color}/${line}
        `sewing_line/get_size_list_swing_revise_entry/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(
          jobId
        )}/${encodeURIComponent(chalanNo)}/${encodeURIComponent(date)}`
      );
      if (res.data.res) {
        setSubmitBtnEnDis(false);
        var result_1 = JSON.parse(res.data.res);
        setData(result_1);
        setComments(result_1[0].Comments);
        // var totalissueqty = 0;
        // result_1.map(function (e) {
        //   totalissueqty += parseInt(e.issueQty ? e.issueQty : 0);
        // });
        // setTotalIssueQty(totalissueqty);
        setTotalDisplay(true);

        // if (result_1[0].IsFinal == 1) {
        //   setSubmitBtnEnDis(true);
        //   setIsFinal(1);
        // }
      } else {
        toast.error("No Data Found ...!!!");
      }
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  useEffect(() => {
    // loadCalenderData();
    getDate();
  }, []);

  const handleClose = () => {
    setShadewiseQtyShow(false);
    // setShadewiseData([]);
    // setNewData([]);
    setShadeName("");
    setShadeIssueQty("");
    setShadeTotalQty("");
  };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;

    setJobDate(day + month + year.substring(2, 4));

    setFromDate(today);
    //loadBuyerOptions(today);
    loadBuyerOptions();
    setCurrentDate(today);
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (season) => {
    var date = fromdate;
    var buyer = selectedBuyer.value;
    var season = season;

    return instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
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

  const loadChallanNo = (value) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = selectedOperation.label;
    instance
      .post(
        `sewing_line/get_sewing_challanNo_list/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(value)}`
      )
      .then((res) => setChallanNoOption(res.data.res));
  };

  const loadDate = (value) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = selectedOperation.label;
    var jobs = selectedJobs.value;
    instance
      .post(
        `sewing_line/get_sewing_date_list/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(
          jobs
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => {
        setDateOption(res.data.res);
      });
  };

  const handelChangeProductionComplete = (e) => {
    if (e.target.checked == true) {
      setIsFinal(1);
    } else {
      setIsFinal(0);
    }
  };

  const checkMasterData = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedOperation.value &&
      selectedChallanNo.value &&
      selectedDate.value &&
      selectedJobs.value
    ) {
      return true;
    } else {
      return false;
    }
  };

  function debounce(func, timeout = 500) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        func.apply(this, args);
      }, timeout);
    };
  }

  const processChange = debounce(() => postAllData());

  const postAllData = () => {
    debugger;
    const masterData = {};
    masterData.id = parseInt(data[0].reviseMasterId);
    masterData.sewingMasterId = data[0].SewingMstId;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.style = selectedStyle.label;
    masterData.operation = selectedOperation.label;
    masterData.jobid = selectedJobs.value;
    masterData.po = "";
    masterData.color = "";
    masterData.challanNo = selectedChallanNo.label;
    masterData.date = selectedDate.label;
    masterData.inputTime = inputtime;
    masterData.active = 1;
    masterData.isfinal = isFinal ? isFinal : 0;
    masterData.comments = comments;

    const master = { ...masterData, ...globalValue };
    debugger
    if (comments) {
      if (totalIssueQty > 0) {
        instance
          .post(
            "sewing_line/Ppc_Revise_Sewing_Input_Master_Insert",
            JSON.stringify(master)
          )
          .then((res) => {
            setMasterId(parseInt(res.data.res));
            toast.success(`Successfully Saved`);
            debugger
            data.forEach((elem) => {
              if (elem.reviseQty !== null && elem.reviseQty > 0) {
                instance
                  .post(
                    "sewing_line/Ppc_Revise_Sewing_Input_Details_Insert",
                    JSON.stringify({
                      id: parseInt(elem.reviseDetailsId),
                      swingInputId: parseInt(res.data.res),
                      sewingDetailsId: parseInt(elem.SewingDetailsId),
                      lineid: parseInt(elem.lineId),
                      orderId: elem.OrderId,
                      poNo: elem.po,
                      color: elem.color,
                      size: elem.sizeName,
                      patternNumber: "",
                      issueqty: parseInt(elem.reviseQty),
                      cutnumber: "",
                      pcd: null,
                      shipDate: elem.shipDate,
                      buyDate: elem.buyDate,
                      protoNo: elem.protoNo,
                      setCode: elem.setCode,
                      itemNumber: elem.itemNumber,
                      jobsPoId: elem.jobsPoId,
                      destinationPlace: elem.destinationPlace,
                      deliveryPlace: elem.deliveryPlace,
                      active: 1,
                      userid: globalValue.userid,
                      adloginid: globalValue.adloginid,
                    })
                  )
                  .then((res) => { });
              }
            });

            postResetForm();
            setSubmitBtnEnDis(false);
          });
      } else {
        toast.error(`Details data not found`);
        setSubmitBtnEnDis(false);
      }
    } else {
      toast.error("Please enter all required filed");
      setSubmitBtnEnDis(false);

      // toast.error("Please enter a value");
    }
    // loadSizeList();
  };

  var columns = [
    {
      width: "2%",
      title: "SL",
      field: "sl",

      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      // width: "4%",
      title: "LINE",
      field: "lineName",
    },
    {
      // width: "10%",
      title: "PO",
      field: "po",
    },
    {
      // width: "10%",
      title: "COLOR",
      field: "color",
    },
    {
      // width: "10%",
      title: "SIZE",
      field: "sizeName",
    },

    {
      // width: "4%",
      title: "ORDER QTY",
      field: "orderQty",
    },
    //40
    {
      //  width: "5%",
      title: "CUT QTY",
      field: "cuttingQty",
    },

    {
      // width: "5%",
      title: "ISSUE QTY",
      field: "issueQty",
    },
    // { width: "5%", title: "P. Killed QTY", field: "KilledQty" },
    // { width: "5%", title: "P. Missing Qty", field: "MissingQty" },

    {
      width: "10%",
      title: "REVISED QTY",
      field: "issueQty",
      render: (props, olddata) => {
        return (
          <input
            id="reviseQty"
            type="number"
            onWheel={(e) => e.target.blur()}
            defaultValue={props.reviseQty}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            onBlur={(e) => {
              const checkBalance = props.reviseQty;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              if (parseInt(value) > parseInt(props.issueQty)) {
                toast.error("Issue Qty Can't Greater than Cutting Qty...!");
                props.reviseQty = checkBalance;
                e.target.value = checkBalance;
                setData((data) => [...data]);
              } else {
                props.reviseQty = parseInt(e.target.value);
                setData((data) => [...data]);
              }

              var total = 0;
              data.forEach((e) => {
                var vIssueQty = e.reviseQty ? e.reviseQty : 0;
                total = parseInt(total) + parseInt(vIssueQty);
              });
              setTotalIssueQty(parseInt(total));
            }}
          />
        );
      },
    },

    {
      // width: "5%",
      title: "Buy Date",
      field: "buyDate",
    },
    {
      // width: "5%",
      title: "Ship Date",
      field: "shipDate",
    },
    {
      // width: "5%",
      title: "Proto No",
      field: "protoNo",
    },
    {
      //  width: "5%",
      title: "Set Code",
      field: "setCode",
    },
    {
      // width: "5%",
      title: "Item Number",
      field: "itemNumber",
    },
    {
      // width: "5%",
      title: "Destination Place",
      field: "destinationPlace",
    },
    {
      // width: "5%",
      title: "Delivery Place",
      field: "deliveryPlace",
    },
  ];

  const resetForm = (e) => {
    // e.preventDefault();
    reset({ fromdate: currentDate });
    setSubmitBtnEnDis(false);
    setColorOption(null);
    setMasterId(null);
    setSelectedColor({ label: "", value: "" });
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
    setSelectedChallanNo({ label: "", value: "" });
    setChallanNoOption([]);
    setSelectedDate({ label: "", value: "" });
    setDateOption([]);
    setJobDate("");
    setIsFinal(0);
    setChallanNo("");
    setLineOption(null);
    setpoOption(null);
    setFromDate(null);
    setTotalIssue(false);
    setToDaysProduction(false);
    getDate();
    setData([]);
    setTotalDisplay(false);
    setSelectedJobs({ label: "", value: "" });
    setJobs(null);
    setTotalIssueQty(null);
    setComments("");
  };

  const postResetForm = (e) => {
    // e.preventDefault();
    reset({ fromdate: currentDate });
    setSubmitBtnEnDis(false);
    setMasterId(null);
    setSelectedDate({ label: "", value: "" });
    setFromDate(null);
    getDate();
    setData([]);
    setTotalIssueQty(null);
    setComments("");
    setTotalDisplay(false);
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
                            setData([]);
                            setChallanNo("");
                            setSelectedJobs({ label: "", value: "" });
                            setJobs(null);
                            setSelectedChallanNo({ label: "", value: "" });
                            setChallanNoOption([]);
                            setSelectedDate({ label: "", value: "" });
                            setDateOption([]);
                            setComments("");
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
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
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
                              setChallanNo("");
                              setSelectedJobs({ label: "", value: "" });
                              setJobs(null);
                              setSelectedChallanNo({ label: "", value: "" });
                              setChallanNoOption([]);
                              setSelectedDate({ label: "", value: "" });
                              setDateOption([]);
                              setTotalDisplay(false);
                              setComments("");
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
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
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
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setLineOption([]);
                              setSelectedLineOption({ label: "", value: "" });
                              setData([]);
                              setChallanNo("");
                              setSelectedJobs({ label: "", value: "" });
                              setJobs(null);
                              setSelectedChallanNo({ label: "", value: "" });
                              setChallanNoOption([]);
                              setSelectedDate({ label: "", value: "" });
                              setDateOption([]);
                              setTotalDisplay(false);
                              setComments("");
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
                              setData([]),
                              setChallanNo(""),
                              setSelectedJobs({ label: "", value: "" }),
                              setJobs(null),
                              setSelectedChallanNo({ label: "", value: "" }),
                              setChallanNoOption([]),
                              setSelectedDate({ label: "", value: "" }),
                              setDateOption([]),
                              setComments("")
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
            </div>

            <div className="form-row">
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
                              loadChallanNo(val.value),
                              setSelectedJobs({
                                label: val.label,
                                value: val.value,
                              }),
                              setIsFinal(0),
                              setData([]),
                              setSelectedChallanNo({ label: "", value: "" }),
                              setChallanNoOption([]),
                              setSelectedDate({ label: "", value: "" }),
                              setDateOption([]),
                              setComments("")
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
                    <label className="control-label required">
                      Challan No:
                    </label>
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
                          options={challanNoOption ? challanNoOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              loadDate(val.value),
                              setSelectedChallanNo({
                                label: val.label,
                                value: val.value,
                              }),
                              setIsFinal(0),
                              setData([]),
                              setComments(""),
                              setSelectedDate({ label: "", value: "" }),
                              setDateOption([])
                            )
                          }
                          value={{
                            label: selectedChallanNo.label,
                            value: selectedChallanNo.value,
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
                    <label className="control-label required">Date:</label>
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
                          options={dateOption ? dateOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              loadDate(val.value),
                              setSelectedDate({
                                label: val.label,
                                value: val.value,
                              }),
                              setIsFinal(0),
                              setData([]),
                              setTotalIssueQty(0),
                              setComments("")
                            )
                          }
                          value={{
                            label: selectedDate.label,
                            value: selectedDate.value,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    disabled={data && data.length > 0}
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

            {data.length > 0 && (
              <div className="form-row ">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Revise Reason:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <textarea
                        id="comments"
                        name="comments"
                        rows="3"
                        style={{ width: "100%" }}
                        value={comments}
                        onChange={(e) => {
                          setComments(e.target.value);
                        }}
                      ></textarea>
                    </div>
                  </div>
                </div>
                <div className="col-md-6"></div>
                <div className="form-group col-md-3">
                  <div className="row  bg-info p-2 mr-5 ">
                    <div className="col-lg-5 text-right">
                      <label className="control-label">Total IssueQty:</label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={totalIssueQty}
                        ref={register({ required: true })}
                        onChange={(e) => { }}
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
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                columns={columns}
                data={data}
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
                  tableLayout: "fixed",
                  headerStyle: {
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
                    position: "sticky",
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
                  // maxBodyHeight: "900px",
                  maxBodyHeight: "450px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
          {totalIssue == false ? (
            <div>
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={(e) => {
                        setSubmitBtnEnDis(true);
                        processChange();
                      }}
                      disabled={submitBtnEnDis}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
export default SwingInputReviseEntry;
