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

function LeftoverOpeningData() {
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
  const [errorData, setErrorData] = useState([]);
  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);
  const [cols, setcols] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });
  const [processBtnStatus, setProcessBtnStatus] = useState(0);
  const [errorStatus, setErrorStatus] = useState(0);

  useEffect(() => {
    loadExlHeader();
  }, []);

  const loadBrand = (buyerId) => {
    return instance
      .post(`Common/Get_Brand_By_Buyer/${buyerId}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const [items, setItems] = useState([]);

  const downloadxls = (e) => {
    e.preventDefault();
    const ws = XLSX.utils.json_to_sheet(xlxsHeaderData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "SheetJS");
    XLSX.writeFile(wb, "LeftOverOpeningData.xlsx");
  };

  var initialData = [
    {
      title: "RowNo",
      dataIndex: "RowNo",
      type: "Text",
      SerialNo: 1,
    },
    {
      title: "CompanyName",
      dataIndex: "CompanyName",
      type: "Text",
      SerialNo: 2,
    },
    {
      title: "Buyer",
      dataIndex: "Buyer",
      type: "Text",
      SerialNo: 3,
    },
    {
      title: "Season",
      dataIndex: "Season",
      type: "Text",
      SerialNo: 4,
    },
    {
      title: "Style",
      dataIndex: "Style",
      type: "Text",
      SerialNo: 5,
    },
    {
      title: "Color",
      dataIndex: "Color",
      type: "Text",
      SerialNo: 6,
    },
    {
      title: "Size",
      dataIndex: "Size",
      type: "Text",
      SerialNo: 7,
    },
    {
      title: "TakenPcs",
      dataIndex: "TakenPcs",
      type: "Text",
      SerialNo: 8,
    },
    {
      title: "DeclarationDate",
      dataIndex: "DeclarationDate",
      type: "Text",
      SerialNo: 9,
    },
  ];

  var columns = [
    {
      title: "Row No",
      field: "RowNo",
      width: 40,
    },
    {
      title: "Com.",
      field: "CompanyName",
      width: 40,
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
      title: "Style",
      field: "Style",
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
      title: "Declaration Date",
      field: "DeclarationDate",
      render: (rowData) => rowData.DeclarationDate?.substring(0, 10),
    },
    {
      title: "Taken Pcs",
      field: "TakenPcs",
    },
    {
      title: "GMT Item",
      field: "ItemName",
    },
    {
      title: "Status",
      field: "Staus",
      cellStyle: {
        color: "red",
        fontWeight: "bold",
      },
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
    setSelectedBrand({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setData([]);
    setIsDisabled(false);
    setProcessBtnStatus(0);
    setErrorStatus(0);
  };

  const fileHandler = (file) => {
    if (!file) {
      seterrorMessage("No file uploaded!");
      return false;
    }

    const allowedTypes = [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];

    if (!allowedTypes.includes(file.type)) {
      seterrorMessage("Unknown file format. Only Excel files are allowed!");
      return false;
    }

    ExcelRenderer(file, (err, resp) => {
      if (err) {
        console.error(err);
        toast.error("Failed to read the Excel file.");
        return;
      }
      debugger;
      const headers = resp.rows[0];
      const dataRows = resp.rows.slice(1);
      console.log(dataRows);

      var vFinalArray = [];

      //Empty row remove
      dataRows.forEach((e) => {
        if (
          e &&
          e.some(
            (cell) =>
              cell !== null && cell !== undefined && String(cell).trim() !== ""
          )
        ) {
          vFinalArray.push(e);
        }
      });

      const processedRows = vFinalArray
        .map((row, rowIndex) => {
          if (!row || row.length === 0) return null;

          const rowObject = { key: rowIndex };

          for (const col of column) {
            debugger;
            const colIndex = headers.indexOf(col.title);
            let cellValue = row[colIndex];

            // Date Filed
            if (col.dataIndex.toLowerCase().includes("date")) {
              if (typeof cellValue === "number") {
                const jsDate = new Date((cellValue - 25569) * 86400 * 1000);
                rowObject[col.dataIndex] = jsDate.toISOString();
              } else if (typeof cellValue === "string") {
                const parsedDate = new Date(cellValue);
                if (!isNaN(parsedDate)) {
                  rowObject[col.dataIndex] = parsedDate.toISOString();
                } else {
                  rowObject[col.dataIndex] = "";
                }
              } else {
                rowObject[col.dataIndex] = "";
              }
            } else {
              //Others filed
              rowObject[col.dataIndex] =
                cellValue != null ? String(cellValue).trim() : "";
            }
          }

          const hasValue = Object.values(rowObject).some((val) => val !== "");
          return hasValue ? rowObject : null;
        })
        .filter(Boolean);

      if (processedRows.length === 0) {
        toast.error("No valid data found in the Excel sheet.");
        return false;
      }

      setcols(resp.cols);
      setrows(processedRows);
      setData(processedRows);
      seterrorMessage([]);
      setIsDisabled(false);
    });

    return false;
  };

  const onProcess = () => {
    setData([]);
    var finalData = [];
    data.map((val) => {
      finalData.push({
        ...val,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
        type: "GetData",
      });
    });

    if (finalData.length > 0) {
      instance
        .post(
          `stock_balance_declaration/LeftOverOpeningDataInsert`,
          JSON.stringify(finalData)
        )
        .then((res) => {
          debugger;
          var vData = JSON.parse(res.data.res);
          var vErrorStatus = 0;

          if (vData != null) {
            vData.map((e) => {
              if (e.Staus != null) {
                vErrorStatus = 1;
              }
            });

            setProcessBtnStatus(1);
            setErrorStatus(vErrorStatus);
            setData([...vData]);
          }
        });
    } else {
      toast.error("Add Data First !");
      setIsDisabled(false);
    }
  };

  const PostAllData = () => {
    var finalData = [];
    data.map((val) => {
      finalData.push({
        ...val,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
        type: "SaveData",
      });
    });

    if (finalData.length > 0) {
      instance
        .post(
          `stock_balance_declaration/LeftOverOpeningDataInsert`,
          JSON.stringify(finalData)
        )
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            resetForm();
            toast.success("Successfully Saved");
            setIsDisabled(false);
          } else {
            setIsDisabled(false);
            toast.error("Data not saved.");
          }
        });
    } else {
      toast.error("Add Data First !");
      setIsDisabled(false);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card" style={{ backgroundColor: "#F6F6F6" }}>
        <div className="card-body" style={{ paddingTop: "5px" }}>
          <div className="form-group col-md-12">
            <div className="pull-left">
              <ul className="list-inline">
                <>
                  <li className="list-inline-item" style={{ height: "40px" }}>
                    <Upload
                      name="file"
                      beforeUpload={fileHandler}
                      onRemove={() => {
                        setrows([]);
                      }}
                      showUploadList={false}
                      multiple={false}
                    >
                      <Button
                        type="upload"
                        className="rounded"
                        onClick={(e) => {
                          setData([]);
                          setProcessBtnStatus(0);
                          setErrorStatus(0);
                        }}
                      >
                        Upload File
                        <i className="fa fa-upload" aria-hidden="true"></i>{" "}
                      </Button>
                    </Upload>
                  </li>
                  <li className="list-inline-item">
                    <Button
                      onClick={(e) => {
                        downloadxls(e);
                      }}
                      className="btn btn-info rounded"
                    >
                      Download Sample File
                      <i className="fa fa-download" aria-hidden="true"></i>{" "}
                    </Button>
                  </li>
                </>
              </ul>
            </div>
          </div>
          <div className="form-row col-md-12">
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={columns}
                  icons={tableIcons}
                  data={data}
                  style={{
                    boxShadow: "none",
                    whiteSpace: "pre",
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  title={false}
                  options={{
                    toolbar: true,
                    exportButton: false,
                    exportAllData: true,
                    paging: false,
                    search: true,
                    title: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      padding: "8px",
                    },
                    rowStyle: {
                      transition: "all 300000ms ease 0s",
                      backgroundColor: "white",
                      color: "black",
                      opacity: "6.2 !important",
                    },
                    maxBodyHeight: 580,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
          </div>
          <div className="form-row">
            <div className="form-group col-md-12 text-right">
              <button
                disabled={isDisabled}
                className="btn btn-success rounded"
                onClick={(e) => {
                  onProcess();
                }}
              >
                Process
              </button>
              <button
                type="button"
                className="btn btn-danger rounded"
                onClick={resetForm}
              >
                <i className="fa fa-repeat" /> Reset
              </button>
              {parseInt(errorStatus) == 0 &&
                parseInt(processBtnStatus) == 1 && (
                  <button
                    type="button"
                    className="btn btn-primary rounded"
                    onClick={PostAllData}
                  >
                    <i class="fa fa-floppy-o" aria-hidden="true"></i> submit
                  </button>
                )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default LeftoverOpeningData;
