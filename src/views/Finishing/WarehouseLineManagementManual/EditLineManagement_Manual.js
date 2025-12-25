import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import { round } from "lodash";
import makeAnimated from "react-select/animated";
import {
  BulkDataToStringFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";
import $ from "jquery";

function EditLineManagement_Manual() {
  const history = useHistory();

  const { companyid, fglineid } = useParams();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
      resolver: yupResolver({ stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const [masterId, setMasterId] = useState(null);
  const globalValue = useContext(GlobalValue);

  const [cartonMeasurementOption, setCartonMeasurementOption] = useState([]);
  const [selectedCartonMeasurement, setSelectedCartonMeasurement] = useState({
    label: "",
    value: "",
  });

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [companyFindOption, setCompanyFindOption] = useState([]);
  const [selectedFindCompany, setSelectedFindCompany] = useState({
    label: "",
    value: "",
  });

  const [warehouseLine, setWarehouseLine] = useState([]);
  const [selectedWarehouseLine, setSelectedWarehouseLine] = useState({
    label: "",
    value: "",
  });

  const [cartonType, setCartonTypeOption] = useState([
    {
      label: "Solid",
      value: "1",
    },
    {
      label: "Assort",
      value: "2",
    },
  ]);
  const [selectedCartonType, setSelectedCartonType] = useState({
    label: "",
    value: 0,
  });

  const [data, setData] = useState([]);

  useEffect(() => {
    loadCompany();
    GetLineManagementById(companyid, fglineid);
    loadWarehouseLine(companyid);
  }, [companyid]);

  const resetForm = () => {
    setData([]);
    GetLineManagementById(companyid, fglineid);
  };

  const loadCompany = () => {
    return instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyFindOption(res.data.res);
    });
  };

  const loadWarehouseLine = (companyId) => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse_line/${
        encodeURIComponent(companyId)}`)
      .then((res) => setWarehouseLine(res.data.res));
  };

  const GetLineManagementById = (companyid, fglineid) => {
    debugger;
    return instance
      .post(
        `WarehouseStockReceived/get_warehouse_line_management_by_id/${companyid}/${fglineid}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setData(result);
        // setSelectedWarehouseLine({
        //   label: result[0].fglinename,
        //   value: result[0].fglineid,
        // });
      });
  };

  var columns = [
    // { title: "ID", field: "id" ,editable:'never'},
    {
      title: "COMPANY",
      field: "companyname",
      editable: "never",
    },
    {
      title: "LINE",
      field: "fglinename",
      editable: "never",
    },
    {
      title: "BUYER",
      field: "buyername",
      editable: "never",
    },
    {
      title: "SEASON",
      field: "seasonname",
      editable: "never",
    },
    {
      title: "STYLE",
      field: "styleName",
      editable: "never",
    },
    // { name: "Model", selector: "model", sortable: true, wrap: true, grow: 2 },
    { title: "PO", field: "po", editable: "never" },
    { title: "COLOR", field: "color", editable: "never" },
    {
      title: "SIZE",
      field: "size",
      editable: "never",
    },
    {
      title: "CARTON QTY",
      field: "cartonQty",
      render: (rowData) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={rowData.cartonQty || ""}
            onChange={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              rowData.cbm = value * rowData.perCtnCbm;
              rowData.cartonQty = value;
              setData((data) => [...data]);
            }}
          />
        );
      },

      // editComponent: (props) => {
      //   return (
      //     <input
      //       type="number"
      //       style={inputStyle}
      //       defaultValue={
      //         props.rowData.cartonQty
      //           ? props.rowData.cartonQty
      //           : props.cartonQty
      //       }
      //       onChange={(e) => {
      //         debugger;

      //         props.onChange(e.target.value);
      //         var Sdata = { ...props.rowData };
      //         Sdata.cartonQty = parseInt(
      //           e.target.value || e.target.value !== "" ? e.target.value : 0
      //         );

      //         var CBM =
      //           parseFloat(Sdata.cartonQty) * parseFloat(Sdata.perCtnCbm);
      //         Sdata.cbm = parseFloat(CBM);
      //         props.onRowDataChange(Sdata);
      //         console.clear();
      //       }}
      //     />
      //   );
      // },
    },
    {
      title: "CBM",
      field: "cbm",
      render: (rowData) => {
        return rowData.cbm.toFixed(3);
      },
      editable: "never",
    },
    {
      title: "PER CTN CBM",
      field: "perCtnCbm",
      // render: (rowData) => <div>{rowData.cbm / rowData.cartonQty}</div>,
      editable: "never",
    },
  ];

  const postAllData = () => {
    debugger;

    var DetailArray = [];

    data.forEach((elem) => {
      debugger;
      if (
        selectedWarehouseLine.value &&
        elem.tableData.checked == true
        // parseInt(elem.cartonQty) !== "" &&
        // parseFloat(elem.cartonQty).toFixed(3) !==
        // parseFloat(elem.cartonQtyForCheck).toFixed(3)
      ) {
        DetailArray.push({
          id: elem.id,
          fglineid: selectedWarehouseLine.value,
          stack: null,
          location: null,
          fglineqrcode: null,
          stickerqrcode: null,
          active: 1,
          companyid: elem.companyid,
          buyerId: elem.buyerId,
          seasonId: elem.seasonId,
          styleName: elem.styleName,
          po: elem.po,
          color: elem.color,
          size: elem.size,
          CartonQty: parseInt(elem.cartonQty),
          CBM: elem.cbm,

          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    var masterData = {};
    if (DetailArray.length > 0) {
      masterData.id = 1000000;
      masterData.isCheck = 1;
      masterData.detailData = DetailArray;

      const master = { ...masterData, ...globalValue };

      instance
        .post(
          "WarehouseStockReceived/CreateUpdateLineManagementData",
          JSON.stringify(master)
        )
        .then((res) => {
          debugger;
          var lineManagementId = res.data.res;
          if (parseInt(lineManagementId) == 1000001) {
            // resetChallanFindGrid();
            toast.success(`Successfully Saved`);
            setTimeout(function () {
              resetForm();
              backToList();
            }, 1200);
          } else {
            toast.error(`Data not saved!!!`);
          }
        });
    } else {
      toast.error(`No Change Found...!`);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div></div>
      </div>
      <div className="form-row">
        <div className="form-group col-md-4">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-4 control-label required">
                Transfer W.H Line:
              </label>
              <div className="col-md-8">
                <Controller
                  control={control}
                  name="styleId"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                          backgroundColor: "white",
                          color: "black",
                        }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={warehouseLine ? warehouseLine : []}
                      onChange={(val) => {
                        debugger;
                        onChange(
                          (val.value, val.label),
                          setSelectedWarehouseLine({
                            label: val.label,
                            value: val.value,
                          })
                          // getLineCapacity(
                          //   selectedFindCompany.value,
                          //   val.value
                          // )
                        );
                      }}
                      value={{
                        label: selectedWarehouseLine.label,
                        value: selectedWarehouseLine.value,
                      }}
                      //isDisabled
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable
              columns={columns}
              title={"Detail List"}
              icons={tableIcons}
              data={data}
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
                selection: true,
                showTitle: false,
                toolbar: true,
                search: true,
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
                  position: "sticky",
                },
                cellStyle: {
                  //  backgroundColor: "#05AABE",
                  //  color: "#fff",
                  height: 25,
                  width: 5,
                  padding: 2,
                  textAlign: "center",
                },
                rowStyle: {
                  height: 25,
                  padding: 2,
                },
                width: "600px",
                maxBodyHeight: "400px",
                minBodyHeight: "150px",
                overflowY: "inherit",
                overflowX: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
                tableLayout: "fixed",
              }}
              editable={
                {
                  // onRowUpdate: (newData, oldData) =>
                  //   new Promise((resolve, reject) => {
                  //     setTimeout(() => {
                  //       // handleRowUpdate(newData, oldData, resolve);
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

        <div className="card">
          <div className="card-body">
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={postAllData}
                    // disabled={rowData.length == 0}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i> Submit
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={resetForm}
                    data-toggle="tooltip"
                    data-placement="Reset"
                    title="Reset"
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default EditLineManagement_Manual;

/* List Page
import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import { AirlineSeatLegroomReducedOutlined } from "@material-ui/icons";
// require("./Customstyles.css");

function LineManagementManualList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const [companyFindOption, setCompanyFindOption] = useState([]);
  const [selectedFindCompany, setSelectedFindCompany] = useState({
    label: "",
    value: "",
  });

  const [warehouseLine, setWarehouseLine] = useState([]);
  const [selectedWarehouseLine, setSelectedWarehouseLine] = useState({
    label: "",
    value: "",
  });

  const [isDisplay, setIsDisplay] = useState(false);
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const globalValue = useContext(GlobalValue);

  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const loadCompany = () => {
    return instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyFindOption(res.data.res);
    });
  };
  const loadWarehouseLine = (companyId) => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse_line/${companyId}`)
      .then((res) => setWarehouseLine(res.data.res));
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  const handleDelete = (row) => {
    debugger;
    var finaldata = {
      companyid: parseInt(row.companyid),
      fglineid: parseInt(row.fglineid),
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    };

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                debugger;
                instance
                  .post(
                    `WarehouseStockReceived/delete_warehouse_line_management_by_company_line/${parseInt(
                      row.companyid
                    )}/${parseInt(row.fglineid)}/${globalValue.userid}/${
                      globalValue.adloginid
                    }`
                  )
                  .then((res) => {
                    var result = JSON.parse(res.data.res);
                    if (result[0].FgLineId && result[0].CompanyId) {
                      debugger;
                      toast.success("SuccessFully Deleted");
                      loadLineManagementList(0, 0);
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  useEffect(() => {
    loadCompany();
    loadLineManagementList(
      selectedFindCompany.value ? selectedFindCompany.value : 0,
      selectedWarehouseLine.value ? selectedWarehouseLine.value : 0
    );

    GetUserDeletepermission();
  }, [page]);

  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  function resetForm2(e) {
    debugger;
    e.preventDefault();
    setSelectedFindCompany({ label: "", value: "" });
    setWarehouseLine([]);
    setSelectedWarehouseLine({ label: "", value: "" });
    loadLineManagementList(0, 0);
  }

  const handleEdit = (row) => {
    debugger;
    history.push({
      pathname: `/Finishing/edit-line-management-manual/${row.companyid}/${row.fglineid}`,
      // pathname: `/Finishing/edit-line-management-manual/${row.companyid}/${row.buyerId}/${row.seasonId}/${row.styleName}/${row.color}`,
    });
  };

  // ${encodeURIComponent(
  //   color
  // )}

  const [data, setData] = useState({});

  const loadLineManagementList = async (companyId, whLineId) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 =
      companyId == undefined
        ? selectedFindCompany.value == "" || undefined
          ? 0
          : selectedFindCompany.value
        : companyId;

    var param2 =
      whLineId == undefined
        ? selectedWarehouseLine.value == "" || undefined
          ? 0
          : selectedWarehouseLine.value
        : whLineId;

    var param3 = 0;
    // var param3 = globalValue.userid;
    var param4 = 0;
    var param5 = 0;
    var param6 = 0;

    await instance
      .post(
        "WarehouseStockReceived/warehouse_line_management_manual_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
        data
      )
      .then((res) => {
        debugger;
        setData(res.data.res);
        if (res.data.res.totalCount > 0) {
          setIsDisplay(true);
        } else {
          setIsDisplay(false);
        }
      })
      .catch((err) => {
        setData({});
        setIsDisplay(false);
      });
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  const countPerPage = 15;

  const columns = [
    { name: "ID", selector: "id", hide: 2000 },
    {
      name: "Company",
      selector: "companyname",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Line",
      selector: "fglinename",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    // {
    //   name: "Buyer",
    //   selector: "buyername",
    //   sortable: true,
    //   wrap: true,
    //   grow: 2,
    // },
    // {
    //   name: "Season",
    //   selector: "seasonname",
    //   sortable: true,
    //   wrap: true,
    //   grow: 1,
    // },
    // {
    //   name: "Style",
    //   selector: "styleName",
    //   sortable: true,
    //   wrap: true,
    //   grow: 2,
    // },
    // // { name: "Model", selector: "model", sortable: true, wrap: true, grow: 2 },
    // // { name: "PO", selector: "po", sortable: true, wrap: true, grow: 2 },
    // { name: "Color", selector: "color", sortable: true, wrap: true, grow: 2 },
    // // {
    // //   name: "Size",
    // //   selector: "size",
    // //   sortable: true,
    // //   wrap: true,
    // //   grow: 2,
    // // },
    {
      name: "Carton Qty",
      selector: "cartonQty",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "CBM",
      selector: "cbm",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Line Capacity / CBM",
      selector: "whLineCapacity",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Available Capacity / CBM",
      selector: "availableCapacity",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Action",
      width: "150px",
      grow: 5,
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true && (
              <button
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const AddNew = () => {
    history.push("/Finishing/line-management-create-manual");
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Company:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={companyFindOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedFindCompany({
                                label: e.label,
                                value: e.value,
                              });
                              // setData([]);
                              // setChallanData([]);
                              // setIsSubmitDisabled(false);
                              loadWarehouseLine(e.value);
                            }}
                            value={{
                              value: selectedFindCompany.value,
                              label: selectedFindCompany.label,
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
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label required">
                        W.H Line:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="styleId"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              classNamePrefix="select"
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                  backgroundColor: "white",
                                  color: "black",
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={warehouseLine ? warehouseLine : []}
                              onChange={(val) => {
                                debugger;
                                onChange(
                                  (val.value, val.label),
                                  setSelectedWarehouseLine({
                                    label: val.label,
                                    value: val.value,
                                  })
                                  // getLineCapacity(
                                  //   selectedFindCompany.value,
                                  //   val.value
                                  // )
                                );
                              }}
                              value={{
                                label: selectedWarehouseLine.label,
                                value: selectedWarehouseLine.value,
                              }}
                              //isDisabled
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-2">
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      if (
                        selectedFindCompany.value &&
                        selectedWarehouseLine.value
                      ) {
                        loadLineManagementList(
                          selectedFindCompany.value,
                          selectedWarehouseLine.value
                        );
                      } else {
                        toast.error("Please Select All Required Fields...");
                      }
                    }}
                    data-toggle="tooltip"
                    data-placement="Find"
                    title="Find"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-danger ml-3"
                    onClick={resetForm2}
                    data-toggle="tooltip"
                    data-placement="Reset"
                    title="Reset"
                  >
                    <i className="fa fa-repeat"> </i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
        <ToastLoad />
        {isDisplay == true &&
          (data.items ? (
            <div className="tab-content">
              <div
                className="tab-pane fade show active"
                id="home"
                style={{ marginTop: "25px" }}
              >
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <DataTable
                      title="Process Bulletin List"
                      columns={columns}
                      data={data.items}
                      highlightOnHover
                      pagination
                      paginationServer
                      paginationTotalRows={data.totalCount}
                      paginationPerPage={countPerPage}
                      paginationComponentOptions={{
                        noRowsPerPage: true,
                      }}
                      onChangePage={(page) => setPage(page)}
                      customStyles={customStyles}
                      noHeader={true}
                    />
                    <br />
                  </Grid>
                </Grid>
              </div>
            </div>
          ) : (
            <LoaderBar />
          ))}
      </div>
    </>
  );
}
export default LineManagementManualList;

*/
