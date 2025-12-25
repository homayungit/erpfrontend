import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import { Controller, useForm } from "react-hook-form";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import Select from "react-select";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import { Button, Modal } from "react-bootstrap";

function SendToWashList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/ppc/wash/send-to-wash");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const [pageApp, setPageApp] = useState(1);
  const countPerPageApp = 15;
  const [tableData, setTableData] = useState([]);
  const [mli, setMli] = useState(null);
  const [show, setShow] = useState(false);
  const [value, setValue] = React.useState(0);
  const [data, setData] = useState({});
  const [data2, setData2] = useState({});
  const [requisitionNo, setRequisitionNo] = useState("");
  const [param1, setparam1] = useState(2);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: 0 });
  const [reqDate, setReqDate] = useState("");
  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [handleShowAllReport, sethandleShowAllReport] = useState(false);
  const handleCloseAllReport = () => setShowAllReport(false);
  const [showAllReport, setShowAllReport] = useState(false);
  const [challanNo, setChallanNo] = useState(0);

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const theme = useTheme();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  useEffect(() => {
    loadReqOptions();
    GetUserDeletepermission();
    loadBuyerOptions();
    setTimeout(function () {
      $("#full-width-tab-0").trigger("click");
    }, 100);
  }, []);

  // useEffect(() => {
  //   getApproveList();

  //   loadBuyerOptions();
  //   // loadReqOptions();
  // }, [pageApp]);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const resetForm = (e) => {
    setReqDate("");
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });

    if (filterApprovedList == true) {
      setPageApp(1);
      getApproveList();
    } else {
      // setPage(1)
      getGridList();
    }
  };

  useEffect(() => {
    getGridList();
  }, [page, pageApp]);

  useEffect(() => {
    getApproveList();
  }, [pageApp]);

  const handleClose = () => setShow(false);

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
                    debugger;
                    var comments = $("#comments").val();
                    instance
                      .post(
                        `SendToWash/approve_wash_send/${
                          encodeURIComponent(1)}/${
                            encodeURIComponent(globalValue.userid)}/${
                              encodeURIComponent(comments)}/${
                                encodeURIComponent(row.id)}`,
                        finaldata
                      )
                      .then((res) => getGridList())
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

  const loadReqOptions = (date) => {
    debugger;
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`SendToWash/get_gatepass_no/${
        encodeURIComponent(d)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption(null);
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (style) => {
    debugger;
    var req = selectedReq.value == undefined ? "0" : selectedReq.value;
    instance
      .post(
        `CuttingRoomMagt/get_polist_for_cutting_req/${
          encodeURIComponent(req)}/${
            encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(selectedSeason.value)}/${
                encodeURIComponent(style)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const handleReqReport = (status) => {
    if (challanNo > 0) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Wash/WashSend/SendToWash.aspx?";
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

  const gatePassReport = (status) => {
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

  const Search = (e) => {
    debugger;
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var data1 = {
      skip: (pageApp - 1) * countPerPageApp + 1,
      take: pageApp * countPerPageApp,
    };
    // var param1 =
    //     selectedBuyer.label === undefined ||
    //     selectedBuyer.label === "" ||
    //     selectedBuyer.label === null
    //       ? 0
    //       : selectedBuyer.label;
    var param1 = selectedReq.value ? selectedReq.value : 0;
    var param2 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param3 = selectedSeason.value ? selectedSeason.value : 0;
    var param4 = selectedStyle.value ? selectedStyle.value : 0;
    var param5 = reqDate == undefined || reqDate == "" ? 0 : reqDate;

    if (filterApprovedList == true) {
      instance
        .post(
          "SendToWash/Wsh_sendToWash_Grid/?param1=" +
            param1 +
            "&param2=" +
            param2 +
            "&param3=" +
            param3 +
            "&param4=" +
            param4 +
            "&param5=" +
            param5,
          JSON.stringify(data1)
        )
        .then((res) => {
          setData2((f) => res.data.res);
          debugger;
        })
        .catch((err) => {
          setData2({});
        });
    } else {
      instance
        .post(
          "SendToWash/Wsh_sendToWash_Grid/?param1=" +
            param1 +
            "&param2=" +
            param2 +
            "&param3=" +
            param3 +
            "&param4=" +
            param4 +
            "&param5=" +
            param5,
          JSON.stringify(data)
        )
        .then((res) => {
          setData((f) => res.data.res);
          debugger;
        })
        .catch((err) => {
          setData({});
        });
    }
  };
  const getGridList = async () => {
    setFilterApprovedList(false);
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    // var param1 = reqId == undefined ? 0 : reqId;
    // var param2 = byr == undefined ? 0 : byr;
    // var param3 = sgn == undefined ? 0 : sgn;
    // var param4 = styl == undefined ? 0 : styl;
    // var param5 = po == undefined ? 0 : po;
    // var param6 = reqDate == undefined || reqDate == '' ? 0 : reqDate;

    var param1 = selectedReq.value ? selectedReq.value : 0;
    var param2 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param3 = selectedSeason.value ? selectedSeason.value : 0;
    var param4 = selectedStyle.value ? selectedStyle.value : 0;
    var param5 = reqDate == undefined || reqDate == "" ? 0 : reqDate;
    // console.log(data)
    debugger;
    await instance
      .post(
        "SendToWash/Wsh_sendToWash_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5,
        data
      )
      .then((res) => {
        setData((f) => res.data.res);
        debugger;
      })
      .catch((err) => {
        setData({});
      });
  };

  const getApproveList = async () => {
    setFilterApprovedList(true);
    var data1 = {
      skip: (pageApp - 1) * countPerPageApp + 1,
      take: pageApp * countPerPageApp,
    };
    debugger;
    // instance
    //     .post(`CuttingRoomMagt/MasterGrid/?param1=${1}`, data1)
    //     .then((res) => {
    //         setData2(res.data.res);
    //     })
    //     .catch((err) => {
    //         setData2({});
    //     });
    var param1 = selectedReq.value ? selectedReq.value : 0;
    var param2 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param3 = selectedSeason.value ? selectedSeason.value : 0;
    var param4 = selectedStyle.value ? selectedStyle.value : 0;
    var param5 = selectedPo.value ? selectedPo.value : 0;
    var param6 = reqDate == undefined || reqDate == "" ? 0 : reqDate;
    // console.log(data)
    debugger;
    await instance
      .post(
        "CuttingRoomMagt/MasterGridApproved/?param1=" +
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
        data1
      )
      .then((res) => {
        setData2((f) => res.data.res);
        debugger;
      })
      .catch((err) => {
        setData2({});
      });
  };

  const customStyles = {
    headCells: {
      style: {
        // fontSize: "10px",
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
  };

  const columns = [
    {
      name: "Action",
      left: true,
      // center: true,
      width: "200px",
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
                debugger;
                // setChallanInfoCheckBox("N");
                setChallanNo(row.id);
                sethandleShowAllReport(true);
                // changeButtonColor(row.id + "OTHERS");
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="OTHERS"
            >
              Report
            </button>

            {/* <button
              
              className="btn btn-info rounded-0 btn-m"
              onClick={() => handleReqReport(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >Challan
           
            </button> */}

            {/* <button
              
              className="btn btn-info rounded-0 btn-m"
              onClick={() => handleReqReport(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >Gate Pass
             
            </button> */}

            <button
              className="btn btn-success p-2  rounded"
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
                className="btn btn-danger  p-2 rounded"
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
      wrap: false,
    },
    {
      name: "Approved",
      selector: (row) =>
        row.isapproved === 1 ? (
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
            onClick={() => handleApprove(row)}
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
      width: "100px",
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    { name: "ID", selector: "id", hide: 2000 },

    {
      name: "Gate Pass No",
      selector: "gatepassno",
      sortable: true,
      width: "150px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Challan No",
      selector: "challanno",
      sortable: true,
      center: true,
      width: "150px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      width: "120px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Season",
      selector: "season",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Style",
      selector: "style",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Wash Factory",
      selector: "washFactory",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Contact Person",
      selector: "contactPerson",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Contact No",
      selector: "contactNo",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Sent Qty",
      selector: "totalSentQty",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    // { name: "Cut QTY", selector: "cutqty", sortable: true, width: '70px' },
    // { name: "Total Cut", selector: "totalcut", sortable: true, width: '70px' },
    // { name: "Balance", selector: "balance", sortable: true, width: '70px' },
    // {
    //   name: "Wash Rate",
    //   selector: "washrate",
    //   sortable: true,
    //   width: "100px",
    //   headerStyle: (selector, id) => {
    //     return { textAlign: "center" };
    //   },
    // },
    {
      name: "Wash Type",
      selector: "washtype",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Sent By",
      selector: "sendBy",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
  ];
  const columns2 = [
    { name: "ID", selector: "id", hide: 2000 },
    {
      name: "Req. Date",
      selector: "reqDate",
      sortable: true,
      width: "160px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Requisition No",
      selector: "requisitionno",
      sortable: true,
      width: "250px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Floor",
      selector: "floor",
      sortable: true,
      center: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      width: "120px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Season",
      selector: "season",
      sortable: true,
      width: "160px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Style",
      selector: "style",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Buydate",
      selector: "buyDate",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Po",
      selector: "po",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Color",
      selector: "color",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Order QTY",
      selector: "orderqty",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    // { name: "Cut QTY", selector: "cutqty", sortable: true, width: '70px' },
    // { name: "Total Cut", selector: "totalcut", sortable: true, width: '70px' },
    // { name: "Balance", selector: "balance", sortable: true, width: '70px' },
    {
      name: "Req. qty(yds)",
      selector: "cutqty",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Issue qty(yds)",
      selector: "issueQty",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Balance (yds)",
      selector: "balance",
      sortable: true,
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Action",
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
      selector: (row) => (
        <button
          style={{ width: "50px" }}
          className="btn btn-info  rounded-0"
          onClick={() => handleReqReport(row.id)}
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="View"
        >
          <i className="fa fa-eye"></i>
        </button>
      ),
    },
  ];

  const handleDelete = (row) => {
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
                    "SendToWash/deleteMasterAndDetails",
                    JSON.stringify({ ...row, ...globalValue })
                  )
                  .then((res) => {
                    if (res) {
                      debugger;
                      toast.success("SuccessFully Deleted");
                      getGridList();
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

  const handleEdit = (row) => {
    debugger;
    history.push({
      pathname: "/ppc/wash/send-to-wash-edit/" + row.id,
    });
  };

  return (
    <>
      <Fragment>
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
        <div className="GridDiv" id="GridDiv">
          <div className="card">
            <div>
              <div
                className="card-body"
                style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
              >
                <div className="form-row pt-2">
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label">Send Date:</label>
                      </div>
                      <div className="col-md-8">
                        <input
                          type="date"
                          style={inputStyle}
                          name="reqDate"
                          id="reqDreqDateate"
                          value={reqDate}
                          onChange={(e) => {
                            setReqDate(e.target.value);
                            getGridList();
                            setSelectedReq({ label: "", value: 0 });
                            setSelectedBuyer({ label: "", value: 0 });
                            setSelectedSeason({ label: "", value: 0 });
                            setSelectedStyle({ label: "", value: 0 });
                            setSelectedPo({ label: "", value: 0 });
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label">Gate Pass No:</label>
                      </div>
                      <div className="col-md-8">
                        <Controller
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={reqOption}
                              onChange={(e) => {
                                setSelectedReq({
                                  label: e.label,
                                  value: e.value,
                                });
                                // getGridList();
                                setSelectedBuyer({ label: "", value: 0 });
                                setSelectedSeason({ label: "", value: 0 });
                                setSelectedStyle({ label: "", value: 0 });
                                setSelectedPo({ label: "", value: 0 });
                              }}
                              value={{
                                value: selectedReq.value,
                                label: selectedReq.label,
                              }}
                            />
                          )}
                          name="buyerid"
                          control={control}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label">Buyer:</label>
                      </div>
                      <div className="col-md-8">
                        <Controller
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={buyerOption}
                              onChange={(e) => {
                                handleChangeBuyer(e.value);
                                setSelectedBuyer({
                                  label: e.label,
                                  value: e.value,
                                });
                                //  getGridList();
                                setSelectedSeason({ label: "", value: 0 });
                                setSelectedStyle({ label: "", value: 0 });
                                setSelectedPo({ label: "", value: 0 });
                              }}
                              value={{
                                value: selectedBuyer.value,
                                label: selectedBuyer.label,
                              }}
                            />
                          )}
                          name="buyerid"
                          control={control}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4  control-label">
                          Season:
                        </label>
                        <div className="col-md-8">
                          <Controller
                            control={control}
                            name="seasonid"
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={seasonOption}
                                onChange={(e) => {
                                  setSelectedSeason({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  handleChangeSeason(e.value);
                                  //  getGridList();
                                  setSelectedStyle({ label: "", value: 0 });
                                  setSelectedPo({ label: "", value: 0 });
                                }}
                                value={{
                                  value: selectedSeason.value,
                                  label: selectedSeason.label,
                                }}
                              />
                            )}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4  control-label">
                          Style :
                        </label>
                        <div className="col-md-8">
                          <Controller
                            control={control}
                            name="seasonid"
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={styleOption}
                                onChange={(e) => {
                                  setSelectedStyle({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  handleChangeStyle(e.value);
                                  //  getGridList();
                                  setSelectedPo({ label: "", value: 0 });
                                }}
                                value={{
                                  value: selectedStyle.value,
                                  label: selectedStyle.label,
                                }}
                              />
                            )}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-2">
                    <div className="pull-left">
                      <button
                        id="Search"
                        className="btn btn-info"
                        onClick={Search}
                      >
                        <i className="fa fa-search"> </i> Find
                      </button>
                    </div>
                    <div className="pull-left" style={{ marginRight: "1.5em" }}>
                      <button className="btn btn-danger" onClick={resetForm}>
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <br />
          <AppBar position="static" color="default">
            <Tabs
              value={value}
              onChange={handleChange}
              indicatorColor="primary"
              textColor="primary"
              // variant="fullWidth"
              aria-label="full width tabs example"
            >
              <Tab label="All List" {...a11yProps(0)} onClick={getGridList} />
            </Tabs>
          </AppBar>
          <TabPanel
            overflowY="hidden"
            value={value}
            index={0}
            dir={theme.direction}
          >
            <h5 className="mt-2 mb-2">All List</h5>
            <Grid overflowY="hidden" container spacing={1}>
              <Grid item xs={12}>
                {data?.items ? (
                  <DataTable
                    style={{ overflow: "scroll" }}
                    //title="Process Bulletin List"
                    columns={columns}
                    data={data.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data.totalCount}
                    paginationPerPage={countPerPage}
                    touchScrollEnabled={true}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    striped
                    responsive
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                ) : (
                  <LoaderBar />
                )}
                <br />
              </Grid>
            </Grid>
          </TabPanel>
          <TabPanel value={value} index={1} dir={theme.direction}>
            <h5 className="mt-2">Approved List</h5>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                {data2?.items ? (
                  <DataTable
                    style={{ overflow: "scroll" }}
                    title="Process Bulletin List"
                    columns={columns2}
                    data={data2.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data2.totalCount}
                    paginationPerPage={countPerPage}
                    touchScrollEnabled={true}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    onChangePage={(pageApp) => setPageApp(pageApp)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                ) : (
                  <LoaderBar />
                )}
                <br />
              </Grid>
            </Grid>
          </TabPanel>
        </div>
      </Fragment>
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
                  All Report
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
                              handleReqReport("WithPo");
                            }}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            // title="OTHERS"
                          >
                            Challan Report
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
                              gatePassReport("WithPo");
                            }}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            // title="OTHERS"
                          >
                            Gate Pass Report
                          </button>
                        </dt>
                        <br></br>
                        <dt
                          style={{
                            fontSize: "11px",
                            backgroundColor: "white",
                          }}
                        >
                          {/* <button
                          style={{
                            fontSize: "11px",
                            fontWeight: "bold",
                            borderRadius: "5px",
                            width: "250px",
                          }}
                          className="btn btn-warning text-dark"
                          onClick={() => {
                            // ShipmentStatusViberReport();
                          }}
                          type="button"
                          data-toggle="tooltip"
                          data-placement="top"
                          // title="OTHERS"
                        >
                          Shipment Status Viber
                        </button> */}
                        </dt>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              <p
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
              </p>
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
                              handleReqReport("WithStyle");
                            }}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            // title="OTHERS"
                          >
                            Challan Report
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
                              gatePassReport("WithStyle");
                            }}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            // title="OTHERS"
                          >
                            Gate Pass Report
                          </button>
                        </dt>
                        <br></br>
                        <dt
                          style={{
                            fontSize: "11px",
                            backgroundColor: "white",
                          }}
                        >
                          {/* <button
                          style={{
                            fontSize: "11px",
                            fontWeight: "bold",
                            borderRadius: "5px",
                            width: "250px",
                          }}
                          className="btn btn-warning text-dark"
                          onClick={() => {
                            // ShipmentStatusViberReport();
                          }}
                          type="button"
                          data-toggle="tooltip"
                          data-placement="top"
                          // title="OTHERS"
                        >
                          Shipment Status Viber
                        </button> */}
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

export default SendToWashList;
