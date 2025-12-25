import React, { useContext, useState, useEffect, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import { Table, Upload } from "antd";
import { Button, Modal } from "react-bootstrap";
import { post } from "jquery";
import $ from "jquery";
import XLSX from "xlsx";
import { ExcelRenderer } from "react-excel-renderer";
import moment from "moment";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";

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

var initialDate = [
  {
    title: "Item Name",
    dataIndex: "itemName",
    type: "Text",
    SerialNo: 1,
  },
  {
    title: "PDM / Item Code",
    dataIndex: "BItemCode",
    type: "Text",
    SerialNo: 2,
  },
  {
    title: "Description",
    dataIndex: "Remarks",
    type: "Text",
    SerialNo: 3,
  },
  {
    title: "ST Code",
    dataIndex: "stcode",
    type: "Text",
    SerialNo: 4,
  },
  {
    title: "HS Code",
    dataIndex: "hscode",
    type: "Text",
    SerialNo: 5,
  },
  {
    title: "Fabric Model",
    dataIndex: "fabricModel",
    type: "Text",
    SerialNo: 5,
  },
  {
    title: "R3 Code",
    dataIndex: "r3Code",
    type: "Text",
    SerialNo: 5,
  },
];

function WarehouseLocationCreate() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  useEffect(() => {
    loadCompanyOptions();
  }, []);

  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const layerInputRef = useRef("");

  const [layerArr, setLayerArr] = useState([]);

  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [rows, setrows] = useState([]);

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...rows];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setrows([...dataDelete]);
    resolve();
  };

  const handleAddLayer = () => {
    debugger;
    let a;
    if (document.getElementById("layerInput").value.length > 0) {
      a = document.getElementById("layerInput").value;
    }
    console.log(a);
    // let layerValue = document.getElementById("layerInput");
    // setLayerArr(layerInputRef.current.value);
    // setLayerArr(...layerArr, ...layerValue.value);
  };

  const loadCompanyOptions = () => {
    return instance
      .post(`Common/get_ppc_company_poly_rpt`)
      .then((res) => setCompany(res.data.res));
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Item Name",
      field: "itemName",
    },
  ];

  const schema = Yup.object().shape({
    //id: Yup.string(),

    company: Yup.string().required("Company required"),
    // itemcategoryid: Yup.string(),
    // itemgroupid: Yup.string(),
    // itemname: Yup.string().required("Item name is required"),
    linename: Yup.string().required("Line name is required"),
    leftside1: Yup.string().required("Number is required"),
    leftside2: Yup.string().required("Number is required"),
    rightside1: Yup.string().required("Number is required"),
    rightside2: Yup.string().required("Number is required"),
    layerinput: Yup.string().required("Enter is required"),

    // .required("Item name is required"),
    // stcode: Yup.string(),
    // .required("ST-Code is required"),
    // hscode: Yup.string(),
    // .required("HS-Code is required"),
    // bitemcode: Yup.string(), //.required("PDM / Item Code  is required"),
    // remarks: Yup.string(),
    // fabricModel: Yup.string(),
    // r3Code: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  function resetForm(e) {
    setrows([]);

    // e.preventDefault();
    reset();
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  const onSubmit = async (data) => {
    debugger;
    data.id = 0;
    data.active = 1;
    data.ssogno = 0;
    //debugger;

    var fdata = { ...data, ...globalValue };
    //debugger;
    await instance
      .post("Item/AddUpdateItem", JSON.stringify(fdata))
      .then(
        (res) =>
          res.data == "Created"
            ? toast.success(res.data)
            : toast.warning(res.data),
        reset()
      )
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-6">
            <div className="form-horizontal">
              {/*  */}{" "}
              <div className="card col-md-12 p-5">
                <h1>Create Line</h1>
                <div className="row col-md-12 mt-5">
                  <div className="form-group col-md-6">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4  control-label">
                          Company :
                        </label>
                        <div className="col-md-8 ">
                          <Controller
                            control={control}
                            name="company"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                options={company}
                                onChange={(e) => {
                                  onChange(e.label);
                                  setSelectedCompany({
                                    label: e.label,
                                    value: e.value,
                                  });
                                }}
                                value={{
                                  value: selectedCompany.value,
                                  label: selectedCompany.label,
                                }}
                              />
                            )}
                          />
                          {errors.company && (
                            <span style={{ color: "hotpink" }}>
                              {errors.company.message}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-6">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4  control-label">
                          Line Name :
                        </label>
                        <div className="col-md-8 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="linename"
                            placeholder="Enter Line Name"
                            ref={register}
                          />
                          {errors.linename && (
                            <span style={{ color: "hotpink" }}>
                              {errors.linename.message}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <hr />
                <div className="row col-md-12">
                  <div className="form-group col-md-12 mt-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-2  control-label">
                          Left Side :
                        </label>
                        <div className="col-md-4 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="leftside1"
                            placeholder="Enter From Number"
                            ref={register}
                          />
                          {errors.leftside1 && (
                            <span style={{ color: "hotpink" }}>
                              {errors.leftside1.message}
                            </span>
                          )}
                        </div>
                        <div className="col-md-2 "></div>
                        <div className="col-md-4 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="leftside2"
                            placeholder="Enter To Number"
                            ref={register}
                          />
                          {errors.leftside2 && (
                            <span style={{ color: "hotpink" }}>
                              {errors.leftside2.message}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-2  control-label">
                          Right Side :
                        </label>
                        <div className="col-md-4 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="rightside1"
                            placeholder="Enter From Number"
                            ref={register}
                          />
                          {errors.rightside1 && (
                            <span style={{ color: "hotpink" }}>
                              {errors.rightside1.message}
                            </span>
                          )}
                        </div>
                        <div className="col-md-2 "></div>
                        <div className="col-md-4 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="rightside2"
                            placeholder="Enter To Number"
                            ref={register}
                          />
                          {errors.rightside2 && (
                            <span style={{ color: "hotpink" }}>
                              {errors.rightside2.message}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <hr />
                <h1>Layer</h1>
                <div className="row col-md-12">
                  <div className="form-group col-md-12 mt-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-2  control-label"></label>
                        <div className="col-md-4 ">
                          <input
                            id="layerInput"
                            type="text"
                            style={inputStyle}
                            name="layerinput"
                            placeholder="Enter Layer Name 'U,L,M' "
                            ref={layerInputRef}
                            onChange={(e) => console.log(e.target.value)}
                          />
                          {errors.layerinput && (
                            <span style={{ color: "hotpink" }}>
                              {errors.layerinput.message}
                            </span>
                          )}
                        </div>
                        <div className="col-md-2 ">
                          <button
                            className="btn btn-primary mt-0"
                            onClick={handleAddLayer}
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row col-md-12">
                  <div className="form-group col-md-12 mt-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-2  control-label"></label>
                        <div className="col-md-4 ">
                          {/* <table
                            style={{ width: "100%", border: "1px solid black" }}
                          >
                            <tr>
                              <th>Company</th>
                            </tr>
                            <tr>
                              <td>Alfreds Futterkiste</td>
                            </tr>
                          </table> */}
                          {/* {layerArr.length > 0 && (
                            <table className="table table-striped table-dark">
                              <thead>
                                <tr>
                                  <th>
                                    <h3 style={{ color: "white" }}>Layer</h3>
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {layerArr.map((layer) => {
                                  <tr>
                                    <td>{layer}</td>
                                  </tr>;
                                })}
                              </tbody>
                            </table>
                          )} */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row form-group">
          <div className="col-lg-6">
            <ul className="list-inline m-0 pull-right">
              {rows.length == 0 && (
                <li className="list-inline-item">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Save"
                  >
                    <i className="fa fa-floppy-o"></i> Save
                  </button>
                </li>
              )}

              {rows.length > 0 && (
                <li className="list-inline-item">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Submit"
                    onClick={(e) => {
                      // handleSubmitItem(e);
                    }}
                  >
                    <i className="fa fa-floppy-o"></i> Submit
                  </button>
                </li>
              )}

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
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>
      </form>

      {rows && rows.length > 0 ? (
        <>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={"Detail List"}
                icons={tableIcons}
                data={rows}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  overflowX: "auto",
                  textOverflow: "ellipsis",
                }}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  toolbar: false,
                  search: false,
                  paging: false,

                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",

                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                  },
                  cellStyle: {
                    backgroundColor: "#05AABE",
                    color: "#fff",
                    height: 25,
                    padding: 2,
                    textAlign: "center",
                  },
                  rowStyle: {
                    // fontSize: "13px",
                    // border: "none",
                    height: 25,
                    padding: 2,
                  },
                  width: "600px",
                  maxBodyHeight: "2000px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
                editable={{
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                        handleRowDelete(deleteData, resolve);
                        resolve();
                      }, 700);
                    }),
                }}
              />
            </Grid>
          </Grid>

          <br />
        </>
      ) : (
        <div
        // style={{
        //   top: "50%",
        //   left: "40%",
        //   width: "100%",
        //   height: "50px",
        //   color: "white",
        //   position: "absolute",
        //   textAlign: "center",
        //   margin: "auto",
        //   paddingLeft: "10px",
        //   paddingRight: "10px"
        // }}
        >
          {/* <h1 style={{ margin: "auto" }}>Please Create Template First</h1> */}
        </div>
      )}
    </div>
  );
}

export default WarehouseLocationCreate;
