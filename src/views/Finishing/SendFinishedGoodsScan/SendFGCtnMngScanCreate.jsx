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

function SendFGCtnMngScanCreate() {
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

  const [data, setData] = useState([]);
  const [ScanCodeTable, setScanCodeTable] = useState([]);
  const [ScanCodeTable1, setScanCodeTable1] = useState([]);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [sendDate, setSendDate] = useState(null);
  const [totalBalance, setTotalBalance] = useState(0);
  const [ScanCode, setScanCode] = useState("");
  const [ChallanNo, setChallanNo] = useState();
  const [MasterId, setMasterId] = useState();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [AllScanCode, setAllScanCode] = useState();
  const goForScanFieldAutofocus = React.useRef(null);

  const [machineFloorOption, setMachineFloorOption] = useState([]);
  const [selectedMachineFloor, setSelectedMachineFloor] = useState({
    label: "",
    value: "",
  });
  const [machineOption, setMachineOption] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState({
    label: "",
    value: "",
    code: "",
    description: "",
  });
  const [weight, setWeight] = useState(0);

  useEffect(() => {
    loadMachineFloor();
  }, []);

  useEffect(() => {
    if (parseInt(ScanCode) > 0) {
      setTimeout(function () {
        $("#find").trigger("click");
        setScanCode("");
      }, 500);
    }
  }, [ScanCode]);

  const loadMachineFloor = () => {
    instance.post(`PolyEntry/get_machine_floor`).then((res) => {
      setMachineFloorOption(res.data.res);
    });
  };

  const loadMachine = (floorName) => {
    instance
      .post(
        `PolyEntry/get_machine_credentials/${encodeURIComponent(floorName)}`
      )
      .then((res) => {
        setMachineOption(res.data.res);

        setSelectedMachine({
          label: res.data.res[0].label,
          value: res.data.res[0].value,
          code: res.data.res[0].code,
          description: res.data.res[0].description,
        });
      });
  };

  const getCartonlistForSending = () => {
    var companyId = 0;
    var floor = 0;
    var buyerId = 0;
    var vScanCode = ScanCode;
    if (vScanCode) {
      if (
        selectedMachineFloor.label &&
        selectedMachine.value &&
        selectedMachine.code &&
        selectedMachine.description
      ) {
        instance
          .post(
            `TcpServer/StartServer/${encodeURIComponent(
              selectedMachine.description
            )}/${parseInt(selectedMachine.code)}`
          )
          .then((res) => {
            if (res.data === "Machine not connected") {
              toast.dark("Machine not connected");
            } else if (res.data === "System Error....") {
              toast.dark("System Error....");
            } else {
              if (parseFloat(res.data).toFixed(3) >= "0.500") {
                // setWeight(parseFloat(res.data).toFixed(3));
                var vWeight = parseFloat(res.data).toFixed(3);

                //Start Sticker data getting
                instance
                  .post(
                    `SendFinishGoods/get_cartonlist_for_scan_sending/${encodeURIComponent(
                      companyId
                    )}/${encodeURIComponent(floor)}/${encodeURIComponent(
                      buyerId
                    )}/${encodeURIComponent(vScanCode)}`
                  )
                  .then((res) => {
                    var vResult = JSON.parse(res.data.res);
                    if (vResult) {
                      if (parseInt(vResult[0].SendScanStatus) == 0) {
                        var vStatus = 0;
                        //data added check
                        data.map((e) => {
                          if (e.ScanCode === vResult[0].ScanCode) {
                            vStatus = 1;
                          }
                        });

                        if (parseInt(vStatus) === 1) {
                          toast.error(`Data Already Added`);
                        } else {
                          // vResult[0].customSl = data.length + 1;
                          vResult[0].customSl = ScanCodeTable.length + 1;
                          vResult[0].CartonWeight =
                            parseFloat(vWeight).toFixed(3);
                          data.push(vResult[0]);
                          setData((data) => [...data]);
                          //state refresh
                          ScanCodeTable.push(vResult.ScanCode);
                          ScanCodeTable1.push(vResult.ScanCode);
                        }
                      } else {
                        toast.dark(`Data Already Sended`);
                      }
                    } else {
                      toast.error(`Data not found!!!`);
                    }
                  });
                setScanCode("");
                //End Sticker data getting
              } else {
                toast.dark(`Weight not added`);
              }
            }
          });
      } else {
        toast.error(`Please select weight machine`);
      }
    }
  };

  // const getCartonlistForSending = () => {
  //   var companyId = 0;
  //   var floor = 0;
  //   var buyerId = 0;
  //   var vScanCode = ScanCode;
  //   if (vScanCode) {
  //     instance
  //       .post(
  //         `SendFinishGoods/get_cartonlist_for_scan_sending/${encodeURIComponent(
  //           companyId
  //         )}/${encodeURIComponent(floor)}/${encodeURIComponent(
  //           buyerId
  //         )}/${encodeURIComponent(vScanCode)}`
  //       )
  //       .then((res) => {
  //         var vResult = JSON.parse(res.data.res);
  //         if (vResult) {
  //           if (parseInt(vResult[0].SendScanStatus) == 0) {
  //             var vStatus = 0;
  //             data.map((e) => {
  //               if (e.ScanCode === vResult[0].ScanCode) {
  //                 vStatus = 1;
  //               }
  //             });

  //             if (parseInt(vStatus) === 1) {
  //               toast.error(`Data Already Added`);
  //             } else {
  //               vResult[0].customSl = ScanCodeTable.length + 1;
  //               data.push(vResult[0]);
  //               setData((data) => [...data]);
  //               ScanCodeTable.push(vResult.ScanCode);
  //               ScanCodeTable1.push(vResult.ScanCode);
  //             }
  //           } else {
  //             toast.dark(`Data Already Sended`);
  //           }
  //         } else {
  //           toast.error(`Data not found!!!`);
  //         }
  //       });
  //     setScanCode("");
  //   }
  // };

  var columns = [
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
      title: "SCAN CODE",
      field: "ScanCode",
    },
    {
      title: "CTN WEIGHT",
      field: "CartonWeight",
      headerStyle: {
        backgroundColor: "#FC8F54",
      },
    },
    // {
    //   title: "TAKE CTN",
    //   field: "Balance",
    //   headerStyle: {
    //     backgroundColor: "#FC8F54",
    //   },
    // },
    {
      title: "POLY STATUS",
      field: "polystatus",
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
    // {
    //   title: "PER CBM",
    //   field: "cbm",
    // },
    // {
    //   title: "PER CARTON WEIGHT",
    //   field: "PerCartonWeight",
    // },
    {
      title: "STATUS",
      field: "Status",
      // render: (rowData) => (
      //   <div style={{ color: rowData.Status == "Assort" ? "#DA1884" : "Blue" }}>
      //     {rowData.Status}
      //   </div>
      // ),
    },
    // {
    //   title: "MEASUREMENT UNIT",
    //   field: "cbmName",
    // },
    // {
    //   title: "SHIP DATE",
    //   field: "ShipDate",
    // },
    // {
    //   title: "BUY DATE",
    //   field: "BuyDate",
    // },
    // {
    //   title: "PROTO NO",
    //   field: "ProtoNo",
    // },
    // {
    //   title: "SET CODE",
    //   field: "SetCode",
    // },
    // {
    //   title: "DESTINATION PLACE",
    //   field: "DestinationPlace",
    // },
    // {
    //   title: "ITEM NUMBER",
    //   field: "ItemNumber",
    // },
  ];

  const postAllData = () => {
    var DetailArray = [];

    if (data.length > 0) {
      data.forEach((data) => {
        DetailArray.push({
          id: 0,
          sendingcartonmasterid: 0,
          companyid: data.CompanyId,
          floorname: data.FloorName,
          packingdate: sendDate,
          packingmasterid: data.PackingMasterId ? data.PackingMasterId : 0,
          packingdetailsid: data.PackingDetailsId ? data.PackingDetailsId : 0,
          assortmasterid: data.AssortMasterId ? data.AssortMasterId : 0,
          assortcartonid: data.AssorCartonId ? data.AssorCartonId : 0,
          buyer: data.Buyer,
          season: data.Season,
          style: data.Style,
          po: data.PoNo,
          color: data.ColorId,
          size: data.SizeId,
          cbm: data.cbm ? data.cbm : 0,
          sendcartonqty: data.Balance,
          pcbid: data.PcbId,
          pcsPerCarton: parseInt(data.PcsPerCarton),
          itemstatus: data.Status,
          cbmId: data.cbmId,
          active: 1,
          comments: "",
          shipdate: data.ShipDate ? data.ShipDate : null,
          pcd: data.PCD ? data.PCD : null,
          buydate: data.BuyDate ? data.BuyDate : null,
          protono: data.ProtoNo ? data.ProtoNo : null,
          setcode: data.SetCode ? data.SetCode : null,
          destinationplace: data.DestinationPlace
            ? data.DestinationPlace
            : null,
          deliveryplace: "",
          itemnumber: data.ItemNumber ? data.ItemNumber : null,
          percartonweight: data.PerCartonWeight
            ? data.PerCartonWeight.toString()
            : "",
          rowscancode: "",
          scancode: data.ScanCode ? data.ScanCode : null,
          seasonid: data.SeasonId.toString(),
          styleid: data.StyleId.toString(),
          polystatus: data.polystatus,
          cartonweight: parseFloat(data.CartonWeight).toFixed(3),
          weightmachineid: selectedMachine.value,
          upcno: "",
          upcctnno: 0,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });
    }

    if (selectedMachine.value) {
      if (DetailArray.length > 0) {
        const masterData = {};
        masterData.id = 0;
        masterData.sendChallanNo = "";
        masterData.sendingdate = sendDate;
        masterData.totalcartonqty = 0;
        masterData.sentCompany = 0;
        masterData.sentFloor = "";
        masterData.status = 0;
        masterData.comments = "";
        masterData.detailData = DetailArray;
        masterData.allscancode = "";

        const master = { ...masterData, ...globalValue };

        instance
          .post(
            "SendFinishGoods/AddUpdateSendFinishGoodsScanMaster",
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
    setSelectedCompany({ label: "", value: "" });
    setSelectedFloor({ label: "", value: "" });
    setFloorOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setBuyerOption([]);
    setTotalBalance(0);
    setData([]);
    setScanCodeTable([]);
    setScanCode("");
    setChallanNo("");
    setMasterId(0);
    setAllScanCode();
    setIsSubmitDisabled(false);
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;
    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    resolve();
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      From Floor:
                    </label>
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
                          options={machineFloorOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setWeight(0);
                            setMachineOption([]);
                            setSelectedMachine({
                              label: "",
                              value: "",
                              code: "",
                              description: "",
                            });
                            setSelectedMachineFloor({
                              label: e.label,
                              value: e.value,
                            });
                            loadMachine(e.label);
                            setData([]);
                          }}
                          value={{
                            value: selectedMachineFloor.value,
                            label: selectedMachineFloor.label,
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
                    <label className="control-label required">
                      Weight Machine:
                    </label>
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
                          options={machineOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setWeight(0);
                            setSelectedMachine({
                              label: e.label,
                              value: e.value,
                              code: e.code,
                              description: e.description,
                            });
                            setData([]);
                          }}
                          value={{
                            value: selectedMachine.value,
                            label: selectedMachine.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              {selectedMachine.label ? (
                <>
                  <div
                    className="form-group col-md-3 "
                    style={{
                      backgroundColor: "#44B7E1",
                      color: "blue",
                      borderRadius: "5px",
                    }}
                  >
                    <div className="row">
                      <div className="col-lg-4 text-right ">
                        <label className="control-label required">
                          Go For Scan:
                        </label>
                      </div>
                      <div className="col-lg-8 mt-2">
                        <input
                          autocomplete="off"
                          ref={goForScanFieldAutofocus}
                          type="text"
                          id="ScanCode"
                          style={inputStyle}
                          name="ScanCode"
                          // maxLength={20}
                          value={ScanCode}
                          onChange={(e) => {
                            setScanCode(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-1">
                    <p
                      style={{
                        backgroundColor: "yellow",
                        marginTop: "8px",
                        fontSize: "18px",
                        borderRadius: "4px",
                        textAlign: "center",
                      }}
                    >
                      Total Scan: {` ${data.length}`}
                    </p>
                  </div>
                </>
              ) : (
                <div className="form-group col-md-4"></div>
              )}

              <div className="form-group col-md-2">
                <div className="row justify-content-end">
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
                  <div className="pull-right" style={{ marginRight: "1em" }}>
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
            {/* <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Send Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={sendDate}
                        value={sendDate}
                        onChange={(e) => {
                          setSendDate(e.target.value);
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
                        }}
                        ref={register({ required: true })}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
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
                      ref={goForScanFieldAutofocus}
                      type="text"
                      id="ScanCode"
                      style={inputStyle}
                      name="ScanCode"
                      // maxLength={20}
                      value={ScanCode}
                      onChange={(e) => {
                        setScanCode(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div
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
                        // value={totalBalance}
                        value={data.length}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="form-group col-md-2">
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
            </div> */}
            {/* <div className="form-row">
              <div className="form-group col-md-3">
                {selectedBuyer.value && (
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Challan No:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        readOnly
                        defaultValue={ChallanNo}
                        value={ChallanNo}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div> */}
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
                    textTransform: "uppercase",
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
                  minBodyHeight: "600px",
                  overflowY: "inherit",
                  actionsColumnIndex: 0,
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
          <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                  style={{ borderRadius: "5px" }}
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default SendFGCtnMngScanCreate;
