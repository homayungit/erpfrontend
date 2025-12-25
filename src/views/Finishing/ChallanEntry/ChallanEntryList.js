import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import LoaderBar from "src/reusable/LoaderBar";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import ReportBaseURL from "src/axios/ReportUrl";

function ChallanEntryList() {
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

  const [challanDate, setChallanDate] = useState(0);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });

  const [challanOption, setChallanOption] = useState();
  const [selectedChallanNo, setSelectedChallanNo] = useState({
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
  const countPerPage = 50;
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
        minHeight: "40px",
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

  useEffect(() => {
    loadChallanNo();
    loadBuyer();
    loadStyle();
    loadPo();
    getGridList(
      selectedChallanNo.value ? selectedChallanNo.value : "0",
      selectedBuyer.value ? selectedBuyer.value : "0",
      selectedSeason.value ? selectedSeason.value : "0",
      selectedStyle.value ? selectedStyle.value : "0",
      selectedPo.label ? selectedPo.label : "0",
      challanDate ? challanDate : "0"
    );
    GetUserDeletepermission();
  }, [page]);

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

  const getGridList = async (
    chalanNo,
    buyerId,
    seasonId,
    styleId,
    po,
    challanDates
  ) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = chalanNo ? chalanNo : "0";

    var param2 =
      buyerId == undefined
        ? selectedBuyer.value == "" || undefined
          ? "0"
          : selectedBuyer.value
        : buyerId;
    var param3 =
      seasonId == undefined
        ? selectedSeason.value == "" || undefined
          ? "0"
          : selectedSeason.value
        : seasonId;
    var param4 =
      styleId == undefined
        ? selectedStyle.value == "" || undefined
          ? "0"
          : selectedStyle.value
        : styleId;
    var param5 =
      po == undefined
        ? selectedPo.label == "" || undefined
          ? "0"
          : selectedPo.label
        : po;

    var param6 = "0";
    var param7 = challanDates ? challanDates : "0";
    var param8 = "0";
    var param9 = "0";
    var param10 = "0";

    await instance
      .post(
        "Challan/Challan_List_Grid/?param1=" +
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
          param8 +
          "&param9=" +
          param9 +
          "&param10=" +
          param10,
        data
      )
      .then((res) => {
        setData(res.data.res);
        if (res.data.res.totalCount > 0) {
          setIsDisplay(true);
        } else {
          setIsDisplay(false);
        }
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  const loadChallanNo = () => {
    return instance
      .post("Challan/get_challan_list_by_challan_no")
      .then((res) => setChallanOption(res.data.res));
  };

  const loadBuyer = () => {
    return instance
      .post(`Challan/get_challan_list_by_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyerId = value;
    instance
      .post(
        `Challan/get_challan_list_season_by_buyer/${encodeURIComponent(
          buyerId
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `Challan/get_challan_list_style_by_buyer_season/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const handleHO_PO_Insert_Update = (userId) => {
    var param1 = userId ? userId : 0;

    instance
      .post(`Challan/Execute_HO_PO_Insert_Update/${encodeURIComponent(param1)}`)
      .then((res) => console.log("HO PO Insert Upadted"));
  };

  const loadPo = (buyerId, seasonId, styleId, poNo) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = poNo ? poNo : 0;

    instance
      .post(
        `Challan/get_challan_list_po_by_buyer_season_style/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const resetForm = (e) => {
    setChallanDate("");
    setChallanOption([]);
    setSelectedChallanNo({
      label: "",
      value: "",
    });
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setPackingDate("");

    loadChallanNo();
    loadBuyer();
    loadStyle();
    loadPo();

    setData([]);
    setDetailData([]);

    getGridList("0", "0", "0", "0", "0", "0");
  };

  const AddNew = () => {
    history.push("/challan/challan-create");
  };

  const handleEdit = (id) => {
    var url = window.location.href.split("#")[0];

    window.open(
      url + "#/challan/challan-edit/" + id,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleDelete = (row) => {
    var finaldata = {};

    var finaldata = {
      id: row.id,
      ...globalValue,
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
                instance
                  .post(
                    "Challan/DeleteChallanMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      // instance
                      //   .post(
                      //     `Challan/get_export_delivery_pass_kafka_by_challanid/${encodeURIComponent(
                      //       row.id
                      //     )}`
                      //   )
                      //   .then((res) => {});

                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList("0", "0", "0", "0", "0", "0");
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

  const handleGateChecked = (row) => {
    row.ischeck = 1;
    var finaldata = { ...row, ...globalValue };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to check this record?</p>
            <div className="row">
              <div className="col-4"></div>
              <div className="col-8">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    instance
                      .post(
                        `stock_balance_declaration/challan_gatepass_checked_by_security/${encodeURIComponent(
                          1
                        )}/${encodeURIComponent(
                          globalValue.userid
                        )}/${encodeURIComponent(row.id)}`
                      )
                      .then((res) => {
                        getGridList(
                          selectedChallanNo.value
                            ? selectedChallanNo.value
                            : "0",
                          selectedBuyer.value ? selectedBuyer.value : "0",
                          selectedSeason.value ? selectedSeason.value : "0",
                          selectedStyle.value ? selectedStyle.value : "0",
                          selectedPo.label ? selectedPo.label : "0",
                          challanDate ? challanDate : "0"
                        );
                      })
                      .catch((error) => console.log(error))
                      .finally(toast.success("Checked"));
                    onClose();
                  }}
                >
                  Yes, Checked it!
                </button>
              </div>
            </div>
          </div>
        );
      },
    });
  };

  const columns = [
    {
      name: "CHALLAN NO",
      selector: "challanCode",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
      center: true,
      // grow: 1.5,
    },
    {
      name: "GatePass No",
      selector: "gatePassNo",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
      center: true,
      // grow: 1.5,
    },
    {
      name: "CHALLAN DATE",
      selector: "challanDate",
      width: "110px",
      sortable: true,
      wrap: true,
      grow: 3,
      center: true,
      // grow: 2,
    },
    {
      name: "Last modify",
      selector: "lastUpdate",
      width: "110px",
      sortable: true,
      wrap: true,
      grow: 3,
      center: true,
    },
    {
      name: "BUYER",
      selector: "buyerName",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
      center: true,
      // grow: 3.5,
    },
    {
      name: "PCS QTY",
      selector: "deliveryPcsQty",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
      center: true,
    },
    {
      name: "CTN QTY",
      selector: "deliveryCartonQty",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
      center: true,
    },
    {
      name: "CBM",
      selector: "deliveryCBM",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
      center: true,
    },
    {
      name: "STATUS",
      selector: "isFinalStatus",
      width: "200px",
      sortable: true,
      wrap: true,
      grow: 3,
      center: true,
    },
    // {
    //   name: "Edit Approved",
    //   width: "100px",
    //   sortable: true,
    //   wrap: true,
    //   grow: 3,
    //   center: true,
    //   selector: (row) =>
    //     parseInt(row.isApproved) === 1 ? (
    //       <button
    //         style={{ background: "#8071ce" }}
    //         className="btn btn-default btn-sm rounded-0"
    //         type="button"
    //         data-toggle="tooltip"
    //         data-placement="top"
    //         title="Approved"
    //       >
    //         <i className="fa fa-check" aria-hidden="true"></i>
    //       </button>
    //     ) : (
    //       <button
    //         className="btn btn-warning btn-sm rounded-0"
    //         type="button"
    //         data-toggle="tooltip"
    //         data-placement="top"
    //         title="Not Approved Yet"
    //       >
    //         <i className="fa fa-times" aria-hidden="true"></i>
    //       </button>
    //     ),
    // },
    {
      wrap: false,
      // grow: 7,
      width: "350px",
      maxWidth: "350px",
      sortable: true,
      center: true,
      name: "Report",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              id={row.id + "OTHERS"}
              style={{
                fontSize: "11px",
                fontWeight: "bold",
                borderRadius: "5px",
              }}
              className="btn btn-primary p-2 text-white"
              onClick={() => {
                setChallanInfoCheckBox("N");
                setChallanNo(row.id);
                sethandleShowAllReport(true);
                changeButtonColor(row.id + "OTHERS");
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="OTHERS"
            >
              OTHERS
            </button>
            <button
              id={row.id + "GATEPASS"}
              style={{
                fontSize: "11px",
                fontWeight: "bold",
                borderRadius: "5px",
              }}
              className="btn btn-warning p-2 text-dark"
              onClick={() => {
                gatePassReport(row.id, "N");

                // setChallanInfoCheckBox("N");
                // setChallanNo(row.manualChallanNo);
                // sethandleShowFeedbackSlNo(true);
                changeButtonColor(row.id + "GATEPASS");
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Gate Pass"
            >
              GATE PASS
            </button>
            <button
              id={row.id + "CHALLAN"}
              style={{
                fontSize: "11px",
                fontWeight: "bold",
                borderRadius: "5px",
              }}
              className="btn btn-warning p-2 text-dark"
              onClick={() => {
                deliveryChallanReport(row.id, "N");
                // setChallanInfoCheckBox("N");
                // setChallanNo(row.manualChallanNo);
                // sethandleShowChallanSlNo(true);
                changeButtonColor(row.id + "CHALLAN");
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Challan"
            >
              CHALLAN
            </button>
            <button
              id={row.id + "MUSHAK"}
              style={{
                fontSize: "11px",
                fontWeight: "bold",
                borderRadius: "5px",
              }}
              className="btn btn-warning p-2 text-dark"
              onClick={() => {
                handleHO_PO_Insert_Update(parseInt(globalValue.userid));
                mushakReport(row, "N");
                // setChallanInfoCheckBox("N");
                // setChallanNo(row.manualChallanNo);
                // sethandleShowChallanSlNo(true);
                changeButtonColor(row.id + "MUSHAK");
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Challan"
            >
              MUSHAK
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "Action",
      center: true,
      width: "200px",
      maxWidth: "200px",
      sortable: true,
      wrap: true,
      grow: 3,
      selector: (row) => (
        <ul className="list-inline m-0 p-0">
          <li className="list-inline-item">
            <button
              hidden={row.isFinal == 1 ? true : false}
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)}
              //onClick={() => openInNewTab("/challan/challan-edit/" + row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true && (
              <button
                hidden={row.isFinal == 1 ? true : false}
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
    },
  ];

  // const columns = [
  //   {
  //     name: "CHALLAN NO",
  //     selector: "challanCode",
  //   },
  //   {
  //     name: "GatePass No",
  //     selector: "gatePassNo",
  //   },
  //   {
  //     name: "DATE",
  //     selector: "challanDate",
  //     // width: "110px",
  //     // wrap: true,
  //   },
  //   {
  //     name: "Last modify",
  //     selector: "lastUpdate",
  //     // width: "110px",
  //     // wrap: true,
  //   },
  //   {
  //     name: "BUYER",
  //     selector: "buyerName",
  //   },
  //   {
  //     name: "PCS QTY",
  //     selector: "deliveryPcsQty",
  //   },
  //   {
  //     name: "CTN QTY",
  //     selector: "deliveryCartonQty",
  //   },
  //   {
  //     name: "STATUS",
  //     selector: "isFinalStatus",
  //   },
  //   {
  //     name: "Action",
  //     center: true,
  //     width: "600px",
  //     maxWidth: "600px",
  //     sortable: true,
  //     wrap: true,
  //     grow: 5,
  //     selector: (row) => (
  //       <ul className="list-inline m-0 p-0">
  //         <li className="list-inline-item">
  //           <button
  //             id={row.id + "OTHERS"}
  //             style={{
  //               fontSize: "11px",
  //               fontWeight: "bold",
  //               borderRadius: "4px",
  //             }}
  //             className="btn btn-outline-primary btn-sm"
  //             onClick={() => {
  //               setChallanInfoCheckBox("N");
  //               setChallanNo(row.id);
  //               sethandleShowAllReport(true);
  //               changeButtonColor(row.id + "OTHERS");
  //             }}
  //             type="button"
  //           >
  //             OTHERS
  //           </button>
  //           <button
  //             id={row.id + "GATEPASS"}
  //             style={{
  //               fontSize: "11px",
  //               fontWeight: "bold",
  //               borderRadius: "4px",
  //             }}
  //             className="btn btn-outline-primary btn-sm"
  //             onClick={() => {
  //               gatePassReport(row.id, "N");
  //               changeButtonColor(row.id + "GATEPASS");
  //             }}
  //             type="button"
  //           >
  //             GATE PASS
  //           </button>
  //           <button
  //             id={row.id + "CHALLAN"}
  //             style={{
  //               fontSize: "11px",
  //               fontWeight: "bold",
  //               borderRadius: "4px",
  //             }}
  //             className="btn btn-outline-primary btn-sm"
  //             onClick={() => {
  //               deliveryChallanReport(row.id, "N");
  //               changeButtonColor(row.id + "CHALLAN");
  //             }}
  //             type="button"
  //           >
  //             CHALLAN
  //           </button>
  //           <button
  //             id={row.id + "MUSHAK"}
  //             style={{
  //               fontSize: "11px",
  //               fontWeight: "bold",
  //               borderRadius: "4px",
  //             }}
  //             className="btn btn-outline-primary btn-sm"
  //             onClick={() => {
  //               handleHO_PO_Insert_Update(parseInt(globalValue.userid));
  //               mushakReport(row, "N");
  //               changeButtonColor(row.id + "MUSHAK");
  //             }}
  //             type="button"
  //           >
  //             MUSHAK
  //           </button>
  //           <button
  //             hidden={row.isFinal == 1 ? true : false}
  //             className="btn btn-outline-success btn-sm"
  //             style={{ borderRadius: "3px" }}
  //             onClick={() => handleEdit(row.id)}
  //             type="button"
  //           >
  //             <i className="fa fa-edit"></i>
  //           </button>
  //           {isdeletePermit === true && (
  //             <button
  //               hidden={row.isFinal == 1 ? true : false}
  //               className="btn btn-outline-danger btn-sm"
  //               style={{ borderRadius: "3px" }}
  //               onClick={() => handleDelete(row)}
  //               type="button"
  //             >
  //               <i className="fa fa-trash"></i>
  //             </button>
  //           )}
  //         </li>
  //       </ul>
  //     ),
  //   },
  // ];

  const handelChangeChallanCheckBox = (e) => {
    if (e.target.checked == true) {
      setChallanInfoCheckBox("Y");
    } else {
      setChallanInfoCheckBox("N");
    }
  };

  const gatePassReport = (p_challanNo, p_sample) => {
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
    const challan = row.id;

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
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  const truckAccompanyChallanReport = () => {
    var IsAssort = 0;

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
  };

  const ShipmentStatusViberReport = () => {
    window.open("#/finishing/shipment-viber-report", "_blank").focus();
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
                    <label className="control-label">Challan Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="toDates"
                      id="toDates"
                      value={challanDate}
                      onChange={(e) => {
                        setChallanDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Challan NO:</label>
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
                          options={challanOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedChallanNo({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedChallanNo.value,
                            label: selectedChallanNo.label,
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

                            handleChangeBuyer(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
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
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadStyle(e);
                            }
                          }}
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadPo(e);
                            }
                          }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.lable,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <button
                  type="button"
                  className="btn btn-info ml-3"
                  onClick={() => {
                    setData([]);
                    getGridList(
                      selectedChallanNo.value ? selectedChallanNo.value : "0",
                      selectedBuyer.value ? selectedBuyer.value : "0",
                      selectedSeason.value ? selectedSeason.value : "0",
                      selectedStyle.value ? selectedStyle.value : "0",
                      selectedPo.label ? selectedPo.label : "0",
                      challanDate ? challanDate : "0"
                    );
                  }}
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={resetForm}
                >
                  <i className="fa fa-repeat"> </i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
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
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <DataTable
                  // style={{ overflow: "scroll" }}
                  // title="Pending Marker List"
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
                  // noHeader={true}
                  fixedHeader
                  fixedHeaderScrollHeight="50vh"
                  noHeader
                />
                <br />
              </Grid>
            </Grid>
          ) : (
            <LoaderBar />
          ))}
      </div>

      {/* Create Feedback*/}
      <React.Fragment>
        <Modal
          show={handleShowFeedbackSlNo}
          onHide={handleCloseFeedbackSlNo}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => {
              sethandleShowFeedbackSlNo(false);
            }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{
                  color: "white",
                  fontWeight: "5px",
                }}
                className="text-center p-0"
              >
                <u style={{ fontSize: "22px", textDecoration: "none" }}>
                  Gate Pass Challan Report
                </u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ paddingTop: "30px" }}>
            <div className="form-row">
              <div className="form-group col-md-10">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label
                      className="col-md-8 control-label"
                      style={{
                        color: "blue",
                        fontSize: "15px",
                      }}
                    >
                      Do you want without custom sample?
                    </label>
                    <div className="col-md-3">
                      <input
                        style={{ height: "20px", width: "20px" }}
                        type="checkbox"
                        id="isFinal"
                        checked={challanInfoCheckBox === "Y" ? "checked" : ""}
                        onChange={handelChangeChallanCheckBox}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              style={{ borderRadius: "5px" }}
              variant="primary"
              onClick={gatePassReport}
            >
              <h5 style={{ color: "white" }}>Show Report</h5>
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      {/* Create Feedback*/}
      <React.Fragment>
        <Modal
          show={handleShowChallanSlNo}
          onHide={handleCloseChallanSlNo}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => {
              sethandleShowChallanSlNo(false);
            }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{
                  color: "white",
                  fontWeight: "5px",
                }}
                className="text-center p-0"
              >
                <u style={{ fontSize: "22px", textDecoration: "none" }}>
                  Delivery Challan Report
                </u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ paddingTop: "30px" }}>
            <div className="form-row">
              <div className="form-group col-md-10">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label
                      className="col-md-8 control-label"
                      style={{
                        color: "blue",
                        fontSize: "15px",
                      }}
                    >
                      Do you want without custom sample?
                    </label>
                    <div className="col-md-3">
                      <input
                        style={{ height: "20px", width: "20px" }}
                        type="checkbox"
                        id="isFinal"
                        checked={challanInfoCheckBox === "Y" ? "checked" : ""}
                        onChange={handelChangeChallanCheckBox}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              style={{ borderRadius: "5px" }}
              variant="primary"
              onClick={deliveryChallanReport}
            >
              <h5 style={{ color: "white" }}>Show Report</h5>
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      {/* Create Feedback*/}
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
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => {
              sethandleShowAllReport(false);
            }}
            closeButton
          >
            <Modal.Title style={{ height: "28px" }}>
              <h1
                style={{
                  color: "white",
                  fontWeight: "5px",
                }}
                className="text-center p-0"
              >
                <u style={{ fontSize: "22px", textDecoration: "none" }}>
                  Challan All Report
                </u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body
            style={{
              paddingTop: "15px",
              backgroundColor: "#d1e1d7",
              margin: "5px",
            }}
          >
            <div className="form-row" style={{ padding: "10px" }}>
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
                            truckAccompanyChallanReport();
                          }}
                          type="button"
                          data-toggle="tooltip"
                          data-placement="top"
                          // title="OTHERS"
                        >
                          Truck Accompany Challan
                        </button>
                      </dt>
                      <br></br>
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
                            ShipmentChallanReport();
                          }}
                          type="button"
                          data-toggle="tooltip"
                          data-placement="top"
                          // title="OTHERS"
                        >
                          Shipment Details
                        </button>
                      </dt>
                      <br></br>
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
                            ShipmentStatusViberReport();
                          }}
                          type="button"
                          data-toggle="tooltip"
                          data-placement="top"
                          // title="OTHERS"
                        >
                          Shipment Status Viber
                        </button>
                      </dt>
                    </dl>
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

export default ChallanEntryList;
