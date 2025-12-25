import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import $ from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import { forEach } from "lodash";

function LineManagementCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
    fontSize: "18px",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const schema = Yup.object().shape({
    id: Yup.string(),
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

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);
  const [warehouseLineCapacity, setWarehouseLineCapacity] = useState(0);
  const [warehouseLineTotal, setWarehouseLineTotal] = useState(0);
  const [totalDeliveryCtnQty, setTotalDeliveryCtnQty] = useState(0);
  const [totalDeliveryCBM, setTotalDeliveryCBM] = useState(0);
  const [lineAvailableCBM, setLineAvailableCBM] = useState(0);
  const [data, setData] = useState([]);
  const [ScanCodeTable, setScanCodeTable] = useState([]);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [lineOption, setLineOption] = useState([]);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
    code: "",
    quantity: "",
    usedquantity: "",
    availablequantity: "",
  });
  const [sendDate, setSendDate] = useState(null);
  const [ScanCode, setScanCode] = useState("");
  const [whScanCode, setWhScanCode] = useState("");
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [warehouseLine, setWarehouseLine] = useState([]);
  const [selectedWarehouseLine, setSelectedWarehouseLine] = useState({
    label: "",
    value: "",
  });
  const [warehouseStack, setWarehouseStack] = useState([]);
  const [selectedWarehouseStack, setSelectedWarehouseStack] = useState({
    label: "",
    value: "",
  });
  const [AllScanCode, setAllScanCode] = useState();
  const goForScanFieldAutofocus = React.useRef(null);
  const whLineScanAutoFocus = React.useRef(null);

  useEffect(() => {
    loadCompany();
    getDate();
    loadWarehouseLine();
    loadWarehouseStack();
  }, []);

  const loadCompany = () => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse/${encodeURIComponent("0")}`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const getLineCapacity = (companyId) => {
    setLineOption([]);
    setSelectedLine({
      label: "",
      value: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
    instance
      .post(
        `WarehouseStockReceived/get_wh_line_capacity/${encodeURIComponent(
          companyId
        )}`
      )
      .then((res) => {
        let vArray = res.data.res;
        setLineOption(res.data.res);

        vArray.map((e) => {
          if (e.value == 161) {
            setSelectedLine({
              label: e.label,
              value: e.value,
              code: e.code,
              quantity: e.quantity,
              usedquantity: e.usedquantity,
              availablequantity: e.availablequantity,
            });
            setLineAvailableCBM(e.availablequantity);
          } else if (e.value == 164) {
            setSelectedLine({
              label: e.label,
              value: e.value,
              code: e.code,
              quantity: e.quantity,
              usedquantity: e.usedquantity,
              availablequantity: e.availablequantity,
            });
            setLineAvailableCBM(e.availablequantity);
          }
        });
      });
  };

  const loadWarehouseLine = async (companyId) => {
    debugger;
    await instance
      .post(
        `WarehouseStockReceived/get_warehouse_line/${encodeURIComponent(
          companyId
        )}`
      )
      .then((res) => {
        debugger;
        setWarehouseLine(res.data.res);
      });
  };

  const loadWarehouseStack = () => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse_stack`)
      .then((res) => setWarehouseStack(res.data.res));
  };

  useEffect(() => {
    if (parseInt(ScanCode) > 0) {
      setTimeout(function () {
        $("#find").trigger("click");
        setScanCode("");
      }, 200);
    }
  }, [ScanCode]);

  const getDate = () => {
    let d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setSendDate(today);

    whLineScanAutoFocus.current.focus();
  };

  const getCartonlistForSending = () => {
    debugger;
    var companyId = 0;
    var floor = 0;
    var buyerId = 0;
    var vScanCode = ScanCode;
    var data2 = [];
    if (vScanCode) {
      instance
        .post(
          `WarehouseStockReceived/get_details_for_FG_lineManagement/${companyId}/${floor}/${buyerId}/${vScanCode}`
        )
        .then((res) => {
          var Result = res.data.res;
          var vResult = JSON.parse(Result);

          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            var vStatus = 0;
            var dataIntStatus = 0;

            if (ScanCodeTable.length > 0) {
              ScanCodeTable.map((e) => {
                if (e == vScanCode) {
                  vStatus = 1;
                }
              });
            } else {
              vStatus = 0;
            }

            console.log(vStatus);

            if (parseInt(vStatus) == 1) {
              toast.error(`Data Already Added`);
            } else {
              debugger;
              if (lineAvailableCBM - vResult[0].cbm < 0) {
                toast.error("Line doesn't have availabe...");
              } else {
                data.push(vResult[0]);
                setData((data) => [...data]);
                ScanCodeTable.push(vScanCode);
                setScanCodeTable((ScanCodeTable) => [...ScanCodeTable]);
                var totalScannedCbm = vResult[0].cbm;
                setLineAvailableCBM(() => lineAvailableCBM - totalScannedCbm);
                setWarehouseLineTotal(
                  () => warehouseLineTotal + totalScannedCbm
                );
                setTotalDeliveryCBM(() => totalDeliveryCBM + totalScannedCbm);
                setTotalDeliveryCtnQty(() => data.length);
              }

              // data.push(vResult[0]);
              // setData((data) => [...data]);
              // ScanCodeTable.push(vScanCode);
              // setScanCodeTable((ScanCodeTable) => [...ScanCodeTable]);
            }
          }
        });
      setScanCode("");
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    debugger;
    const dataDelete = [...data];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    var totalScannedCbm = deletedData.cbm;
    setLineAvailableCBM(() => lineAvailableCBM + totalScannedCbm);
    setWarehouseLineTotal(() => warehouseLineTotal - totalScannedCbm);
    setTotalDeliveryCBM(() => totalDeliveryCBM - totalScannedCbm);
    setTotalDeliveryCtnQty(() => data.length - 1);

    setData([...dataDelete]);
    resolve();
  };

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
      title: "Code",
      field: "ScanCode",
    },

    {
      title: "COMPANY",
      field: "Company",
    },
    {
      title: "FLOOR",
      field: "FloorName",
    },
    {
      title: "BUYER",
      field: "Buyer",
    },
    {
      title: "SEASON",
      field: "Season",
    },
    {
      title: "STYLE",
      field: "Style",
    },
    {
      title: "PO",
      field: "PoNo",
    },
    {
      title: "COLOR",
      field: "ColorId",
    },
    {
      title: "SIZE",
      field: "SizeId",
    },
    {
      title: "PCB",
      field: "PcsPerCarton",
    },
    {
      title: "TAKE CARTON",
      field: "Balance",
      render: (rowData) => (
        <div
          style={{
            color: rowData.Balance > 0 ? "Blue" : "Red",
            fontSize: "16px",
            backgroundColor: "rgb(0 255 2)",
            fontSize: "20px",
            fontWeight: "Bold",
          }}
        >
          {rowData.Balance}
        </div>
      ),
    },
    {
      title: "MEASUREMENT UNIT",
      field: "cbmName",
    },
    {
      title: "PER CBM",
      field: "cbm",
    },
    {
      title: "PER CARTON WEIGHT",
      field: "PerCartonWeight",
    },
    {
      title: "STATUS",
      field: "Status",
      render: (rowData) => (
        <div style={{ color: rowData.Status == "Assort" ? "#DA1884" : "Blue" }}>
          {rowData.Status}
        </div>
      ),
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    // if (data.length > 0) {
    //   data.forEach((data) => {
    //     DetailArray.push({
    //       id: 0,
    //       fglineid: selectedWarehouseLine.value,
    //       stack: selectedWarehouseStack.value,
    //       location: '',
    //       fglineqrcode: '',
    //       stickerqrcode : data.ScanCode,
    //       cbm : data.cbm ? data.cbm : 0,
    //       active: 1,
    //       userid: globalValue.userid,
    //       adloginid: globalValue.adloginid,
    //     });
    //   });
    // }

    if (
      //selectedWarehouseLine.value
      selectedLine.value &&
      selectedCompany.value
    ) {
      if (data.length > 0) {
        const masterData = {};
        var count = 0;
        const master = { ...masterData, ...globalValue };
        data.forEach((da) => {
          debugger;
          count = count + 1;
          instance
            .post(
              "WarehouseStockReceived/Fin_WarehouseLineManagement_Insert",
              JSON.stringify({
                id: da.id,
                companyid: da.CompanyId, //selectedCompany.value,
                buyerid: da.BuyerId,
                seasonid: da.SeasonId,
                style: da.Style,
                pono: da.PoNo,
                color: da.ColorId,
                size: da.SizeId,
                balance: da.Balance,
                packingmasterid:
                  da.Status == "Solid" ? da.PackingMasterId : da.AssortMasterId,
                packingdetailsid:
                  da.Status == "Solid" ? da.PackingDetailsId : da.AssorCartonId,
                itemstatus: da.Status,
                // fglineid: selectedWarehouseLine.value,
                fglineid: parseInt(selectedLine.value),
                stack: selectedWarehouseStack.value
                  ? selectedWarehouseStack.value
                  : 0,
                location: "",
                fglineqrcode: "",
                stickerqrcode: da.ScanCode,
                cbm: parseFloat(da.cbm),
                active: 1,
                userid: globalValue.userid,
                adloginid: globalValue.adloginid,
              })
            )
            .then((res) => {
              var masterId = res.data.res;

              if (parseInt(masterId) > 0) {
              } else {
                toast.error(`Data not saved!!!`);
              }
            });
        });
        if (count == data.length) {
          toast.success(`Successfully Saved`);
          setTimeout(function () {
            resetForm();
          }, 1200);
        }
      } else {
        toast.error(`Details data not found!!!`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const resetForm = (e) => {
    setSelectedWarehouseStack({ label: "", value: "" });
    setSelectedWarehouseLine({ label: "", value: "" });
    setSelectedCompany({ label: "", value: "" });
    getDate();
    setData([]);
    setScanCodeTable([]);
    setScanCode("");
    setAllScanCode();
    setIsSubmitDisabled(false);
    setLineOption([]);
    setSelectedLine({
      label: "",
      value: "",
      code: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
  };

  const bindCompanyAndLine = (whcode) => {
    debugger;
    var shortName = whcode.split("/");
    var companyId;
    companyOption.find((company) => {
      if (company.label == shortName[0]) {
        // console.log("Col+"+company.label)
        setSelectedCompany({ label: company.label, value: company.value });
        companyId = company.value;
        if (companyId > 0) {
          // loadWarehouseLine(companyId);
          instance
            .post(
              `WarehouseStockReceived/get_warehouse_line/${encodeURIComponent(
                companyId
              )}`
            )
            .then((res) => {
              var dataResp = res.data.res;
              dataResp?.map((whline) => {
                if (whline.label === shortName[1]) {
                  setWarehouseLine(res.data.res);
                  setSelectedWarehouseLine({
                    label: whline.label,
                    value: whline.value,
                  });
                  getLineCapacity(companyId, whline.value);
                  setWhScanCode("");
                  // goForScanFieldAutofocus.current.focus();
                }
              });
            });
        }
      }
    });
  };

  return (
    <>
      <ToastLoad />

      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      W.H Line Scan:
                    </label>
                    <div className="col-md-8">
                      <input
                        autocomplete="off"
                        // ref={whLineScanAutoFocus}
                        type="text"
                        id="whScanCode"
                        style={inputStyle}
                        name="whScanCode"
                        value={whScanCode}
                        onChange={(e) => {
                          setWhScanCode(e.target.value);

                          setTimeout(function () {
                            bindCompanyAndLine(e.target.value);
                          }, 500);

                          // goForScanFieldAutofocus.current.focus();
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Warehouse:</label>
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
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            getLineCapacity(e.value);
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Line:</label>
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
                          options={lineOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedLine({
                              label: e.label,
                              value: e.value,
                              code: e.code,
                              quantity: e.quantity,
                              usedquantity: e.usedquantity,
                              availablequantity: e.availablequantity,
                            });
                            setLineAvailableCBM(e.availablequantity);
                          }}
                          value={{
                            value: selectedLine.value,
                            label: selectedLine.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              {selectedLine.value && (
                <div
                  className="form-group col-md-3"
                  style={{
                    backgroundColor: "#EDEDED",
                    borderRadius: "4px",
                    padding: "8px 0px 0px 10px",
                    color: "black",
                  }}
                >
                  <div className="row">
                    <div className="col-lg-6 ">
                      <label className="control-label">
                        Capacity: {selectedLine.quantity}
                      </label>
                    </div>
                    <div className="col-lg-6 ">
                      <label className="control-label">
                        Used Capacity: {selectedLine.usedquantity}
                      </label>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-12">
                      <label className="control-label">
                        Available Capacity: {selectedLine.availablequantity}
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">W.H Stack:</label>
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
                            options={warehouseStack ? warehouseStack : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedWarehouseStack({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedWarehouseStack.label,
                              value: selectedWarehouseStack.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div> */}

              {/* <div
                className="form-group col-md-3 ml-3"
                style={{ borderRadius: "5px" }}
              >
                {data.length > 0 && (
                  <div
                    className="row  p-4 mr-3 "
                    style={{ backgroundColor: "#F7F7F7" }}
                  >
                    <div className="col-lg-5 text-right">
                      <label className="control-label">
                        Total Send Carton:
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle1}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={ScanCodeTable.length}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                  </div>
                )}
              </div> */}
              {/* <div className="form-group col-md-2">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1em" }}>
                    <button
                      id="find"
                      className="btn btn-primary"
                      onClick={getCartonlistForSending}
                      style={{
                        marginLeft: "1em",
                        display: "none",
                      }}
                    >
                      {" "}
                      <i className="fa fa-search"></i>Find
                    </button>

                    <button
                      className="btn btn-danger"
                      style={{ borderRadius: "5px" }}
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                    <button
                      style={{ borderRadius: "5px" }}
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
              </div> */}
            </div>
            <div className="form-row">
              <div
                className="form-group col-md-3 p-4 mr-2"
                style={{
                  backgroundColor: "#44B7E1",
                  color: "blue",
                  borderRadius: "5px",
                }}
              >
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Go For Scan:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      ref={whLineScanAutoFocus}
                      // ref={goForScanFieldAutofocus}
                      type="text"
                      id="ScanCode"
                      style={inputStyle}
                      name="ScanCode"
                      value={ScanCode}
                      onChange={(e) => {
                        setScanCode(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-8">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1em" }}>
                    <button
                      id="find"
                      className="btn btn-primary"
                      onClick={getCartonlistForSending}
                      style={{
                        marginLeft: "1em",
                        display: "none",
                      }}
                    >
                      {" "}
                      <i className="fa fa-search"></i>Find
                    </button>

                    <button
                      className="btn btn-danger"
                      style={{ borderRadius: "5px" }}
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                    <button
                      style={{ borderRadius: "5px" }}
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
      </div>
      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                // onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  toolbar: true,
                  search: true,
                  paging: false,
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
                    paddingTop: "3px",
                    paddingBottom: "3px",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "12px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "12px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "550px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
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
          <br></br>
          {selectedWarehouseLine.value > 0 && (
            <div
              className="form-row"
              style={{
                backgroundColor: "rgb(44 129 55)",
                paddingTop: "10px",
                // color: "white",
                marginLeft: "2px",
                marginRight: "2px",
              }}
            >
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-3">
                    <label
                      className="control-label"
                      style={{
                        color: "#F7F551",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      Line Capacity :{" "}
                      {` ${warehouseLineCapacity.toFixed(3)} CBM`}
                    </label>
                  </div>
                  <div className="col-lg-2">
                    <label
                      className="control-label"
                      style={{
                        color: "#F7F551",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      Line Total : {` ${warehouseLineTotal.toFixed(3)} CBM`}
                    </label>
                  </div>
                  <div className="col-lg-2">
                    <label
                      className="control-label"
                      style={{
                        color: "#F7F551",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      Ctn Qty : {totalDeliveryCtnQty}
                    </label>
                  </div>

                  <div className="col-lg-2">
                    <label
                      className="control-label"
                      style={{
                        color: "#F7F551",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      CBM : {totalDeliveryCBM.toFixed(3)}
                    </label>
                  </div>
                  <div className="col-lg-3">
                    <label
                      className="control-label"
                      style={{
                        color: "white",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      Line Available :
                      {` ${parseFloat(lineAvailableCBM).toFixed(3)} CBM`}
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  style={{ borderRadius: "5px" }}
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  // disabled={isSubmitDisabled}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  Receive
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default LineManagementCreate;
