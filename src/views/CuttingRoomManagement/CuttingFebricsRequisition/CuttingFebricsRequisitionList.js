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
function CutFebReqList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/CuttingRoomManagement/CuttingFabricsRequisitionCreate");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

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
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    // if (filterApprovedList == true) {
    //   // setPageApp(1);
    //   getApproveList();
    // } else {
    //   // setPage(1);
    //   getGridList();
    // }

    setTimeout(function () {
      $("#full-width-tab-0").trigger("click");
    }, 20);
  };

  // useEffect(() => {
  //   getGridList();
  // }, []);
  // useEffect(() => {
  //   getGridList();
  // }, [page, pageApp]);

  // useEffect(() => {
  //   getApproveList();
  // }, []);
  // useEffect(() => {
  //   getApproveList();
  // }, [pageApp]);

  const handleClose = () => setShow(false);

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(
        `CuttingRoomMagt/get_reqNo_for_cutting/${encodeURIComponent(
          d
        )}/${encodeURIComponent(globalValue.userid)}`
      )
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
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (style) => {
    debugger;
    var req = selectedReq.value == undefined ? "0" : selectedReq.value;
    instance
      .post(
        `CuttingRoomMagt/get_polist_for_cutting_req/${encodeURIComponent(
          req
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          selectedSeason.value
        )}/${encodeURIComponent(style)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const handleReqReport = (row) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "StoreRoom/RequisitionAndIssu/RequisitionAndIssu.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&RequisitionId=" +
      row.id +
      "&Buyerid=" +
      "0" +
      "&Seasonid=" +
      "0";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const handleReqReportDetails = (row) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "StoreRoom/RequisitionAndIssuDetails/RequisitionAndIssuDetails.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&RequisitionId=" +
      row.id +
      "&Buyerid=" +
      "0" +
      "&Seasonid=" +
      "0";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const GetUserDeletepermission = async () => {
    // debugger;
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
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    // var data1 = {
    //   skip: (pageApp - 1) * countPerPageApp + 1,
    //   take: pageApp * countPerPageApp,
    // };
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
    var param5 = selectedPo.value ? selectedPo.value : 0;
    var param6 = reqDate == undefined || reqDate == "" ? 0 : reqDate;

    if (filterApprovedList == true) {
      instance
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
            param6
          //JSON.stringify(data1)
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
          "CuttingRoomMagt/MasterGrid/?param1=" +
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
            param6
          // JSON.stringify(data)
        )
        .then((res) => {
          debugger;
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
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };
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
    var param5 = selectedPo.value ? selectedPo.value : 0;
    var param6 = reqDate == undefined || reqDate == "" ? 0 : reqDate;
    // console.log(data)
    debugger;
    await instance
      .post(
        "CuttingRoomMagt/MasterGrid/?param1=" +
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
          param6
        //data
      )
      .then((res) => {
        debugger;
        setData((f) => res.data.res);
        debugger;
      })
      .catch((err) => {
        setData({});
      });
  };

  const getApproveList = async () => {
    setFilterApprovedList(true);
    // var data1 = {
    //   skip: (pageApp - 1) * countPerPageApp + 1,
    //   take: pageApp * countPerPageApp,
    // };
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
          param6
        //data1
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
      // left: true,
      center: true,
      width: "450px",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              // style={{height:"30px"}}
              className="btn btn-primary rounded-0"
              onClick={() => handleReqReportDetails(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i> Details
            </button>

            <button
              // style={{height:"30px"}}
              className="btn btn-info rounded-0"
              onClick={() => handleReqReport(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i> Summary
            </button>

            {row.isapproved === 0 ? (
              <button
                className="btn btn-success rounded-0"
                onClick={() => handleEdit(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
              >
                <i className="fa fa-edit"></i>
              </button>
            ) : (
              <button
                className="btn btn-success rounded-0"
                type="button"
                disabled="true"
              >
                <i className="fa fa-edit"></i>
              </button>
            )}

            {row.isapproved === 0 ? (
              <button
                className="btn btn-danger rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            ) : (
              <button
                className="btn btn-danger rounded-0"
                disabled="true"
                type="button"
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
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
      width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "ID",
      selector: "id",
      center: true,
      width: "150px",
      hide: 2000,
    },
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
  ];
  const columns2 = [
    {
      name: "Action",
      center: true,
      width: "300px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
      selector: (row) => (
        <>
          <button
            // style={{height:"30px"}}
            className="btn btn-primary rounded-0"
            onClick={() => handleReqReportDetails(row)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Report"
          >
            <i className="fa fa-eye"></i> Details
          </button>

          <button
            // style={{height:"30px"}}
            className="btn btn-info rounded-0"
            onClick={() => handleReqReport(row)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Report"
          >
            <i className="fa fa-eye"></i> Summary
          </button>
        </>
      ),
    },
    {
      name: "ID",
      selector: "id",
      center: true,
      width: "150px",
      hide: 2000,
    },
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
                    "CuttingRoomMagt/DeleteMaster",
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
    history.push({
      pathname:
        "/CuttingRoomManagement/CuttingFebricsRequisitionUpdate/" + row.id,
    });
  };

  return (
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
                      <label className="control-label">Requisition Date:</label>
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
                      <label className="control-label">Requisition No:</label>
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
                              // loadDataList(
                              //   e.value,
                              //   0,
                              //   0,
                              //   fromdate,
                              //   selectedReq.value
                              // );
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
                      <label className="col-md-4  control-label">Season:</label>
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
                                // loadDataList(
                                //   selectedBuyer.value,
                                //   e.value,
                                //   0,
                                //   fromdate,
                                //   selectedReq.value
                                // );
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
                      <label className="col-md-4  control-label">Style :</label>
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
                                // loadDataList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   e.value,
                                //   fromdate,
                                //   selectedReq.value
                                // );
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
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Po :</label>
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
                              options={poOption}
                              onChange={(e) => {
                                setSelectedPo({
                                  label: e.label,
                                  value: e.value,
                                });
                                //  getGridList();
                                // loadDataList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   e.value,
                                //   fromdate,
                                //   selectedReq.value
                                // );
                              }}
                              value={{
                                value: selectedPo.value,
                                label: selectedPo.label,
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
                  <div className="pull-left" style={{ marginRight: "1.5em" }}>
                    <button
                      id="Search"
                      className="btn btn-info"
                      // onClick={() => {
                      //   getGridList();
                      //   getApproveList();
                      // }}
                      onClick={Search}
                    >
                      <i className="fa fa-search"> </i> Find
                    </button>
                  </div>
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
              {/* <div className="form-row pt-2">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div> */}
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
            <Tab
              label="All List"
              {...a11yProps(0)}
              // onClick={getOnclickMultiFum}
              onClick={getGridList}
            />
            <Tab
              label="Approved List"
              {...a11yProps(1)}
              // onClick={getOnclickMultiFum2}
              onClick={getApproveList}
            />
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
                  // pagination
                  // paginationServer
                  // paginationTotalRows={data.totalCount}
                  // paginationPerPage={countPerPage}
                  touchScrollEnabled={true}
                  // paginationComponentOptions={{
                  //   noRowsPerPage: true,
                  // }}
                  striped
                  responsive
                  // onChangePage={(page) => setPage(page)}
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
                  // paginationPerPage={countPerPage}
                  touchScrollEnabled={true}
                  paginationComponentOptions={{
                    noRowsPerPage: true,
                  }}
                  // onChangePage={(pageApp) => setPageApp(pageApp)}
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
  );
}

export default CutFebReqList;
