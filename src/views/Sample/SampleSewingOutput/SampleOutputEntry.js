import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";

function SampleOutputEntry() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    borderRadius: "5px",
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
  const { register, control, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [requisitionOption, setRequisitionOption] = useState();
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: "",
  });

  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });

  const [generalEmployeeOption, setGeneralEmployeeOption] = useState();
  const [jobOption, setJobOption] = useState();
  const [selectedJob, setSelectedJob] = useState({
    label: "",
    value: "",
  });

  const [requisitionInfo, setRequisitionInfo] = useState([]);
  const [buyer, setBuyer] = useState("");
  const [season, setSeason] = useState("");
  const [style, setStyle] = useState("");
  const [model, setModel] = useState("");

  const [totalIssue, setTotalIssue] = useState(false);
  const [inputtime, setInputtime] = useState(null);
  const globalValue = useContext(GlobalValue);
  const [totalIssueQty, setTotalIssueQty] = useState(0);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [data, setData] = useState([]);
  const [currentDate, setCurrentDate] = useState(null);
  const [fromdate, setFromDate] = useState(null);
  const [isFinal, setIsFinal] = useState(0);
  const [submitBtnEnDis, setSubmitBtnEnDis] = useState(false);
  const [jobDate, setJobDate] = useState();

  const loadSizeList = () => {
    if (
      selectedRequisition.value &&
      selectedGmtColor.value &&
      selectedJob.value
    ) {
      return instance
        .post(
          `SampleSewingInput/get_sizelist_by_requisition_color_for_output/${encodeURIComponent(
            selectedRequisition.value
          )}/${encodeURIComponent(selectedGmtColor.value)}/${encodeURIComponent(
            selectedJob.value
          )}`
        )
        .then((res) => {
          if (res.data.res) {
            setSubmitBtnEnDis(false);
            var result = JSON.parse(res.data.res);
            setData(result);
            var totalissueqty = 0;
            result.map(function (e) {
              totalissueqty += parseInt(e.issueQty ? e.issueQty : 0);
            });
            setTotalIssueQty(totalissueqty);
            setInputtime(result[0].inputtime);

            setTotalDisplay(true);

            if (result[0].IsFinal == 1) {
              setSubmitBtnEnDis(true);
              setIsFinal(1);
            }
          } else {
            toast.error("No Data Found ...!!!");
          }
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  useEffect(() => {
    getDate();
    loadGeneralEmployee("0");
  }, []);

  const loadGeneralEmployee = (employee) => {
    var department = 0;
    var name = employee == "" ? "0" : employee;

    instance
      .post(
        `teamSetup/get_cadEmployee_list/${encodeURIComponent(
          department
        )}/${encodeURIComponent(name)}`
      )
      .then((res) => setGeneralEmployeeOption(res.data.res));
  };

  const loadGarmentsColor = (reqId) => {
    instance
      .post(
        `MaterialsRequisition/get_materials_base_color/${encodeURIComponent(
          reqId
        )}`
      )
      .then((res) => {
        setGmtColorOption(res.data.res);
      });
  };

  const loadRequisitionDetails = (reqId) => {
    instance
      .post(
        `SampleSewingInput/get_requisition_info_by_id/${encodeURIComponent(
          reqId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setRequisitionInfo(result);
        setBuyer(result[0].buyer);
        setSeason(result[0].season);
        setStyle(result[0].style);
        setModel(result[0].model);
      });
  };
  const loadJobOptions = (reqId) => {
    instance
      .post(
        `MaterialsRequisition/get_job_List_req/${encodeURIComponent(reqId)}`
      )
      .then((res) => {
        setJobOption(res.data.res);
      });
  };

  const getDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());
    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;
    const today = `${year}-${month}-${day}`;
    setJobDate(day + month + year.substring(2, 4));
    setFromDate(today);
    loadReqOptions();
    setCurrentDate(today);
  };

  const loadReqOptions = (date) => {
    var d = date === undefined || date === "" ? 0 : date;
    instance
      .post(
        `MaterialsRequisition/get_ctutting_process_ReqNo_List/${encodeURIComponent(
          d
        )}/${encodeURIComponent(globalValue.userid)}`
      )
      .then((res) => setRequisitionOption(res.data.res));
  };

  const postSaveFn = async () => {
    if (data.length > 0) {
      var datalist = [];

      var data2 = [...data];
      data2.forEach((element) => {
        if (parseFloat(element.qty) > 0) {
          datalist.push(element);
        }
      });

      var masterData = {};

      masterData.id = 0;
      masterData.requisitionid = selectedRequisition.value;
      masterData.colorid = selectedGmtColor.value;
      masterData.outputdate = currentDate;
      masterData.job = selectedJob.value;
      masterData.detailsData = datalist;

      const master = { ...masterData, ...globalValue };

      await instance
        .post(
          "SampleSewingInput/CreateUpdateSewingOutput",
          JSON.stringify(master)
        )
        .then((res) => {
          SendDataToHo(selectedRequisition.value);
          var SewingMasterId = parseInt(res.data.res);
          toast.success("Successfully Saved");
          resetForm();
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the Required fields");
      setIsSubmitDisabled(false);
    }
  };

  const SendDataToHo = (reqId) => {
    if (reqId) {
      instance.post(
        `hoRequisition/get_SOSL_Sample_Cutting_Data/${encodeURIComponent(
          reqId
        )}`
      );
      instance.post(
        `SampleSewingInput/get_smp_sewing_output_send_to_kafka/${encodeURIComponent(
          reqId
        )}`
      );
    }
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      headerStyle: {
        minWidth: 10,
        maxWidth: 10,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 10,
        maxWidth: 10,
        textAlign: "center",
      },
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "LINE NAME",
      field: "lineName",
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
      },
      render: (props, olddata) => {
        return (
          <div className="form-row">
            <input
              type="text"
              key={props.sizeid}
              style={inputStyleTabColumn}
              defaultValue={props.lineName == 0 ? "" : props.lineName}
              onChange={(e) => {
                props.lineName = e.target.value;
                setData((data) => [...data]);
              }}
            />
          </div>
        );
      },
    },

    {
      title: "Assigned Person",
      field: "lineName",
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
      },
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="id"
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
                getOptionValue={(e) => e.label}
                options={generalEmployeeOption ? generalEmployeeOption : []}
                onInputChange={(val) => {
                  if (typeof val === "string") {
                    loadGeneralEmployee(val);
                  }
                }}
                onChange={(val) =>
                  onChange(
                    (val.label, val.value),
                    (props.assignedPersonId = val.value),
                    (props.assignedPerson = val.label)
                  )
                }
                value={{
                  label: props.assignedPerson,
                  value: props.assignedPersonId,
                }}
              />
            )}
          />
        );
      },
    },

    {
      title: "Size",
      field: "size",
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
      },
    },

    {
      title: "Gmt. Qty",
      field: "gmtQty",
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
      },
    },

    {
      title: "Total Line Input",
      field: "totalSewing",

      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
      },
    },

    {
      title: "Total Line Output",
      field: "previousSewingOutput",

      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
      },
    },
    {
      title: "Line Output",
      field: "sewingoutput",
      filtering: false,
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
      render: (props, olddata) => {
        return (
          <div className="form-row">
            <input
              disabled={props.totalroll > 1 ? true : false}
              type="number"
              key={props.sizeid}
              style={inputStyleTabColumn}
              defaultValue={props.qty == 0 ? "" : props.qty}
              onChange={(e) => {
                var totalissueqty = 0;
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = "";
                } else {
                  if (
                    parseInt(e.target.value) +
                      parseInt(props.previousSewingOutput) >
                    parseInt(props.totalSewing)
                  ) {
                    props.qty = 0;
                    e.target.value = 0;
                    setData((data) => [...data]);

                    data.map(function (e) {
                      totalissueqty += parseInt(e.qty ? e.qty : 0);
                    });
                    setTotalIssueQty(totalissueqty);

                    toast.error(
                      "Issue qty cannot be greater than available qty"
                    );
                  } else {
                    value = e.target.value;
                    props.qty = parseInt(value);
                    setData((data) => [...data]);

                    data.map(function (e) {
                      totalissueqty += parseInt(e.qty ? e.qty : 0);
                    });
                    setTotalIssueQty(totalissueqty);
                  }
                }
              }}
            />
          </div>
        );
      },
    },
  ];

  const resetForm = (e) => {
    // e.preventDefault();
    reset({ fromdate: currentDate });
    setData([]);
    // setNewData([]);
    setSelectedRequisition({ label: "", value: 0 });
    setSelectedGmtColor({ label: "", value: 0 });
    setSelectedJob({ label: "", value: 0 });
    setGmtColorOption([]);
    setBuyer("");
    setSeason("");
    setStyle("");
    setModel("");
    setSubmitBtnEnDis(false);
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
                    <label className="control-label required">
                      Requisition No:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={requisitionOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadGarmentsColor(e.value);
                            loadRequisitionDetails(e.value);
                            loadJobOptions(e.value);
                            setSelectedRequisition({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedJob({
                              label: "",
                              value: "",
                            });
                            setSelectedGmtColor({
                              label: "",
                              value: "",
                            });
                          }}
                          value={{
                            value: selectedRequisition.value,
                            label: selectedRequisition.label,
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Job No :</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={jobOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedJob({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedJob.value,
                            label: selectedJob.label,
                          }}
                        />
                      )}
                      name="job"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Date:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      // readOnly={data && data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="layQty"
                      min="0"
                      step="0.01"
                      value={currentDate}
                      ref={register({ required: true })}
                      onChange={(e) => {}}
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      // readOnly={data && data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="layQty"
                      min="0"
                      step="0.01"
                      value={buyer}
                      ref={register({ required: true })}
                      onChange={(e) => {}}
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Season:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      // readOnly={data && data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="layQty"
                      min="0"
                      step="0.01"
                      value={season}
                      ref={register({ required: true })}
                      onChange={(e) => {}}
                      readOnly
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style/Article:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      // readOnly={data && data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="layQty"
                      min="0"
                      step="0.01"
                      value={style}
                      ref={register({ required: true })}
                      onChange={(e) => {}}
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Model:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      // readOnly={data && data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="layQty"
                      min="0"
                      step="0.01"
                      value={model}
                      ref={register({ required: true })}
                      onChange={(e) => {}}
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">GMT Color:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="id"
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
                          getOptionValue={(e) => e.label}
                          options={gmtColorOption}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value, val.quantity),
                              setData([]),

                              setSelectedGmtColor({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedGmtColor.label,
                            value: selectedGmtColor.value,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                {totalDisplay && (
                  <div className="row  bg-info p-2">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">
                        Today Total Output:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={totalIssueQty}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="form-group col-md-9">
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
                      disabled={isSubmitDisabled}
                      onClick={(e) => {
                        //  AddItemToList();
                        setIsSubmitDisabled(true);
                        postSaveFn();
                      }}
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
export default SampleOutputEntry;
