import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import * as Yup from "yup";
import MaterialTable from "material-table";
import $, { error } from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import ReportBaseURL from "src/axios/ReportUrl";
import { Button, Modal } from "react-bootstrap";
import { set } from "lodash";
require("../../../views/Store/GrnIssue/issue.css");

// require("./Customstyles.css");

function LeftoverGatePassList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  //states for component
  const [handleShowCheckRfidLock, sethandleShowCheckRfidLock] = useState(false);
  const [rowData, setRowData] = useState({});

  const [rfidLockId, setRfidLockId] = useState(0);
  const [totalChecked, setTotalChecked] = useState(0);
  const [totalGarmentsQty, setTotalGarmentsQty] = useState(0);
  const [LOCK, setLOCK] = useState("");
  const [RFID, setRFID] = useState("");
  const [deliveryPersonName, setDeliveryPersonName] = useState();
  const [mobile, setMobile] = useState();
  const [address, setAddress] = useState();
  const [remarsk, setRemarks] = useState();
  const [SubmitRrowTempData, setSubmitRrowTempData] = useState();
  const [showModalSendTo, setShowModalSendTo] = useState(false);

  const handleCloseSendTo = () => {
    setSubmitRrowTempData();
    setDeliveryPersonName();
    setMobile();
    setAddress();
    setRemarks();
    setShowModalSendTo(false);
  };

  const handlePopUpSendTo = (row) => {
    setSubmitRrowTempData(row);
    setShowModalSendTo(true);
  };

  const handleCloseCheckRfidClose = () => {
    sethandleShowCheckRfidLock(false);
    setRfidLockData([]);
    setTotalChecked(0);
    setRowData({});
    setTotalGarmentsQty(0);
    // handleUncheckForMerchant();
  };

  const handleCheckForMerchant = async () => {
    if (deliveryPersonName && mobile) {
      instance
        .post(
          `stock_balance_declaration/gatepass_checked_by_security/${encodeURIComponent(
            1
          )}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(
            rowData.id
          )}/${encodeURIComponent(deliveryPersonName)}/${encodeURIComponent(
            mobile
          )}/${encodeURIComponent(
            address ? address : null
          )}/${encodeURIComponent(
            remarsk ? remarsk : null
          )}/${encodeURIComponent(rowData.gatepassFor)}`
        )
        .then((res) => {
          getGridList(
            // selectedGatePass.label ? selectedGatePass.label : 0,
            0,
            selectedCheck.label ? selectedCheck.label : "",
            selectedGatepassBy.label ? selectedGatepassBy.label : ""
          );
          setDeliveryPersonName();
          setMobile();
          setAddress();
          setRemarks();
          setSelectedGatePass({
            label: "",
            value: "",
          });
          sethandleShowCheckRfidLock(false);
        })
        .catch((error) => console.log(error))
        .finally(
          sendsamplegatepasstoSCO(rowData.id),
          toast.success("Checked"),
          setTotalChecked(0),
          setRowData({}),
          setTotalGarmentsQty(0),
          setRfidLockData([])
        );
    } else {
      toast.error(`Please select all required filed`);
    }
  };

  const handleUncheckForMerchant = async () => {
    instance
      .post(
        `MerchantSample/uncheck_all_by_gatepass_no/${encodeURIComponent(
          rowData.gatePassNo
        )}`
      )
      .then((res) => {
        getGridList(
          selectedGatePass.label ? selectedGatePass.label : 0,
          selectedCheck.label ? selectedCheck.label : "",
          selectedGatepassBy.label ? selectedGatepassBy.label : ""
        );
        toast.success("Unchecked all");
        setTotalChecked(0);
        setRowData({});
        setTotalGarmentsQty(0);
        setRfidLockData([]);
        sethandleShowCheckRfidLock(false);
      })
      .catch((error) => console.log(error));
  };

  const [rfidLockData, setRfidLockData] = useState([]);
  var Qtycolumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "id",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "RFID",
      field: "RFID",
    },
    {
      title: "LOCK",
      field: "LOCK",
    },
  ];

  const handleRowAdd = (value, from) => {
    setTotalChecked(totalChecked + 1);
    var tableRowData = {};
    tableRowData.id = rfidLockId + 1;
    tableRowData.RFID = from == "rfid" ? value : "";
    tableRowData.LOCK = from == "lock" ? value : "";
    setLOCK("");
    setRFID("");
    document.getElementById(from).value = "";
    document.getElementById(from).value = "";

    rfidLockData.push(tableRowData);
    setRfidLockData((rfidLockData) => [...rfidLockData]);
  };

  function handleKeyDown(event, value, from) {
    if (event.key === "Enter") {
      event.preventDefault();

      //
      instance
        .post(
          `MerchantSample/check_rfid_or_lock_code/${encodeURIComponent(
            rowData.gatePassNo
          )}/${encodeURIComponent(value)}`
        )
        .then((res) => {
          console.log(res.data.res);

          var result = res.data.res[0].menujson;
          if (result == "Error") {
            toast.error("Code doesn't found or already checked");
            setLOCK("");
            setRFID("");
            document.getElementById(from).value = "";
            document.getElementById(from).value = "";
          } else {
            toast.success("successfully check");
            handleRowAdd(value, from);
          }
        })
        .catch((error) => console.log(error));
    }
  }
  //states for component
  // const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState([]);

  const [gatePassOption, setGatePassOption] = useState([]);
  const [selectedGatePass, setSelectedGatePass] = useState({
    label: "",
    value: "",
  });

  const [checkOption] = useState([
    {
      label: "PENDING",
      value: "0",
    },
    {
      label: "CHECKED",
      value: "1",
    },
  ]);

  const [selectedCheck, setSelectedCheck] = useState({
    label: "",
    value: "",
  });
  const [gatepassBy, setGatepassByOption] = useState([]);
  // const [gatepassBy,setGatepassByOption] = useState([
  //   {
  //     label: "Merchant",
  //     value: "0",
  //   },
  //   {
  //     label: "Sample",
  //     value: "1",
  //   },
  //   {
  //     label: "Gift",
  //     value: "2",
  //   },
  //   {
  //     label: "Wash",
  //     value: "3",
  //   },
  //   {
  //     label: "Shipment",
  //     value: "4",
  //   },
  //   {
  //     label: "BTC Shipment",
  //     value: "5",
  //   },
  //   {
  //     label: "SPU Shipment",
  //     value: "6",
  //   },
  //   {
  //     label: "SCO Shipment",
  //     value: "7",
  //   },
  //   {
  //     label: "Carton Transfer",
  //     value: "8",
  //   },
  //   {
  //     label: "Store Item",
  //     value: "9",
  //   },
  //   {
  //     label: "Sample Delivery",
  //     value: "10",
  //   },
  // ]);

  const [selectedGatepassBy, setSelectedGatepassBy] = useState({
    label: "",
    value: "",
  });

  const [handleShowAllReport, sethandleShowAllReport] = useState(false);
  const handleCloseAllReport = () => setShowAllReport(false);
  const [showAllReport, setShowAllReport] = useState(false);
  const [challanNo, setChallanNo] = useState(0);

  const [takenTypeOption, setTakenTypeOption] = useState([
    {
      label: "Leftover",
      value: "Leftover",
    },
    {
      label: "Gift",
      value: "Gift",
    },
    {
      label: "Sample",
      value: "Sample",
    },
  ]);
  const [selectedTakenType, setSelectedTakenType] = useState({
    label: "",
    value: "",
  });

  const [isShow, setIsShow] = useState(false);

  useEffect(() => {
    getDate();
    GetUserDeletepermission();
    // loadBuyerOptions();
    // loadCompany();
    loadGatePass();
    loadGatePassType();
  }, []);

  useEffect(() => {
    getGridList(
      selectedGatePass.label ? selectedGatePass.label : 0,
      selectedCheck.label ? selectedCheck.label : "",
      selectedGatepassBy.label ? selectedGatepassBy.label : ""
    );
  }, [page]);

  useEffect(() => {
    let timer;
    if (RFID) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        handleKeyDown({ key: "Enter", preventDefault: () => {} }, RFID, "rfid");
      }, 300);
    }
    return () => clearTimeout(timer);
  }, [RFID]);

  var regularButton = "btn btn-warning p-2 text-dark";
  const changeButtonColor = (Id) => {
    // document.getElementById(Id).className = "formatForButton";
    document.getElementById(Id).className = "btn btn-info p-2 text-white";
  };

  const GetUserDeletepermission = async () => {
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

  const handleApprove = (row) => {
    row.ischeck = 1;
    var finaldata = { ...row, ...globalValue };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Approve this record?</p>

            <div className="row form-group">
              <label className="col-md-auto text-dark">Comments: </label>
              <div className="col-md-9">
                <textarea
                  type="text"
                  // style={inputStyle}
                  name="comments"
                  placeholder="Enter Remarks"
                  rows="4"
                  cols="40"
                  id="comments"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-4"></div>
              <div className="col-8">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    var comments = $("#comments").val();

                    instance
                      .post(
                        `stock_balance_declaration/approve_leftover_gatepass/${encodeURIComponent(
                          1
                        )}/${encodeURIComponent(
                          globalValue.userid
                        )}/${encodeURIComponent(row.id)}`,
                        finaldata
                      )
                      .then(
                        (res) =>
                          selectedGatePass.label ? selectedGatePass.label : 0,
                        selectedCheck.value ? selectedCheck.value : "",
                        selectedGatepassBy.label ? selectedGatepassBy.label : ""
                      )
                      .catch((error) => console.log(error))
                      .finally(toast.success("Approved"));
                    onClose();
                  }}
                >
                  Yes, Approve it!
                </button>
              </div>
            </div>
          </div>
        );
      },
    });
  };

  const handleGateCheckedMarchant = (row) => {
    if (row.gatepassFor == "Merchant") {
      sethandleShowCheckRfidLock(true);
      instance
        .post(
          `MerchantSample/get_total_qty/${encodeURIComponent(row.masterId)}`
        )
        .then((res) => {
          let resut = JSON.parse(res.data.res[0].menujson);
          setTotalGarmentsQty(resut[0].TotalGarmentsQty);
        })
        .catch((error) => console.log(error));

      setRowData(row);
    }
  };

  const handleGateChecked = (row) => {
    if (deliveryPersonName && mobile && SubmitRrowTempData) {
      SubmitRrowTempData.ischeck = 1;
      instance
        .post(
          `stock_balance_declaration/gatepass_checked_by_security/${encodeURIComponent(
            1
          )}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(
            SubmitRrowTempData.id
          )}/${encodeURIComponent(deliveryPersonName)}/${encodeURIComponent(
            mobile
          )}/${encodeURIComponent(
            address ? address : null
          )}/${encodeURIComponent(
            remarsk ? remarsk : null
          )}/${encodeURIComponent(SubmitRrowTempData.gatepassFor)}`
        )
        .then((res) => {
          if (SubmitRrowTempData.gatepassFor == "Shipment") {
            challanapproved(SubmitRrowTempData.id);
            sendShipmentDetailsToSCO(SubmitRrowTempData.id);
            mushakReport(SubmitRrowTempData.id, SubmitRrowTempData.fromTable);
          } else if (SubmitRrowTempData.gatepassFor == "Sample Delivery") {
            sendsamplegatepasstoSCO(SubmitRrowTempData.id);
          }

          getGridList(
            // selectedGatePass.label ? selectedGatePass.label : 0,
            0,
            selectedCheck.label ? selectedCheck.label : "",
            selectedGatepassBy.label ? selectedGatepassBy.label : ""
          );
          setDeliveryPersonName();
          setMobile();
          setAddress();
          setRemarks();
          setShowModalSendTo(false);
        })
        .catch((error) => console.log(error))
        .finally((e) => {
          toast.success("Checked");
        });
    } else {
      toast.error(`Please select all required filed`);
    }
  };

  const mushakReport = (row, table) => {
    const challan = row;

    if (challan && table == "ChallanMaster") {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Finishing/Mushak63ForHo/Mushak63.aspx?";
      src = src + "tkcnfrce=" + Token + "&challan=" + challan;

      const iframe = document.createElement("iframe");
      iframe.style.display = "none";
      iframe.src = src;
      document.body.appendChild(iframe);
      window.focus();
    } else {
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  //   const mushakReport = (row) => {
  //     const challan = row;
  //     if (challan) {
  //       const Token = localStorage.getItem("token");
  //       const src =
  //         ReportBaseURL +
  //         "Finishing/MusokChallan/MusokChallan.aspx?tkcnfrce=" +
  //         Token +
  //         "&challan=" +
  //         challan;

  //         fetch(src, {
  //           method: "GET",
  //           credentials: "include"
  //         })
  //           .then((response) => {
  //             console.log("Status:", response.status);
  //             if (response.ok) {
  //               toast.success("Report generated and saved.");
  //             } else {
  //               toast.error("Failed to generate report. Status: " + response.status);
  //             }
  //           })
  //           .catch((error) => {
  //             toast.error("Error: " + error.message);
  //           });
  //   };
  // }

  const sendsamplegatepasstoSCO = (getpassid) => {
    if (getpassid) {
      instance.post(
        `hoRequisition/get_SOSL_Gatepass_Data/${encodeURIComponent(getpassid)}`
      );
    }
  };

  const sendShipmentDetailsToSCO = (getpassid) => {
    if (getpassid) {
      instance.post(
        `Challan/get_export_pk_list_notification_challandetails/${encodeURIComponent(
          getpassid
        )}`
      );
    }
  };

  const gatePassReport = (gatepassno, from, gatepasstype) => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "PPC/LeftoverSecondGoodsGatePass/LeftoverSecondGoodsGatePass.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&gatepassno=" +
      gatepassno +
      "&from=" +
      from +
      "&gatepasstype=" +
      gatepasstype +
      "&userid=" +
      globalValue.userid;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const storeItemReqgatePassRep = (gatepassno, from, gatepasstype) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "StoreRoom/StoreItemGatePass/StoreItemGatePass.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&gatepassno=" +
      gatepassno +
      "&from=" +
      from +
      "&gatepasstype=" +
      gatepasstype +
      "&userid=" +
      globalValue.userid;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const generateSendGatePass = (SampleWashId) => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Sample/WashSendGatePass/WashSendGatePass.aspx?";
    src = src + "tkcnfrce=" + Token + "&SampleWashId=" + SampleWashId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const sampleWashCutPartsSendGatePass = (SampleWashId) => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "Sample/WashCutPartsSendGatePass/WashCutPartsSendGatePass.aspx?";
    src = src + "tkcnfrce=" + Token + "&SampleWashId=" + SampleWashId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const gatePassReportForWarehouse = (gatepassno, from, gatepasstype) => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Finishing/WarehouseTransfer/WarehouseTransfer.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&gatepassno=" +
      gatepassno +
      "&from=" +
      from +
      "&gatepasstype=" +
      gatepasstype +
      "&userid=" +
      globalValue.userid;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const challanGatePassReport = (p_challanNo, p_sample) => {
    var IsAssort = 0;
    //
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Finishing/ChallanGatePass/ChallanGatePass.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&ChallanNo=" +
      p_challanNo +
      "&ChallanSampleStatus=" +
      p_sample;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const CartonTransferGatePass = (TransId) => {
    var Token = localStorage.getItem("token");
    // var src =ReportBaseURL + "Finishing/WhTrasferGatePass/WhTrasferGatePassView.aspx?";

    var src =
      ReportBaseURL +
      "Finishing/WhTrasferGatePassView/WhTrasferGatePassView.aspx?";

    src = src + "tkcnfrce=" + Token + "&TransId=" + TransId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const washGatePassReport = (status) => {
    if (challanNo > 0) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Wash/GatePass/WshGatePass.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&challanNo=" +
        challanNo +
        "&status=" +
        status;
      // row.id;
      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Record Not Found");
    }
  };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    // setDate(today);
    // loadBuyerOptions(today);
    // setCurrentDate(today);
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const inputStyle2 = {
    width: "100%",
    height: "32px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle = {
    width: "100%",
    height: "20px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    ":focus": {
      border: "1px solid rgb(179, 219, 255)",
    },
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const handleDelete = (row) => {
    //row.gatePassNo
    row.ischeck = 1;
    var finaldata = {};
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>

            <div className="row form-group">
              <label className="col-md-auto text-dark">Comments: </label>
              <div className="col-md-9">
                <textarea
                  type="text"
                  // style={inputStyle}
                  name="comments"
                  placeholder="Enter Remarks"
                  rows="4"
                  cols="40"
                  id="comments"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-4"></div>
              <div className="col-8">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    var comments = $("#comments").val();
                    finaldata.isDelete = 1;
                    finaldata.deletedBy = globalValue.userid;
                    finaldata.gatePassNo = row.gatePassNo;
                    finaldata.fromTable = row.fromTable;
                    finaldata.comments = comments;

                    instance
                      .post(
                        `stock_balance_declaration/delete_gatepass`,
                        JSON.stringify(finaldata)
                      )
                      .then((res) => {
                        if (res.data.res[0]) {
                          getGridListReset(0, "", "");
                          setSelectedGatePass({ label: "", value: "" });
                          setSelectedCheck({ label: "", value: "" });
                          setSelectedGatepassBy({ label: "", value: "" });
                          toast.success(res.data.res[0].menujson);
                        } else {
                          toast.error(`Something wrong!`);
                        }
                      });

                    // instance

                    //   .post(
                    //     `stock_balance_declaration/delete_gatepass`,
                    //     JSON.stringify(finaldata)
                    //   )
                    //   .then(
                    //     (res) => getGridListReset(0, "", ""),
                    //     selectedGatePass.label ? selectedGatePass.label : 0,
                    //     selectedCheck.value ? selectedCheck.value : "",
                    //     selectedGatepassBy.label ? selectedGatepassBy.label : ""
                    //   )
                    //   .catch((error) => console.log(error))
                    //   .finally(toast.error("Deleted"));
                    onClose();
                  }}
                >
                  Yes, Delete it!
                </button>
              </div>
            </div>
          </div>
        );
      },
    });
  };

  // const getGridList = async (gatepass, ischecked, gatepassName) => {
  //   setIsShow(false);
  //   var data = {
  //     skip: (page - 1) * countPerPage + 1,
  //     take: page * countPerPage,
  //   };

  //   var param1 = gatepass ? gatepass : "0";
  //   var param2 = ischecked ? ischecked : "";
  //   var param3 = gatepassName ? gatepassName : "";

  //   // var param1 =
  //   //   gatepass == undefined
  //   //     ? selectedGatePass.label == "" || undefined
  //   //       ? 0
  //   //       : selectedGatePass.label
  //   //     : gatepass;
  //   // var param2 =
  //   //   ischecked == undefined
  //   //     ? selectedCheck.value == "" || undefined
  //   //       ? ""
  //   //       : selectedGatePass.label
  //   //     : ischecked;

  //   // // var param1 = 0;
  //   // var param3 =
  //   //   gatepassName == undefined
  //   //     ? selectedGatepassBy.label == "" || undefined
  //   //       ? ""
  //   //       : selectedGatepassBy.label
  //   //     : gatepassName;
  //   var param4 = 0;
  //   var param5 = 0;
  //   var param6 = 0;

  //   await instance
  //     .post(
  //       "stock_balance_declaration/Gate_Pass_Grid/?param1=" +
  //         param1 +
  //         "&param2=" +
  //         param2 +
  //         "&param3=" +
  //         param3 +
  //         "&param4=" +
  //         param4 +
  //         "&param5=" +
  //         param5 +
  //         "&param6=" +
  //         param6,
  //       data
  //     )
  //     .then((res) => {
  //
  //       if (res.data.res.items.length > 0) {
  //         setData([]);
  //         setData(res.data.res);
  //
  //         setIsShow(true);
  //       } else {
  //         setData([]);
  //         toast.error("No data found.");
  //       }
  //     })
  //     .catch((err) => {
  //       setData([]);
  //     });
  // };

  const challanapproved = (gpid) => {
    instance
      .post(
        `stock_balance_declaration/get_isChallan_approved/${encodeURIComponent(
          gpid
        )}`
      )
      .then((res) => {});
  };

  const getGridList = async (gatepass, ischecked, gatepassName) => {
    // setIsShow(false);

    const currentPage = page;
    var data = {
      skip: (currentPage - 1) * countPerPage + 1,
      take: currentPage * countPerPage,
    };

    var param1 = gatepass || 0;
    var param2 = ischecked || "0";
    var param3 = gatepassName || "0";
    var param4 = 0;
    var param5 = 0;
    var param6 = 0;

    await instance
      .post(
        "stock_balance_declaration/Gate_Pass_Grid/?param1=" +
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
        console.log(res);
        if (res.data.res.items.length > 0) {
          setData(res.data.res);
          setIsShow(true);
        } else {
          setData([]);
          toast.error("No data found.");
        }
      })
      .catch((err) => {
        setData({});
      });
  };
  const getGridListReset = async (gatepass, ischecked, gatepassName) => {
    setPage(1);
    setData([]);

    setIsShow(false);
    var data = {
      skip: (1 - 1) * countPerPage + 1,
      take: 1 * countPerPage,
    };

    // var param1 =
    //   gatepass == undefined
    //     ? selectedGatePass.label == "" || undefined
    //       ? 0
    //       : selectedGatePass.label
    //     : gatepass;
    // var param2 =
    //   ischecked == undefined
    //     ? selectedCheck.label == "" || undefined
    //       ? ""
    //       : selectedCheck.label
    //     : ischecked;

    // // var param1 = 0;
    // var param3 =
    //   gatepassName == undefined
    //     ? selectedGatepassBy.label == "" || undefined
    //       ? ""
    //       : selectedGatepassBy.label
    //     : gatepassName;
    var param1 = gatepass || 0;
    var param2 = ischecked || "0";
    var param3 = gatepassName || "0";
    var param4 = 0;
    var param5 = 0;
    var param6 = 0;

    await instance
      // .post("Planning_unit/pp_job_Grid", data)
      .post(
        "stock_balance_declaration/Gate_Pass_Grid/?param1=" +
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
        console.log(res);
        if (res.data.res.items.length > 0) {
          setData(res.data.res);
          setIsShow(true);
        } else {
          setData([]);
          toast.error("No data found.");
        }
      })
      .catch((err) => {
        setData([]);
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

  var columns = [
    {
      name: "SL",
      selector: "sl",
      grow: 0.5,
    },
    {
      name: "Created Date",
      selector: "createdOn",
      grow: 1,
    },
    {
      name: "App. Status",
      grow: 1,
      selector: (row) =>
        row.isGatePassApproved === 1 ? (
          <button
            style={{ background: "#8071ce" }}
            className="btn btn-default btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Approved"
          >
            <i className="fa fa-check" aria-hidden="true"></i>
          </button>
        ) : (
          <button
            className="btn btn-warning btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Not Approved Yet"
            // onClick={() => handleApprove(row)}
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
    },
    {
      name: "Return or Non Return Type",
      selector: (row) =>
        row.isReturn === 1 ? <span>{"RTN"}</span> : <span>{"Non Return"}</span>,
    },
    {
      name: "GatePass No",
      selector: "gatePassNo",
      sortable: true,
    },
    {
      name: "Gatepass Type",
      selector: "gatepassFor",
      sortable: true,
      width: "180px",
      wrap: true,
    },
    {
      grow: 1,
      center: true,
      name: "Report View",
      selector: (row) =>
        row.gatePassNo === null || row.gatePassNo === "" ? (
          ""
        ) : (
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                id={row.id + "GATEPASS"}
                style={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  borderRadius: "5px",
                }}
                className={regularButton}
                onClick={() => {
                  if (row.gatepassFor == "Shipment") {
                    challanGatePassReport(row.masterId, "N");
                  } else if (row.gatepassFor == "Carton Transfer") {
                    CartonTransferGatePass(row.masterId, "N");
                  } else if (row.gatepassFor == "Wash") {
                    setChallanNo(row.masterId);
                    sethandleShowAllReport(true);
                  } else if (row.gatepassFor == "Warehouse Transfer") {
                    gatePassReportForWarehouse(
                      row.gatePassNo,
                      row.fromTable,
                      row.gatepassFor
                    );
                  } else if (row.gatepassFor == "Mockup") {
                    gatePassReport(row.gatePassNo, "Mockup", "Mockup");
                  } else if (row.gatepassFor == "Sample Stock Delivery") {
                    gatePassReport(
                      row.gatePassNo,
                      row.fromTable,
                      row.gatepassFor
                    );
                  } else if (row.gatepassFor == "Store Item Delivery") {
                    storeItemReqgatePassRep(
                      row.gatePassNo,
                      row.fromTable,
                      row.gatepassFor
                    );
                  } else if (row.gatepassFor == "Sample Wash") {
                    generateSendGatePass(row.masterId);
                  } else if (row.gatepassFor == "Sample Wash Cut Parts") {
                    sampleWashCutPartsSendGatePass(row.masterId);
                  } else {
                    gatePassReport(
                      row.gatePassNo,
                      row.fromTable,
                      row.gatepassFor
                    );
                  }
                  changeButtonColor(row.id + "GATEPASS");
                }}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Gate Pass"
              >
                GATE PASS
              </button>
            </li>
          </ul>
        ),
    },
    {
      name: "Checked By",
      center: true,
      grow: 1,
      selector: (row) =>
        row.isGatePassApproved === 1 && row.isChecked !== 1 ? (
          <button
            className="btn btn-danger"
            style={{ borderRadius: "4px" }}
            type="button"
            onClick={() => {
              if (row.gatepassFor == "Merchant") {
                handleGateCheckedMarchant(row);
              } else {
                handlePopUpSendTo(row);
              }
            }}
          >
            Pending
          </button>
        ) : row.isGatePassApproved === 1 && row.isChecked === 1 ? (
          <button className="btn btn-success" type="button">
            Checked
          </button>
        ) : (
          ""
        ),
    },
    // {
    //   name: "Gate Checked Name",
    //   center: true,
    //   selector: "checkedBy",
    //   grow: 1,
    //   selector: (row) => (row.isChecked === 1 ? row.checkedBy : ""),
    // },

    // {
    //   name: "Gate Checked Date",
    //   center: true,
    //   grow: 1,
    //   selector: (row) => (row.isChecked === 1 ? row.checkedOn : ""),
    // },
    {
      name: "Action",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {isdeletePermit === true && (
              <button
                className="btn btn-outline-danger"
                onClick={() => handleDelete(row)}
                type="button"
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
    },
  ];

  const loadGatePass = () => {
    instance
      .post(`stock_balance_declaration/Get_Leftover_GatePass_List`)
      .then((res) => {
        setGatePassOption(res.data.res);
      });
  };

  const loadGatePassType = () => {
    instance.post(`stock_balance_declaration/Get_GatePass_Type`).then((res) => {
      setGatepassByOption(res.data.res);
    });
  };

  const resetForm = (e) => {
    setSelectedGatepassBy({ label: "", value: "" });
    setSelectedGatePass({ label: "", value: "" });
    setSelectedCheck({ label: "", value: "" });

    setGatePassOption([]);
    // loadBuyerOptions();
    loadGatePass();
    setData([]);
    getGridListReset(0, "", "");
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
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">Gate Pass:</label>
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
                            options={gatePassOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedGatePass({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedGatePass.value,
                              label: selectedGatePass.label,
                            }}
                            // isDisabled={
                            //   findClickedCount
                            //     ? findClickedCount > 0
                            //       ? true
                            //       : false
                            //     : ""
                            // }
                          />
                        )}
                        name="gatepass"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">Is Pending:</label>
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
                            options={checkOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCheck({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedCheck.value,
                              label: selectedCheck.label,
                            }}
                            // isDisabled={
                            //   findClickedCount
                            //     ? findClickedCount > 0
                            //       ? true
                            //       : false
                            //     : ""
                            // }
                          />
                        )}
                        name="ischecked"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">Gatepass From:</label>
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
                            options={gatepassBy}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedGatepassBy({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedGatepassBy.value,
                              label: selectedGatepassBy.label,
                            }}
                            // isDisabled={
                            //   findClickedCount
                            //     ? findClickedCount > 0
                            //       ? true
                            //       : false
                            //     : ""
                            // }
                          />
                        )}
                        name="ischecked"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <button
                    className="btn btn-info"
                    style={{ borderRadius: "4px" }}
                    onClick={() => {
                      getGridListReset(
                        selectedGatePass.label ? selectedGatePass.label : 0,
                        selectedCheck.label ? selectedCheck.label : "",
                        selectedGatepassBy.label ? selectedGatepassBy.label : ""
                      );
                    }}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastLoad />
        {isShow ? (
          data.items && (
            <div className="tab-content">
              <div
                className="tab-pane fade show active"
                id="home"
                style={{ marginTop: "25px" }}
              >
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <DataTable
                      title="Gate Pass List"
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
          )
        ) : (
          <LoaderBar />
        )}
      </div>
      <React.Fragment>
        <Modal
          show={handleShowAllReport}
          onHide={handleCloseAllReport}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{
              backgroundColor: "rgb(5 140 17)",
              color: "white",
              fontSize: "20px",
              fontWeight: "bold",
            }}
            onClick={(e) => {
              sethandleShowAllReport(false);
            }}
            closeButton
          >
            Wash Gate Pass
          </Modal.Header>
          <Modal.Body
            style={{
              paddingTop: "15px",
              backgroundColor: "#d1e1d7",
              margin: "5px",
            }}
          >
            <div className="form-row">
              <div className="form-row" style={{ padding: "5px" }}>
                <div className="form-group col-md-10">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <dl>
                        <dt
                          style={{
                            fontSize: "11px",
                            backgroundColor: "white",
                          }}
                        >
                          <button
                            style={{
                              fontSize: "11px",
                              fontWeight: "bold",
                              borderRadius: "5px",
                              width: "250px",
                            }}
                            className="btn btn-warning text-dark"
                            onClick={() => {
                              washGatePassReport("WithPo");
                            }}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            // title="OTHERS"
                          >
                            Gate Pass-Po Wise
                          </button>
                        </dt>
                        <br></br>
                        <dt
                          style={{
                            fontSize: "11px",
                            backgroundColor: "white",
                          }}
                        ></dt>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              {/* <p
                style={{
                  width: "100%",
                  backgroundColor: "black",
                  color: "white",
                  height: "30px",
                  fontWeight: "bolder",
                  textAlign: "center",
                  paddingTop: "5px",
                  borderRadius: "5px",
                }}
              >
                Style Wise Report
              </p> */}

              <div className="form-row" style={{ padding: "5px" }}>
                <div className="form-group col-md-10">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <dl>
                        <dt
                          style={{
                            fontSize: "11px",
                            backgroundColor: "white",
                          }}
                        >
                          <button
                            style={{
                              fontSize: "11px",
                              fontWeight: "bold",
                              borderRadius: "5px",
                              width: "250px",
                            }}
                            className="btn btn-warning text-dark"
                            onClick={() => {
                              washGatePassReport("WithStyle");
                            }}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            // title="OTHERS"
                          >
                            Gate Pass-Style Wise
                          </button>
                        </dt>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer></Modal.Footer>
        </Modal>
      </React.Fragment>
      <React.Fragment>
        <Modal
          show={handleShowCheckRfidLock}
          onHide={handleCloseCheckRfidClose}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => {
              sethandleShowCheckRfidLock(false);
              setRfidLockData([]);
              setTotalChecked(0);
              setRowData({});
              setTotalGarmentsQty(0);
              handleUncheckForMerchant();
            }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                CHECK RFID OR LOCK
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Footer>
            <div className="row">
              <p className="p-2 ">
                Gate Pass No :{" "}
                <span className="font-weight-bold">{rowData.gatePassNo}</span>
              </p>

              <p className="p-2 ">
                Total Qty
                <span
                  // style={{
                  //   padding: "10px",
                  //   width: "10px",
                  //   height: "10px",
                  //   backgroundColor: "red",
                  //   color: "white",
                  //   borderRadius: "50%",
                  //   fontWeight: "bold",
                  // }}
                  className={`
                  ${
                    totalGarmentsQty > 0 && totalGarmentsQty === totalChecked
                      ? "bg-success"
                      : "bg-danger"
                  }
     text-xl text-white font-weight-bold rounded-circle text-center p-3 ml-2`}
                >
                  {totalGarmentsQty}
                </span>
              </p>
              <p className="p-2 ">
                <span
                  className={`
  ${
    totalGarmentsQty > 0 && totalGarmentsQty === totalChecked
      ? "bg-success"
      : "bg-danger"
  }
text-xl text-white font-weight-bold rounded-circle text-center p-3 mr-2`}
                >
                  {totalChecked}
                </span>
                Total Checked
              </p>
              {/* <Button variant="danger">{totalChecked}</Button> */}
            </div>

            <div className="row col-md-12">
              <div className="form-group col-md-12 pb-0">
                <div className="row p-0">
                  <div className="col-md-4 text-right pb-0">
                    <label className="control-label required">
                      Delivery Person Name:
                    </label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <input
                      type="text"
                      style={inputStyle2}
                      name="deliveryPersonName"
                      defaultValue={deliveryPersonName}
                      onChange={(e) => {
                        setDeliveryPersonName(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-12 pb-0">
                <div className="row p-0">
                  <div className="col-md-4 text-right pb-0">
                    <label className="control-label required">Mobile:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <input
                      type="text"
                      style={inputStyle2}
                      name="mobile"
                      defaultValue={mobile}
                      onChange={(e) => {
                        setMobile(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>{" "}
              <div className="form-group col-md-12 pb-0">
                <div className="row p-0">
                  <div className="col-md-4 text-right pb-0">
                    <label className="control-label">Address:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <input
                      type="text"
                      style={inputStyle2}
                      name="address"
                      defaultValue={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>{" "}
              <div className="form-group col-md-12 pb-0">
                <div className="row p-0">
                  <div className="col-md-4 text-right pb-0">
                    <label className="control-label">Remarks:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <input
                      type="text"
                      style={inputStyle2}
                      name="remarsk"
                      defaultValue={remarsk}
                      onChange={(e) => {
                        setRemarks(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <Button
                variant="danger"
                onClick={(e) => {
                  sethandleShowCheckRfidLock(false);
                  setRfidLockData([]);
                  setTotalChecked(0);
                  setRowData({});
                  setTotalGarmentsQty(0);
                  setDeliveryPersonName();
                  setMobile();
                  setAddress();
                  setRemarks();
                  handleUncheckForMerchant();
                }}
              >
                Close
              </Button>
              <Button
                variant="primary"
                onClick={handleCheckForMerchant}
                disabled={
                  totalGarmentsQty > 0 && totalGarmentsQty === totalChecked
                    ? false
                    : true
                }
              >
                Check
              </Button>
              {totalGarmentsQty > 0 && totalGarmentsQty === totalChecked ? (
                <p className="p-2 text-left text-success">
                  All Done!
                  <i
                    className="fa fa-check-circle text-success p-2 text-xl"
                    aria-hidden="true"
                  ></i>
                </p>
              ) : (
                ""
              )}
            </div>
          </Modal.Footer>
          <Modal.Body>
            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <div className="row col-md-6 pt-2 m-0">
                        <div className="col-md-2 text-left d-flex align-items-center">
                          <label className="control-label">RFID</label>
                        </div>
                        <div className="col-md-10 ">
                          <input
                            // readOnly={
                            //   totalGarmentsQty > 0 &&
                            //   totalGarmentsQty === totalChecked
                            //     ? true
                            //     : false
                            // }
                            // readOnly
                            className="p-4"
                            type="text"
                            style={inputStyle}
                            id="rfid"
                            name="rfid"
                            placeholder="Scan RFID "
                            defaultValue={RFID}
                            ref={register({ required: true })}
                            onInput={(e) => {
                              if (
                                e.target.value == "" ||
                                e.target.value == "undefined" ||
                                e.target.value == undefined ||
                                e.target.value == null
                              ) {
                                var value = "";
                              } else {
                                value = e.target.value;
                                setRFID(value);
                              }
                            }}
                          />
                        </div>
                      </div>
                      <div className="row col-md-6 pt-2 m-0">
                        <div className="col-md-2 text-left  d-flex align-items-center">
                          <label className="control-label">LOCK</label>
                        </div>
                        <div className="col-md-10 ">
                          <input
                            readOnly={
                              totalGarmentsQty > 0 &&
                              totalGarmentsQty === totalChecked
                                ? true
                                : false
                            }
                            className="p-4"
                            type="text"
                            style={inputStyle}
                            id="lock"
                            name="lock"
                            placeholder="Enter Lock"
                            defaultValue={LOCK}
                            ref={register({ required: true })}
                            onKeyDown={(e) => {
                              if (
                                e.target.value == "" ||
                                e.target.value == "undefined" ||
                                e.target.value == undefined ||
                                e.target.value == null
                              ) {
                                var value = "";
                              } else {
                                value = e.target.value;
                                setLOCK(value);
                                handleKeyDown(e, value, "lock");
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    {rfidLockData && rfidLockData.length > 0 && (
                      <>
                        <div className="row mt-5">
                          <Grid container spacing={1}>
                            <Grid item xs={12}>
                              <MaterialTable
                                columns={Qtycolumns}
                                title="RFID/LOCK Codes"
                                icons={tableIcons}
                                data={rfidLockData}
                                style={{
                                  boxShadow: "none",
                                  whiteSpace: "pre",
                                  overflowY: "auto",
                                  textOverflow: "ellipsis",
                                  overflow: "hidden",
                                }}
                                localization={{
                                  toolbar: {
                                    exportCSVName: "Export Excel",
                                    exportPDFName: "Export PDF",
                                  },
                                }}
                                options={{
                                  sorting: true,
                                  showTitle: false,
                                  search: false,
                                  toolbar: false,
                                  // download: false,
                                  exportButton: true,
                                  exportAllData: true,
                                  paging: false,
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

                                  maxBodyHeight: 200,
                                  actionsColumnIndex: -1,
                                  addRowPosition: "last",
                                }}
                                editable={
                                  {
                                    // isDeleteHidden: (rowData) => rowData.Id,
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
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      </React.Fragment>

      {/* ------------Delivery Modal------------------------------------ */}
      <Modal
        size="lg"
        // dialogClassName="my-modal"
        show={showModalSendTo}
        onHide={() => handleCloseSendTo()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {/* <i
              className="fa fa-bars"
              aria-hidden="true"
              style={{ color: "green" }}
            ></i>{" "} */}
            &nbsp;&nbsp;&nbsp;&nbsp; <b>GATE PASS OUT</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Grid container spacing={1}>
              <div className="form-row">
                <div className="row col-md-8">
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-5 text-right pb-0">
                        <label className="control-label required">
                          Delivery Person Name:
                        </label>
                      </div>
                      <div className="col-md-7 pb-0">
                        <input
                          type="text"
                          style={inputStyle2}
                          name="deliveryPersonName"
                          defaultValue={deliveryPersonName}
                          onChange={(e) => {
                            setDeliveryPersonName(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-5 text-right pb-0">
                        <label className="control-label required">
                          Mobile:
                        </label>
                      </div>
                      <div className="col-md-7 pb-0">
                        <input
                          type="text"
                          style={inputStyle2}
                          name="mobile"
                          defaultValue={mobile}
                          onChange={(e) => {
                            setMobile(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>{" "}
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-5 text-right pb-0">
                        <label className="control-label">Address:</label>
                      </div>
                      <div className="col-md-7 pb-0">
                        <input
                          type="text"
                          style={inputStyle2}
                          name="address"
                          defaultValue={address}
                          onChange={(e) => {
                            setAddress(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>{" "}
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-5 text-right pb-0">
                        <label className="control-label">Remarks:</label>
                      </div>
                      <div className="col-md-7 pb-0">
                        <input
                          type="text"
                          style={inputStyle2}
                          name="remarsk"
                          defaultValue={remarsk}
                          onChange={(e) => {
                            setRemarks(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseSendTo()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
          <Button
            Button
            variant="success"
            onClick={() => handleGateChecked()}
            style={{ borderRadius: "4px" }}
          >
            submit
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------End Delivery Modal------------------------------------ */}
    </>
  );
}
export default LeftoverGatePassList;
