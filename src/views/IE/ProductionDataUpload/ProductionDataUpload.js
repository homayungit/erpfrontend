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
import { Button, Modal } from "react-bootstrap";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import $, { data } from "jquery";

import { ExcelRenderer } from "react-excel-renderer";
import { Table, Upload } from "antd";
import XLSX from "xlsx";
import moment from "moment";
require("../../../views/Store/GrnIssue/issue.css");

function ExcelDateToJSDate(serial) {
  var utc_days = Math.floor(serial - 25569);
  var utc_value = utc_days * 86400;
  var date_info = new Date(utc_value * 1000);

  var fractional_day = serial - Math.floor(serial) + 0.0000001;

  var total_seconds = Math.floor(86400 * fractional_day);

  var seconds = total_seconds % 60;

  total_seconds -= seconds;

  var hours = Math.floor(total_seconds / (60 * 60));
  var minutes = Math.floor(total_seconds / 60) % 60;

  return new Date(
    date_info.getFullYear(),
    date_info.getMonth(),
    date_info.getDate(),
    hours,
    minutes,
    seconds
  );
}

function ProductionDataUpload() {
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
  const globalValue = useContext(GlobalValue);

  const [xlxsHeaderData, setXlxsHeaderData] = useState([]);
  const [column, setcolumn] = useState(initialData);
  const [ExceletableData, setExceletableData] = useState();
  const [data, setData] = useState([]);
  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);
  const [cols, setcols] = useState([]);
  const [isDisabled, setIsDisabled] = useState(true);

  useEffect(() => {
    // const reloadCount = localStorage.getItem("ProductionDataUpload");
    // if (reloadCount < 1) {
    //   localStorage.setItem("ProductionDataUpload", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("ProductionDataUpload");
    // }

    getDate();
    loadExlHeader();
  }, []);

  const [items, setItems] = useState([]);
  const [fromdates, setFromDates] = useState(null);

  //File Download
  const downloadxls = (e) => {
    e.preventDefault();
    const ws = XLSX.utils.json_to_sheet(xlxsHeaderData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "SheetJS");
    /* generate XLSX file and send to client */
    XLSX.writeFile(wb, "ProductionDataUpload.xlsx");
  };

  var initialData = [
    {
      title: "DATE",
      dataIndex: "DATE",
      type: "Date",
      SerialNo: 1,
    },
    {
      title: "Opening Time (min)",
      dataIndex: "OpeningTimeMinute",
      type: "Text",
      SerialNo: 2,
    },
    {
      title: "PLANNED STOP",
      dataIndex: "PlannedStop",
      type: "Text",
      SerialNo: 3,
    },
    {
      title: "UNPLANNED STOP",
      dataIndex: "UnPlannedStop",
      type: "Text",
      SerialNo: 4,
    },
    {
      title: "DIRECT LABOUR",
      dataIndex: "DirectLabour",
      type: "Text",
      SerialNo: 5,
    },
    {
      title: "INDIRECT LABOUR",
      dataIndex: "InDirectLabour",
      type: "Text",
      SerialNo: 6,
    },
    {
      title: "TOTAL LABOUR",
      dataIndex: "TotalLabour",
      type: "Text",
      SerialNo: 7,
    },
    {
      title: "LINE",
      dataIndex: "Line",
      type: "Text",
      SerialNo: 8,
    },
    {
      title: "CC (CODE ONLY)",
      dataIndex: "Cc",
      type: "Text",
      SerialNo: 9,
    },
    {
      title: "GOOD OUTPUT",
      dataIndex: "GoodOutput",
      type: "Text",
      SerialNo: 10,
    },
    {
      title: "REWORKS",
      dataIndex: "Reworks",
      type: "Text",
      SerialNo: 11,
    },
    {
      title: "REJECTS",
      dataIndex: "Rejects",
      type: "Text",
      SerialNo: 12,
    },
    {
      title: "OVERTIME",
      dataIndex: "Overtime",
      type: "Text",
      SerialNo: 13,
    },
    {
      title: "MANPOWER_OVERTIME",
      dataIndex: "ManpowerOvertime",
      type: "Text",
      SerialNo: 14,
    },
    {
      title: "WIP",
      dataIndex: "Wip",
      type: "Text",
      SerialNo: 15,
    },
    {
      title: "PROBLEMS",
      dataIndex: "Problems",
      type: "Text",
      SerialNo: 16,
    },
    {
      title: "INDUSTRY STEP",
      dataIndex: "IndustryStep",
      type: "Text",
      SerialNo: 17,
    },
  ];

  var columns = [
    // { title: "Id", field: "id", hidden: true },
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

    //   editComponent: (rowData) => {
    //     return <input type="text" style={inputStyle} disabled />;
    //   },
    // },
    {
      title: "DATE",
      field: "DATE",
    },
    {
      title: "Opening Time (min)",
      field: "OpeningTimeMinute",
    },
    {
      title: "PLANNED STOP",
      field: "PlannedStop",
    },
    {
      title: "UNPLANNED STOP",
      field: "UnPlannedStop",
    },
    {
      title: "DIRECT LABOUR",
      field: "DirectLabour",
    },
    {
      title: "INDIRECT LABOUR",
      field: "InDirectLabour",
    },
    {
      title: "TOTAL LABOUR",
      field: "TotalLabour",
    },
    {
      title: "LINE",
      field: "Line",
    },
    {
      title: "CC (CODE ONLY)",
      field: "Cc",
    },
    {
      title: "GOOD OUTPUT",
      field: "GoodOutput",
    },
    {
      title: "REWORKS",
      field: "Reworks",
    },
    {
      title: "REJECTS",
      field: "Rejects",
    },
    {
      title: "OVERTIME",
      field: "Overtime",
    },
    {
      title: "MANPOWER_OVERTIME",
      field: "ManpowerOvertime",
    },
    {
      title: "WIP",
      field: "Wip",
    },
    {
      title: "PROBLEMS",
      field: "Problems",
    },
    {
      title: "INDUSTRY STEP",
      field: "IndustryStep",
    },
  ];

  const loadExlHeader = async (value) => {
    setExceletableData([]);
    var tableData = initialData;
    if (tableData === null) {
      setExceletableData(tableData);
      return;
    } else {
      var xlxsData = [];
      tableData.forEach((element) => {
        var x = element.title;
        var a = {};
        a[x] = "";
        xlxsData.push(a);
      });
      setXlxsHeaderData(xlxsData);
      setExceletableData(tableData);
      setcolumn(tableData);
    }
  };

  const fileHandler = (fileList) => {
    debugger;
    //console.log("fileList", fileList);
    let fileObj = fileList;
    $(".ant-upload-list-item-card-actions-btn").trigger("click");
    if (!fileObj) {
      this.setState({
        errorMessage: "No file uploaded!",
      });
      return false;
    }
    //console.log("fileObj.type:", fileObj.type);
    if (
      !(
        fileObj.type === "application/vnd.ms-excel" ||
        fileObj.type ===
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      )
    ) {
      this.setState({
        errorMessage: "Unknown file format. Only Excel files are uploaded!",
      });
      return false;
    }

    //just pass the fileObj as parameter
    ExcelRenderer(fileObj, (err, resp) => {
      if (err) {
        console.log(err);
      } else {
        let newRows = [];
        let textVar = "[";
        //console.log(resp);
        //var tableData=JSON.parse(result.data.res);
        //console.log(JSON.parse('[{"a":1,"b":2},{"a":4,"b":5}]'));
        var headerInfo = resp.rows[0];
        //console.log(resp, "Data from excel");
        resp.rows.slice(1).map((row, index) => {
          //console.log(resp.rows.length);
          //console.log(row);
          //debugger;
          if (row && row.length > 0) {
            // debugger;
            var rowValue = [];
            headerInfo.map((e, eidnx) => {
              let rowCell = row[eidnx];
              //debugger;
              rowCell = rowCell == undefined ? "" : rowCell;
              rowValue.push({ Name: e, Value: rowCell });
            });

            // var finalRow={}

            // console.log(row);
            // console.log(rowValue);
            var check = [];
            rowValue.forEach((element) => {
              if (element.Value !== "") {
                check.push(element);
              }
            });
            if (check.length > 0) {
              textVar += (index > 0 ? "," : "") + '{"key":' + index;

              column.map((e, eidnx) => {
                if (e.type == "Date") {
                  // debugger
                  let stringToDate =
                    '"' +
                    (rowValue.filter((f) => f.Name == e.title)[0].Value == ""
                      ? ""
                      : moment(
                          ExcelDateToJSDate(
                            rowValue.filter((f) => f.Name == e.title)[0].Value
                          )
                        ).format("DD-MM-yyyy")) +
                    '"';
                  // debugger
                  textVar += ',"' + e.dataIndex + '":' + stringToDate; //+ ',';
                } else if (e.type == "Text") {
                  //debugger;
                  textVar +=
                    ',"' +
                    e.dataIndex +
                    '":' +
                    '"' +
                    rowValue.filter((f) => f.Name == e.title)[0].Value +
                    '"';
                } else {
                  //debugger;
                  textVar +=
                    ',"' +
                    e.dataIndex +
                    '":' +
                    rowValue.filter((f) => f.Name == e.title)[0].Value; //+ ',';
                }
              });

              textVar += "}";
            }
            // console.log(textVar);
            // textVar=JSON.parse(textVar);

            //newRows.push(textVar);
            //debugger;
          }
        });
        textVar += "]";
        debugger;
        console.log(textVar);
        newRows = JSON.parse(textVar);
        console.log("newRows", newRows);

        if (newRows.length === 0) {
          toast.error("No data found");
          return false;
        } else {
          setcols(resp.cols);
          setrows(newRows);
          seterrorMessage([]);
          setData(newRows);
          setIsDisabled(false);
          // this.setState({
          //   cols: resp.cols,
          //   rows: newRows,
          //   errorMessage: []
          // });
        }
      }
    });
    return false;
  };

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
  };

  const getProducttionDataUpload = () => {
    setData([]);

    if (fromdates) {
      debugger;
      instance
        .post(
          `ProductCuttingPlan/get_production_data_upload/${encodeURIComponent(
            fromdates
          )}`
        )
        .then((res) => {
          var Result = res.data.res;

          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(JSON.parse(Result));
          }
        });
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const deleteUpload = () => {
    setData([]);
       if (fromdates) {
      debugger;
      instance
        .post(
          `ProductCuttingPlan/deleteUpload/${encodeURIComponent(
            fromdates
          )}`
        )
        .then((res) => {
          var Result = res.data.res;

          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
               toast.success(`Data deleted successfully!!!`);
          }
        });
    } else {
      toast.error(`Please select a date first!!!`);
    }
  }
  const onSubmit = (e) => {
    debugger;
    e.preventDefault();
    if (fromdates) {
      instance
        .post(
          `ProductCuttingPlan/get_exists_date_in_production_data_upload/${encodeURIComponent(
            fromdates
          )}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);
          debugger;
          if (parseInt(result[0].Total) > 0) {
            setIsDisabled(true);
            debugger;
            // setIsShow(true);
            var finalarray = [];
            if (data.length > 0) {
              for (let index2 = 0; index2 < data.length; index2++) {
                // if (data[index].tableData.checked === true) {
                var element = data[index2];
                var tempArr = [];
                tempArr.DATE = `${element.DATE.slice(
                  6,
                  10
                )}-${element.DATE.slice(3, 5)}-${element.DATE.slice(0, 2)}`;

                tempArr.OpeningTimeMinute =
                  element.OpeningTimeMinute.replaceAll(",", "")
                    ? element.OpeningTimeMinute.replaceAll(",", "")
                    : "0";
                tempArr.PlannedStop = element.PlannedStop.replaceAll(",", "")
                  ? element.PlannedStop.replaceAll(",", "")
                  : "0";
                tempArr.UnPlannedStop = element.UnPlannedStop.replaceAll(
                  ",",
                  ""
                )
                  ? element.UnPlannedStop.replaceAll(",", "")
                  : "0";
                tempArr.DirectLabour = element.DirectLabour.replaceAll(",", "")
                  ? element.DirectLabour.replaceAll(",", "")
                  : "0";
                tempArr.InDirectLabour = element.InDirectLabour.replaceAll(
                  ",",
                  ""
                )
                  ? element.InDirectLabour.replaceAll(",", "")
                  : "0";
                tempArr.TotalLabour = element.TotalLabour.replaceAll(",", "")
                  ? element.TotalLabour.replaceAll(",", "")
                  : "0";

                tempArr.Line = element.Line ? element.Line : "";
                tempArr.Cc = element.Cc ? element.Cc : "";
                tempArr.GoodOutput = element.GoodOutput.replaceAll(",", "")
                  ? element.GoodOutput.replaceAll(",", "")
                  : "0";

                tempArr.Reworks = element.Reworks.replaceAll(",", "")
                  ? element.Reworks.replaceAll(",", "")
                  : "0";
                tempArr.Rejects = element.Rejects.replaceAll(",", "")
                  ? element.Rejects.replaceAll(",", "")
                  : "0";
                tempArr.Overtime = element.Overtime.replaceAll(",", "")
                  ? element.Overtime.replaceAll(",", "")
                  : "0";
                tempArr.ManpowerOvertime = element.ManpowerOvertime.replaceAll(
                  ",",
                  ""
                )
                  ? element.ManpowerOvertime.replaceAll(",", "")
                  : "0";
                tempArr.Wip = element.Wip.replaceAll(",", "")
                  ? element.Wip.replaceAll(",", "")
                  : "0";
                tempArr.Problems = element.Problems ? element.Problems : "";
                tempArr.IndustryStep = element.IndustryStep
                  ? element.IndustryStep
                  : "";

                var array = { ...tempArr, ...globalValue };
                debugger;
                finalarray.push(array);
                // }
              }
            } else {
              toast.error("No data found...!");
            }

            confirmAlert({
              customUI: ({ onClose }) => {
                return (
                  <div className="alert alert-success d-flex flex-column ">
                    <h1 className="text-center">Are you sure?</h1>
                    <h2 className="text-center">
                      You want to delete existing record and upload data?
                    </h2>
                    <div className="d-flex justify-content-center">
                      <button
                        className="btn btn-danger item-center"
                        onClick={() => {
                          onClose();
                          setFromDates("");
                          setData([]);
                        }}
                      >
                        No
                      </button>{" "}
                      <button
                        className="btn btn-success item center"
                        onClick={() => {
                          debugger;
                          if (fromdates) {
                            if (finalarray.length > 0) {
                              debugger;
                              // resetForm();
                              instance
                                .post(
                                  `ProductCuttingPlan/ProductionDataUpload/${encodeURIComponent(
                                    fromdates
                                  )}/${encodeURIComponent(
                                    parseInt(result[0].Total)
                                  )}/${encodeURIComponent(
                                    globalValue.userid
                                  )}/${encodeURIComponent(
                                    globalValue.adloginid
                                  )}`,
                                  JSON.stringify(finalarray)
                                )
                                .then((res) => {
                                  debugger;

                                  if (res.data.res === "Deleted") {
                                    setFromDates("");
                                    setData([]);
                                    toast.success(
                                      "Successfully Deleted and Uploaded"
                                    );
                                    // setTimeout(function () {}, 300);
                                    // setIsShow(false);
                                  }
                                })
                                .catch((error) => console.log(error))
                                .finally();
                              onClose();
                            }
                          } else {
                            toast.error("Please Select Submit Date...!");
                          }
                        }}
                      >
                        Yes, Delete & Upload!
                      </button>
                    </div>
                  </div>
                );
              },
            });

            // setData([]);
            // toast.success("Update Successfully");

            // setIsShow(false);
          } else {
            setIsDisabled(true);

            debugger;
            // setIsShow(true);
            var finalarray = [];
            if (data.length > 0) {
              for (let index = 0; index < data.length; index++) {
                var element = data[index];
                var tempArr = [];
                tempArr.DATE = `${element.DATE.slice(
                  6,
                  10
                )}-${element.DATE.slice(3, 5)}-${element.DATE.slice(0, 2)}`;

                tempArr.OpeningTimeMinute =
                  element.OpeningTimeMinute.replaceAll(",", "")
                    ? element.OpeningTimeMinute.replaceAll(",", "")
                    : "0";
                tempArr.PlannedStop = element.PlannedStop.replaceAll(",", "")
                  ? element.PlannedStop.replaceAll(",", "")
                  : "0";
                tempArr.UnPlannedStop = element.UnPlannedStop.replaceAll(
                  ",",
                  ""
                )
                  ? element.UnPlannedStop.replaceAll(",", "")
                  : "0";
                tempArr.DirectLabour = element.DirectLabour.replaceAll(",", "")
                  ? element.DirectLabour.replaceAll(",", "")
                  : "0";
                tempArr.InDirectLabour = element.InDirectLabour.replaceAll(
                  ",",
                  ""
                )
                  ? element.InDirectLabour.replaceAll(",", "")
                  : "0";
                tempArr.TotalLabour = element.TotalLabour.replaceAll(",", "")
                  ? element.TotalLabour.replaceAll(",", "")
                  : "0";

                tempArr.Line = element.Line ? element.Line : "";
                tempArr.Cc = element.Cc ? element.Cc : "";
                tempArr.GoodOutput = element.GoodOutput.replaceAll(",", "")
                  ? element.GoodOutput.replaceAll(",", "")
                  : "0";

                tempArr.Reworks = element.Reworks.replaceAll(",", "")
                  ? element.Reworks.replaceAll(",", "")
                  : "0";
                tempArr.Rejects = element.Rejects.replaceAll(",", "")
                  ? element.Rejects.replaceAll(",", "")
                  : "0";
                tempArr.Overtime = element.Overtime.replaceAll(",", "")
                  ? element.Overtime.replaceAll(",", "")
                  : "0";
                tempArr.ManpowerOvertime = element.ManpowerOvertime.replaceAll(
                  ",",
                  ""
                )
                  ? element.ManpowerOvertime.replaceAll(",", "")
                  : "0";
                tempArr.Wip = element.Wip.replaceAll(",", "")
                  ? element.Wip.replaceAll(",", "")
                  : "0";
                tempArr.Problems = element.Problems ? element.Problems : "";
                tempArr.IndustryStep = element.IndustryStep
                  ? element.IndustryStep
                  : "";

                var array = { ...tempArr, ...globalValue };
                debugger;
                finalarray.push(array);
                // }
              }

              debugger;
              if (fromdates) {
                if (finalarray.length > 0) {
                  debugger;
                  // resetForm();
                  instance
                    .post(
                      `ProductCuttingPlan/ProductionDataUpload/${fromdates}/${encodeURIComponent(
                        parseInt(result[0].Total)
                      )}/${globalValue.userid}/${globalValue.adloginid}`,
                      JSON.stringify(finalarray)
                    )
                    .then((res) => {
                      debugger;

                      if (res.data.res === "Success") {
                        setFromDates("");
                        setData([]);
                        toast.success("Successfully Uploaded");
                        // setTimeout(function () {}, 300);
                        // setIsShow(false);
                      } else {
                        toast.error("Data not saved.");
                      }
                    })
                    .catch((error) => console.log(error));
                }
              } else {
                toast.error("Please Select Submit Date...!");
              }
            } else {
              toast.error("No data found...!");
            }
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select submit date");
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div className="card-body" style={{ paddingTop: "5px" }}>
            <div className="form-row d-flex">
              <div className="form-group col-md-12">
                <h2>Upload Production Data</h2>
              </div>

              <div className="form-group col-md-3 mt-3">
                <div className="row">
                  <div className="col-lg-4 ">
                    <label className="control-label required">
                      Submit Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdates}
                      onChange={(e) => {
                        setFromDates(e.target.value);
                        setIsDisabled(false);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-9">
                <div className="pull-left">
                  <ul className="list-inline">
                    <>
                      <li
                        className="list-inline-item"
                        data-toggle="tooltip"
                        data-placement="top"
                      >
                        <Button
                          onClick={(e) => {
                            getProducttionDataUpload();
                          }}
                          className="btn btn-primary "
                          style={{ height: "38px", borderRadius: "5px" }}
                        >
                          <i className="fa fa-search"></i>Find
                        </Button>
                      </li>
                      <li
                        className="list-inline-item"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Download Sample File"
                      >
                        <Button
                          onClick={(e) => {
                            downloadxls(e);
                          }}
                          className="btn btn-success "
                          style={{ height: "38px", borderRadius: "5px" }}
                        >
                          Download
                          <i
                            className="fa fa-download"
                            aria-hidden="true"
                          ></i>{" "}
                        </Button>
                      </li>
                      <li
                        className="list-inline-item"
                        style={{ height: "40px" }}
                      >
                        <Upload
                          style={{ height: "80px" }}
                          name="file"
                          beforeUpload={fileHandler}
                          onRemove={() => {
                            setrows([]);
                          }}
                          showUploadList={false}
                          multiple={false}
                        >
                          <Button
                            style={{ height: "38px", borderRadius: "5px" }}
                            type="upload"
                          >
                            Upload File
                            <i
                              className="fa fa-upload pl-2"
                              aria-hidden="true"
                            ></i>{" "}
                          </Button>
                        </Upload>
                        {/* <input
                        type="file"
                        onChange={(e) => {
                          debugger;
                          const file = e.target.files[0];
                          readExcel(file);
                        }}
                      /> */}
                      </li>
                        <li
                        className="list-inline-item"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Download Sample File"
                      >
                         <Button
                          onClick={(e) => {
                            deleteUpload();
                          }}
                          className="btn btn-danger "
                          style={{ height: "38px", borderRadius: "5px" }}
                        >
                          <i className="fa fa-trash"></i>Delete
                        </Button>
                      </li>
                      {data.length > 0 ? (
                        <li
                          className="list-inline-item"
                          style={{ height: "40px" }}
                        >
                          {/* <button
                          className="btn btn-info"
                          style={{ height: "38px", borderRadius: "5px" }}
                          // type="upload"
                          onClick={(e) => {
                            debugger;
                            onSubmit();
                          }}
                        >
                          SUBMIT
                        </button> */}
                        </li>
                      ) : (
                        ""
                      )}
                    </>
                  </ul>
                </div>
              </div>
            </div>
            <div className="form-row">
              {/* //Data table */}
              <div className="form-group col-md-12">
                {data.length > 0 && (
                  <>
                    <Grid container spacing={1}>
                      <Grid item xs={12}>
                        <MaterialTable
                          columns={columns}
                          title=""
                          icons={tableIcons}
                          data={data}
                          style={{
                            boxShadow: "none",
                            whiteSpace: "pre",
                            overflowY: "auto",
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                          }}
                          localization={{
                            toolbar: {
                              exportCSVName: "Export Excel",
                              exportPDFName: "Export PDF",
                            },
                          }}
                          options={{
                            exportButton: false,
                            exportAllData: true,
                            paging: false,
                            search: false,
                            headerStyle: {
                              position: "sticky",
                              top: "0",
                              backgroundColor: "#3c8dbc",
                              fontSize: "11px",
                              textTransform: "uppercase",
                            },
                            rowStyle: {
                              transition: "all 300000ms ease 0s",
                              backgroundColor: "white",
                              color: "black",
                              opacity: "6.2 !important",
                            },
                            // row: {
                            //   transition: "all 300ms ease 0s",
                            //  backgroundColor: "white",
                            //  color: "black",
                            //  opacity: "6.2 !important",
                            // },

                            maxBodyHeight: 400,
                            actionsColumnIndex: -1,
                            addRowPosition: "last",
                          }}
                          editable={
                            {
                              // onRowAdd: (newData) =>
                              //   new Promise((resolve, reject) => {
                              //     setTimeout(() => {
                              //       //handleRowAdd(newData, resolve);
                              //     }, 10);
                              //   }),
                              // onRowUpdate: (newData, oldData) =>
                              //   new Promise((resolve, reject) => {
                              //     setTimeout(() => {
                              //       handleRowUpdate(newData, oldData, resolve);
                              //       resolve();
                              //     }, 10);
                              //   }),
                              // onRowDelete: (deleteData) =>
                              //   new Promise((resolve, reject) => {
                              //     setTimeout(() => {
                              //       handleRowDelete(deleteData, resolve);
                              //       resolve();
                              //     }, 700);
                              //   }),
                            }
                          }
                        />
                      </Grid>
                    </Grid>
                  </>
                )}
              </div>
            </div>
            <div className="form-row">
              {data.length > 0 && (
                <div className="form-group col-md-12">
                  <button
                    disabled={isDisabled}
                    className="btn btn-info"
                    style={{ height: "38px", borderRadius: "5px" }}
                    // type="upload"
                    onClick={(e) => {
                      onSubmit(e);
                    }}
                  >
                    SUBMIT
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default ProductionDataUpload;
