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
import { Button, Modal } from "react-bootstrap";
import makeAnimated from "react-select/animated";
import $ from "jquery";
import ReportBaseURL from "src/axios/ReportUrl";

function SampleSewingEntry() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const disableInputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid red",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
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
  const [stickerBtnDisplay, setstickerBtnDisplay] = useState(false);

  const [tableId, setTableId] = useState(null);
  const [masterId, setMasterId] = useState(null);
  const [requisitionOption, setRequisitionOption] = useState();
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: "",
  });
  const [jobOption, setJobOption] = useState();
  const [selectedJob, setSelectedJob] = useState({
    label: "",
    value: "",
  });

  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });

  const [generalEmployeeOption, setGeneralEmployeeOption] = useState();
  const [selectedGeneralEmployee, setSelectedGeneralEmployee] = useState({
    label: "",
    value: 0,
  });

  const [requisitionInfo, setRequisitionInfo] = useState([]);
  const [buyer, setBuyer] = useState("");
  const [season, setSeason] = useState("");
  const [style, setStyle] = useState("");
  const [model, setModel] = useState("");

  const [totalIssue, setTotalIssue] = useState(false);
  const [challanNo, setChallanNo] = useState(null);
  const [inputtime, setInputtime] = useState(null);
  const [sewingDetailsId, setSewingDetailsId] = useState(null);
  const [shadewiseQtyShow, setShadewiseQtyShow] = useState(false);
  const globalValue = useContext(GlobalValue);

  const [totalIssueQty, setTotalIssueQty] = useState(0);
  const [totalDisplay, setTotalDisplay] = useState(false);

  const [data, setData] = useState([]);
  const [newData, setNewData] = useState([]);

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
          `SampleSewingInput/get_sizelist_by_requisition_color/${encodeURIComponent(
            selectedRequisition.value
          )}/${encodeURIComponent(selectedGmtColor.value)}/${encodeURIComponent(
            selectedJob.value
          )}`
        )
        .then((res) => {
          if (res.data.res) {
            setSubmitBtnEnDis(false);
            var result = JSON.parse(res.data.res);
            debugger;
            setData(result);
            // console.log("Main Data", [...data]);
            // console.log("result", result);

            var totalissueqty = 0;
            debugger;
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
    loadReqOptions();
    loadGeneralEmployee("0");
  }, []);

  const generatePackingSticker = () => {
    var requisitionid = selectedRequisition.value;
    var SewingMasterId = masterId;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Sample/SewingInputSticker/SmpSewingSticker.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&requisitionid=" +
      requisitionid +
      "&sewingMasterId=" +
      SewingMasterId +
      "&sewingDetailsId=" +
      "0" +
      "&inputDate=" +
      "0" +
      "&colorid=" +
      "0" +
      "&sizeid=" +
      "0";

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();

    // resetForm();
  };

  const AddItemToList = () => {
    debugger;

    var datalist = [];
    var totalissueqty = 0;
    var data2 = [...data];
    data2.forEach((element) => {
      if (
        element.tableData.checked == true &&
        parseFloat(element.sewinginput) > 0
      ) {
        var sticker = [];
        for (var i = 0; i < parseInt(element.sewinginput); i++) {
          sticker.push({
            id: 0,
            serialno: i + 1,
            remarks: "",
            active: 1,
          });
        }
        element.stickerdata = sticker;
        totalissueqty += parseInt(
          element.sewinginput ? element.sewinginput : 0
        );
        datalist.push(element);
        setNewData((newData) => [element, ...newData]);

        const index = data.findIndex((item) => element.sizeid === item.sizeid);

        data.splice(index, 1);
      }
    });
    // newData.map(function (e) {
    //   console.log(e);
    //   totalissueqty += parseInt(e.sewinginput ? e.sewinginput : 0);
    // });
    setTotalIssueQty(totalIssueQty + totalissueqty);
  };

  const loadGeneralEmployee = (employee) => {
    debugger;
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
    debugger;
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
    // loadBuyerOptions();
    setCurrentDate(today);
  };

  // const loadBuyerOptions = () => {
  //   return instance
  //     .post("MaterialsReceive/get_sample_requisition_list")
  //     .then((res) => setRequisitionOption(res.data.res));
  // };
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

  const loadJobOptions = (reqId) => {
    instance
      .post(
        `MaterialsRequisition/get_job_List_req/${encodeURIComponent(reqId)}`
      )
      .then((res) => {
        setJobOption(res.data.res);
      });
  };

  const postSaveFn = () => {
    if (newData.length > 0) {
      var masterData = {};
      var sewingDetailsData = {};
      masterData.id = 0;
      masterData.requisitionid = selectedRequisition.value;
      masterData.colorid = selectedGmtColor.value;
      masterData.job = selectedJob.value;
      masterData.issuedate = currentDate;
      const master = { ...masterData, ...globalValue };
      instance
        .post(
          "SampleSewingInput/CreateUpdateSewingMaster",
          JSON.stringify(master)
        )
        .then((res) => {
          var SewingMasterId = parseInt(res.data.res);
          setMasterId(SewingMasterId);
          newData.forEach((elecment) => {
            console.log(SewingMasterId);
            sewingDetailsData.id = 0;
            sewingDetailsData.sewingmasterid = SewingMasterId;
            sewingDetailsData.sizeid = elecment.sizeid;
            sewingDetailsData.qty = elecment.sewinginput;
            sewingDetailsData.issuelineno = elecment.lineName;
            sewingDetailsData.assignedperson = elecment.assignedPersonId;
            sewingDetailsData.detailsData = elecment.stickerdata;
            const sewingDetails = { ...sewingDetailsData, ...globalValue };
            instance
              .post(
                "SampleSewingInput/CreateUpdateSewingDetails",
                JSON.stringify(sewingDetails)
              )
              .then((res) => {
                setstickerBtnDisplay(true);
              })
              .catch((error) => console.log(error));
          });

          toast.success("Successfully Saved");
          setData([]);
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the Required fields");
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
      field: "previousSewing",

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
      title: "Line Input",
      field: "sewinginput",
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
              defaultValue={props.sewinginput == 0 ? "" : props.sewinginput}
              onChange={(e) => {
                debugger;
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = "";
                } else {
                  if (
                    parseInt(e.target.value) + parseInt(props.previousSewing) >
                    parseInt(props.gmtQty)
                  ) {
                    props.sewinginput = 0;
                    e.target.value = 0;
                    setData((data) => [...data]);
                    // setFabricData((fabricData) => [...fabricData]);
                    toast.error(
                      "Issue qty cannot be greater than available qty"
                    );
                  } else {
                    value = e.target.value;
                    props.sewinginput = parseInt(value);
                    setData((data) => [...data]);
                    // setFabricData((fabricData) => [...fabricData]);
                  }
                }
              }}
            />
          </div>
        );
      },
    },
  ];

  var columnsNew = [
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
    },

    {
      title: "Assigned Person",
      field: "assignedPerson",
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
      field: "previousSewing",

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
      title: "Line Input",
      field: "sewinginput",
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
    },
  ];

  const resetForm = (e) => {
    // e.preventDefault();
    reset({ fromdate: currentDate });
    setData([]);
    setNewData([]);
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
                              setNewData([]),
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
                  <div className="row  bg-info p-2 ">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Today Line Input:</label>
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
                  selection: true,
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
                        AddItemToList();
                      }}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      Add To List
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {newData.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                columns={columnsNew}
                data={newData}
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
                        postSaveFn();
                      }}
                      disabled={submitBtnEnDis}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      Submit
                    </button>
                    {stickerBtnDisplay && (
                      <button
                        type="button"
                        className="btn btn-warning btn-lg rounded-2 font-weight-bold text-dark"
                        onClick={generatePackingSticker}
                        data-toggle="tooltip"
                        data-placement="Back"
                        title="Generate Sticker"
                      >
                        {" "}
                        Generate Sticker
                      </button>
                    )}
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
export default SampleSewingEntry;
