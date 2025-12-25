import React, { Component, useCallback, useContext, useState } from "react";
import { Table, Button, Upload } from "antd";
import { ExcelRenderer } from "react-excel-renderer";
import { EditableFormRow, EditableCell } from "./editable";
import moment from 'moment-timezone';
import { CSVLink } from "react-csv";
import instance from "src/axios/axiosHeader";
import ProductionOrderList from "../ProductionOrderList";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import { Date } from "core-js";
import { Fragment } from "react";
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

  return new Date(date_info.getFullYear(), date_info.getMonth(), date_info.getDate(), hours, minutes, seconds);
}

function DecathlonExcelPage(props) {
  //console.log(props.title)
  // constructor(props) {
  //   super(props);
  //   console.log("From DB", this.props.data);
  //   this.state = {
  //     globalValue: this.props.globalValue,
  //     title: this.props.title,
  //     cols: [],
  //     rows: [],
  //     buyerid: this.props.buyerid,
  //     errorMessage: [],
  //     columns: [
  //       this.props.data

  //     ]
  //   };
  // }
  const globalValue = useContext(GlobalValue);
  const [cols, setcols] = useState([]);
  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);
  const [column, setcolumn] = useState(props.data);
  const handleSave = row => {
    const newData = [...this.state.rows];
    const index = newData.findIndex(item => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row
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

  const fileHandler = fileList => {
    //console.log("fileList", fileList);
    let fileObj = fileList;
    if (!fileObj) {
      this.setState({
        errorMessage: "No file uploaded!"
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
        errorMessage: "Unknown file format. Only Excel files are uploaded!"
      });
      return false;
    }

    //just pass the fileObj as parameter
    ExcelRenderer(fileObj, (err, resp) => {

      if (err) {
        console.log(err);
      } else {
        let newRows = [];
        let textVar = '[';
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
              rowCell = rowCell == undefined ? '' : rowCell;
              rowValue.push({ Name: e, Value: rowCell });
            });

            // var finalRow={}

            // console.log(row);
            // console.log(rowValue);

            textVar += (index > 0 ? ',' : '') + '{"key":' + index;
            column.map((e, eidnx) => {
              // debugger;
              //console.log(rowValue.filter(f=>f.Name==e.title));
              //console.log(eidnx);
              //  debugger;
              if (e.type == 'Date') {
                // debugger
                let stringToDate = '"' + (rowValue.filter(f => f.Name == e.title)[0].Value == '' ? '' : moment(ExcelDateToJSDate(rowValue.filter(f => f.Name == e.title)[0].Value)).format("DD-MM-yyyy")) + '"';
                // debugger
                textVar += ',"' + e.dataIndex + '":' + stringToDate; //+ ',';
              } else if (e.type == 'Text') {
                //debugger;
                textVar += ',"' + e.dataIndex + '":' + '"' + rowValue.filter(f => f.Name == e.title)[0].Value + '"';
              } else {
                //debugger;
                textVar += ',"' + e.dataIndex + '":' + rowValue.filter(f => f.Name == e.title)[0].Value;//+ ',';
              }
            });
            textVar += '}'
            // textVar=JSON.parse(textVar);

            //newRows.push(textVar);
            //debugger;

          }
        });
        textVar += ']';
        //debugger;
        //console.log(textVar);
        newRows = JSON.parse(textVar);
        //console.log("newRows", newRows);

        if (newRows.length === 0) {
          toast.error('No data found');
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

  const handleSubmit = (e) => {
    e.preventDefault();
    //console.log("submitting: ", rows);
    //submit to API
    var counter = 0;

    rows.forEach(element => {
      debugger;
      (async (element) => {
        if (element != null) {
          var fdata = { ...element, active: 1, buyerid: props.buyerid, buyername: props.title, ...globalValue }
          //console.log(fdata);
          await instance.post('ProductionOrder/CreateUpdate', JSON.stringify(fdata))
            .then(res => {
              debugger;
              res.data.res.forEach(element => {
                errorArray.push(element);
                //console.log(element)

              });
              counter = counter + 1;


            })
            .catch(error => console.log(error))
        }
        if (rows.length === counter) {
          var blob = new Blob(errorArray.map((v) => {
            return [v.errorlist] + '\n';
          }), { type: "text/plain" });
          var url = window.URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = 'CheckList-' + moment(Date.now()).format('DD-MM-yyyy h:mm:ss') + '.txt';
          a.click();
        }
      })(element);
    });
    setrows([]);




  };



  const title = props.title;
  // var errorMessage = this.state.errorMessage;

  //console.log("ErrorList", errorMessage);
  const components = {
    body: {
      row: EditableFormRow,
      cell: EditableCell
    }
  };
  const columns = column.map(col => {
    if (!col.editable) {
      return col;
    }

    return {
      ...col,
      onCell: record => ({
        record,
        // editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave: this.handleSave
      })
    };
  });

  var headerVar = [];
  if (column != null) {
    column.forEach(element => {
      headerVar.push({ ...element, label: element.title });
    });
  }


  //console.log(headerVar);
  const data = [];
  const csvReport = {
    data: data,
    headers: headerVar,
    filename: 'po_template.csv'
  };





  return (
    <Fragment>
      <ToastLoad />
      <div className="row ">

        <div className='col-md-2 pull-left '> </div>
        <div className='col-md-7 pull-left '>

        </div>

        <div className='col-md-3 pull-right'>
          <div className="row form-group">
            <ul className="list-inline m-0 pull-right">
              <li className="list-inline-item">
                <Upload
                  name="file"
                  beforeUpload={fileHandler}
                  onRemove={() => setrows([])}
                  multiple={false}
                >
                  <Button type="upload">Upload {title} Excel File</Button>

                </Upload>
              </li>
              <li className="list-inline-item">
                <Button className="btn btn-dark" style={{ maxHeight: '30px' }}>
                  <CSVLink {...csvReport}><i className="fa fa-download" aria-hidden="true"></i>{' '}</CSVLink>
                </Button>
              </li>

            </ul>
          </div>
        </div>

      </div>

      <div className="row form-group" style={{ marginTop: 20, overflowX: 'scroll' }}>
        <Table

          pagination={false}
          components={components}
          // rowClassName={() => "editable-row"}
          dataSource={rows}
          columns={columns}
          bordered
          size="middle"
          scroll={{ x: 'calc(800px + 50%)', y: 240 }}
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
                  <li className="list-inline-item">
                    {" "}
                  </li>
                  <li className="list-inline-item">
                    {" "}
                  </li>
                  <li className="list-inline-item">
                    <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save" onClick={handleSubmit}><i className="fa fa-floppy-o"></i> Submit</button>
                  </li>

                </ul>

              </div>

            </div>
          )}
        </div>
      </div>

    </Fragment>
  );
}
export default React.memo(DecathlonExcelPage)
