import React, { useContext, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";

function CreateAccessoriesType() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const schema = Yup.object().shape({
    id: Yup.string(),
    buyercode: Yup.string(),
    buyername: Yup.string().required("Buyer Name is required"),
    country: Yup.string(),
    remarks: Yup.string(),
  });

  function resetForm(e) {
    e.preventDefault();
    reset();
    setAccessoriesType("");
    setAccessoriesTypeData([]);
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  var initialValue = {
    id: "",
    buyername: "",
    country: "",
    remarks: "",
  };

  const [editdata, seteditdata] = useState(initialValue);
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    console.log(editdata);
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const [accessoriesTypeData, setAccessoriesTypeData] = useState([]);
  const [accessoriesType, setAccessoriesType] = useState();

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },

    {
      title: "Accesories Type",
      field: "accessoriesTypeName",
    },
  ];

  const handleRowAdd = () => {
    if (accessoriesType) {
      var tableRowData = {};
      var newData = [];
      var vExistRecCheck = 0;

      accessoriesTypeData.map((e) => {
        if (e.accessoriesTypeName == accessoriesType) {
          vExistRecCheck = 1;
        }

        // if (e.BrandName == brandName) {
        //   vExistRecCheck = 1;
        // }
      });

      if (parseInt(vExistRecCheck) == 0) {
        tableRowData.id = 0;
        tableRowData.accessoriesTypeName = accessoriesType;
        tableRowData.active = 1;
        tableRowData.ssogno = 1;
        tableRowData.userid = globalValue.userid;
        tableRowData.adloginid = globalValue.adloginid;

        newData.push(tableRowData);
        setAccessoriesTypeData([...accessoriesTypeData, ...newData]);
        setAccessoriesType("");
      } else {
        toast.error(`Data already added`);
      }
    } else {
      toast.error(`Please Enter Required Fields!!!`);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const deleteData = [...accessoriesTypeData];
    var index = deletedData.tableData.id;

    deleteData.splice(index, 1);
    setAccessoriesTypeData([...deleteData]);
    toast.success("Deleted");
    resolve();
  };

  const postAllData = async () => {
    debugger;
    if (accessoriesTypeData.length > 0) {
      await instance
        .post(
          "AccesoriesType/AddUpdateAccesoriesType",
          JSON.stringify(accessoriesTypeData)
        )
        .then((res) => {
          debugger;
          const result = res.data.res;
          result == "Created"
            ? toast.success("Saved")
            : result == "Updated"
            ? toast.success("Updated")
            : result == "Deleted"
            ? toast.success("Deleted")
            : result == "Duplicate Found"
            ? toast.error("Duplicate Found")
            : toast.success("Error");

          reset();
          setAccessoriesTypeData([]);
        })
        .catch((error) => console.log(error));
    }
  };

  return (
    <div>
      <ToastLoad />
      <div className="row">
        <div
          className="col-md-5"
          style={{
            backgroundColor: "#A3DFC9",
            padding: "10px",
            paddingTop: "20px",
            borderRadius: "5px",
          }}
        >
          <div className="row form-group">
            <label className="col-md-4  control-label required">
              Accessories Type Name:
            </label>
            <div className="col-md-8 ">
              <input
                autocomplete="off"
                type="text"
                style={inputStyle}
                name="remarks"
                placeholder="Enter Accessories Type Name"
                value={accessoriesType}
                onChange={(e) => {
                  setAccessoriesType(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
          <div className="row form-group">
            <div className="col-lg-12 ">
              <ul className="list-inline m-0 pull-right">
                <li className="list-inline-item">
                  <button
                    className="btn btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    //   title="Save"
                    style={{ borderRadius: "5px" }}
                    onClick={handleRowAdd}
                  >
                    <i className="fa fa-plus-circle"></i> Add to list
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="row form-group">
            <div className="col-md-12">
              {accessoriesTypeData.length > 0 && (
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={columns}
                      title="Accessories Type"
                      icons={tableIcons}
                      data={accessoriesTypeData}
                      style={{
                        boxShadow: "none",
                        whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                      }}
                      // localization={{
                      //   toolbar: {
                      //     exportCSVName: "Export Excel",
                      //     exportPDFName: "Export PDF",
                      //   },
                      // }}
                      options={{
                        // exportButton: true,
                        // exportAllData: true,
                        toolbar: false,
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
                      editable={{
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
              )}
            </div>
          </div>
          <div className="row form-group">
            <div className="col-lg-12">
              <ul className="list-inline m-0 pull-right">
                <li className="list-inline-item">
                  <button
                    style={{ borderRadius: "5px" }}
                    // type="submit"
                    onClick={postAllData}
                    className="btn btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Save"
                    disabled={accessoriesTypeData.length > 0 ? false : true}
                  >
                    <i className="fa fa-floppy-o"></i> Save
                  </button>
                </li>
                <li className="list-inline-item">
                  <button
                    style={{ borderRadius: "5px" }}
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
                    style={{ borderRadius: "5px" }}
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
        </div>
      </div>
    </div>
  );
}

export default CreateAccessoriesType;
