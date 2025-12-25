import React, { Component } from "react";
import { Table, Button, Popconfirm, Row, Col, Icon, Upload, DatePicker } from "antd";
import { ExcelRenderer } from "react-excel-renderer";
import { EditableFormRow, EditableCell } from "../Decathlon/editable";
import moment from 'moment-timezone';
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

export default class CanadaSportswearExcelPage extends Component {

  constructor(props) {
    super(props);
    this.state = {
      title: this.props.title,
      cols: [],
      rows: [],
      errorMessage: null,
      columns: [
        {
          title: "COMPANY",
          dataIndex: "company",
          editable: true
        },
        {
          title: "BUYER",
          dataIndex: "buyer",
          editable: true,
        },
        {
          title: "ORDER/BUY DATE",
          dataIndex: "orderdate",
          render: text => {
            return moment(ExcelDateToJSDate(text)).format("DD-MM-yyyy");
          }
        },
        {
          title: "SHIP DATE",
          dataIndex: "shipdate",
          editable: true,
          type: 'date',
          render: text => {
            return moment(ExcelDateToJSDate(text)).format("DD-MM-yyyy");
          }
        },
        {
          title: "INSPECTION OFFER DATE",
          dataIndex: "inspectionofferdate",
          editable: true,
          type: 'date',
          render: text => {
            return moment(ExcelDateToJSDate(text)).format("DD-MM-yyyy");
          }
        },
        {
          title: "INSPECTION DATE",
          dataIndex: "inspectiondate",
          editable: true,
          type: 'date',
          render: text => {
            return moment(ExcelDateToJSDate(text)).format("DD-MM-yyyy");
          }
        },
        {
          title: "PROTO NO",
          dataIndex: "protono",
          editable: true
        },
        {
          title: "SEASON",
          dataIndex: "season",
          editable: true
        },
        {
          title: "GARMENTS ITEM",
          dataIndex: "garmentsitem",
          editable: true
        },
        {
          title: "STYLE NO",
          dataIndex: "styleno",
          editable: true
        },
        {
          title: "PO-NO",
          dataIndex: "pono",
          editable: true
        },
        // {
        //   title: "MODEL NO",
        //   dataIndex: "modelno",
        //   editable: true
        // },
        // {
        //   title: "COLOR",
        //   dataIndex: "color",
        //   editable: true
        // },
        // {
        //   title: "ITEM CODE",
        //   dataIndex: "itemcode",
        //   editable: true
        // },
        // {
        //   title: "SIZE NAME",
        //   dataIndex: "sizename",
        //   editable: true
        // },
        // {
        //   title: "ORDER QUANTITY",
        //   dataIndex: "orderqty",
        //   editable: true
        // },
        // {
        //   title: "PLAN QUANTITY",
        //   dataIndex: "planqty",
        //   editable: true
        // },
        {
          title: "DELIVERY",
          dataIndex: "delivaryplace",
          editable: true
        },
        {
          title: "WASH",
          dataIndex: "wash",
          editable: true
        },
        {
          title: "PRINTING",
          dataIndex: "printing",
          editable: true
        },
        {
          title: "EMBRODARY",
          dataIndex: "embrodary",
          editable: true
        },
        {
          title: "QUILTING",
          dataIndex: "quilting",
          editable: true
        },
        {
          title: "REMARKS",
          dataIndex: "remarks",
          editable: true
        },
        {
          title: "Action",
          dataIndex: "action",
          render: (text, record) =>
            this.state.rows.length >= 1 ? (
              <Popconfirm
                title="Sure to delete?"
                onConfirm={() => this.handleDelete(record.key)}
              >
                <i className="fa fa-trash"></i>
              </Popconfirm>
            ) : null
        }
      ]
    };
  }

  handleSave = row => {
    const newData = [...this.state.rows];
    const index = newData.findIndex(item => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row
    });
    this.setState({ rows: newData });
  };

  checkFile(file) {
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
    console.log("file", file[0].type);
    const isLt2M = file[0].size / 1024 / 1024 < 2;
    if (!isLt2M) {
      errorMessage = "File must be smaller than 2MB!";
    }
    console.log("errorMessage", errorMessage);
    return errorMessage;
  }

  fileHandler = fileList => {
    console.log("fileList", fileList);
    let fileObj = fileList;
    if (!fileObj) {
      this.setState({
        errorMessage: "No file uploaded!"
      });
      return false;
    }
    console.log("fileObj.type:", fileObj.type);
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
        //console.log(resp);
        resp.rows.slice(1).map((row, index) => {
          if (row && row !== "undefined") {
            newRows.push({
              key: index,
              company: row[0],
              buyer: row[1],
              orderdate: row[2],
              shipdate: row[3],
              //shippingmode: row[2],
              inspectionofferdate: row[5],
              inspectiondate: row[5],
              protono: row[6],
              season: row[7],
              garmentsitem: row[8],
              styleno: row[9],
              pono: row[10],
              modelno: row[11],
              color: row[12],
              itemcode: row[13],
              sizename: row[14],
              orderqty: row[16],
              planqty: row[17],
              delivaryplace: row[18],
              wash: row[20],
              printing: row[21],
              embrodary: row[22],
              quilting: row[23],
              //ordergroup: row[2],
              remarks: row[25]






            });
          }
        });
        if (newRows.length === 0) {
          this.setState({
            errorMessage: "No data found in file!"
          });
          return false;
        } else {
          this.setState({
            cols: resp.cols,
            rows: newRows,
            errorMessage: null
          });
        }
      }
    });
    return false;
  };

  handleSubmit = async () => {
    console.log("submitting: ", this.state.rows);
    //submit to API
    //if successful, banigate and clear the data
    //this.setState({ rows: [] })
  };

  handleDelete = key => {
    const rows = [...this.state.rows];
    this.setState({ rows: rows.filter(item => item.key !== key) });
  };
  handleAdd = () => {
    const { count, rows } = this.state;
    const newData = {
      key: count,
      company: '',
      buyer: '',
      orderdate: '',
      shipdate: '',
      //shippingmode: row[2],
      inspectionofferdate: '',
      inspectiondate: '',
      protono: '',
      season: '',
      garmentsitem: '',
      styleno: '',
      pono: '',
      modelno: '',
      color: '',
      itemcode: '',
      sizename: '',
      orderqty: '',
      planqty: '',
      delivaryplace: '',
      wash: '',
      printing: '',
      embrodary: '',
      quilting: '',
      //ordergroup: row[2],
      remarks: ''
    };
    this.setState({
      rows: [newData, ...rows],
      count: count + 1
    });
  };

  render() {
    const { title } = this.state;
    const components = {
      body: {
        row: EditableFormRow,
        cell: EditableCell
      }
    };
    const columns = this.state.columns.map(col => {
      if (!col.editable) {
        return col;
      }
      return {
        ...col,
        onCell: record => ({
          record,
          editable: col.editable,
          dataIndex: col.dataIndex,
          title: col.title,
          handleSave: this.handleSave
        })
      };
    });
    return (
      <>

        <h1 className="text-center">{title}</h1>
        <div>
          <Upload
            name="file"
            beforeUpload={this.fileHandler}
            onRemove={() => this.setState({ rows: [] })}
            multiple={false}
          >
            <Button type="upload">
              Click to Upload Excel File
            </Button>
          </Upload>
        </div>
        <div style={{ marginTop: 20, overflowX: 'scroll' }}>
          <Table

            pagination={false}
            components={components}
            rowClassName={() => "editable-row"}
            dataSource={this.state.rows}
            columns={columns}
            bordered
            size="middle"
            scroll={{ x: 'calc(700px + 50%)', y: 240 }}
          />
        </div>
        <br />
        <div className="row">
          <div className="col-md-6"></div>
          <div className="col-md-6">
            {this.state.rows.length > 0 && (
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
                      <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save" onClick={this.handleSubmit}><i className="fa fa-plus"></i> Submit</button>
                    </li>

                  </ul>

                </div>

              </div>
            )}
          </div>
        </div>
      </>
    );
  }
}
