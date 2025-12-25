import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import DataTable from "react-data-table-component";
import Grid from "@material-ui/core/Grid";
import ReportBaseURL from "src/axios/ReportUrl";
import { Button, Modal } from "react-bootstrap";
require("../../../views/Store/GrnIssue/issue.css");

function LeftoverGatePassListView() {
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState({});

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
  const [gatePassViewPermissionOption, setGatePassViewPermissionOption] =
    useState([]);
  const [selectedGatepassBy, setSelectedGatepassBy] = useState({
    label: "",
    value: "",
  });
  const [handleShowAllReport, sethandleShowAllReport] = useState(false);
  const handleCloseAllReport = () => setShowAllReport(false);
  const [showAllReport, setShowAllReport] = useState(false);
  const [challanNo, setChallanNo] = useState(0);

  const [isShow, setIsShow] = useState(false);

  useEffect(() => {
    GetGatePassViewPermission();
    getDate();
    loadGatePass();
    loadGatePassType();
  }, []);

  var regularButton = "btn btn-warning p-2 text-dark";
  const changeButtonColor = (Id) => {
    document.getElementById(Id).className = "btn btn-info p-2 text-white";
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

  const CartonTransferGatePass = (TransId) => {
    var Token = localStorage.getItem("token");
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

  const CartonTransferGatePassDtl = (TransId) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Finishing/WhTrasferGatePass/WhTrasferGatePassView.aspx?";

    src = src + "tkcnfrce=" + Token + "&TransId=" + TransId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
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

  const [page, setPage] = useState(1);

  useEffect(() => {
    getGridList(
      selectedGatePass.label ? selectedGatePass.label : 0,
      selectedCheck.label ? selectedCheck.label : "",
      selectedGatepassBy.label ? selectedGatepassBy.label : ""
    );
  }, [page]);

  const getGridList = async (gatepass, ischecked, gatepassName) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = gatepass || "0";
    var param2 = ischecked || "0";
    var param3 = gatepassName || "0";
    var param4 = 0;
    var param5 = 0;
    var param6 = 0;

    await instance
      .post(
        "stock_balance_declaration/Gate_Pass_Grid_View/?param1=" +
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
    setGatePassViewPermissionOption();
    setPage(1);
    var data = {
      skip: (1 - 1) * countPerPage + 1,
      take: 1 * countPerPage,
    };

    var param1 =
      gatepass == undefined
        ? selectedGatePass.label == "" || undefined
          ? 0
          : selectedGatePass.label
        : gatepass;
    var param2 =
      ischecked == undefined
        ? selectedCheck.label == "" || undefined
          ? ""
          : selectedCheck.label
        : ischecked;
    var param3 =
      gatepassName == undefined
        ? selectedGatepassBy.label == "" || undefined
          ? ""
          : selectedGatepassBy.label
        : gatepassName;
    var param4 = 0;
    var param5 = 0;
    var param6 = 0;

    await instance
      .post(
        "stock_balance_declaration/Gate_Pass_Grid_View/?param1=" +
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

    GetGatePassViewPermission();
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
      name: "APP. Status",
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
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
    },
    {
      name: "Return Type",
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
    },
    {
      grow: 2,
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
                  } else if (row.gatepassFor == "Store Item Delivery") {
                    storeItemReqgatePassRep(
                      row.gatePassNo,
                      row.fromTable,
                      row.gatepassFor
                    );
                  } else if (row.gatepassFor == "Carton Transfer") {
                    CartonTransferGatePass(row.masterId, "N");
                  } else if (row.gatepassFor == "Sample Wash") {
                    generateSendGatePass(row.masterId);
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
            {row.gatepassFor == "Carton Transfer" &&
              gatePassViewPermissionOption?.length > 0 && (
                <li className="list-inline-item">
                  <button
                    style={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      borderRadius: "5px",
                    }}
                    className={regularButton}
                    onClick={() => {
                      if (row.gatepassFor == "Carton Transfer") {
                        CartonTransferGatePassDtl(row.masterId, "N");
                      }
                    }}
                    type="button"
                  >
                    GATE PASS DETAILS
                  </button>
                </li>
              )}
          </ul>
        ),
    },
    // {
    //   name: "Checked By",
    //   center: true,
    //   grow: 1,
    //   selector: (row) =>
    //     row.isGatePassApproved === 1 && row.isChecked !== 1 ? (
    //       <button
    //         className="btn btn-danger rounded-0"
    //         type="button"
    //         data-toggle="tooltip"
    //         data-placement="top"
    //         title="Check"
    //       >
    //         Pending
    //       </button>
    //     ) : row.isGatePassApproved === 1 && row.isChecked === 1 ? (
    //       <button
    //         className="btn btn-success rounded-0"
    //         type="button"
    //         data-toggle="tooltip"
    //         data-placement="top"
    //         title="Check"
    //       >
    //         Checked
    //       </button>
    //     ) : (
    //       ""
    //     ),
    // },
    {
      name: "Gate Checked Name",
      center: true,
      selector: "checkedBy",
      grow: 1,
      selector: (row) => (row.isChecked === 1 ? row.checkedBy : ""),
    },
    {
      name: "Gate Checked Date",
      center: true,
      grow: 1,
      selector: (row) => (row.isChecked === 1 ? row.checkedOn : ""),
    },
    {
      center: true,
      name: "Send To Kafka",
      selector: (row) => (
        <ul className="list-inline m-0">
          {/* {row.gatepassFor == "Shipment" || "Sample Delivery"  && (
            <li className="list-inline-item">
              <button
                style={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  borderRadius: "5px",
                  backgroundColor: "green",
                  color: "white",
                  height: "30px",
                }}
                onClick={() => {
                  if (row.gatepassFor == "Shipment") {
                    mushakReport(row.id, "ChallanMaster");
                    sendShipmentDetailsToSCO(row.id);
                  }
                }}
                type="button"
              >
                Send To Kafka
              </button>
            </li>
          )} */}
          {["Shipment", "Sample Delivery"].includes(row.gatepassFor) && (
            <li className="list-inline-item">
              <button
                style={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  borderRadius: "5px",
                  backgroundColor: "green",
                  color: "white",
                  height: "30px",
                }}
                onClick={() => {
                  if (row.gatepassFor === "Shipment") {
                    mushakReport(row.id, "ChallanMaster");
                    sendShipmentDetailsToSCO(row.id);
                  } else if(row.gatepassFor === "Sample Delivery"){
                      sendsamplegatepasstoSCO(row.id);
                  }
                }}
                type="button"
              >
                Send To Kafka
              </button>
            </li>
          )}


        </ul>
      ),
    },
  ];

  const mushakReport = (row, table) => {
    debugger;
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
      toast.success("Successfully sent data to head office");
    } else {
      toast.error("Please Select All The Required Fields...!!!");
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

    const sendsamplegatepasstoSCO = (getpassid) => {
      if (getpassid) {
        instance.post(
          `hoRequisition/get_SOSL_Gatepass_Data/${encodeURIComponent(getpassid)}`
        );
      }
    };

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

  const GetGatePassViewPermission = () => {
    instance
      .post(
        `stock_balance_declaration/Get_GatePassView_Permission/${globalValue.userid}`
      )
      .then((res) => {
        setGatePassViewPermissionOption(res.data.res);
      });
  };

  const resetForm = (e) => {
    setGatePassViewPermissionOption([]);
    setSelectedGatepassBy({ label: "", value: "" });
    setSelectedGatePass({ label: "", value: "" });
    setSelectedCheck({ label: "", value: "" });
    setGatePassOption([]);
    loadGatePass();
    setData({});
    getGridListReset(0, "", "");
    GetGatePassViewPermission();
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
        {data.items && (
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
    </>
  );
}
export default LeftoverGatePassListView;
