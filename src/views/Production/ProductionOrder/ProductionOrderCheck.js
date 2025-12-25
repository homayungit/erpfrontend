import React, {
    useContext,
    useState,
    useEffect,
    Component,
    useCallback,
    Fragment,
  } from "react";
  import instance from "src/axios/axiosHeader";
  import AsyncSelect from "react-select/async";
  import { Controller, useForm } from "react-hook-form";
  import $ from "jquery";
  import XLSX from "xlsx";
  import { Table, Button, Upload } from "antd";
  import { ExcelRenderer } from "react-excel-renderer";
  import moment from "moment-timezone";
  import { CSVLink } from "react-csv";
  import GlobalValue from "src/GlobalValue";
  import { toast } from "react-toastify";
  import ToastLoad from "src/reusable/ToastLoad";
  import { Date } from "core-js";
  import Select from "react-select";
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
  
  function ProductionOrderCheck() {
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
    const [selectedFile, setSelectedFile] = useState(false);
    const [ExceletableData, setExceletableData] = useState([]);
    const [cols, setcols] = useState([]);
    const [rows, setrows] = useState([]);
    const [errorMessage, seterrorMessage] = useState([]);
    const [column, setcolumn] = useState([]);
    const [xlxsHeaderData, setXlxsHeaderData] = useState([]);
    const [buyerOption, setBuyerOption] = useState();
  
    const { register, control, handleSubmit, errors, reset } = useForm({
      mode: "onTouched",
    });
  
    useEffect(() => {
      debugger
      loadBuyerOptions();
    }, []);
    const handleChangeBuyer = async (value) => {
      //console.log(value);
      setSelectedFile(false);
  
      setExceletableData([]);
      resetForm();
      const result = await instance.post(
        `ProductionOrder/ExcelTableData/${
          encodeURIComponent(value)}`
      );
      //console.log(result.data.res);
      debugger;

      var tData=JSON.parse(result.data.res)
    var array=[{title:"Sl",dataIndex:"sl",type:"text",SerialNo:0}];
   var  tableData =[array[0]].concat(tData)

     // var tableData = JSON.parse(result.data.res);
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
  
        setSelectedFile(true);
      }
  
      //setselectedComponent(1);
    };
    // const loadBuyerOptions = () => {
    //   return instance.post("Common/GetDropDownBuyer").then((res) => res.data.res);
    // };
    const loadBuyerOptions = () => {
      return instance
        .post("Common/GetDropDownBuyer")
        .then((res) => setBuyerOption(res.data.res));
    };
    const resetForm = () => {
      setExceletableData([]);
      setcolumn([]);
      setSelectedBuyer({ label: "", value: "" });
      $(".ant-upload-list-item-card-actions-btn").trigger("click");
    };
    const globalValue = useContext(GlobalValue);
  
    const handleSave = (row) => {
      const newData = [...this.state.rows];
      const index = newData.findIndex((item) => row.key === item.key);
      const item = newData[index];
      newData.splice(index, 1, {
        ...item,
        ...row,
      });
      this.setState({ rows: newData });
    };
  
    function checkFile(file) {
      let errorMessage = "";
      if (!file || !file[0]) {
        return;
      }
      const isExcel =
        file[0].type === "application/vnd.ms-excel" ||
        file[0].type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
      if (!isExcel) {
        errorMessage = "You can only upload Excel file!";
      }
      //console.log("file", file[0].type);
      const isLt2M = file[0].size / 1024 / 1024 < 2;
      if (!isLt2M) {
        errorMessage = "File must be smaller than 2MB!";
      }
      //console.log("errorMessage", errorMessage);
      return errorMessage;
    }
  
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
          //debugger;
          console.log(textVar);
          newRows = JSON.parse(textVar);
          //console.log("newRows", newRows);
  
          if (newRows.length === 0) {
            toast.error("No data found");
            return false;
          } else {
            setcols(resp.cols);
            setrows(newRows);
            seterrorMessage([]);
  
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
    var errorArray = [];
  
    const handleSubmitPO = (e) => {
      e.preventDefault();
      //console.log("submitting: ", rows);
      //submit to API
      var counter = 0;
  
      rows.forEach((element) => {
        // debugger;
        (async (element) => {
          if (element != null) {
            var fdata = {
              ...element,
              active: 1,
              buyerid: selectedBuyer.value,
              buyername: selectedBuyer.label,
              ...globalValue,
            };
            fdata.itemname = fdata.gmttype;
            fdata.itemnumber = fdata.itemno_sizecode;
  
            // console.log(fdata);
            await instance
              .post("ProductionOrder/CreateUpdateCheck", JSON.stringify(fdata))
              .then((res) => {
                
                res.data.res.forEach((element) => {
                  errorArray.push(element);
                  //console.log(element)
                });
                counter = counter + 1;
              })
              .catch((error) => console.log(error));
          }
          if (rows.length === counter) {
           
            errorArray.sort(function(a,b){
                return a.sl - b.sl;
              })
            var blob = new Blob(
                
              errorArray.map((v) => {
                return [v.errorlist] + "\n";
              }),
              { type: "text/plain" }
            );
            var url = window.URL.createObjectURL(blob);
            var a = document.createElement("a");
            a.href = url;
            a.download =
              "CheckList-" +
              moment(Date.now()).format("DD-MM-yyyy h:mm:ss") +
              ".txt";
            a.click();
          }
        })(element);
      });
      setrows([]);
      $(".ant-upload-list-item-card-actions-btn").trigger("click");
    };
  
    const title = selectedBuyer.label;
    // var errorMessage = this.state.errorMessage;
  
    //console.log("ErrorList", errorMessage);
    const components = {
      body: {},
    };
    const columns = column.map((col) => {
      if (!col.editable) {
        return col;
      }
  
      return {
        ...col,
        onCell: (record) => ({
          record,
          // editable: col.editable,
          dataIndex: col.dataIndex,
          title: col.title,
          handleSave: this.handleSave,
        }),
      };
    });
  
    var headerVar = [];
    if (column != null) {
      column.forEach((element) => {
        headerVar.push({ ...element, label: element.title });
      });
    }
    const downloadxls = (e) => {
      console.log(xlxsHeaderData);
      e.preventDefault();
      const ws = XLSX.utils.json_to_sheet(xlxsHeaderData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "SheetJS");
      /* generate XLSX file and send to client */
      XLSX.writeFile(wb, selectedBuyer.label + "_po_template.xlsx");
    };
    //console.log(headerVar);
    const data = [];
    const csvReport = {
      data: data,
      headers: headerVar,
      filename: selectedBuyer.label + "_po_template.csv",
    };
    return (
      <Fragment>
        <ToastLoad />
        <div className="row ">
          <div className="col-md-4 pull-left ">
            <div className="row form-group">
              <div className="col-md-12">
                <div className="row form-group">
                  <label className="col-sm-4  control-label">Buyer :</label>
                  <div className="col-sm-5 ">
                    {/* <Controller
                      control={control}
                      name="buyerId"
                      render={({ onChange, value, label, name, ref }) => (
                        <select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          loadOptions={loadBuyerOptions}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              handleChangeBuyer(val.value),
                              setSelectedBuyer({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedBuyer.label,
                            value: selectedBuyer.value,
                          }}
                        />
                      )}
                    /> */}
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={buyerOption}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              handleChangeBuyer(val.value),
                              setSelectedBuyer({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            //how to access label here?
                            label: selectedBuyer.label,
                            value: selectedBuyer.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                  <div className="col-sm-4 "> </div>
                </div>
              </div>
            </div>
          </div>
  
          <div className="col-md-8 pull-right">
            <div className="row form-group">
              <ul className="list-inline m-0 pull-right">
                {ExceletableData && ExceletableData.length > 0 ? (
                  <>
                    <li className="list-inline-item">
                      <Upload
                        name="file"
                        beforeUpload={fileHandler}
                        onRemove={() => setrows([])}
                        multiple={false}
                      >
                        <Button type="upload">Upload Excel File</Button>
                      </Upload>
                    </li>
                  </>
                ) : null}
                {ExceletableData && ExceletableData.length > 0 ? (
                  <>
                    <li className="list-inline-item">
                      <Button
                        onClick={(e) => {
                          downloadxls(e);
                        }}
                        className="btn btn-success"
                        style={{ height: "40px" }}
                      >
                        Export
                        <i className="fa fa-download" aria-hidden="true"></i>{" "}
                      </Button>
                    </li>
                  </>
                ) : null}
                <li className="list-inline-item">
                  <button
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
              </ul>
            </div>
          </div>
        </div>
        {ExceletableData && ExceletableData.length > 0 ? (
          <>
            <div
              className="row form-group"
              style={{ marginTop: 20, overflowX: "scroll" }}
            >
              <Table
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                pagination={false}
                components={components}
                // rowClassName={() => "editable-row"}
                dataSource={rows}
                columns={columns}
                bordered
              //size="middle"
              // scroll={{ x: "calc(800px + 50%)", y: 240 }}
              />
            </div>
            <br />
            <div className="row">
              <div className="col-md-6"></div>
              <div className="col-md-6">
                {rows.length > 0 && (
                  <div className="row form-group">
                    <div className="col-lg-10 offset-sm-8">
                      <ul className="list-inline m-0">
                        <li className="list-inline-item"> </li>
                        <li className="list-inline-item"> </li>
                        <li className="list-inline-item">
                          <button
                            type="submit"
                            className="btn btn-primary"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="Save"
                            onClick={handleSubmitPO}
                          >
                            <i className="fa fa-floppy-o"></i> Submit
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div
            style={{
              top: "50%",
              left: "40%",
              width: "auto",
              height: "50px",
              color: "white",
              position: "absolute",
              textAlign: "center",
              margin: "auto",
            }}
          >
            <h1 style={{ margin: "auto" }}>Please Create Template First</h1>
          </div>
        )}
      </Fragment>
    );
  }
  
  export default React.memo(ProductionOrderCheck);
  