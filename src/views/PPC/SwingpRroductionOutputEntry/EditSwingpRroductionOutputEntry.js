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

function EditSwingpRroductionOutputEntry() {
  const history = useHistory();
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

  const [percent, setPercent] = useState(3);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  const [totalProduction, setTotalProduction] = useState(null);
  const [totalSample, setTotalSample] = useState(null);
  const [totalKilled, setTotalKilled] = useState(null);
  const [totalMissing, setTotalMissing] = useState(null);

  const [data, setData] = useState([]);
  const [selectedPOList, setSelectedPOList] = useState([]);

  const [currentDate, setCurrentDate] = useState(null);
  const [fromdate, setFromDate] = useState(null);

  const handleChangeOperation = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(
        `ppc_linewise_output/get_order_po/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setpoOption(res.data.res);
      });
  };

  const handleChangePo = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;
    var operation = selectedOperation.label;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(
        `ppc_linewise_output/get_order_po_color/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  debugger;
  const loadLine = () => {
    return instance.post(`Common/GetDropDownLine`).then((res) => {
      setLineOption(res.data.res);
    });
  };
  // $(function () {
  //   var dtToday = new Date();
  //   dtToday.setDate(dtToday.getDate() - 2);
  //   var month = dtToday.getMonth() + 1;
  //   var day = dtToday.getDate();
  //   var year = dtToday.getFullYear();
  //   if (month < 10)
  //     month = '0' + month.toString();
  //   if (day < 10)
  //     day = '0' + day.toString();

  //   var Today = new Date();
  //   var Todaymonth = Today.getMonth() + 1;
  //   var Todayday = Today.getDate();
  //   var Todayyear = Today.getFullYear();
  //   if (Todaymonth < 10)
  //     Todaymonth = '0' + Todaymonth.toString();
  //   if (Todayday < 10)
  //     Todayday = '0' + Todayday.toString();

  //   var minDate = year + '-' + month + '-' + day;
  //   var maxDate = Todayyear + '-' + Todaymonth + '-' + Todayday;

  //   $('#fromdate').attr('min', minDate);
  //   $('#fromdate').attr('max', maxDate);

  // });

  const loadSizeList = () => {
    debugger;
    if (checkMasterData()) {
      var date = fromdate;
      var buyer = selectedBuyer.value;
      var season = selectedSeason.value;
      var style = selectedStyle.label;
      var operation = selectedOperation.label;
      var po = selectedPo.label;
      var color = selectedColor.label;
      var line = selectedLineOption.value ? selectedLineOption.value : 0;

      return instance
        .post(
          `ppc_linewise_output/get_order_size_list_output_entry/${date}/${buyer}/${season}/${style}/${operation}/${po}/${color}/${line}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          setData(result);

          var totalProductionQty = 0;
          var totalSample = 0;
          var totalKilled = 0;
          var totalMissing = 0;
          debugger;
          result.map(function (e) {
            totalProductionQty += parseInt(e.ProductionQty);
            totalSample += parseInt(e.Sample);
            totalKilled += parseInt(e.KilledQty);
            totalMissing += parseInt(e.MissingQty);
          });
          setTotalProduction(totalProductionQty);
          setTotalSample(totalSample);
          setTotalKilled(totalKilled);
          setTotalMissing(totalMissing);

          totalDisplayShowHide();
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  useEffect(() => {
    getDate();
    loadBuyerOptions();
    loadLine();
    setTotalDisplay(false);
  }, []);

  const getDate = () => {
    let d = new Date();
    d.setDate(d.getDate() - 1);
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDate(today);
    setCurrentDate(today);
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle([]);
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

  const checkMasterData = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedOperation.value &&
      selectedPo.label &&
      selectedColor.label &&
      selectedLineOption.label
    ) {
      return true;
    } else {
      return false;
    }
  };

  const postAllData = () => {
    debugger;
    const masterData = {};
    masterData.id = 0;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.style = selectedStyle.label;
    masterData.styleId = selectedStyle.value;
    masterData.operation = selectedOperation.label;
    masterData.po = selectedPo.label;
    masterData.color = selectedColor.label ? selectedColor.label : "";
    masterData.date = fromdate;
    masterData.active = 1;
    const master = { ...masterData, ...globalValue };
    console.log(data);

    instance
      .post(
        "ppc_linewise_output/Ppc_Production_Output_Master_Insert",
        JSON.stringify(master)
      )
      .then((res) => {
        setMasterId(parseInt(res.data.res));
        toast.success(`Successfully Saved`);

        if (data.length > 0) {
          data.forEach((elem) => {
            // if (elem.tableData.checked) {
            instance
              .post(
                "ppc_linewise_output/Ppc_Production_Output_Details_Insert",
                JSON.stringify({
                  id: 0,
                  productionoutputid: parseInt(res.data.res),
                  lineid: parseInt(elem.lineId),
                  size: elem.sizeName,
                  productionqty: parseInt(elem.ProductionQty),
                  sample: parseInt(elem.Sample),
                  killedqty: parseInt(elem.KilledQty),
                  missingqty: parseInt(elem.MissingQty),
                  active: 1,
                  userid: globalValue.userid,
                  adloginid: globalValue.adloginid,
                })
              )
              .then((res) => {
                // setData((prevMovies) => []);
                resetForm();
              });
            // }
          });
        } else {
          toast.error(`Details data not found`);
        }
      });
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Line Name",
      field: "lineName",
    },
    {
      title: "Size",
      field: "sizeName",
    },

    {
      title: "Line Input",
      field: "totalLineInput",
    },
    {
      title: "Order Qty",
      field: "orderQty",
    },

    {
      title: "Total Prod. Qty",
      field: "totalProductionQty",
    },
    {
      title: "Total Sample",
      field: "totalSample",
    },

    {
      title: "Total Killed Qty",
      field: "totalKilledQty",
    },

    {
      title: "Total Miss Qty",
      field: "totalMissingQty",
    },

    {
      title: "Production",
      field: "ProductionQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.ProductionQty}
            onChange={(e) => {
              debugger;
              var totalproduction = 0;
              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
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
                      (props.Sample !== null ? parseInt(props.Sample) : 0) >
                    parseInt(props.totalLineInput)
                  ) {
                    element.ProductionQty =
                      parseInt(props.totalLineInput) -
                      (props.Sample !== null ? parseInt(props.Sample) : 0);
                    props.ProductionQty =
                      parseInt(props.totalLineInput) -
                      (props.Sample !== null ? parseInt(props.Sample) : 0);
                    e.target.value =
                      parseInt(props.totalLineInput) -
                      (props.Sample !== null ? parseInt(props.Sample) : 0);
                    toast.error(
                      "Sample Qty + Production Qty Can't Greater than Line Input Qty...!"
                    );
                  } else {
                    element.ProductionQty = parseInt(value);
                  }
                }
                // totalproduction = totalproduction + element.ProductionQty;
                totalproduction =
                  parseInt(totalproduction) + parseInt(element.ProductionQty);
              });
              setTotalProduction(totalproduction);
              setData((data) => [...data]);
            }}
          />
        );
      },
    },

    {
      title: "Sample",
      field: "Sample",
      render: (props, olddata) => {
        return (
          <input
            onWheel={(e) => e.target.blur()}
            type="number"
            style={inputStyle}
            defaultValue={props.Sample}
            onBlur={(e) => {
              var totalsample = 0;
              data.forEach((element) => {
                debugger;
                if (element.tableData.id === props.tableData.id) {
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
                  /////////////////////
                  if (
                    parseInt(value) +
                      (props.ProductionQty !== null
                        ? parseInt(props.ProductionQty)
                        : 0) >
                    parseInt(props.totalLineInput)
                  ) {
                    element.Sample = checkSample;
                    props.Sample = checkSample;
                    e.target.value = checkSample;
                    // element.Sample =
                    //   parseInt(props.totalLineInput) -
                    //   (props.ProductionQty !== null
                    //     ? parseInt(props.ProductionQty)
                    //     : 0);
                    // props.Sample =
                    //   parseInt(props.totalLineInput) -
                    //   (props.ProductionQty !== null
                    //     ? parseInt(props.ProductionQty)
                    //     : 0);
                    // e.target.value =
                    //   parseInt(props.totalLineInput) -
                    //   (props.ProductionQty !== null
                    //     ? parseInt(props.ProductionQty)
                    //     : 0);
                    toast.error(
                      "Sample Qty + Production Qty Can't Greater than Line Input Qty...!"
                    );
                  } else {
                    ///////////////
                    element.Sample = parseInt(value);
                  }
                }
                totalsample = totalsample + element.Sample;
              });
              setTotalSample(totalsample);
              setData((data) => [...data]);
            }}
          />
        );
      },
    },

    {
      title: "Killed",
      field: "KilledQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            onWheel={(e) => e.target.blur()}
            style={inputStyle}
            defaultValue={props.KilledQty}
            onChange={(e) => {
              var totalkilled = 0;
              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  if (
                    e.target.value == "" ||
                    e.target.value == "undefined" ||
                    e.target.value == undefined
                  ) {
                    var value = 0;
                  } else {
                    value = e.target.value;
                  }
                  element.KilledQty = parseInt(value);
                }
                totalkilled = totalkilled + element.KilledQty;
              });
              setTotalKilled(totalkilled);
              setData((data) => [...data]);
            }}
          />
        );
      },
    },

    {
      title: "Missing",
      field: "MissingQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            onWheel={(e) => e.target.blur()}
            style={inputStyle}
            defaultValue={props.MissingQty}
            onChange={(e) => {
              var totalmissing = 0;
              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  if (
                    e.target.value == "" ||
                    e.target.value == "undefined" ||
                    e.target.value == undefined
                  ) {
                    var value = 0;
                  } else {
                    value = e.target.value;
                  }
                  element.MissingQty = parseInt(value);
                }
                totalmissing = totalmissing + element.MissingQty;
              });
              setTotalMissing(totalmissing);
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
  ];

  const resetForm = (e) => {
    // e.preventDefault();
    reset({ fromdate: currentDate });
    setColorOption(null);
    setMasterId(null);
    setSelectedColor({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle([]);
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setOperationValue(null);
    setSelectedOperation({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSelectedLineOption({ label: "", value: "" });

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
                    <label className="control-label">Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      defaultValue={fromdate}
                      // value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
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

                            setTotalProduction(null);
                            setTotalSample(null);
                            setTotalKilled(null);
                            setTotalMissing(null);
                            setTotalDisplay(false);

                            setData([]);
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
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });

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
                              //   handleChangeColor(val.label),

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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Line:</label>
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
            </div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    disabled={data.length > 0}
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
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                columns={columns}
                data={data}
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
                  maxBodyHeight: "300px",

                  //selection: true,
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
                    onClick={postAllData}
                    disabled={masterId}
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
export default EditSwingpRroductionOutputEntry;
