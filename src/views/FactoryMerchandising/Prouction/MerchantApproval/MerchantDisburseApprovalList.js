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
import TextareaAutosize from "@material-ui/core/TextareaAutosize";
import * as Yup from "yup";
import LoaderBar from "src/reusable/LoaderBar";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { forEach, round } from "lodash";
import { Button, Modal } from "react-bootstrap";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import ReportBaseURL from "src/axios/ReportUrl";

function MerchantDisburseApprovalList() {
  const history = useHistory();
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
  var regularButton = "btn btn-warning p-2 text-dark";
  const changeButtonColor = (Id) => {
    document.getElementById(Id).className = "formatForButton";
  };
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [date, setDate] = useState(null);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });

  const [requisitionOption, seRequisitonOption] = useState();
  const [selectedRequisitionNo, setSelectedRequisitionNo] = useState({
    label: "",
    value: "",
  });

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [packingDate, setPackingDate] = useState("");

  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const [isDisplay, setIsDisplay] = useState(false);

  const [handleShowFeedbackSlNo, sethandleShowFeedbackSlNo] = useState(false);
  const handleCloseFeedbackSlNo = () => setShowFeedbackSlNo(false);
  const [showFeedbackSlNo, setShowFeedbackSlNo] = useState(false);
  const [challanInfoCheckBox, setChallanInfoCheckBox] = useState("N");
  const [challanNo, setChallanNo] = useState(1);

  const [handleShowChallanSlNo, sethandleShowChallanSlNo] = useState(false);
  const handleCloseChallanSlNo = () => setShowChallanSlNo(false);
  const [showChallanSlNo, setShowChallanSlNo] = useState(false);

  const [handleShowAllReport, sethandleShowAllReport] = useState(false);
  const handleCloseAllReport = () => setShowAllReport(false);
  const [showAllReport, setShowAllReport] = useState(false);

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

  const handleApprove = (row) => {
    debugger;
    row.ischeck = 1;
    var finaldata = {
      merchantsampleid: row.id,
      samplefrom: row.sampleFrom,
      sampleqty: row.sampleQty,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Approve this record?</p>

            <div className="row form-group">
              <label className="col-md-auto text-dark">Remarks: </label>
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
              <div className="col-7">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    console.log(finaldata);
                    // finaldata.comments = $("#comments").val();
                    instance
                      .post(`MerchantSample/ApproveMerchantSample`, finaldata)
                      .then((res) => {
                        debugger;
                        if (res.data.res) {
                          // console.log(res);
                          getGridList(
                            selectedRequisitionNo.label
                              ? selectedRequisitionNo.label
                              : 0,
                            selectedCompany.value ? selectedCompany.value : 0,
                            selectedBuyer.value ? selectedBuyer.value : 0,
                            selectedSeason.value ? selectedSeason.value : 0,
                            selectedStyle.value ? selectedStyle.value : 0,
                            selectedPo.label ? selectedPo.label : 0,
                            selectedColor.label ? selectedColor.label : 0,
                            date ? date : 0
                          );
                        } else {
                          getGridList(
                            selectedRequisitionNo.label
                              ? selectedRequisitionNo.label
                              : 0,
                            selectedCompany.value ? selectedCompany.value : 0,
                            selectedBuyer.value ? selectedBuyer.value : 0,
                            selectedSeason.value ? selectedSeason.value : 0,
                            selectedStyle.value ? selectedStyle.value : 0,
                            selectedPo.label ? selectedPo.label : 0,
                            selectedColor.label ? selectedColor.label : 0,
                            date ? date : 0
                          );
                          toast.error("Not Approved...");
                        }
                      })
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

  useEffect(() => {
    loadRequisitionNo("0");
    loadCompany();
    loadStyle();
    loadPo();
    // loadColor();
    getGridList(
      selectedRequisitionNo.label ? selectedRequisitionNo.label : 0,
      selectedCompany.value ? selectedCompany.value : 0,
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value ? selectedSeason.value : 0,
      selectedStyle.value ? selectedStyle.value : 0,
      selectedPo.label ? selectedPo.label : 0,
      selectedColor.label ? selectedColor.label : 0,
      date ? date : 0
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

  const getGridList = async (
    requisitionNo,
    companyId,
    buyerId,
    seasonId,
    styleId,
    po,
    color,
    date
  ) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // var param1 = 0;
    // var param2 = 0;
    // var param3 = 0;
    // var param4 = 0;
    // var param5 = 0;
    // var param6 = 0;
    // var param7 = 0;
    // var param8 = 0;

    var param1 = requisitionNo ? requisitionNo : 0;

    var param2 =
      companyId == undefined
        ? selectedCompany.value == "" || undefined
          ? 0
          : selectedCompany.value
        : companyId;

    var param3 =
      buyerId == undefined
        ? selectedBuyer.value == "" || undefined
          ? 0
          : selectedBuyer.value
        : buyerId;
    var param4 =
      seasonId == undefined
        ? selectedSeason.value == "" || undefined
          ? 0
          : selectedSeason.value
        : seasonId;
    var param5 =
      styleId == undefined
        ? selectedStyle.value == "" || undefined
          ? 0
          : selectedStyle.value
        : styleId;
    var param6 =
      po == undefined
        ? selectedPo.label == "" || undefined
          ? 0
          : selectedPo.label
        : po;
    var param7 =
      color == undefined
        ? selectedColor.label == "" || undefined
          ? 0
          : selectedColor.label
        : color;
    var param8 =
      date == undefined ? (date == "" || undefined ? 0 : date) : date;

    // var param7 = 0;
    // debugger;
    await instance
      .post(
        "MerchantSample/Merchant_Approval_Grid/?param1=" +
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
          param6 +
          "&param7=" +
          param7 +
          "&param8=" +
          param8,
        data
      )
      .then((res) => {
        debugger;
        setData(res.data.res);
        if (res.data.res.totalCount > 0) {
          setIsDisplay(true);
        } else {
          setIsDisplay(false);
          toast.error("No data found...");
        }
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  const loadRequisitionNo = async (val) => {
    debugger;
    let value = val || "0";
    const res = await instance.post(
      `MerchantSample/load_requisition_no/${encodeURIComponent(value)}`
    );
    return seRequisitonOption(res.data.res);
  };

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadBuyer = (company) => {
    return instance
      .post(`MerchantSample/get_merchant_buyer/${encodeURIComponent(company)}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (company, value) => {
    debugger;
    var buyerId = value;
    instance
      .post(
        `MerchantSample/get_merchant_season/${encodeURIComponent(
          company
        )}/${encodeURIComponent(buyerId)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (company, buyerId, seasonId, styleName) => {
    //debugger;
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;
    var param4 = company ? company : 0;

    instance
      .post(
        `MerchantSample/get_merchant_style/${encodeURIComponent(
          param4
        )}/${encodeURIComponent(param1)}/${encodeURIComponent(
          param2
        )}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (company, buyerId, seasonId, styleId, poNo) => {
    debugger;
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = poNo ? poNo : 0;
    var param5 = company ? company : 0;

    instance
      .post(
        `MerchantSample/get_merchant_po/${encodeURIComponent(
          param5
        )}/${encodeURIComponent(param1)}/${encodeURIComponent(
          param2
        )}/${encodeURIComponent(param3)}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  // const loadColor = (company, buyerId, seasonId, styleId, poNo, Color) => {
  //   debugger;
  //   var param1 = buyerId ? buyerId : 0;
  //   var param2 = seasonId ? seasonId : 0;
  //   var param3 = styleId ? styleId : 0;
  //   var param4 = poNo ? poNo : 0;
  //   var param5 = company ? company : 0;
  //   var param6 = Color ? Color : 0;

  //   instance
  //     .post(
  //       `MerchantSample/get_merchant_color/${param5}/${param1}/${param2}/${param3}/${param4}/${param6}`
  //     )
  //     .then((res) => setColorOption(res.data.res));
  // };

  const resetForm = (e) => {
    seRequisitonOption([]);
    setSelectedRequisitionNo({
      label: "",
      value: "",
    });
    setDate("");

    setCompanyOption([]);
    setSelectedCompany({ label: "", value: "" });
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setPackingDate("");
    loadRequisitionNo("0");
    loadCompany();
    loadBuyer();
    loadStyle();
    loadPo();
    // loadColor();
    setData([]);
    setDetailData([]);
    getGridList(0, 0, 0, 0, 0, 0, 0, 0);
  };

  // const AddNew = () => {
  //   history.push(
  //     "/factory-merchandising/prouction/sample-requisition-create"
  //   );
  // };

  const handleEdit = (row) => {
    var url = window.location.href.split("#")[0];

    if (row.isFromSamplePage === 1) {
      window.open(
        url +
          `#/ppc/sample-disburse-approval-view/${row.id}/${row.isApproved}/${row.isDeclined}`,
        "_blank",
        "noopener,noreferrer"
      );
    }

    if (row.isFromSamplePage === 0) {
      window.open(
        url +
          `#/ppc/accessories-disburse-approval-view/${row.id}/${row.isApproved}/${row.isDeclined}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  const handleApproveDecline = (row, action) => {
    row.ischeck = 1;
    var finaldata = {
      masterid: row.id,
      action: action,
      isfromsamplepage: row.isFromSamplePage,
      // samplefrom: row.sampleFrom,
      // sampleqty: row.sampleQty,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    };

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to approve this record?</p>

            <div className="row form-group">
              <label className="col-md-auto text-dark">Remarks: </label>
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
              <div className="col-7">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    console.log(finaldata);
                    instance
                      .post(`MerchantSample/ApproveMerchantSample`, finaldata)
                      .then((res) => {
                        debugger;
                        if (res.data.res) {
                          toast.success("Success");
                          getGridList(0, 0, 0, 0, 0, 0, 0, 0);
                        } else {
                          toast.error(`Not approved...`);
                        }
                      })
                      .catch((error) => console.log(error))
                      .finally();
                    onClose();
                  }}
                >
                  Yes, approve it!
                </button>
              </div>
            </div>
          </div>
        );
      },
    });
  };

  const handleDelete = (row) => {
    var DetailArray = [];

    DetailArray.push({
      id: 0,
      seasonid: 0,
      seasonname: "",
      styleid: 0,
      stylename: "",
      po: "",
      color: "",
      size: "",
      buydate: "",
      shipdate: "",
      sampletype: "",
      samplefrom: "",
      productionqty: 0,
      polyqty: 0,
      sampleqty: 0,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    });

    var masterData = {};
    masterData.id = row.id;
    masterData.company = "";
    masterData.companyid = 0;
    masterData.buyerid = 0;
    masterData.buyername = "";
    masterData.date = "";
    masterData.requisitionno = "";

    masterData.userid = globalValue.userid;
    masterData.adloginid = globalValue.adloginid;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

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
                    "MerchantSample/DeleteMerchantSample",
                    JSON.stringify(master)
                  )
                  // .post(
                  //   // "Challan/DeleteChallanMaster",
                  //   JSON.stringify(finaldata)
                  // )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(
                          selectedRequisitionNo.label
                            ? selectedRequisitionNo.label
                            : 0,
                          selectedCompany.value ? selectedCompany.value : 0,
                          selectedBuyer.value ? selectedBuyer.value : 0,
                          selectedSeason.value ? selectedSeason.value : 0,
                          selectedStyle.value ? selectedStyle.value : 0,
                          selectedPo.label ? selectedPo.label : 0,
                          selectedColor.label ? selectedColor.label : 0,
                          date ? date : 0
                        );
                      }, 300);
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

  const columns = [
    // { name: "ID", selector: "id", hide: 2000 },

    {
      name: "Status",
      width: "95px",
      center: true,
      grow: 1,
      selector: (row) =>
        parseInt(row.isMerchantApproved) === 1 ? (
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
      name: "Action",
      center: true,
      width: "325px",
      sortable: true,
      wrap: true,
      grow: 1,
      selector: (row) => (
        <ul className="list-inline m-0 p-0">
          <li className="list-inline-item">
            <button
              className="btn btn-info  rounded-0"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >
              View
            </button>

            {parseInt(row.isDisbursed) === 1 &&
            parseInt(row.isApproved) === 1 ? (
              <button
                className="btn btn-success  rounded-0"
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Approve"
                onClick={() => handleApproveDecline(row, "MerchantApprove")}
                disabled={parseInt(row.isMerchantApproved) === 1 ? true : false}
              >
                Received
              </button>
            ) : (
              ""
            )}

            {parseInt(row.isMerchantApproved) === 1 ? (
              <button
                className="btn btn-primary  rounded-0"
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Approve"
                onClick={() => handleApproveDecline(row, "GateReceive")}
                disabled={parseInt(row.isGateReceived) === 1 ? true : false}
              >
                Gate Receive
              </button>
            ) : (
              ""
            )}
          </li>
        </ul>
      ),
    },
    {
      center: true,
      name: "Created By",
      grow: 1,
      selector: (row) =>
        row.userDepartmentId === null ||
        row.userDepartmentId === "" ||
        row.userDepartmentId === 0 ? (
          "NULL"
        ) : (
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              {row.userDepartmentId === 11 ? (
                <p className="bg-success p-2 rounded">Merchant</p>
              ) : row.userDepartmentId === 16 ? (
                <p className="bg-info p-2  rounded">Quality</p>
              ) : (
                "NULL"
              )}
            </li>
          </ul>
        ),
    },
    {
      center: true,
      name: "Report",
      width: "130px",
      sortable: true,
      wrap: true,
      grow: 1,
      selector: (row) =>
        row.userDepartmentId === 16 ? (
          ""
        ) : row.requisitionNo === null || row.requisitionNo === "" ? (
          ""
        ) : (
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              {row.isMerchantApproved === 1 && (
                <button
                  id={row.id + "GATEPASS"}
                  style={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    borderRadius: "5px",
                  }}
                  className={regularButton}
                  onClick={() => {
                    if (row.isFromSamplePage == 0) {
                      gatePassReport(
                        row.requisitionNo,
                        "MerchantAccessories",
                        "Merchant"
                      );
                    } else {
                      gatePassReport(
                        row.requisitionNo,
                        "MerchantApproved",
                        "Merchant"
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
              )}
            </li>
          </ul>
        ),
    },
    {
      name: "Requisition No",
      selector: "requisitionNo",
      sortable: true,
      wrap: true,
      // grow: 1,
    },
    {
      name: "DATE",
      selector: "date",
      sortable: true,
      wrap: true,
      // grow: 1,
    },
    {
      name: "Return",
      selector: "isReturn",
      sortable: true,
      wrap: true,
      // grow: 0.5,
    },
    {
      name: "Return Date",
      width: "120px",
      selector: (row) => (
        <ul className="list-inline m-0 p-0">
          <li className="list-inline-item">
            {row.returnDate === "01-Jan-1900" ? "" : row.returnDate}
          </li>
        </ul>
      ),
    },
    {
      name: "Name Of To",
      selector: "nameOfTo",
      sortable: true,
      wrap: true,
      // grow: 1,
    },
    {
      name: "Address",
      selector: "address",
      sortable: true,
      wrap: true,
      // grow: 1,
    },
    {
      name: "Attention",
      selector: "attention",
      sortable: true,
      wrap: true,
      // grow: 1,
    },
    {
      name: "Reference By",
      selector: "referenceBy",
      sortable: true,
      wrap: true,
      // grow: 1.5,
    },
    {
      name: "Ref Mobile",
      selector: "refMobile",
      sortable: true,
      wrap: true,
      // grow: 1,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      // grow: 1,
    },
    {
      name: "Buyer",
      selector: "buyerName",
      sortable: true,
      wrap: true,
      // grow: 1,
    },

    {
      name: "Sample Qty",
      selector: "sampleQty",
      sortable: true,
      wrap: true,
      center: true,
      //   width: 8,
    },
  ];

  const handelChangeChallanCheckBox = (e) => {
    if (e.target.checked == true) {
      setChallanInfoCheckBox("Y");
    } else {
      setChallanInfoCheckBox("N");
    }
  };

  const gatePassReport = (gatepassno, from, gatepasstype) => {
    debugger;
    var IsAssort = 0;
    debugger;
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

  const deliveryChallanReport = (p_challanNo, p_sample) => {
    var IsAssort = 0;
    debugger;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Finishing/ChallanDelivery/ChallanDelivery.aspx?";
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

  const mushakReport = (row, p_sample) => {
    debugger;
    const challan = row.id;
    // const challan = selectedChallanNo.label;

    if (challan) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Finishing/MusokChallan/MusokChallan.aspx?";
      src = src + "tkcnfrce=" + Token + "&challan=" + challan;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      debugger;
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  const truckAccompanyChallanReport = () => {
    var IsAssort = 0;
    debugger;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "Finishing/ChallanTruckAccompany/ChallanTruckAccompany.aspx?";
    src = src + "tkcnfrce=" + Token + "&ChallanNo=" + challanNo;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const ShipmentChallanReport = () => {
    window.open("#/finishing/shipment-details-report", "_blank").focus();
    // window.focus();
  };

  const ShipmentStatusViberReport = () => {
    window.open("#/finishing/shipment-viber-report", "_blank").focus();
    // window.focus();
  };

  return (
    <>
      {/* <div className="col-md-2">
        <button
          id="btnAddNew"
          className="btn btn-primary"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
      </div> */}
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      // defaultValue={date}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                      }}
                      ref={register}
                      //   disabled={
                      //     findClickedCount
                      //       ? findClickedCount > 0
                      //         ? true
                      //         : false
                      //       : ""
                      //   }
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Requisition NO:</label>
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
                          options={requisitionOption}
                          onChange={(e) => {
                            debugger;
                            onChange(e.label);
                            // handleChangeBuyer(e.value);
                            // setSizeOption(null);

                            setSelectedRequisitionNo({
                              label: e.label,
                              value: e.value,
                            });
                            // setSeason([]);
                            // setSelectedSeason({ label: "", value: "" });
                            // setStyleOption([]);
                            // setSelectedStyle({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedRequisitionNo.value,
                            label: selectedRequisitionNo.label,
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadRequisitionNo(e);
                            }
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
                    <label className="control-label">Company:</label>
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
                            setBuyerOption([]);
                            setSelectedBuyer({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });

                            loadBuyer(e.value);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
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
                    <label className="control-label">Buyer:</label>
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
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            handleChangeBuyer(selectedCompany.value, e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            //setStyleOption([]);
                            //setSelectedStyle({ label: "", value: "" });
                            //setPoOption([]);
                            //setSelectedPo({ label: "", value: "" });
                            // setColorOption([]);
                            // setSelectedColor({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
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
                <button
                  type="button"
                  className="btn btn-info ml-3"
                  onClick={() => {
                    setData([]);
                    getGridList(
                      selectedRequisitionNo.label
                        ? selectedRequisitionNo.label
                        : 0,
                      selectedCompany.value ? selectedCompany.value : 0,
                      selectedBuyer.value ? selectedBuyer.value : 0,
                      selectedSeason.value ? selectedSeason.value : 0,
                      selectedStyle.value ? selectedStyle.value : 0,
                      selectedPo.label ? selectedPo.label : 0,
                      selectedColor.label ? selectedColor.label : 0,
                      date ? date : 0
                    );
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={resetForm}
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

      <div>
        <ToastLoad />
        {isDisplay == true &&
          (data.items ? (
            <div className="tab-content">
              <div className="tab-pane fade show active" id="home">
                {/* <h2 className="mt-2 mb-2">Challan List</h2> */}
                {/* <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      title="INCREMENT DETAILS"
                      columns={columnss}
                      data={data.items}
                      icons={tableIcons}
                      style={{
                        // whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                      }}
                      // onRowClick={(evt, selectedRow) =>
                      //   setSelectedRow(selectedRow.tableData.id)
                      // }
                      options={{
                        selection: false,
                        showTitle: false,
                        toolbar: false,
                        search: true,
                        paging: true,

                        headerStyle: {
                          position: "static",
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
                        rowStyle: (rowData) => ({
                          fontSize: "12px",
                          border: "none",
                          height: "10px",
                          padding: "1px",
                        }),

                        width: "600px",
                        maxBodyHeight: "200px",
                        minBodyHeight: "200px",
                        overflowY: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />

                    <DataTable
                      style={{ overflowX: "scroll" }}
                      //title="Marker Ratio Requisition List"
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
                      scrollX={true}
                    />
                    <br />
                  </Grid>
                </Grid> */}

                <Grid overflowY="hidden" container spacing={1}>
                  <Grid item xs={12}>
                    <DataTable
                      style={{ overflow: "auto" }}
                      title="All List"
                      columns={columns}
                      data={data.items}
                      highlightOnHover
                      pagination
                      paginationServer
                      paginationTotalRows={data.totalCount}
                      paginationPerPage={countPerPage}
                      // touchScrollEnabled={true}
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
export default MerchantDisburseApprovalList;
