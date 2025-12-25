import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import DataTable from "react-data-table-component";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import { Button, Modal } from "react-bootstrap";
import { useTheme } from "@material-ui/core/styles";
import { Tooltip } from "@material-ui/core";

function RequisitionViewList() {
  const [value, setValue] = useState(0);
  const theme = useTheme();
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const [activeStep, setActiveStep] = useState([]);
  const [isSmpReqCommentPermit, setIsSmpReqCommentPermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [isModalShow, setIsModalShow] = useState(false);
  const [sampleCommentList, setSampleCommentList] = useState([
    {
      label: "Cancel from merchandiser",
      value: 1,
    },
    {
      label: "Hold from merchandiser",
      value: 2,
    },
    {
      label: "Waiting for Approval (Discrepancy)",
      value: 3,
    },
    {
      label: "Issues Solved",
      value: 4,
    },
    {
      label: "Waiting for Shrinkage (wash)",
      value: 5,
    },
    {
      label: "Waiting for ref sample from merchant",
      value: 6,
    },
    {
      label: "Waiting for previous sample stage report",
      value: 7,
    },
    {
      label: "Waiting for shrinkage (Nonwash-Fabric not inhouse yet)",
      value: 8,
    },
  ]);
  const [selectedSampleComment, setSelectedSampleComment] = useState({
    label: "",
    value: 0,
  });
  const [sampleCommentId, setSampleCommentId] = useState(0);
  const [smpReqId, setSmpReqId] = useState(0);
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [pendingListData, setPendingListData] = useState();
  const [pendingListDataOld, setPendingListDataOld] = useState();
  const [fromdate, setFromDate] = useState(null);
  const [title, setTitle] = useState("");
  const [titleStyle, setTitleStyle] = useState("");
  const [titleArticle, setTitleArticle] = useState("");
  const [doneNotDoneList, setDoneNotDoneList] = useState([
    { label: "Done", value: 1 },
    { label: "Not Done", value: 2 },
  ]);
  const [selectedPatternDone, setSelectedPatternDone] = useState({
    label: "",
    value: 0,
  });
  const [selectedJobDone, setSelectedJobDone] = useState({
    label: "",
    value: 0,
  });

  const { register, control } = useForm({
    mode: "onTouched",
  });

  const handlePendingList = async () => {
    await instance
      .post("sample/get_ho_requisition_pending_list")
      .then((res) => {
        if (JSON.parse(res.data.res).length > 0) {
          setPendingListData(JSON.parse(res.data.res));
          setPendingListDataOld(JSON.parse(res.data.res));
        }
      })
      .catch((err) => {});
  };
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadBuyerOptions();
    GetUserSmpReqCommentpermission();
    loadReqOptions();
    getPolyDate();
    handlePendingList();
  }, []);

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(d)}`)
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
    setStyleOption([]);
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const getPolyDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    // setFromDate(today);
    // setCurrentDate(today);
  };

  const GetUserSmpReqCommentpermission = async () => {
    setIsSmpReqCommentPermit(null);
    //var url = window.location.href.split("#")[1];
    var url = "sampleReqCommentPermission";
    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_menu_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsSmpReqCommentPermit(false);
        } else {
          setIsSmpReqCommentPermit(true);
        }
      })
      .catch((err) => {
        setIsSmpReqCommentPermit(null);
      });
  };

  const handleEdit = (row) => {
    const win = window.open(
      "/#/sample/smp-requisition-view/" + row.id,
      "_blank"
    );
    win.focus();
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);
  const countPerPage = 15;

  useEffect(() => {
    loadDataList(value, page);
  }, [page]);
  const handleChange = (event, newValue) => {
    setValue(newValue);
    setCheckLengthForData(0);
    loadDataList(newValue, 1);
  };

  const loadDataList = async (tabno, pageno) => {
    var data = {
      skip: (pageno - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = fromdate ? fromdate : "0";
    var param2 = selectedReq.value ? selectedReq.value : "0";
    var param3 = selectedBuyer.value ? selectedBuyer.value : "0";
    var param4 = selectedSeason.value ? selectedSeason.value : "0";
    var param5 = selectedStyle.value ? selectedStyle.value : "0";
    var param6 = globalValue.userid;
    var param7 = tabno;
    var param8 = selectedJobDone.value ? selectedJobDone.value : "0";
    var param9 = selectedPatternDone.value ? selectedPatternDone.value : "0";

    await instance
      .post(
        "MaterialsRequisition/SampleAcceptPendingList/?param1=" +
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
          param9,
        data
      )
      .then((res) => {
        setData(res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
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

  const commentClisk = (row) => {
    setSelectedSampleComment({
      label: "",
      value: 0,
    });
    setSmpReqId(row.id);
    //getComment(row.id);
    setIsModalShow(true);
  };

  const handleCloseModal = () => {
    setSelectedSampleComment({
      label: "",
      value: 0,
    });
    setSmpReqId(0);
    setIsModalShow(false);
  };

  const SaveComment = async () => {
    const commentData = {
      requisitionid: smpReqId,
      taskid: -1,
      taskname: "Sample Req Comment",
      remarks: selectedSampleComment.label,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    };

    await instance
      .post("MaterialsRequisition/SmpCommentAddUpdate", commentData)
      .then((res) => {
        if (res.data.res === "Success") toast.success("Successfully Saved !");
        else toast.warning("Failed to Save !");
      })
      .catch((err) => {
        toast.error(err);
      });
    loadDataList(value, page);
    handleCloseModal();
  };

  const getComment = (reqId) => {
    var taskId = -1;
    instance
      .post(
        `MaterialsRequisition/get_Sample_Discrepancy_by_id/${encodeURIComponent(
          reqId
        )}/${encodeURIComponent(taskId)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res)?.[0];
        if (result) {
          setSampleCommentId(result.id);
          setSelectedSampleComment({
            label: result.comment,
            value: result.id,
          });
        }
      });
  };

  const ShowSampleBom = (pHoRequisitionid) => {
    var vStatus = "approved";

    const win = window.open(
      "#/sample/ho-sample-bom/" + pHoRequisitionid + "/" + vStatus,
      "_blank"
    );
    win.focus();
  };

  const columns = [
    {
      name: "Action",
      width: "320px",
      center: true,
      selector: (row) => (
        <div className="row ml-1 mr-1">
          <button
            className="btn btn-success  btn-sm"
            style={{
              borderRadius: "4px",
              fontSize: "10px",
            }}
            onClick={() => workFlowReport(row)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Work Flow Report"
          >
            <i className="fa fa-file"></i>
          </button>
          <button
            className="btn btn-info  btn-sm"
            style={{
              borderRadius: "4px",
              fontSize: "10px",
            }}
            onClick={() => handleEdit(row)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Report"
          >
            <i className="fa fa-eye"></i>
          </button>
          <button
            style={{
              borderRadius: "4px",
              fontSize: "10px",
            }}
            className="btn btn-info btn-sm"
            onClick={() => {
              ShowSampleBom(row.horequisitionid);
            }}
            type="button"
          >
            view bom
          </button>
          {isSmpReqCommentPermit && (
            <button
              style={{
                borderRadius: "4px",
                fontSize: "10px",
              }}
              className="btn btn-primary btn-sm"
              onClick={() => {
                commentClisk(row);
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Comment"
            >
              <i className="fa fa-comment"></i>
            </button>
          )}
        </div>
      ),
      grow: 5,
    },
    {
      name: "Job ?",
      width: "95px",
      grow: 1,
      selector: (rowData) => (
        <div
          style={{
            color: rowData.isjobdone !== 0 ? "green" : "red",
            fontSize: "12px",
            fontWeight: "Bold",
            backgroundColor: "rgb(234 228 237)",
            padding: "5px 5px 5px 5px",
            borderRadius: "4px",
            textOverflow: "initial",
          }}
        >
          {rowData.isjobdone !== 0 ? "Done" : "Not Done"}
        </div>
      ),
    },
    {
      name: "Pattern ?",
      width: "95px",
      grow: 1,
      selector: (rowData) => (
        <div
          style={{
            color: rowData.acceptedstatus == "Yes" ? "green" : "red",
            fontSize: "12px",
            fontWeight: "Bold",
            backgroundColor: "rgb(234 228 237)",
            padding: "5px 5px 5px 5px",
            borderRadius: "4px",
            textOverflow: "initial",
          }}
        >
          {rowData.acceptedstatus == "Yes" ? "Done" : "Not Done"}
        </div>
      ),
    },
    {
      name: "Req. No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Req. Date",
      selector: "reqdate",
      title: "Req. Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Merchand Date",
      selector: "merchandDate",
      title: "Merchand Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Pattern Release Date",
      selector: "patternReleaseDate",
      title: "Pattern Release Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Sewing Start Date",
      selector: "plandate",
      title: "Sewing Start Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "material ho date",
      selector: "materialHoDate",
      title: "material date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Buyer Delivery Date",
      selector: "buyerdate",
      title: "Buyer Delivery Date",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    // {
    //   name: "Company",
    //   selector: "company",
    //   sortable: true,
    //   wrap: true,
    //   grow: 2,
    // },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 4 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 4 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 4 },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Assumes SMV",
      selector: "assumedsmv",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Total Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Pattern Comment",
      selector: "smpReqCmnt",
      sortable: true,
      wrap: true,
      width: "350px",
    },
    // {
    //   name: "Sample Comment",
    //   selector: "smpReqCmnt",
    //   sortable: true,
    //   wrap: true,
    //   grow: 5,
    // },
  ];

  const onReqChange = async (e) => {
    e.preventDefault();
    setTitle(e.target.value);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (
          item.RequisitionNo.toString()
            .toLowerCase()
            .includes(e.target.value.toLowerCase())
        ) {
          return item;
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("req").focus();
    }, 0);
  };
  const onChangeStyleName = async (e) => {
    e.preventDefault();
    setTitleStyle(e.target.value);

    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.StyleName) {
          if (
            item.StyleName.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("rStyleeq").focus();
    }, 0);
  };

  const onChangeArticle = async (e) => {
    e.preventDefault();
    setTitleArticle(e.target.value);

    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.Article) {
          if (
            item.Article.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("Article").focus();
    }, 0);
  };

  const handleView = (row) => {
    const win = window.open(
      "/#/sample/smp-requisition-details-view/" +
        encodeURIComponent(row.ID) +
        "/" +
        encodeURIComponent(row.ColorName),
      // /sample/smp-requisition-details-view/:Id/:ColorName
      "_blank"
    );
    // win.focus();
  };

  const columnsPendingList = [
    {
      name: (
        <div>
          Req. No
          <input
            id="req"
            type="text"
            placeholder="Search..."
            value={title}
            onChange={(e) => onReqChange(e)}
            style={{ width: "80%", color: "Black" }}
            // autoFocus={true}
          />
        </div>
      ),

      selector: "RequisitionNo",
      title: "Requirement Sheet No.",
      // sortable: true,
      wrap: true,
      width: "300px", // 👈 Fixed width for action
    },
    {
      name: "CompanyName",
      selector: "CompanyName",
      title: "CompanyName",
      sortable: true,
      wrap: true,
      width: "110px", // 👈 Fixed width for action
    },

    {
      name: "BuyerName",
      selector: "BuyerName",
      title: "BuyerName",
      sortable: true,
      wrap: true,
      width: "160px", // 👈 Fixed width for action
    },
    {
      name: "Year",
      selector: "Year",
      title: "Year",
      sortable: true,
      wrap: true,
      width: "80px", // 👈 Fixed width for action
    },
    {
      name: "SeasonName",
      selector: "SeasonName",
      title: "SeasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "StyleName",
      name: (
        <div>
          Style Name
          <input
            id="rStyleeq"
            type="text"
            placeholder="Search..."
            value={titleStyle}
            onChange={(e) => onChangeStyleName(e)}
            style={{ width: "80%", color: "Black" }}
            //  autoFocus={true}
          />
        </div>
      ),
      selector: "StyleName",
      title: "StyleName",
      //   sortable: true,
      wrap: true,
    },
    {
      name: (
        <div>
          Article
          <input
            id="Article"
            type="text"
            placeholder="Search..."
            value={titleArticle}
            onChange={(e) => onChangeArticle(e)}
            style={{ width: "80%", color: "Black" }}
            // autoFocus={true}
          />
        </div>
      ),
      selector: "Article",
      title: "Article",
      // sortable: true,
      wrap: true,
    },
    {
      name: "ColorName",
      selector: "ColorName",
      title: "ColorName",
      wrap: true,
    },
    {
      name: "Action",
      width: "100px",
      grow: 5,
      center: true,
      selector: (row) => (
        <button
          className="btn btn-outline-info pr-2 pl-2 pt-1 pb-1"
          onClick={() => {
            handleView(row);
          }}
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="View"
        >
          View
        </button>
      ),
      grow: 3,
    },
  ];

  const workFlowReport = (row) => {
    const reqId = row.id,
      reqNo = row.requisitionno;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Sample/SampleWorkFlow/SampleWorkFlow.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&RequisitionId=" +
      reqId +
      "&RequisitionNo=" +
      reqNo;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const getWorkFlow = (reqId) => {
    setActiveStep([]);
    instance
      .post(`sample/get_sampleReqWorkFlowStep/${encodeURIComponent(reqId)}`)
      .then((res) => {
        var val = JSON.parse(res.data.res);
        if (val) {
          setActiveStep(val);
        }
      });
  };

  const resetForm = () => {
    window.location.reload();
  };

  ///////////////////      STEPPER     ///////////////////
  const steps = [
    "Planning",
    "Pattern TNA",
    "Marker TNA",
    "Review Meeting",
    "Discrepancy",
    "Pattern Make",
    "Pattern Check",
    "DXF",
    "Down Area",
    "Trim Card Received",
    "Marker Make",
    "Marker Print",
    "Verify Printed Marker",
    "Received Cutting",
    "Cutting Process",
    "Cutting Parts Check",
    "Line Input",
    "Inline QC Comments",
    "Production",
    "Final QC",
    "Delivery",
    "Buyer Comments",
  ];
  const textGray = "#4d5656",
    circleGray = "#d7dbdd",
    circleGreen = "#4E944F",
    textGreen = "#125C13",
    circleYellow = "#c9a900",
    textYellow = "#ba9c00"; //colors
  const ExpandedComponent = ({ activeStep }) => {
    return (
      <div className="card pl-5 pr-5 mb-4  col-md-12">
        <div className="row pl-5">
          {steps.map((val, index) => {
            var d = activeStep.find((val) => val.WorkFlowId === index + 1);
            return (
              <div className="row mt-2 mb-2 d-flex justify-content-center align-items-center">
                <div
                  className="ml-2 p-3  rounded-circle d-flex justify-content-center align-items-center"
                  style={{
                    width: "25px",
                    height: "25px",
                    fontWeight: "bold",
                    backgroundColor:
                      d?.Status === "Done"
                        ? circleGreen
                        : d?.Status === "Skip"
                        ? circleYellow
                        : circleGray,
                    color: "#424949",
                  }}
                >
                  {d?.Status ? (
                    <Tooltip
                      title={
                        <div style={{ fontSize: "14px" }}>
                          {d?.DoneBy + "  (" + d?.Time + ")"}
                        </div>
                      }
                    >
                      <i
                        className="fa fa-check"
                        style={{
                          color: "white",
                          cursor: "pointer",
                        }}
                      />
                    </Tooltip>
                  ) : (
                    index + 1
                  )}
                </div>
                <div
                  className="ml-1 mr-1"
                  style={{
                    color:
                      d?.Status === "Done"
                        ? textGreen
                        : d?.Status === "Skip"
                        ? textYellow
                        : textGray,
                    fontWeight: 500,
                  }}
                >
                  {val}
                </div>
                {index !== steps.length - 1 ? (
                  <div
                    style={{
                      width: "60px",
                      height: "2px",
                      backgroundColor:
                        d?.Status === "Done"
                          ? circleGreen
                          : d?.Status === "Skip"
                          ? circleYellow
                          : circleGray,
                    }}
                  />
                ) : (
                  ""
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <>
      <ToastLoad />
      <div style={{ marginTop: "-15px" }}>
        <DataTable
          title="SCO Sample Requisition Pending List"
          columns={columnsPendingList}
          data={pendingListData}
          fixedHeader
          fixedHeaderScrollHeight="150px"
          highlightOnHover
          style={{ marginTop: "-13px" }}
          customStyles={customStyles}
          paginationComponentOptions={{
            noRowsPerPage: true,
          }}
        />
        <div className="card p-0 mt-2 mb-2">
          <div
            className="card-body m-0 pt-2 p-0 pb-2"
            style={{ backgroundColor: "#b6e2b6" }}
          >
            <div className="form-row">
              <div className="form-row col-md-6">
                <div className="form-group col-md-3 p-0 m-0">
                  <div className="row form-group p-0 m-0">
                    <label className="col-md-4  control-label pl-2 pr-2">
                      Date :
                    </label>
                    <div className="col-md-8 p-0 m-0">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        value={fromdate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3 p-0 m-0">
                  <div className="row form-group p-0 m-0">
                    <label className="col-md-4  control-label pl-2 pr-2">
                      Req :
                    </label>
                    <div className="col-md-8 p-0 m-0">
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

                              setSelectedBuyer({ label: "", value: 0 });
                              setSelectedSeason({ label: "", value: 0 });
                              setSelectedStyle({ label: "", value: 0 });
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
                <div className="form-group col-md-3 p-0 m-0">
                  <div className="row form-group p-0 m-0">
                    <label className="col-md-4  control-label pl-2 pr-2">
                      Buyer :
                    </label>
                    <div className="col-md-8 p-0 m-0">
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
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3 p-0 m-0">
                  <div className="row form-group p-0 m-0">
                    <label className="col-md-4  control-label pl-2 pr-2">
                      Season :
                    </label>
                    <div className="col-md-8 p-0 m-0">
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
              <div className="form-row col-md-6">
                <div className="form-group col-md-3 p-0 m-0">
                  <div className="row form-group p-0 m-0">
                    <label className="col-md-4  control-label pl-2 pr-2">
                      Style :
                    </label>
                    <div className="col-md-8 p-0 m-0">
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
                <div className="form-group col-md-3 p-0 m-0">
                  <div className="row form-group p-0 m-0">
                    <label className="col-md-4  control-label pl-2 pr-2">
                      Job :
                    </label>
                    <div className="col-md-8 p-0 m-0">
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
                            options={doneNotDoneList}
                            onChange={(e) => {
                              setSelectedJobDone({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedJobDone.value,
                              label: selectedJobDone.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3 p-0 m-0">
                  <div className="row form-group p-0 m-0">
                    <label className="col-md-4  control-label pl-2 pr-2">
                      Pattern :
                    </label>
                    <div className="col-md-8 p-0 m-0">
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
                            options={doneNotDoneList}
                            onChange={(e) => {
                              setSelectedPatternDone({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedPatternDone.value,
                              label: selectedPatternDone.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3 p-0 m-0">
                  <div className="pull-right m-0 p-0">
                    <button
                      className="btn btn-info p-2 rounded"
                      onClick={() => {
                        loadDataList(value, 1);
                      }}
                    >
                      <i className="fa fa-search" />
                    </button>

                    <button
                      className="btn btn-danger p-2 rounded"
                      onClick={() => {
                        resetForm();
                      }}
                    >
                      <i className="fa fa-repeat" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="form-row p-0">
          <AppBar position="static" color="default">
            <Tabs
              value={value}
              onChange={handleChange}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
              aria-label="full width tabs example"
            >
              <Tab
                style={{
                  backgroundColor: "#ffe699",
                  fontWeight: "bolder",
                  fontSize: "16px",
                }}
                label="Pending"
                {...a11yProps(0)}
              />
              <Tab
                style={{
                  backgroundColor: "#ffbb99",
                  fontWeight: "bolder",
                  fontSize: "16px",
                }}
                label="Done"
                {...a11yProps(1)}
              />{" "}
            </Tabs>
          </AppBar>

          <TabPanel
            value={value}
            index={0}
            dir={theme.direction}
            overflowY="hidden"
            style={{ width: "100%" }}
          >
            {checkLengthForData > 0 ? (
              <DataTable
                title="Sample Requisition List"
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
                style={{ marginTop: "-13px" }}
                customStyles={customStyles}
                expandableRows
                onRowExpandToggled={(e, row) => {
                  getWorkFlow(row.id);
                  setSmpReqId(row.id);
                }}
                expandableRowsComponent={
                  <ExpandedComponent activeStep={activeStep} />
                }
                expandableRowExpanded={(row) => row.id === smpReqId}
                //noHeader={true}
              />
            ) : (
              <LoaderBar />
            )}
          </TabPanel>

          <TabPanel
            value={value}
            index={1}
            dir={theme.direction}
            style={{ width: "100%" }}
          >
            {checkLengthForData > 0 ? (
              <DataTable
                title="Sample Requisition List"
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
                style={{ marginTop: "-13px" }}
                customStyles={customStyles}
                expandableRows
                onRowExpandToggled={(e, row) => {
                  getWorkFlow(row.id);
                  setSmpReqId(row.id);
                }}
                expandableRowsComponent={
                  <ExpandedComponent activeStep={activeStep} />
                }
                expandableRowExpanded={(row) => row.id === smpReqId}
                //noHeader={true}
              />
            ) : (
              <LoaderBar />
            )}
          </TabPanel>
        </div>
      </div>

      {/* ------------Delivery Modal------------------------------------ */}
      <Modal
        size="lg"
        // dialogClassName="my-modal"
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp; <b>Comment</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ marginTop: "8px" }}>
          <div>
            <Grid container spacing={1}>
              <div className="col-lg-12 row">
                <div className="col-lg-2 text-right ml-0 pl-0">
                  Pattern Comment:
                </div>
                <div className="col-lg-10">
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
                        options={sampleCommentList}
                        onChange={(e) => {
                          setSelectedSampleComment({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSampleComment.value,
                          label: selectedSampleComment.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                  {/* <textarea
                    //readOnly
                    rows="4"
                    style={{
                      width: "100%",
                      borderRadius: "4px",
                      color: "black",
                    }}
                    value={sampleComment}
                    onChange={(e) => {
                      setSampleComment(e.target.value);
                    }}
                  ></textarea> */}
                </div>
              </div>
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseModal()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>{" "}
          <Button
            Button
            variant="success"
            onClick={() => SaveComment()}
            style={{ borderRadius: "4px" }}
          >
            Save
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------End Delivery Modal------------------------------------ */}
    </>
  );
}
export default RequisitionViewList;
