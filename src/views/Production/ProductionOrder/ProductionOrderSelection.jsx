import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import { Button, Modal } from "react-bootstrap";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import $, { data } from "jquery";
import { ExcelRenderer } from "react-excel-renderer";
import { Table, Upload } from "antd";
import XLSX from "xlsx";
import moment from "moment";

function ExcelDateToJSDate(serial) {
  var utc_days = Math.floor(serial - 25569);
  var utc_value = utc_days * 86400;

  var fractional_day = serial - Math.floor(serial) + 0.0000001;

  var total_seconds = Math.floor(86400 * fractional_day);

  var seconds = total_seconds % 60;

  total_seconds -= seconds;

  var hours = Math.floor(total_seconds / (60 * 60));
  var minutes = Math.floor(total_seconds / 60) % 60;
}

function ProductionOrderSelection() {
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
  const [data, setData] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/get_common_ho_buyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    return instance
      .post(`Common/get_common_ho_brand_by_buyer/${buyerId}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const [items, setItems] = useState([]);

  //File Download
  const downloadxls = (e) => {
    e.preventDefault();
    var tableData =
      selectedBuyer.value == 1 ? initialDataDkt : initialDataOthers;
    var xlxsData = [];
    if (tableData === null) {
      return;
    } else {
      tableData.forEach((element) => {
        var x = element.title;
        var a = {};
        a[x] = "";
        xlxsData.push(a);
      });
    }

    const ws = XLSX.utils.json_to_sheet(xlxsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "SheetJS");
    /* generate XLSX file and send to client */
    XLSX.writeFile(wb, "Order Selection File.xlsx");
  };

  var initialDataDkt = [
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
      title: "Year",
      dataIndex: "Year",
      type: "Text",
      SerialNo: 3,
    },
    {
      title: "Style",
      dataIndex: "Style",
      type: "Text",
      SerialNo: 4,
    },
    {
      title: "Brand",
      dataIndex: "Brand",
      type: "Text",
      SerialNo: 5,
    },
    {
      title: "Spl",
      dataIndex: "Spl",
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
      title: "Zone",
      dataIndex: "Zone",
      type: "Text",
      SerialNo: 8,
    },
    {
      title: "SelectionQty",
      dataIndex: "SelectionQty",
      type: "Text",
      SerialNo: 9,
    },
    {
      title: "AWQty",
      dataIndex: "AWQty",
      type: "Text",
      SerialNo: 10,
    },
    {
      title: "SSQty",
      dataIndex: "SSQty",
      type: "Text",
      SerialNo: 11,
    },
    {
      title: "SMV",
      dataIndex: "SMV",
      type: "Text",
      SerialNo: 12,
    },
    {
      title: "Efficiency",
      dataIndex: "Efficiency",
      type: "Text",
      SerialNo: 13,
    },
    {
      title: "StockComment",
      dataIndex: "StockComment",
      type: "Text",
      SerialNo: 14,
    },
  ];

  var initialDataOthers = [
    {
      title: "Buyer",
      dataIndex: "Buyer",
      type: "Text",
      SerialNo: 1,
    },
    {
      title: "Year",
      dataIndex: "Year",
      type: "Text",
      SerialNo: 2,
    },
    {
      title: "Season",
      dataIndex: "Season",
      type: "Text",
      SerialNo: 3,
    },
    {
      title: "Brand",
      dataIndex: "Brand",
      type: "Text",
      SerialNo: 4,
    },
    {
      title: "Month",
      dataIndex: "Month",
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
      title: "CapTypeGroup",
      dataIndex: "CapTypeGroup",
      type: "Text",
      SerialNo: 7,
    },
    {
      title: "GmntItem",
      dataIndex: "GmntItem",
      type: "Text",
      SerialNo: 8,
    },
    {
      title: "BuyDate",
      dataIndex: "BuyDate",
      type: "Text",
      SerialNo: 9,
    },
    {
      title: "ShipmentDate",
      dataIndex: "ShipmentDate",
      type: "Text",
      SerialNo: 10,
    },
    {
      title: "MatInHouseDate",
      dataIndex: "MatInHouseDate",
      type: "Text",
      SerialNo: 11,
    },
    {
      title: "GmtQty",
      dataIndex: "GmtQty",
      type: "Text",
      SerialNo: 12,
    },
    {
      title: "SMV",
      dataIndex: "SMV",
      type: "Text",
      SerialNo: 13,
    },
    {
      title: "Efficiency",
      dataIndex: "Efficiency",
      type: "Text",
      SerialNo: 14,
    },
  ];

  var columnsDkt = [
    {
      title: "SL No",
      field: "slNo",
      render: (rowData) => rowData.tableData.id + 1,
    },
    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Year",
      field: "Year",
    },

    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Brand",
      field: "Brand",
    },
    {
      title: "Spl",
      field: "Spl",
    },
    {
      title: "Model",
      field: "Model",
    },
    {
      title: "Zone",
      field: "Zone",
    },
    {
      title: "SelectionQty",
      field: "SelectionQty",
    },
    {
      title: "AWQty",
      field: "AWQty",
    },
    {
      title: "SSQty",
      field: "SSQty",
    },
    {
      title: "SMV",
      field: "SMV",
    },
    {
      title: "Efficiency",
      field: "Efficiency",
    },
    {
      title: "StockComment",
      field: "StockComment",
    },
  ];

  var columnsOthers = [
    {
      title: "SL No",
      field: "slNo",
      render: (rowData) => rowData.tableData.id + 1,
    },
    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Year",
      field: "Year",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Brand",
      field: "Brand",
    },
    {
      title: "Month",
      field: "Month",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "CapTypeGroup",
      field: "CapTypeGroup",
    },
    {
      title: "GmntItem",
      field: "GmntItem",
    },
    {
      title: "BuyDate",
      field: "BuyDate",
    },
    {
      title: "ShipmentDate",
      field: "ShipmentDate",
    },
    {
      title: "MatInHouseDate",
      field: "MatInHouseDate",
    },
    {
      title: "GmtQty",
      field: "GmtQty",
    },
    {
      title: "SMV",
      field: "SMV",
    },
    {
      title: "Efficiency",
      field: "Efficiency",
    },
  ];

  const resetForm = () => {
    setSelectedBrand({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setData([]);
    setIsDisabled(false);
  };

  const fileHandler = (fileList) => {
    let fileObj = fileList;
    $(".ant-upload-list-item-card-actions-btn").trigger("click");
    if (!fileObj) {
      this.setState({
        errorMessage: "No file uploaded!",
      });
      return false;
    }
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

    ExcelRenderer(fileObj, (err, resp) => {
      if (err) {
        console.log(err);
      } else {
        var column =
          selectedBuyer.value == 1 ? initialDataDkt : initialDataOthers;
        let newRows = [];
        let textVar = "[";
        var headerInfo = resp.rows[0];
        resp.rows.slice(1).map((row, index) => {
          if (row && row.length > 0) {
            var rowValue = [];
            headerInfo.map((e, eidnx) => {
              let rowCell = row[eidnx];
              rowCell = rowCell == undefined ? "" : rowCell;
              rowValue.push({ Name: e, Value: rowCell });
            });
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
                  let stringToDate =
                    '"' +
                    (rowValue.filter((f) => f.Name == e.title)[0]?.Value == ""
                      ? ""
                      : moment(
                          ExcelDateToJSDate(
                            rowValue.filter((f) => f.Name == e.title)[0]?.Value
                          )
                        ).format("DD-MM-yyyy")) +
                    '"';
                  textVar += ',"' + e.dataIndex + '":' + stringToDate; //+ ',';
                } else if (e.type == "Text") {
                  textVar +=
                    ',"' +
                    e.dataIndex +
                    '":' +
                    '"' +
                    rowValue.filter((f) => f.Name == e.title)[0]?.Value +
                    '"';
                } else if (e.type == "Number") {
                  textVar +=
                    ',"' +
                    e.dataIndex +
                    '":' +
                    '"' +
                    rowValue.filter((f) => f.Name == e.title)[0]?.Value +
                    '"';
                } else {
                  textVar +=
                    ',"' +
                    e.dataIndex +
                    '":' +
                    rowValue.filter((f) => f.Name == e.title)[0]?.Value; //+ ',';
                }
              });

              textVar += "}";
            }
          }
        });
        textVar += "]";
        newRows = JSON.parse(textVar).map((obj) =>
          Object.fromEntries(
            Object.entries(obj).map(([k, v]) => {
              console.log(k);
              return [k, v === "undefined" || v === "null" ? "" : v];
            })
          )
        );

        if (newRows.length === 0) {
          toast.error("No data found");
          return false;
        } else if (
          newRows.some((obj) => selectedBuyer.label !== obj.Buyer.trim())
        ) {
          toast.error("Selected Buyer or Brand Mismatched !");
          return false;
        } else {
          setData(newRows);
          setIsDisabled(false);
        }
      }
    });
    return false;
  };

  const onSubmit = (e) => {
    var finalarray = [];
    if (selectedBuyer.value) {
      selectedBuyer.value == 1
        ? data.map((val) =>
            finalarray.push({
              id: 0,
              buyer: selectedBuyer.label,
              buyerId: parseInt(selectedBuyer.value),
              season: val.Season,
              year: val.Year,
              style: val.Style,
              brand: selectedBrand.label,
              brandId: 0,
              spl: val.Spl,
              model: val.Model,
              zone: val.Zone,
              selectionQty: parseInt(val.SelectionQty) || 0,
              awQty: parseInt(val.AWQty) || 0,
              ssQty: parseInt(val.SSQty) || 0,
              smv: parseFloat(val.SMV) || 0,
              efficiency: parseFloat(val.Efficiency) || 0,
              stockComment: val.StockComment,
              ...globalValue,
            })
          )
        : data.map((val) =>
            finalarray.push({
              id: 0,
              buyer: selectedBuyer.label,
              buyerId: parseInt(selectedBuyer.value),
              year: val.Year,
              season: val.Season,
              brand: selectedBrand.label,
              brandId: 0,
              month: val.Month,
              style: val.Style,
              capTypeGroup: val.CapTypeGroup,
              gmntItem: val.GmntItem,
              buyDate: val.BuyDate,
              shipmentDate: val.ShipmentDate,
              matInHouseDate: val.MatInHouseDate,
              gmtQty: parseInt(val.GmtQty) || 0,
              smv: parseFloat(val.SMV) || 0,
              efficiency: parseFloat(val.Efficiency) || 0,
              ...globalValue,
            })
          );
      instance
        .post(
          `master_po_management/${
            selectedBuyer.value == 1
              ? "AddUpdateOrderSelection"
              : "AddUpdateOrderProjection"
          }`,
          JSON.stringify(finalarray)
        )
        .then((res) => {
          if (res.data.res === "Successfully Saved !") {
            resetForm();
            toast.success(res.data.res);
          } else {
            setIsDisabled(false);
            toast.error(res.data.res);
          }
        });
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div className="card-body" style={{ paddingTop: "5px" }}>
            <div className="form-row d-flex">
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4  control-label required">
                    Buyer :
                  </label>
                  <div className="col-sm-8 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={buyerOption}
                          onChange={(val) => {
                            loadBrand(val.value);
                            setSelectedBrand({
                              label: "",
                              value: "",
                            });
                            setData([]);
                            setSelectedBuyer({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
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
                </div>
              </div>
              {/* <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4  control-label required">
                    Brand:
                  </label>
                  <div className="col-sm-8 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={brandOption}
                          onChange={(val) => {
                            setSelectedBrand({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedBrand.label,
                            value: selectedBrand.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div> */}
              <div className="form-group col-md-6">
                <div className="pull-left">
                  <ul className="list-inline">
                    <>
                      <li
                        className="list-inline-item"
                        style={{ height: "40px" }}
                      >
                        <Upload
                          disabled={!selectedBuyer.value}
                          style={{ height: "80px" }}
                          name="file"
                          beforeUpload={fileHandler}
                          showUploadList={false}
                          multiple={false}
                        >
                          <Button
                            disabled={!selectedBuyer.value}
                            style={{ height: "38px", borderRadius: "5px" }}
                            type="upload"
                            onClick={(e) => {
                              setData([]);
                            }}
                          >
                            Upload File
                            <i
                              className="fa fa-upload pl-2"
                              aria-hidden="true"
                            ></i>{" "}
                          </Button>
                        </Upload>
                      </li>
                      <li className="list-inline-item">
                        <Button
                          disabled={!selectedBuyer.value}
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
                      {/* {data.length > 0 ? (
                        <li
                          className="list-inline-item"
                          style={{ height: "40px" }}
                        ></li>
                      ) : (
                        ""
                      )} */}
                    </>
                  </ul>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        columns={
                          selectedBuyer.value == 1 ? columnsDkt : columnsOthers
                        }
                        //   title="Upload Sample Opening Stock"
                        icons={tableIcons}
                        data={data}
                        style={{
                          boxShadow: "none",
                          whiteSpace: "pre",
                          overflowY: "auto",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                        }}
                        //   localization={{
                        //     toolbar: {
                        //       exportCSVName: "Export Excel",
                        //       exportPDFName: "Export PDF",
                        //     },
                        //   }}
                        title={false}
                        options={{
                          toolbar: false,
                          exportButton: false,
                          exportAllData: true,
                          paging: false,
                          search: false,
                          title: false,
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
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-12 text-right">
                <button
                  disabled={isDisabled || data.length <= 0}
                  className="btn btn-info"
                  style={{ height: "38px", borderRadius: "5px" }}
                  onClick={(e) => {
                    setIsDisabled(true);
                    onSubmit();
                  }}
                >
                  SUBMIT
                </button>
                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  style={{ height: "38px", borderRadius: "5px" }}
                  onClick={resetForm}
                >
                  Reset
                  <i className="fa fa-repeat"> </i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default ProductionOrderSelection;
