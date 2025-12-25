import React, { useContext, useState, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
// import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
// import LoaderBar from "src/reusable/LoaderBar";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";

function ThreadSupplierBrandEdit() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();
  const history = useHistory();

  const schema = Yup.object().shape({
    suppliername: Yup.string().required("Buyer Name is required"),
  });

  useEffect(() => {
    GetMasterByID();
    loadConstruction();
  }, []);

  const loadConstruction = () => {
    instance
      .post(`MaterialsReceive/get_thread_supplier_construction`)
      .then((res) => {
        var vArray = res.data.res;
        vArray.unshift({ value: 0, label: "---Select---" });
        setConstructionOption(vArray);
        setSelectedConstruction({
          label: "---Select---",
          value: "0",
        });
      });
  };

  function resetForm(e) {
    e.preventDefault();
    reset();

    setIsSubmitDisable(false);
    setSupplierShortName("");
    setSupplierName("");
    setSupplierAddress("");

    setBrandCode("");
    setBrandName("");
    setBrandAddress("");
    setBrandData([]);
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  var initialValue = {
    id: 0,
    supliershortname: "",
    suppliername: "",
    supplieraddress: "",
    remarks: "",
  };

  const [editdata, seteditdata] = useState(initialValue);

  const onInputChange = (e) => {
    debugger;
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    console.log(editdata);
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [supplierShortName, setSupplierShortName] = useState();
  const [supplierName, setSupplierName] = useState();
  const [supplierAddress, setSupplierAddress] = useState();

  const [brandData, setBrandData] = useState([]);
  const [brandCode, setBrandCode] = useState();
  const [brandName, setBrandName] = useState();
  const [brandAddress, setBrandAddress] = useState();
  const [constructionOption, setConstructionOption] = useState([]);
  const [selectedConstruction, setSelectedConstruction] = useState({
    label: "",
    value: "",
  });
  const [newConstruction, setNewConstruction] = useState();
  const [supplierCode, setSupplierCode] = useState();

  const GetMasterByID = async () => {
    debugger;
    instance
      .post(
        `MaterialsReceive/get_thread_supplier_brand_by_id/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result !== null) {
          setBrandData(result[0].DetailsData);
          setSupplierCode(result[0].SupplierCode);
          setSupplierShortName(result[0].ShortName);
          setSupplierName(result[0].SupplierName);
          setSupplierAddress(result[0].Address);
        }
      });
  };

  var columns = [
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
      title: "Construction",
      field: "Construction",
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
    {
      title: "Staus",
      field: "Staus",
    },
  ];

  const handleRowAdd = () => {
    var vConstruction = selectedConstruction.label == '---Select---'?newConstruction:selectedConstruction.label
      

    if (brandName && vConstruction) {
      var tableRowData = {};
      var newData = [];
      var vExistRecCheck = 0;

      brandData.map((e) => {
        if (e.BrandName == brandName && e.Construction == vConstruction) {
          vExistRecCheck = 1;
        }
      });

      if (parseInt(vExistRecCheck) == 0) {
        tableRowData.Id = 0;
        tableRowData.BrandCode = brandCode;
        tableRowData.BrandName = brandName;
        tableRowData.BrandAddress = brandAddress;
        tableRowData.ConstructionId = selectedConstruction.value
          ? selectedConstruction.value
          : 0;
        tableRowData.Construction = vConstruction;
        tableRowData.Active = 1;
        tableRowData.Staus = "New Added";

        newData.push(tableRowData);
        setBrandData([...brandData, ...newData]);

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

  
//   const handleRowAdd = () => {
//     var vConstruction = selectedConstruction.label
//       ? selectedConstruction.label
//       : newConstruction;
// debugger
//     if (brandName && vConstruction) {
//       var tableRowData = {};
//       var newData = [];
//       var vExistRecCheck = 0;

//       brandData.map((e) => {
//         if (e.BrandName == brandName && e.Construction == vConstruction) {
//           vExistRecCheck = 1;
//         }
//       });

//       if (parseInt(vExistRecCheck) == 0) {
//         tableRowData.Id = 0;
//         tableRowData.BrandCode = brandCode?brandCode:'';
//         tableRowData.BrandName = brandName;
//         tableRowData.BrandAddress = brandAddress;
//         tableRowData.ConstructionId = selectedConstruction.value
//           ? selectedConstruction.value
//           : 0;
//         tableRowData.Construction = vConstruction;

//         newData.push(tableRowData);
//         brandData.push(tableRowData)
//         // setBrandData([...brandData, tableRowData]);

//         setBrandCode("");
//         setBrandName("");
//         setBrandAddress("");
//         setSelectedConstruction({ label: "", value: "" });
//         setNewConstruction("");
//       } else {
//         toast.error(`Data already added`);
//       }
//     } else {
//       toast.error(`Please Enter Required Fields!!!`);
//     }
//   };

  const handleRowDelete = (deletedData, resolve) => {
    var index = deletedData.tableData.id;

    if (parseInt(deletedData.Id) == 0) {
      const deleteData = [...brandData];
      deleteData.splice(index, 1);
      setBrandData([...deleteData]);
    } else {
      brandData[index].Active = 2;
      setBrandData((brandData) => [...brandData]);
    }

    resolve();
  };

  const postAllData = async () => {
    debugger;
    var DetailArray = [];
    var masterData = {};

    if (supplierName) {
      brandData?.forEach((e) => {
        DetailArray.push({
          id: e.Id ? e.Id : 0,
          brandcode: e.BrandCode,
          brandname: e.BrandName,
          brandaddress: e.BrandAddress,
          constructionid: parseInt(e.ConstructionId),
          construction: e.Construction,
          active: e.Active,
          ssogno: 0,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });

      masterData.id = Id;
      masterData.shortname = supplierShortName;
      masterData.suppliername = supplierName;
      masterData.address = supplierAddress;
      masterData.comments = "";
      masterData.suppliercode = supplierCode;

      masterData.detailsData = DetailArray;

      var fdata = { ...masterData, ...globalValue };

      await instance
        .post("MaterialsReceive/ThreadSupplierCreate", JSON.stringify(fdata))
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            setTimeout(function () {
              setBrandData([]);
              backToList();
            }, 1200);
            toast.success(`Successfully Updated`);
          } else {
            toast.error(`Data not updated!!!`);
            setIsSubmitDisable(false);
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error(`Please select all required filed.`);
      setIsSubmitDisable(false);
    }
  };

  return (
    <div>
      <ToastLoad />
      <div className="row">
        <div className="col-md-5">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-3  control-label">Supplier Code:</label>
              <div className="col-md-8 ">
                <input
                  autocomplete="off"
                  type="text"
                  style={inputStyle}
                  name="supplierCode"
                  value={supplierCode}
                  onChange={(e) => {
                    setSupplierCode(e.target.value);
                  }}
                  readOnly
                  ref={register}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Supplier Name:
              </label>
              <div className="col-md-8 ">
                <input
                  type="text"
                  style={inputStyle}
                  name="supplierName"
                  value={supplierName}
                  onChange={(e) => {
                    setSupplierName(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label">Short Name:</label>
              <div className="col-md-8 ">
                <input
                  type="text"
                  style={inputStyle}
                  name="supplierShortName"
                  value={supplierShortName}
                  onChange={(e) => {
                    setSupplierShortName(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label">Address:</label>
              <div className="col-md-8 ">
                <input
                  type="text"
                  style={inputStyle}
                  name="supplierAddress"
                  value={supplierAddress}
                  onChange={(e) => {
                    setSupplierAddress(e.target.value);
                  }}
                />
              </div>
            </div>
          </div>
          <div className="row form-group">
            <div className="col-lg-10">
              <ul className="list-inline m-0 pull-right">
                <li className="list-inline-item">
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-primary"
                    onClick={() => {
                      setIsSubmitDisable(true);
                      postAllData();
                    }}
                    disabled={isSubmitDisable}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i> Submit
                  </button>
                </li>
                {/* <li className="list-inline-item">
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
                </li> */}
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
        <div
          className="col-md-6"
          style={{
            backgroundColor: "#A3DFC9",
            padding: "10px",
            paddingTop: "20px",
            borderRadius: "5px",
          }}
        >
          <div className="row form-group">
            <label className="col-md-2 control-label required">
            Construction/
            Substrate:
            </label>
            <div className="col-lg-4">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    styles={{
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                      }),
                    }}
                    options={constructionOption}
                    onChange={(e) => {
                      onChange(e.label);
                      setSelectedConstruction({
                        label: e.label,
                        value: e.value,
                      });
                      if (parseInt(e.value) > 0) {
                        setNewConstruction("");
                      }
                    }}
                    value={{
                      value: selectedConstruction.value,
                      label: selectedConstruction.label,
                    }}
                    isDisabled={newConstruction ? true : false}
                  />
                )}
                name="buyer"
                control={control}
              />
            </div>
            {/* <div className="col-md-1">
              <button
                className="btn btn-outline-primary btn-md"
                style={{ borderRadius: "4px", marginTop: "0px" }}
                onClick={handleRowAdd}
              >
                <i className="fa fa-plus-circle"></i>
              </button>
            </div> */}
            <div className="col-md-4">
              <input
                autocomplete="off"
                type="text"
                style={inputStyle}
                name="newConstruction"
                placeholder="Enter Construction/Substrate"
                value={newConstruction}
                onChange={(e) => {
                  setNewConstruction(e.target.value);
                  setSelectedConstruction({
                    label: "---Select---",
                    value: "0",
                  });
                }}
                ref={register}
                readOnly={
                  parseInt(selectedConstruction.value) > 0 ? true : false
                }
              />
            </div>
          </div>
          <div className="row form-group">
            <label className="col-md-2 control-label">Brand Code:</label>
            <div className="col-md-6 ">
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
            <label className="col-md-2 control-label required">
              Brand Name:
            </label>
            <div className="col-md-6">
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
            <label className="col-md-2 control-label">Brand Address:</label>
            <div className="col-md-6">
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
            <div className="col-lg-8 ">
              <ul className="list-inline m-0 pull-right">
                <li className="list-inline-item">
                  <button
                    className="btn btn-primary"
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
              {brandData.length > 0 && (
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={columns}
                      title="Challan Details"
                      icons={tableIcons}
                      // data={brandData}
                      data={brandData.filter((item) => item?.Active === 1)}
                      style={{
                        boxShadow: "none",
                        whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                      }}
                      options={{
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
                        maxBodyHeight: 400,
                        actionsColumnIndex: 0,
                        addRowPosition: "last",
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
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ThreadSupplierBrandEdit;
