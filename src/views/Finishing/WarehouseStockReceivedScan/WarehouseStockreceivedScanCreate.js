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
import $, { map } from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";

function WarehouseStockreceivedScanCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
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
    fontSize: "20px",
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

  const [data, setData] = useState([]);
  const [dataGroup, setDataGroup] = useState([]);
  const [ScanCodeTable, setScanCodeTable] = useState([]);
  const [ScanCodeTable1, setScanCodeTable1] = useState([]);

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
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [receivedDate, setReceivedDate] = useState(null);
  const [totalBalance, setTotalBalance] = useState(0);
  const [ScanCode, setScanCode] = useState("");
  const [ChallanNo, setChallanNo] = useState();
  const [MasterId, setMasterId] = useState();

  const [AllScanCode, setAllScanCode] = useState();

  const goForScanFieldAutofocus = React.useRef(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);



  useEffect(() => {
    getDate();
    loadCompany();
  }, []);

  useEffect(() => {
    if (parseInt(ScanCode) > 0) {
      setTimeout(function () {
        $("#find").trigger("click");
        setScanCode("");
      }, 200);
    }
  }, [ScanCode]);

  // const loadCompany = () => {
  //   instance.post(`Common/GetDropDownCompany`).then((res) => {
  //     setCompanyOption(res.data.res);
  //   });
  // };

  const loadCompany = () => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse/${
        encodeURIComponent('0')}`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const loadLineCapacity = (companyId) => {
    setLineOption([]);
    setSelectedLine({
      label: "",
      value: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
    instance
      .post(`WarehouseStockReceived/get_wh_line_capacity/${
        encodeURIComponent(companyId)}`)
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
          } else if (e.value == 164) {
            setSelectedLine({
              label: e.label,
              value: e.value,
              code: e.code,
              quantity: e.quantity,
              usedquantity: e.usedquantity,
              availablequantity: e.availablequantity,
            });
          }
        });
      });
  };

  const getDate = () => {
    let d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setReceivedDate(today);
    goForScanFieldAutofocus.current.focus();
  };

  const getCartonlistForSending = () => {
    var companyId = 0;
    var floor = 0;
    var buyerId = 0;
    var vScanCode = ScanCode;
    if (vScanCode) {
      instance
        .post(
          `WarehouseStockReceived/get_wh_stock_received_scan_for_sending/${companyId}/${floor}/${buyerId}/${vScanCode}`
        )
        .then((res) => {
          debugger;
          var vResult = JSON.parse(res.data.res);
          if (vResult) {
            if (parseInt(vResult[0].SendScanStatus) == 0) {
              var vStatus = 0;
              //data added check
              data.map((e) => {
                e.BalanceNew = e.Balance;

                debugger;
                if (e.ScanCode === vResult[0].ScanCode) {
                  vStatus = 1;
                }
              });

              if (parseInt(vStatus) === 1) {
                toast.error(`Data Already Added`);
              } else {
                vResult[0].customSl = data.length + 1;
                data.push(vResult[0]);
                setData((data) => [...data]);
                //state refresh
                ScanCodeTable.push(vResult.ScanCode);
                ScanCodeTable1.push(vResult.ScanCode);
              }
            } else {
              toast.dark(`Data Already Received`);
            }
          } else {
            toast.error(`Data not found!!!`);
          }
        });
      setScanCode("");
    }
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "customSl",
      defaultSort: "desc",
      render: (rowData) => (
        <div
          style={{
            color: "Blue",
            backgroundColor: "#FFF8DC",
            fontSize: "20px",
            fontWeight: "Bold",
          }}
        >
          {rowData.customSl}
        </div>
      ),
    },

    {
      title: "POLY STATUS",
      field: "polystatus",
    },
    {
      title: "SCAN CODE",
      field: "ScanCode",
    },
    {
      title: "CHALLAN NO",
      field: "SendChallanNo",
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
            color: rowData.Balance > 0 ? "Blue" : "Blue",
            backgroundColor: "rgb(247 130 10)",
            fontSize: "20px",
            fontWeight: "Bold",
          }}
        >
          {rowData.Balance}
        </div>
      ),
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
      title: "MSU UNIT",
      field: "cbmName",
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
    var totalSendCartonQty = 0;
    var DetailArray = [];

    if (data.length > 0) {
      data.forEach((data) => {
        DetailArray.push({
          id: 0,
          receivedmasterid: 0,
          sendingcartonid: 0,
          packingmasterid: data.PackingMasterId ? data.PackingMasterId : 0,
          packingdetailsid: data.PackingDetailsId ? data.PackingDetailsId : 0,
          assortmasterid: data.AssortMasterId ? data.AssortMasterId : 0,
          assortcartonid: data.AssorCartonId ? data.AssorCartonId : 0,
          companyid: data.CompanyId,
          floorname: data.FloorName,
          buyerid: data.BuyerId,
          sendmasterid: data.SendMasterId,
          sendchallanno: data.SendChallanNo,
          seasonid: data.SeasonId.toString(),
          styleid: data.Styleid.toString(),
          operation: "",
          pono: data.PoNo,
          color: data.ColorId,
          size: data.SizeId,
          sendtoid: 0,
          receivedcartonqty: data.Balance,
          pcbid: data.PcbId,
          pcspercarton: data.PcsQty,
          cbmid: data.cbmId,
          receivedback: 0,
          storelineid: selectedLine.label,
          stack: "",
          tostack: "",
          location: "",
          comments: "",
          isapproved: 0,
          active: 0,
          ssogno: 0,
          shipdate: data.ShipDate ? data.ShipDate : null,
          pcd: null,
          buydate: data.BuyDate ? data.BuyDate : null,
          protono: data.ProtoNo ? data.ProtoNo : null,
          setcode: data.SetCode ? data.SetCode : null,
          destinationplace: data.DestinationPlace,
          deliveryplace: null,
          itemnumber: data.ItemNumber ? data.ItemNumber : null,
          percartonweight: data.PerCartonWeight
            ? data.PerCartonWeight.toString()
            : "",
          scancode: data.ScanCode ? data.ScanCode : null,
          itemstatus: data.Status,
          shipoutpackingmasterid: data.ShipOutPackingMasterId,
          shipoutpackingdetailsid: data.ShipOutPackingDetailsId,
          polystatus: data.polystatus,
          stylename: data.Style,
          percbm: data.cbm,
          recheckstatus: data.RecheckStatus,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });
    }

    if (receivedDate && selectedLine.value && selectedCompany.value) {
      if (DetailArray.length > 0) {
        const masterData = {};
        masterData.id = 0;
        masterData.receiveddate = receivedDate;
        masterData.sendingcartonmasterid = 0;
        masterData.totalcartonreceived = totalSendCartonQty
          ? totalSendCartonQty
          : 0;
        masterData.status = 0;
        masterData.comments = "";
        masterData.active = 0;
        masterData.ssogno = 0;
        masterData.detailData = DetailArray;
        masterData.allscancode = "";
        masterData.linecapacityid = parseInt(selectedLine.value);
        masterData.whlineid = parseInt(selectedLine.code);

        const master = { ...masterData, ...globalValue };

        instance
          .post(
            "WarehouseStockReceived/AddUpdateScanMaster",
            JSON.stringify(master)
          )
          .then((res) => {
            var masterId = res.data.res;

            if (parseInt(masterId) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                resetForm();
              }, 1200);
            } else {
              setIsSubmitDisabled(false);
              toast.error(`Data not saved!!!`);
            }
          });
      } else {
        setIsSubmitDisabled(false);
        toast.error(`Details data not found!!!`);
      }
    } else {
      setIsSubmitDisabled(false);
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const resetForm = (e) => {
    setLineOption([]);
    setSelectedLine({
      label: "",
      value: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
    setSelectedCompany({ label: "", value: "" });
    setSelectedFloor({ label: "", value: "" });
    setFloorOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setBuyerOption([]);
    setTotalBalance(0);
    getDate();
    setData([]);
    setDataGroup([]);
    setScanCodeTable([]);
    setScanCode("");
    getDate();
    setChallanNo("");
    setMasterId(0);
    setAllScanCode();
    setIsSubmitDisabled(false);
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
              <div
                className="form-group col-md-3 p-4"
                style={{
                  backgroundColor: "#44B7E1",
                  color: "blue",
                  borderRadius: "4px",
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
                      ref={goForScanFieldAutofocus}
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
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Rec Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={receivedDate}
                        value={receivedDate}
                        onChange={(e) => {
                          setReceivedDate(e.target.value);
                          setSelectedCompany({ label: "", value: "" });
                          setSelectedFloor({ label: "", value: "" });
                          setFloorOption([]);
                          setTotalBalance(0);
                          setData([]);
                          setScanCode("");
                          setSelectedBuyer({ label: "", value: "" });
                          setBuyerOption([]);
                          setChallanNo("");
                          setScanCodeTable([]);
                          setAllScanCode();
                          goForScanFieldAutofocus.current.focus();
                        }}
                        ref={register({ required: true })}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label required">Warehouse:</label>
                  </div>
                  <div className="col-lg-7">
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
                            loadLineCapacity(e.value);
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
              <div className="form-group col-md-2">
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
            </div>
            {data.length > 0 && (
              <div>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      title=""
                      columns={columns}
                      data={data}
                      icons={tableIcons}
                      style={{
                        // whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                      }}
                      options={{
                        // sorting: true,
                        selection: false,
                        showTitle: false,
                        toolbar: false,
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
                          paddingTop: "1px",
                          paddingBottom: "1px",
                        },
                        cellStyle: {
                          backgroundColor: "white",
                          color: "black",
                          height: "13px",
                          padding: "1px",
                          textAlign: "center",
                        },
                        rowStyle: {
                          fontSize: "13px",
                          border: "none",
                          height: "10px",
                          padding: "1px",
                        },
                        width: "600px",
                        maxBodyHeight: "600px",
                        // minBodyHeight: "600px",
                        overflowY: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </Grid>
                </Grid>
              </div>
            )}

            {data.length > 0 ? (
              <div>
                <div className="form-row">
                  <div
                    className="form-group col-md-3"
                    style={{
                      backgroundColor: "#EDEDED",
                      borderRadius: "4px",
                      marginTop: "10px",
                      padding: "10px",
                    }}
                  >
                    <div className="row ml-3">
                      <div className="col-lg-7 text-right">
                        <label className="control-label">
                          Total Scan Carton:
                        </label>
                      </div>
                      <div className="col-lg-5">
                        <input
                          readOnly
                          type="text"
                          style={inputStyle1}
                          name="totalIssueQty"
                          min="0"
                          step="0.01"
                          value={data.length}
                          ref={register({ required: true })}
                          onChange={(e) => {}}
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    className="form-group col-md-9"
                    style={{
                      marginTop: "10px",
                    }}
                  >
                    <div className="form-row justify-content-end">
                      <div
                        className="pull-right"
                        style={{ marginRight: "1.5em" }}
                      >
                        <button
                          className="btn btn-primary"
                          style={{
                            borderRadius: "5px",
                          }}
                          onClick={(e) => {
                            setIsSubmitDisabled(true);
                            postAllData();
                          }}
                          disabled={isSubmitDisabled}
                        >
                          {" "}
                          <i className="fa fa-floppy-o "></i>
                          Received
                        </button>
                        <button
                          id="find"
                          className="btn btn-primary"
                          onClick={getCartonlistForSending}
                          style={{
                            marginLeft: "2.5em",
                            display: "none",
                            borderRadius: "5px",
                          }}
                        >
                          {" "}
                          <i className="fa fa-search"></i>Find
                        </button>

                        <button className="btn btn-danger" onClick={resetForm}>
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
            ) : (
              <div>
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div className="form-row justify-content-end">
                      <div
                        className="pull-right"
                        style={{ marginRight: "1.5em" }}
                      >
                        <button
                          id="find"
                          className="btn btn-primary"
                          onClick={getCartonlistForSending}
                          style={{
                            marginLeft: "2.5em",
                            display: "none",
                            borderRadius: "5px",
                          }}
                        >
                          {" "}
                          <i className="fa fa-search"></i>Find
                        </button>

                        <button className="btn btn-danger" onClick={resetForm}>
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
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default WarehouseStockreceivedScanCreate;
