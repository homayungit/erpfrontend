import React, { useContext, useState, useEffect } from "react";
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
import makeAnimated from "react-select/animated";

function LineCreate() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });


  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [lineName, setLineName] = useState('');
  const [remarks, setRemarks] = useState('');
  const [manpower, setManpower] = useState(null);
  const [data, setData] = useState([]);

  useEffect(() => {
    loadCompany();
  }, []);

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${
        encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };







  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);

  // ==================== file upload ================


  const components = {
    body: {},
  };





  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    resolve();
  };


  // ====================================== file upload complete =====================



  debugger;
  const schema = Yup.object().shape({
    //id: Yup.string(),

    date: Yup.string().required("Date is required"),
    // styleId :  Yup.string().required("Style is required"),
    // seasonId : Yup.string().required("Season is required"),
    // buyerid : Yup.string().required("Buyer is required"),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  function resetForm(e) {
    setSelectedCompany({ label: "", value: 0 })
    setLineName("");
    setRemarks("");
    setManpower(null);
    setrows([]);
    // e.preventDefault();
    reset();
  }

  const backToList = () => {
    history.goBack();
    reset();
  };


  const addToList = () => {
    debugger;
    if (selectedCompany.value && lineName && manpower) {

      const found = data.some(
        (el) =>
          el.companyid == selectedCompany.value &&
          el.linename == lineName
      );
      if (!found) {
        setData([

          {
            id: 0,
            companyName: selectedCompany.label,
            companyid: selectedCompany.value,
            linename: lineName,
            manpower: manpower,
            remarks: remarks,
          },
          ...data
        ]);
        setSelectedCompany({ label: "", value: 0 });
        setManpower(null);
        setManpower("");
        setRemarks("");
        setLineName("");
      } else {
        toast.error("Line Name already added in the list");
      }
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const postSaveFn = () => {

    if (
      data.length > 0
    ) {
      var masterData = {};
      masterData.id = 0;
      masterData.detailsData = data;

      const master = { ...masterData, ...globalValue };

      console.log(data);
      debugger;
      instance
        .post("SamplePlanning/CreateUpdateSampleLine", JSON.stringify(master))
        .then((res) => {

          var delayInMilliseconds = 1000; //1 second
          toast.success("Successfully Saved");
          setTimeout(function () {
            backToList();
            resetForm();
          }, delayInMilliseconds);


        })
        .catch((error) => console.log(error));
    } else {
      toast.error("No Data In the List");
      setIsSubmitDisabled(false);
    }
  };


  var Columns = [
    {
      title: "SL",
      // field: "companyName",
      width: 20,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

    {
      title: "Company",
      field: "companyName",
      width: 150,
    },
    {
      title: "Line",
      field: "linename",
      width: 150,
    },
    {
      title: "Manpower",
      field: "manpower",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 150,
    },

  ];



  return (
    <div>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >

          <div className="form-row pt-1">

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Company:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={companyOption}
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
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Line Name:</label>
                </div>
                <div className="col-md-8">
                  <input
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    value={lineName}
                    onChange={(e) => { setLineName(e.target.value) }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Manpower:</label>
                </div>
                <div className="col-md-8">
                  <input
                    rows="4"
                    type="number"
                    style={inputStyle}
                    name="manpower"
                    value={manpower}
                    onChange={(e) => { setManpower(e.target.value) }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>


            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Remarks:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    value={remarks}
                    onChange={(e) => { setRemarks(e.target.value) }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>


            <div className="form-group col-md-12">
              <div className="pull-right">
                <button
                  type="button"
                  onClick={(e) => {
         
                    addToList();
                  }}
           
                  className="btn btn-primary"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-floppy-o"> </i> Add To List{" "}
                </button>


                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>

                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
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
                icons={tableIcons}
                // title="Size List"
                // nodeRef={nodeRef}
                columns={Columns}
                data={data}
                options={{
                  filtering: false,
                  selection: false,
                  search: false,
                  toolbar: false,
                  paging: false,

                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    height: 10,

                    fontSize: "12px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    position: "sticky",
                    color: "#000000",
                    height: 25,
                    textAlign: "center",
                    fontWeight: "boalder",
                  },
                  rowStyle: {
                    height: 25,
                    padding: 2,
                  },

                  width: "600px",
                  maxBodyHeight: "600px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
                editable={{
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                        handleRowDelete(deleteData, resolve, "size");
                        resolve();
                      }, 700);
                    }),
                }}
              />
            </Grid>
          </Grid>

          <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      // setSubmitBtnEnDis(true);

                      postSaveFn();
                    }}
                  // disabled={submitBtnEnDis}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      ) : (
        ""
      )}

    </div>
  );
}

export default LineCreate;
