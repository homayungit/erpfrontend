import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";

function EditBuyer() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #F45AA6",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
    fontSize: "14px",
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

  useEffect(() => {
    // GetByID();
    GetByIDBulk();
  }, []);

  const GetByID = async () => {
    const headers = {
      "Content-Type": "application/json",
    };

    const result = await instance.post(
      `Buyer/GetByID/${encodeURIComponent(Id)}`,
      { headers }
    );

    seteditdata(result.data.res);
  };

  const GetByIDBulk = async () => {
    debugger;
    const headers = {
      "Content-Type": "application/json",
    };

    const result = await instance.post(
      `Buyer/GetByIDBulk/${encodeURIComponent(Id)}`,
      { headers }
    );

    var vResult = JSON.parse(result.data.res);

    var initialValue1 = {
      id: "",
      buyercode: "",
      buyername: "",
      country: "",
      remarks: "",
      buyershortname: "",
    };

    initialValue1.id = vResult[0].Id;
    initialValue1.buyercode = vResult[0].BuyerCode;
    initialValue1.buyername = vResult[0].BuyerName;
    initialValue1.country = vResult[0].Country;
    initialValue1.remarks = vResult[0].Remarks;
    initialValue1.buyershortname = vResult[0].BuyerShortName;

    seteditdata(initialValue1);
    setBuyerBrandData(vResult[0].details);
    setRegular(vResult[0].regular == true ? 1 : 0);
    setContractual(vResult[0].contractual == true ? 1 : 0);
  };

  const schema = Yup.object().shape({
    buyershortname: Yup.string().required("Buyer Short name is required"),
    buyername: Yup.string().required("Buyer Name is required"),
    country: Yup.string(),
  });

  const { register, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };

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
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "Brand Code",
      field: "BrandCode",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle1}
            defaultValue={props.rowData.BrandCode}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Brand Name",
      field: "BrandName",
      editComponent: (props) => {
        return (
          <input
            // readOnly={props.rowData.BrandName ? true : false}
            type="text"
            style={inputStyle1}
            defaultValue={props.rowData.BrandName}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Brand Address",
      field: "BrandAddress",
      editComponent: (props) => {
        return (
          <input
            // readOnly={props.rowData.ItemDescription ? true : false}
            type="text"
            style={inputStyle1}
            defaultValue={props.rowData.BrandAddress}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
  ];

  const handleRowAdd = () => {
    debugger;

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

  const onSubmit = async (editdata) => {
    var DetailArray = [];

    buyerBrandData?.forEach((e) => {
      DetailArray.push({
        id: e.Id,
        brandcode: e.BrandCode,
        brandname: e.BrandName,
        brandaddress: e.BrandAddress,
        active: 1,
        ssogno: 0,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
    });

    editdata.detaildata = DetailArray;

    var finaldata = { ...editdata, ...globalValue };

    await instance
      .post("Buyer/CreateUpdate", JSON.stringify(finaldata))
      .then((res) => {
        toast.success("SuccessFully Updated");
        setTimeout(function () {
          history.goBack();
        }, 1500);
      })
      .catch((error) => console.log(error))
      .finally(reset());
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  const handleRowUpdate = (newData, oldData, resolve) => {
    debugger;

    buyerBrandData.map((e) => {
      if (e.tableData.id == oldData.tableData.id) {
        e.BrandCode = newData.BrandCode;
        e.BrandName = newData.BrandName;
        e.BrandAddress = newData.BrandAddress;
      }
    });

    setBuyerBrandData((buyerBrandData) => [...buyerBrandData]);
    resolve();
  };

  const handleRowDelete = (deletedData, resolve) => {
    debugger;
    const deleteData = [...buyerBrandData];
    var index = deletedData.tableData.id;

    if (parseInt(deletedData.Id) > 0) {
      //data delete in data table & database
      instance
        .post(
          "Buyer/BuyerBrandDelete",
          JSON.stringify({
            id: parseInt(deletedData.Id),
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          })
        )
        .then((res) => {
          var vDetaisId = res.data.res;
          if (parseInt(vDetaisId) > 0) {
            deleteData.splice(index, 1);
            setBuyerBrandData([...deleteData]);
          }
        });
    } else {
      //data delete only data table
      deleteData.splice(index, 1);
      setBuyerBrandData([...deleteData]);
    }

    toast.success("Deleted");
    resolve();
  };

  return (
    <div>
      <ToastLoad />
      {editdata.id > 0 ? (
        <div className="row">
          <div className="col-md-5">
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
              <input
                type="hidden"
                name="id"
                value={editdata.id}
                onChange={onInputChange}
                ref={register}
              />

              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-3  control-label">Buyer Code:</label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="buyercode"
                      value={editdata.buyercode || ""}
                      onChange={onInputChange}
                      placeholder="Enter Buyer Code"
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
                      value={editdata.buyershortname}
                      onChange={onInputChange}
                      placeholder="Enter Buyer Short Name"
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
                      value={editdata.buyername}
                      onChange={onInputChange}
                      placeholder="Enter Buyer Name"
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
                  <label className="col-md-3  control-label">Country:</label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="country"
                      value={editdata.country}
                      onChange={onInputChange}
                      placeholder="Enter Address"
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
                        <i className="fa fa-floppy-o"></i> Update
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
                        title="CHALLAN DETAILS"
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
                          onRowUpdate: (newData, oldData) =>
                            new Promise((resolve, reject) => {
                              setTimeout(() => {
                                handleRowUpdate(newData, oldData, resolve);
                                resolve();
                              }, 10);
                            }),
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
      ) : (
        <LoaderBar />
      )}
    </div>
  );
}

export default EditBuyer;
