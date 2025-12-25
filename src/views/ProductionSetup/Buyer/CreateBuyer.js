import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";

function CreateBuyer() {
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
    buyershortname: Yup.string().required("Buyer Short name is required"),
    buyername: Yup.string().required("Buyer Name is required"),
    country: Yup.string(),
    remarks: Yup.string(),
    regular: Yup.boolean(),
    contractual: Yup.boolean(),
  });

  function resetForm(e) {
    e.preventDefault();
    reset();

    setBrandCode("");
    setBrandName("");
    setBrandAddress("");
    setBuyerBrandData([]);
    setRegular(0);
    setContractual(0);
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
    buyershortname: "",
    buyercode: "",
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

  const [buyerBrandData, setBuyerBrandData] = useState([]);
  const [brandCode, setBrandCode] = useState();
  const [brandName, setBrandName] = useState();
  const [brandAddress, setBrandAddress] = useState();

  const [regular, setRegular] = useState(0);
  const [contractual, setContractual] = useState(0);

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      width: 5,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "Brand Code",
      field: "BrandCode",
    },
    {
      title: "Brand Name",
      field: "BrandName",
    },
    {
      title: "Brand Address",
      field: "BrandAddress",
    },
  ];

  // const handelchangeRegularoption = (e) => {

  //   if (e.target.checked == true) {
  //     setRegular(1);
  //   } else {
  //     setRegular(0);
  //   }
  // };

  const handleRowAdd = () => {
    if (brandName) {
      var tableRowData = {};
      var newData = [];
      var vExistRecCheck = 0;

      buyerBrandData.map((e) => {
        // if (
        //   e.BrandCode == brandCode &&
        //   e.BrandName == brandName &&
        //   e.BrandAddress == brandAddress
        // ) {
        //   vExistRecCheck = 1;
        // }

        if (e.BrandName == brandName) {
          vExistRecCheck = 1;
        }
      });

      if (parseInt(vExistRecCheck) == 0) {
        tableRowData.Id = 0;
        tableRowData.BrandCode = brandCode;
        tableRowData.BrandName = brandName;
        tableRowData.BrandAddress = brandAddress;

        newData.push(tableRowData);
        setBuyerBrandData([...buyerBrandData, ...newData]);

        setBrandCode("");
        setBrandName("");
        setBrandAddress("");
      } else {
        toast.error(`Data already added`);
      }
    } else {
      toast.error(`Please Enter Required Fields!!!`);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const deleteData = [...buyerBrandData];
    var index = deletedData.tableData.id;

    deleteData.splice(index, 1);
    setBuyerBrandData([...deleteData]);

    toast.success("Deleted");
    resolve();
  };

  const onSubmit = async (data) => {
    debugger;
    var DetailArray = [];

    buyerBrandData?.forEach((e) => {
      DetailArray.push({
        id: e.Id,
        brandcode: e.BrandCode,
        brandname: e.BrandName,
        brandaddress: e.BrandAddress,
        branddelid: 0,
        branddelstatus: "",
        active: 1,
        ssogno: 0,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
    });

    data.detaildata = DetailArray;

    var fdata = { ...data, ...globalValue };
    console.log(fdata);

    await instance
      .post("Buyer/CreateUpdate", JSON.stringify(fdata))
      .then(
        (res) =>
          res.data.res == "Duplicate found"
            ? toast.success(res.data.res)
            : toast.success("Saved"),
        reset(),
        setBuyerBrandData([])
      )
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <ToastLoad />
      <div className="row">
        <div className="col-md-5">
          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-3  control-label">Buyer Code:</label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="buyercode"
                    placeholder="Enter Buyer Code"
                    onChange={onInputChange}
                    ref={register}
                  />
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Buyer Short Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="buyershortname"
                    placeholder="Enter Buyer Short Name"
                    onChange={onInputChange}
                    ref={register}
                  />
                  {errors.buyershortname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.buyershortname.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Buyer Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="buyername"
                    placeholder="Enter Buyer Name"
                    onChange={onInputChange}
                    ref={register}
                  />
                  {errors.buyername && (
                    <span style={{ color: "hotpink" }}>
                      {errors.buyername.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label">Address:</label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="country"
                    placeholder="Enter Address"
                    onChange={onInputChange}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-4"></div>
              <div className="form-group col-md-4">
                <div className="row">
                  <div className="col-lg-2">
                    <input
                      type="checkbox"
                      id="regular"
                      name="regular"
                      style={{ height: "20px", width: "18px" }}
                      checked={regular === 1 ? "checked" : ""}
                      onChange={(e) => {
                        if (e.target.checked == true) {
                          setRegular(1);
                        } else {
                          setRegular(0);
                        }
                      }}
                      ref={register}
                    />
                  </div>

                  <div className="col-lg-10 text-left">
                    <label htmlFor="styleclose" className="control-label">
                      &nbsp;&nbsp;&nbsp;&nbsp; Regular{" "}
                    </label>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-4">
                <div className="row">
                  <div className="col-lg-2">
                    <input
                      type="checkbox"
                      id="contractual"
                      name="contractual"
                      style={{ height: "20px", width: "18px" }}
                      checked={contractual === 1 ? "checked" : ""}
                      onChange={(e) => {
                        if (e.target.checked == true) {
                          setContractual(1);
                        } else {
                          setContractual(0);
                        }
                      }}
                      ref={register}
                    />
                  </div>

                  <div className="col-lg-10 text-left">
                    <label htmlFor="styleclose" className="control-label">
                      &nbsp;&nbsp;&nbsp;&nbsp; Contractual{" "}
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="row form-group">
              <div className="col-lg-10">
                <ul className="list-inline m-0 pull-right">
                  <li className="list-inline-item">
                    <button
                      style={{ borderRadius: "5px" }}
                      type="submit"
                      className="btn btn-primary"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Save"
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
          </form>
        </div>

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
            <label className="col-md-3  control-label">Brand Code:</label>
            <div className="col-md-8 ">
              <input
                autocomplete="off"
                type="text"
                style={inputStyle}
                name="remarks"
                placeholder="Enter Brand Code"
                value={brandCode}
                onChange={(e) => {
                  setBrandCode(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
          <div className="row form-group">
            <label className="col-md-3  control-label required">
              Brand Name:
            </label>
            <div className="col-md-8 ">
              <input
                autocomplete="off"
                type="text"
                style={inputStyle}
                name="remarks"
                placeholder="Enter Brand Name"
                value={brandName}
                onChange={(e) => {
                  setBrandName(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
          <div className="row form-group">
            <label className="col-md-3  control-label">Brand Address:</label>
            <div className="col-md-8 ">
              <input
                autocomplete="off"
                type="text"
                style={inputStyle}
                name="remarks"
                placeholder="Enter Brand Address"
                value={brandAddress}
                onChange={(e) => {
                  setBrandAddress(e.target.value);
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
              {buyerBrandData.length > 0 && (
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={columns}
                      title="Challan Details"
                      icons={tableIcons}
                      data={buyerBrandData}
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
        </div>
      </div>
    </div>
  );
}

export default CreateBuyer;
