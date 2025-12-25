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

function EditCuttingToSection() {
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

  const [masterId, setMasterId] = useState(null);
  const [smv, setSMV] = useState(0);
  const [todaysProduction, setToDaysProduction] = useState(false);
  const [totalIssue, setTotalIssue] = useState(false);
  const [challanNo, setChallanNo] = useState(null);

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

  const loadLine = () => {
    return instance.post(`Common/GetDropDownLine`).then((res) => {
      setLineOption(res.data.res);
    });
  };

  const loadSizeList = () => {
    if (challanNo == null || challanNo == undefined || challanNo == "") {
      setToDaysProduction(false);
      setTotalIssue(true);
    } else {
      setToDaysProduction(true);
      setTotalIssue(false);
    }

    debugger;
    if (checkMasterData()) {
      var date = fromdate;
      var buyer = selectedBuyer.value;
      var season = selectedSeason.value;
      var style = selectedStyle.label;
      var operation = selectedOperation.label;
      var chalanNo =
        challanNo == null || challanNo == undefined || challanNo == ""
          ? 0
          : challanNo;
      // selectedPo.label;
      var color = 0;
      // selectedColor.label;
      var line = selectedLineOption.value ? selectedLineOption.value : 0;

      return instance
        .post(
          `sewing_line/get_order_size_list_sewing_entry/${encodeURIComponent(
            date
          )}/${encodeURIComponent(buyer)}/${encodeURIComponent(
            season
          )}/${encodeURIComponent(style)}/${encodeURIComponent(
            operation
          )}/${encodeURIComponent(chalanNo)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(line)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          setData(result);
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  useEffect(() => {
    getDate();
    loadBuyerOptions();
    loadLine();
  }, []);

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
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
      // selectedPo.label &&
      // selectedColor.label &&
      selectedLineOption.label &&
      challanNo
    ) {
      return true;
    } else {
      return false;
    }
  };

  const postAllData = () => {
    const masterData = {};
    masterData.id = 0;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.style = selectedStyle.label;
    masterData.operation = selectedOperation.label;
    masterData.po = selectedPo.label;
    masterData.color = selectedColor.label;
    masterData.challanNo = challanNo;
    masterData.date = fromdate;
    masterData.active = 1;
    const master = { ...masterData, ...globalValue };
    console.log(data);

    instance
      .post(
        "sewing_line/Ppc_Sewing_Input_Master_Insert",
        JSON.stringify(master)
      )
      .then((res) => {
        setMasterId(parseInt(res.data.res));
        toast.success(`Successfully Saved`);

        if (data.length > 0) {
          data.forEach((elem) => {
            if (elem.issueQty !== null && elem.cutNumber !== null) {
              instance
                .post(
                  "sewing_line/Ppc_Sewing_Input_Details_Insert",
                  JSON.stringify({
                    id: 0,
                    swingInputId: parseInt(res.data.res),
                    lineid: parseInt(elem.lineId),
                    poNo: elem.po,
                    color: elem.color,
                    size: elem.sizeName,
                    issueqty: parseInt(elem.issueQty),
                    cutnumber: parseInt(elem.cutNumber),
                    active: 1,
                    userid: globalValue.userid,
                    adloginid: globalValue.adloginid,
                  })
                )
                .then((res) => {
                  // setData((prevMovies) => []);
                  resetForm();
                });
            }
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
      title: "LINE NAME",
      field: "lineName",
    },
    {
      title: "PO NO",
      field: "po",
    },
    {
      title: "COLOR",
      field: "color",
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
      title: "TOTAL ISSUE. QTY",
      field: "totalIssueQty",
    },

    {
      title: "TODAY'S ISSUE. QTY",
      field: "todaysProduction",
    },

    {
      title: "ISSUE QTY",
      field: "issueQty",
      hidden: totalIssue,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            readOnly={
              challanNo == "" || challanNo == null || challanNo == undefined
                ? true
                : false
            }
            style={inputStyle}
            defaultValue={props.issueQty}
            onChange={(e) => {
              if (props.cutNumber !== null) {
                debugger;
                data.forEach((element) => {
                  if (element.tableData.id === props.tableData.id) {
                    element.issueQty = parseInt(e.target.value);
                  }
                });
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },
    {
      title: "CUT NUMBER",
      field: "cutNumber",

      render: (props, olddata) => {
        return (
          <input
            type="number"
            // disabled="true"
            // readOnly="true"
            // disabled={props.todaysProduction > 0 ? true : false}
            //  disabled={ parseInt(props.todaysProduction) >= parseInt(props.issueQty==null?0:props.issueQty) ? false : true}
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.cutNumber}
            onChange={(e) => {
              // onBlur={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = "";
              } else {
                value = e.target.value;
                props.cutNumber = e.target.value;
                setData((data) => [...data]);
              }
              props.cutNumber = value;
              props.cutNumber = e.target.value;
              setData((data) => [...data]);
              //  }
            }}
          />
        );
      },
    },
  ];

  const resetForm = (e) => {
    // e.preventDefault();
    reset({ fromdate: currentDate, challanNo: null });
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
    setChallanNo(null);
    setChallanNo("");
    setpoOption(null);
    setFromDate(null);
    setTotalIssue(false);
    setToDaysProduction(false);
    getDate();
    setData([]);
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

              {/* <div className="form-group col-md-3">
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
              </div> */}

              {/* <div className="form-group col-md-3">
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
              </div> */}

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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Challan No:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      readOnly={data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="layQty"
                      min="0"
                      step="0.01"
                      value={challanNo}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setChallanNo(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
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

            <div className="form-row">
              {/* <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button className="btn btn-primary" 
                  disabled = {data.length>0}
                   onClick={loadSizeList}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                
                </div>
              </div> */}
            </div>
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

          {totalIssue == false ? (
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
          ) : null}
        </div>
      ) : null}
    </>
  );
}
export default EditCuttingToSection;
