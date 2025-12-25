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

function UploadSampleOpeningStock() {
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
  // const [fromdates, setFromDates] = useState(null);

  //File Download
  const downloadxls = (e) => {
    e.preventDefault();
    const ws = XLSX.utils.json_to_sheet(xlxsHeaderData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "SheetJS");
    /* generate XLSX file and send to client */
    XLSX.writeFile(wb, "Sample Opening Stock Data File.xlsx");
  };

  var initialData = [
    {
      title: "Company",
      dataIndex: "Company",
      type: "Text",
      SerialNo: 1,
    },
    {
      title: "Hanger No",
      dataIndex: "HangerNo",
      type: "Text",
      SerialNo: 2,
    },
    {
      title: "Hanger Location",
      dataIndex: "HangerLocation",
      type: "Text",
      SerialNo: 3,
    },
    {
      title: "Buyer",
      dataIndex: "Buyer",
      type: "Text",
      SerialNo: 4,
    },
    {
      title: "Brand",
      dataIndex: "Brand",
      type: "Text",
      SerialNo: 4,
    },
    {
      title: "Season",
      dataIndex: "Season",
      type: "Text",
      SerialNo: 5,
    },
    {
      title: "Style",
      dataIndex: "Style",
      type: "Text",
      SerialNo: 6,
    },
    {
      title: "Model",
      dataIndex: "Model",
      type: "Text",
      SerialNo: 7,
    },
    {
      title: "Color",
      dataIndex: "Color",
      type: "Text",
      SerialNo: 8,
    },
    {
      title: "Size",
      dataIndex: "Size",
      type: "Text",
      SerialNo: 9,
    },
    {
      title: "Qty",
      dataIndex: "Qty",
      type: "Text",
      SerialNo: 10,
    },
    {
      title: "Sample Type",
      dataIndex: "SampleType",
      type: "Text",
      SerialNo: 11,
    },
    {
      title: "Item",
      dataIndex: "Item",
      type: "Text",
      SerialNo: 12,
    },
    {
      title: "SMV",
      dataIndex: "Smv",
      type: "Text",
      SerialNo: 13,
    },
    {
      title: "Disposal Date",
      dataIndex: "DisposalDate",
      type: "Date",
      SerialNo: 13,
    },
    {
      title: "Responsible Person",
      dataIndex: "ResponsiblePerson",
      type: "Text",
      SerialNo: 14,
    },
    {
      title: "Responsible Person ID",
      dataIndex: "ResponsiblePersonId",
      type: "Text",
      SerialNo: 15,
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
      title: "Company",
      field: "Company",
    },
    {
      title: "Hanger No",
      field: "HangerNo",
    },
    {
      title: "Hanger Location",
      field: "HangerLocation",
    },
    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Brand",
      field: "Brand",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Model",
      field: "Model",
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
      title: "Qty",
      field: "Qty",
    },
    {
      title: "Sample Type",
      field: "SampleType",
    },
    {
      title: "Item",
      field: "Item",
    },
    {
      title: "SMV",
      field: "Smv",
    },
    {
      title: "Disposal Date",
      field: "DisposalDate",
    },
    {
      title: "Responsible Person",
      field: "ResponsiblePerson",
    },
    {
      title: "Responsible Person ID",
      field: "ResponsiblePersonId",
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

  const resetForm = () => {
    setData([]);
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
      debugger;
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
                } else if (e.type == "Number") {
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

  // const getProducttionDataUpload = () => {
  //   setData([]);

  //   if (fromdates) {
  //     debugger;
  //     instance
  //       .post(`ProductCuttingPlan/get_production_data_upload/${fromdates}`)
  //       .then((res) => {
  //         var Result = res.data.res;

  //         if (Result == null) {
  //           toast.error(`Data not found!!!`);
  //         } else {
  //           setData(JSON.parse(Result));
  //         }
  //       });
  //   } else {
  //     toast.error(`Please Enter All Required Fields!!!`);
  //   }
  // };

  const onSubmit = (e) => {
    //debugger;
    e.preventDefault();

    //debugger;
    // setIsShow(true);
    var finalarray = [];
    if (data.length > 0) {
      for (let index = 0; index < data.length; index++) {
        var element = data[index];
        var tempArr = [];

        tempArr.Company = element.Company ? element.Company : "";
        tempArr.HangerNo = element.HangerNo ? element.HangerNo : "";
        tempArr.HangerLocation = element.HangerLocation
          ? element.HangerLocation
          : "";
        tempArr.Buyer = element.Buyer ? element.Buyer : "";
        tempArr.Brand = element.Brand ? element.Brand : "";
        tempArr.Season = element.Season ? element.Season : "";
        tempArr.Style = element.Style ? element.Style : "";
        tempArr.Model = element.Model ? element.Model : "";
        tempArr.Color = element.Color ? element.Color : "";
        tempArr.Size = element.Size ? element.Size : "";
        tempArr.Qty = element.Qty ? element.Qty : "";
        tempArr.SampleType = element.SampleType ? element.SampleType : "";
        tempArr.Item = element.Item ? element.Item : "";
        tempArr.Smv = element.Smv ? element.Smv : "";
        tempArr.DisposalDate = element.DisposalDate ? element.DisposalDate : "";

        tempArr.ResponsiblePerson = element.ResponsiblePerson
          ? element.ResponsiblePerson
          : "";
        tempArr.ResponsiblePersonId = element.ResponsiblePersonId
          ? element.ResponsiblePersonId
          : "";
        // tempArr.DATE = `${element.DATE.slice(6, 10)}-${element.DATE.slice(
        //   3,
        //   5
        // )}-${element.DATE.slice(0, 2)}`;

        // tempArr.OpeningTimeMinute = element.OpeningTimeMinute.replaceAll(
        //   ",",
        //   ""
        // )
        //   ? element.OpeningTimeMinute.replaceAll(",", "")
        //   : "0";
        // tempArr.PlannedStop = element.PlannedStop.replaceAll(",", "")
        //   ? element.PlannedStop.replaceAll(",", "")
        //   : "0";
        // tempArr.UnPlannedStop = element.UnPlannedStop.replaceAll(",", "")
        //   ? element.UnPlannedStop.replaceAll(",", "")
        //   : "0";
        // tempArr.DirectLabour = element.DirectLabour.replaceAll(",", "")
        //   ? element.DirectLabour.replaceAll(",", "")
        //   : "0";
        // tempArr.InDirectLabour = element.InDirectLabour.replaceAll(
        //   ",",
        //   ""
        // )
        //   ? element.InDirectLabour.replaceAll(",", "")
        //   : "0";
        // tempArr.TotalLabour = element.TotalLabour.replaceAll(",", "")
        //   ? element.TotalLabour.replaceAll(",", "")
        //   : "0";

        // tempArr.Line = element.Line ? element.Line : "";
        // tempArr.Cc = element.Cc ? element.Cc : "";
        // tempArr.GoodOutput = element.GoodOutput.replaceAll(",", "")
        //   ? element.GoodOutput.replaceAll(",", "")
        //   : "0";

        // tempArr.Reworks = element.Reworks.replaceAll(",", "")
        //   ? element.Reworks.replaceAll(",", "")
        //   : "0";
        // tempArr.Rejects = element.Rejects.replaceAll(",", "")
        //   ? element.Rejects.replaceAll(",", "")
        //   : "0";
        // tempArr.Overtime = element.Overtime.replaceAll(",", "")
        //   ? element.Overtime.replaceAll(",", "")
        //   : "0";
        // tempArr.ManpowerOvertime = element.ManpowerOvertime.replaceAll(
        //   ",",
        //   ""
        // )
        //   ? element.ManpowerOvertime.replaceAll(",", "")
        //   : "0";
        // tempArr.Wip = element.Wip.replaceAll(",", "")
        //   ? element.Wip.replaceAll(",", "")
        //   : "0";
        // tempArr.Problems = element.Problems ? element.Problems : "";
        // tempArr.IndustryStep = element.IndustryStep
        //   ? element.IndustryStep
        //   : "";

        var array = { ...tempArr, ...globalValue };
        //debugger;
        finalarray.push(array);
        // }
      }

      debugger;
      // if (fromdates) {
      if (finalarray.length > 0) {
        //debugger;
        // resetForm();
        instance
          .post(
            `sample/SmplOpeningStockUpload/${encodeURIComponent(
              globalValue.userid
            )}/${encodeURIComponent(globalValue.adloginid)}`,
            JSON.stringify(finalarray)
          )
          .then((res) => {
            debugger;
            // console.log(res.data.res);
            // toast.error("Data not saved.");
            if (res.data.res === "Success") {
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
      // } else {
      //   toast.error("Please Select Submit Date...!");
      // }
    } else {
      toast.error("No data found...!");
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
                <h2 className="ml-1">Upload Sample Opening Stock</h2>
              </div>

              {/* <div className="form-group col-md-3 mt-3">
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
              </div> */}
              <div className="form-group col-md-9">
                <div className="pull-left">
                  <ul className="list-inline">
                    <>
                      {/* <li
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
                      </li> */}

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
                            downloadxls(e);
                          }}
                          className="btn btn-success "
                          style={{ height: "38px", borderRadius: "5px" }}
                        >
                          Download Sample File
                          <i
                            className="fa fa-download"
                            aria-hidden="true"
                          ></i>{" "}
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
                          title="Upload Sample Opening Stock"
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
                  <button
                    type="button"
                    className="btn btn-danger ml-3"
                    onClick={resetForm}
                    data-toggle="tooltip"
                    data-placement="Reset"
                    title="Reset"
                  >
                    Reset
                    <i className="fa fa-repeat"> </i>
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
export default UploadSampleOpeningStock;
