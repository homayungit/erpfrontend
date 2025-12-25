import React, { useState, useRef, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import $ from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";

function ColCartonBackProcessList() {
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
  const [upcNo, setUpcNo] = useState("");
  const [upcCtnNo, setUpcCtnNo] = useState("");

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
  const [isShow, setTIsShow] = useState(true);
  const upcInputRef = useRef(null);
  const nextFieldRef = useRef(null);
  const ctnInputRef = useRef(null);
  const [TotalQty, setTotalQty] = useState(0);
  const [TotalPcsQty, setTotalPcsQty] = useState(0);
  const [TotalCbm, setTotalCbm] = useState(0);
  const [detailData, setDetailData] = useState([]);

  useEffect(() => {
    loadMachineFloor();
  }, []);

  useEffect(() => {
    if (parseInt(upcNo) > 0) {
      setTimeout(function () {
        $("#find").trigger("click");
        setScanCode("");
      }, 500);
    }
  }, [upcNo]);

  // useEffect(() => {
  //   const handleBarcodeScan = (event) => {
  //     if (document.activeElement === upcInputRef.current) {
  //       if (event.key === "Enter" && upcNo.length > 0) {
  //         handleScan(upcNo);
  //       }
  //     }
  //   };
  //   window.addEventListener("keydown", handleBarcodeScan);
  //   return () => { window.removeEventListener("keydown", handleBarcodeScan) };
  // }, [upcNo]);

  // const handleScan = (scannedValue) => {
  //   setUpcNo(scannedValue);
  //   setTimeout(() => {
  //     if (nextFieldRef.current) {
  //       nextFieldRef.current.focus();
  //     }
  //   }, 300);
  // };

  const handleKeyDown = (e, upcInputRef) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (upcInputRef && upcInputRef.current) {
        upcInputRef.current.focus();
      }
    }
  };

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
    if (upcNo) {
      instance
        .post(
          `SendFinishGoods/get_col_cartonlist_for_back/${encodeURIComponent(
            upcCtnNo
          )}/${encodeURIComponent(upcNo)}`
        )
        .then((res) => {
          var vResult = JSON.parse(res.data.res);
          if (vResult) {
            if (vResult[0].Result === 0) {
              toast.dark(`Carton not Sended Yet`);
            } else if (
              data.some(
                (e) =>
                  e.CtnNo === vResult[0].CtnNo && e.CtnUpc === vResult[0].CtnUpc
              )
            ) {
              toast.error(`Data Already Added`);
            } else {
              vResult[0].customSl = data.length + 1;
              data.push(vResult[0]);
              setData((data) => [...data]);
              // ScanCodeTable.push(vResult.ScanCode);
              // ScanCodeTable1.push(vResult.ScanCode);
            }
          } else {
            toast.error(`Data not found!!!`);
          }
        });
      setScanCode("");
    }
  };

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
    let vTotalQty = 0;
    let vTotalPcsQty = 0;
    let vTotalCbm = 0;

    data.forEach((e) => {
      if (e.tableData.checked == true) {
        vTotalQty =
          parseInt(vTotalQty) + parseInt(e.BackCarton ? e.BackCarton : 0);
        vTotalPcsQty =
          parseInt(vTotalPcsQty) +
          parseInt(e.BackCarton ? e.BackCarton : 0) *
            parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0);
        vTotalCbm =
          parseFloat(vTotalCbm) +
          parseInt(e.BackCarton ? e.BackCarton : 0) *
            parseFloat(e.PerCbm ? e.PerCbm : 0);
      }
    });

    setTotalQty(vTotalQty);
    setTotalPcsQty(vTotalPcsQty);
    setTotalCbm(parseFloat(vTotalCbm).toFixed(3));
    setDetailData([...row]);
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
      title: "Ctn No",
      field: "CtnNo",
    },
    {
      title: "Upc No",
      field: "CtnUpc",
    },
    {
      title: "PACK DATE",
      field: "PackingDate",
      render: (rowData) => (
        <div style={{ color: "blue", fontWeight: "Bold" }}>
          {rowData.PackingDate}
        </div>
      ),
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "po",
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
      title: "pcb",
      field: "PcsPerCarton",
    },
    {
      title: (rowData) => `${rowData.Status} Ctn`,
      field: "TotalCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.TotalCartonQty}
        </div>
      ),
    },
    {
      title: "Tot Pcs",
      field: "TotalPcsQty",
    },
    // {
    //   title: "back CARTON",
    //   field: "BackCarton",
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         defaultValue={props.BackCarton ? props.BackCarton : ""}
    //         onChange={(e) => {
    //           if (
    //             e.target.value == "" ||
    //             e.target.value == "undefined" ||
    //             e.target.value == undefined
    //           ) {
    //             var value = 0;
    //           } else {
    //             value = e.target.value;
    //           }
    //           debugger;
    //           if (parseInt(value) > parseInt(props.AvailableBackCartonQty)) {
    //             props.BackCarton = "";
    //             e.target.value = "";
    //             props.SendBackCartonQty = 0;
    //             props.ReceivedBackCartonQty = 0;
    //             setData((data) => [...data]);

    //             //Calculation total carton
    //             let vTotalQty = 0;
    //             let vTotalPcsQty = 0;
    //             let vTotalCbm = 0;

    //             data.forEach((e) => {
    //               if (e.tableData.checked == true) {
    //                 vTotalQty =
    //                   parseInt(vTotalQty) +
    //                   parseInt(e.BackCarton ? e.BackCarton : 0);
    //                 vTotalPcsQty =
    //                   parseInt(vTotalPcsQty) +
    //                   parseInt(e.BackCarton ? e.BackCarton : 0) *
    //                   parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0);
    //                 vTotalCbm =
    //                   parseFloat(vTotalCbm) +
    //                   parseInt(e.BackCarton ? e.BackCarton : 0) *
    //                   parseFloat(e.PerCbm ? e.PerCbm : 0);
    //               }
    //             });
    //             setTotalQty(vTotalQty);
    //             setTotalPcsQty(vTotalPcsQty);
    //             setTotalCbm(parseFloat(vTotalCbm).toFixed(3));

    //             toast.error(
    //               "Back Carton quantity cannot be more than packing quantity"
    //             );
    //           } else {
    //             props.BackCarton = parseInt(value);

    //             //Send Back Carton Calculation
    //             if (
    //               parseInt(props.TotalSendCartonQty) -
    //               (parseInt(props.TotalChallanCartonQty) +
    //                 parseInt(props.RealPoConvertCartonQty)) >=
    //               parseInt(value)
    //             ) {
    //               props.SendBackCartonQty = parseInt(value);
    //             } else {
    //               props.SendBackCartonQty =
    //                 parseInt(props.TotalSendCartonQty) -
    //                 (parseInt(props.TotalChallanCartonQty) +
    //                   parseInt(props.RealPoConvertCartonQty));
    //             }

    //             //Received Back Carton Calculation
    //             if (
    //               parseInt(props.TotalReceivedCartonQty) -
    //               (parseInt(props.TotalChallanCartonQty) +
    //                 parseInt(props.RealPoConvertCartonQty)) >=
    //               parseInt(value)
    //             ) {
    //               props.ReceivedBackCartonQty = parseInt(value);
    //             } else {
    //               props.ReceivedBackCartonQty =
    //                 parseInt(props.TotalReceivedCartonQty) -
    //                 (parseInt(props.TotalChallanCartonQty) +
    //                   parseInt(props.RealPoConvertCartonQty));
    //             }

    //             setData((data) => [...data]);

    //             //Calculation total carton
    //             let vTotalQty = 0;
    //             let vTotalPcsQty = 0;
    //             let vTotalCbm = 0;

    //             data.forEach((e) => {
    //               if (e.tableData.checked == true) {
    //                 vTotalQty =
    //                   parseInt(vTotalQty) +
    //                   parseInt(e.BackCarton ? e.BackCarton : 0);
    //                 vTotalPcsQty =
    //                   parseInt(vTotalPcsQty) +
    //                   parseInt(e.BackCarton ? e.BackCarton : 0) *
    //                   parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0);
    //                 vTotalCbm =
    //                   parseFloat(vTotalCbm) +
    //                   parseInt(e.BackCarton ? e.BackCarton : 0) *
    //                   parseFloat(e.PerCbm ? e.PerCbm : 0);
    //               }
    //             });
    //             setTotalQty(vTotalQty);
    //             setTotalPcsQty(vTotalPcsQty);
    //             setTotalCbm(parseFloat(vTotalCbm).toFixed(3));
    //           }
    //         }}
    //       />
    //     );
    //   },
    // },
    {
      title: "Available Back Ctn",
      field: "AvailableBackCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "blue",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "rgb(237 161 239)",
          }}
        >
          {rowData.AvailableBackCartonQty ? rowData.AvailableBackCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Send Back Ctn",
      field: "SendBackCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "blue",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#55D973",
          }}
        >
          {rowData.SendBackCartonQty ? rowData.SendBackCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Received Back Ctn",
      field: "ReceivedBackCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "blue",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#55D973",
          }}
        >
          {rowData.ReceivedBackCartonQty ? rowData.ReceivedBackCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Send Ctn",
      field: "TotalSendCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.TotalSendCartonQty ? rowData.TotalSendCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Received Ctn",
      field: "TotalReceivedCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.TotalReceivedCartonQty ? rowData.TotalReceivedCartonQty : ""}
        </div>
      ),
    },
    {
      title: "convert Ctn",
      field: "RealPoConvertCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.RealPoConvertCartonQty ? rowData.RealPoConvertCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Challan Ctn",
      field: "TotalChallanCartonQty",
      width: "150px",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.TotalChallanCartonQty ? rowData.TotalChallanCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Per Cbm",
      field: "PerCbm",
    },
    {
      title: "Total Cbm",
      field: "TotalCbm",
    },
    {
      title: "msu",
      field: "CbmName",
    },
    {
      title: "Per Ctn Weight",
      field: "PerCartonWeight",
    },
    {
      title: "ENTRY ID",
      field: "CombineId",
    },
    {
      title: "entry By",
      field: "entryBy",
      render: (rowData) => (
        <div style={{ color: "blue", fontWeight: "Bold" }}>
          {rowData.entryBy}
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
      title: "DESTINATION",
      field: "DestinationPlace",
    },
    // {
    //   title: "DeliveryPlace",
    //   field: "DeliveryPlace",
    // },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  const postAllData = () => {
    var DetailArray = [];
    if (data.length > 0) {
      data.forEach((data) => {
        DetailArray.push({
          id: 0,
          packingmasterid: data.PackingMasterId,
          packingdetailsid: data.PackingDetailsId,
          upcno: data.CtnNo,
          ctnno: data.CtnUpc,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });

      instance
        .post(
          "SendFinishGoods/ColAddUpdateCartonBackProcess",
          JSON.stringify(DetailArray)
        )
        .then((res) => {
          var masterId = res.data.res;
          if (parseInt(masterId) > 0) {
            toast.success(`Successfully Saved`);
            resetForm();
          } else {
            setIsSubmitDisabled(false);
            toast.error(`Data not saved !!!`);
          }
        });
    } else {
      toast.error(`List is Empty !!!`);
      setIsSubmitDisabled(false);
    }
  };

  const resetForm = (e) => {
    setUpcNo("");
    setUpcCtnNo("");
    setData([]);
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
            <div className="row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Carton No:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      type="number"
                      id="upcCtnNo"
                      style={inputStyle}
                      name="upcCtnNo"
                      ref={ctnInputRef}
                      // maxLength={20}
                      value={upcCtnNo}
                      onChange={(e) => {
                        setUpcCtnNo(e.target.value);
                        setIsSubmitDisabled(false);
                      }}
                      onKeyDown={(e) => handleKeyDown(e, upcInputRef)}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div
                  className="row"
                  style={{
                    backgroundColor: "#44B7E1",
                    color: "blue",
                    borderRadius: "5px",
                    padding: "5px 0px 5px 0px",
                  }}
                >
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">UPC No:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      type="text"
                      id="upcNo"
                      ref={upcInputRef}
                      style={inputStyle}
                      name="upcNo"
                      // maxLength={20}
                      value={upcNo}
                      onChange={(e) => {
                        setUpcNo(e.target.value);
                      }}
                      //onBlur={() => handleScan(upcNo)}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6">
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
          </div>
        </div>
      </div>

      {isShow ? (
        <>
          {data.length > 0 && (
            <div>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title=""
                    //onSelectionChange={handleSelectChange}
                    columns={columns}
                    data={data}
                    icons={tableIcons}
                    style={{
                      // whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      //selection: true,
                      showTitle: false,
                      toolbar: true,
                      search: true,
                      paging: false,
                      headerStyle: {
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        // <--- ADD THIS AND IT WILL WORK
                        height: 10,
                        width: 10,
                        fontSize: "11px",
                        overflow: "hidden",
                        textAlign: "center",
                        position: "sticky",
                        textTransform: "Uppercase",
                        paddingTop: "3px",
                        paddingBottom: "3px",
                      },
                      cellStyle: {
                        backgroundColor: "white",
                        color: "black",
                        height: "15px",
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
                      maxBodyHeight: "450px",
                      minBodyHeight: "300px",
                      overflowY: "inherit",
                      actionsColumnIndex: 0,
                      addRowPosition: "first",
                    }}
                    editable={{
                      isDeleteHidden: (row) =>
                        parseInt(row.RealPoConvertCartonQty) > 0 ||
                        parseInt(row.TotalChallanCartonQty) > 0,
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
              <div className="form-group col-md-12 mt-4">
                <div className="form-row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-warning"
                      style={{
                        fontSize: "11px",
                        borderRadius: "5px",
                        marginTop: "-4px",
                        marginBottom: "-5px",
                      }}
                      onClick={(e) => {
                        postAllData();
                        setIsSubmitDisabled(true);
                      }}
                      disabled={isSubmitDisabled}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      process
                    </button>
                  </div>
                </div>
              </div>

              {/* <div
                className="form-row bg-info pt-3 mb-0"
                style={{ borderRadius: "5px", marginTop: "7px" }}
              >
                <div className="form-group col-md-7">
                  <div className="row" style={{ color: "black" }}>
                    <div className="col-lg-2 text-right">
                      <label className="control-label">
                        Total Back Carton:
                      </label>
                    </div>
                    <div className="col-lg-2">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={TotalQty}
                        ref={register({ required: true })}
                      />
                    </div>
                    <div className="col-lg-2 text-right">
                      <label className="control-label">
                        Total Back PCS Qty:
                      </label>
                    </div>
                    <div className="col-lg-2">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={TotalPcsQty}
                        ref={register({ required: true })}
                      />
                    </div>
                    <div className="col-lg-2 text-right">
                      <label className="control-label">Total Back CBM:</label>
                    </div>
                    <div className="col-lg-2">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={TotalCbm}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-12">
                  <div className="form-row justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-warning"
                        style={{
                          fontSize: "11px",
                          borderRadius: "5px",
                          marginTop: "-4px",
                          marginBottom: "-5px",
                        }}
                        onClick={(e) => {
                          postAllData();
                          setIsSubmitDisabled(true);
                        }}
                        disabled={isSubmitDisabled}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        process
                      </button>
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          )}
        </>
      ) : (
        <LoaderBar />
      )}
    </>
  );
}
export default ColCartonBackProcessList;
