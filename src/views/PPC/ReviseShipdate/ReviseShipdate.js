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

function ReviseShipdate() {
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
    getDate();
    loadExlHeader();
  }, []);
  const [items, setItems] = useState([]);

  //File Download
  const downloadxls = (e) => {
    e.preventDefault();
    const ws = XLSX.utils.json_to_sheet(xlxsHeaderData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "SheetJS");
    /* generate XLSX file and send to client */
    XLSX.writeFile(wb, "ReviseShipdate.xlsx");
  };

  var initialData = [
    {
      title: "Buyer",
      dataIndex: "Buyer",
      type: "Text",
      SerialNo: 1,
    },
    {
      title: "Season",
      dataIndex: "Season",
      type: "Text",
      SerialNo: 2,
    },
    {
      title: "Style",
      dataIndex: "Style",
      type: "Text",
      SerialNo: 3,
    },
    {
      title: "Operation",
      dataIndex: "Operation",
      type: "Text",
      SerialNo: 4,
    },
    {
      title: "PO",
      dataIndex: "PO",
      type: "Text",
      SerialNo: 5,
    },
    {
      title: "Color-Model",
      dataIndex: "ColorModel",
      type: "Text",
      SerialNo: 6,
    },
    {
      title: "Size",
      dataIndex: "Size",
      type: "Text",
      SerialNo: 7,
    },
    // {
    //   title: "PreviousItemNumber",
    //   dataIndex: "PreviousItemNumber",
    //   type: "Text",
    //   SerialNo: 8,
    // },
    {
      title: "ItemNumber",
      dataIndex: "ItemNumber",
      type: "Text",
      SerialNo: 9,
    },
    {
      title: "PreviousShipdate",
      dataIndex: "PreviousShipdate",
      type: "Date",
      SerialNo: 10,
    },
    {
      title: "NewShipDate",
      dataIndex: "NewShipDate",
      type: "Date",
      SerialNo: 11,
    },
    // {
    //   title: "PreviousBuyDate",
    //   dataIndex: "PreviousBuyDate",
    //   type: "Date",
    //   SerialNo: 11,
    // },
    {
      title: "BuyDate",
      dataIndex: "BuyDate",
      type: "Date",
      SerialNo: 12,
    },
    // {
    //   title: "PreviousProtoNo",
    //   dataIndex: "PreviousProtoNo",
    //   type: "Text",
    //   SerialNo: 13,
    // },
    {
      title: "ProtoNo",
      dataIndex: "ProtoNo",
      type: "Text",
      SerialNo: 14,
    },
    // {
    //   title: "PreviousSetCode",
    //   dataIndex: "PreviousSetCode",
    //   type: "Text",
    //   SerialNo: 15,
    // },
    {
      title: "SetCode",
      dataIndex: "SetCode",
      type: "Text",
      SerialNo: 16,
    },

    // {
    //   title: "PreviousDestinationPlace",
    //   dataIndex: "PreviousDestinationPlace",
    //   type: "Text",
    //   SerialNo: 17,
    // },
    {
      title: "DestinationPlace",
      dataIndex: "DestinationPlace",
      type: "Text",
      SerialNo: 18,
    },
    // {
    //   title: "PreviousDeliveryPlace",
    //   dataIndex: "PreviousDeliveryPlace",
    //   type: "Text",
    //   SerialNo: 19,
    // },
    {
      title: "DeliveryPlace",
      dataIndex: "DeliveryPlace",
      type: "Text",
      SerialNo: 20,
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
      title: "Buyer",
      field: "Buyer",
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
      title: "Operation",
      field: "Operation",
    },
    {
      title: "PO",
      field: "PO",
    },
    {
      title: "Color-Model",
      field: "ColorModel",
    },
    {
      title: "Size",
      field: "Size",
    },
    // {
    //   title: "Previous Item Number",
    //   field: "PreviousItemNumber",
    // },
    {
      title: "Item Number",
      field: "ItemNumber",
    },
    {
      title: "PreviousShipdate",
      field: "PreviousShipdate",
    },
    {
      title: "NewShipDate",
      field: "NewShipDate",
    },
    // {
    //   title: "PreviousBuyDate",
    //   field: "PreviousBuyDate",
    // },
    {
      title: "BuyDate",
      field: "BuyDate",
    },
    // {
    //   title: "PreviousProtoNo",
    //   field: "PreviousProtoNo",
    // },
    {
      title: "ProtoNo",
      field: "ProtoNo",
    },
    // {
    //   title: "PreviousSetCode",
    //   field: "PreviousSetCode",
    // },
    {
      title: "SetCode",
      field: "SetCode",
    },

    // {
    //   title: "PreviousDestinationPlace",
    //   field: "PreviousDestinationPlace",
    // },
    {
      title: "DestinationPlace",
      field: "DestinationPlace",
    },
    // {
    //   title: "PreviousDeliveryPlace",
    //   field: "PreviousDeliveryPlace",
    // },
    {
      title: "DeliveryPlace",
      field: "DeliveryPlace",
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

  // const readExcel = (file) => {
  //   debugger;
  //   const promise = new Promise((resolve, reject) => {
  //     const fileReader = new FileReader();
  //     fileReader.readAsArrayBuffer(file);

  //     fileReader.onload = (e) => {
  //       const bufferArray = e.target.result;

  //       const wb = XLSX.read(bufferArray, { type: "buffer" });

  //       const wsname = wb.SheetNames[0];

  //       const ws = wb.Sheets[wsname];

  //       const data = XLSX.utils.sheet_to_json(ws);
  //       debugger;
  //       resolve(data);
  //     };

  //     fileReader.onerror = (error) => {
  //       reject(error);
  //     };
  //   });

  //   promise.then((d) => {
  //     setItems(d);
  //     setData(d);
  //   });
  // };
  //File Upload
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

  const onSubmit = (e) => {
    debugger;
    e.preventDefault();
    setIsDisabled(true);
    debugger;
    // setIsShow(true);
    var finalarray = [];
    if (data.length > 0) {
      for (let index = 0; index < data.length; index++) {
        // if (data[index].tableData.checked === true) {
        const element = data[index];
        const tempArr = [];
        tempArr.BuyerName = element.Buyer;
        tempArr.SeasonName = element.Season;
        tempArr.StyleName = element.Style;
        tempArr.OperationName = element.Operation;
        tempArr.PoNo = element.PO;
        tempArr.ColorName = element.ColorModel;
        tempArr.SizeName = element.Size;
        tempArr.BuyDate = `${element.BuyDate.slice(
          6,
          10
        )}-${element.BuyDate.slice(3, 5)}-${element.BuyDate.slice(0, 2)}`;
        tempArr.DeliveryPlace = element.DeliveryPlace;
        tempArr.DestinationPlace = element.DestinationPlace;
        tempArr.ItemNumber = element.ItemNumber;
        // element.PcdDate = element.Buyer;
        tempArr.ProtoNo = element.ProtoNo;
        tempArr.SetCode = element.SetCode;
        tempArr.ShipDate = `${element.NewShipDate.slice(
          6,
          10
        )}-${element.NewShipDate.slice(3, 5)}-${element.NewShipDate.slice(
          0,
          2
        )}`;
        tempArr.OldBuyDate = `${element.BuyDate.slice(
          6,
          10
        )}-${element.BuyDate.slice(3, 5)}-${element.BuyDate.slice(0, 2)}`;
        tempArr.OldDeliveryPlace = element.DeliveryPlace;
        tempArr.OldDestinationPlace = element.DestinationPlace;
        tempArr.OldItemNumber = element.ItemNumber;
        // element.OldPcdDate = element.Buyer;
        tempArr.OldProtoNo = element.ProtoNo;
        tempArr.OldSetCode = element.SetCode;
        tempArr.OldShipDate = `${element.PreviousShipdate.slice(
          6,
          10
        )}-${element.PreviousShipdate.slice(
          3,
          5
        )}-${element.PreviousShipdate.slice(0, 2)}`;

        var array = { ...tempArr, ...globalValue };

        finalarray.push(array);
        // }
      }

      // console.log(finalarray);
      debugger;
      if (finalarray.length > 0) {
        debugger;
        // resetForm();
        instance
          .post(
            "ProductCuttingPlan/revise_shipdate",
            JSON.stringify(finalarray)
          )
          .then((res) => {
            debugger;

            if (res.data.res === "Success") {
              setData([]);
              toast.success("Update Successfully");

              // setIsShow(false);
            }
          })
          .catch((error) => console.log(error));
      }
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
            <div className="form-row">
              {/* //Upload Export Button */}
              <div className="form-group col-md-12">
                <div className="pull-left">
                  <ul className="list-inline mt-5 mb-0">
                    <>
                      <li className="list-inline-item">
                        <Button
                          onClick={(e) => {
                            downloadxls(e);
                          }}
                          className="btn btn-success"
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
              {/* //Conditional Submit Button */}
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
              {/* //Data table */}
              <div className="form-group col-md-12">
                {data.length > 0 && (
                  <>
                    <Grid container spacing={1}>
                      <Grid item xs={12}>
                        <MaterialTable
                          columns={columns}
                          title="Revise Shipdate"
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
          </div>
        </div>
      </div>
    </>
  );
}
export default ReviseShipdate;
