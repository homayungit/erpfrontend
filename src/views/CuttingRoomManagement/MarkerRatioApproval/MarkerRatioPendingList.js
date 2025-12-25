import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import AsyncSelect from "react-select/async";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import $ from "jquery";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";

function MarkerRatioPendingList() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const classes = useStyles();
  const theme = useTheme();
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [value, setValue] = React.useState(0);

  const Reset = () => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSeason(null);
    setSelectedStyle({ label: "", value: "" });
    setStyleOption([]);
    setSelectedFloorId({ label: "", value: "" });
    //getList();
    loadRequisitionNo(0);

    if (filterApprovedList == true) {
      getApproveList();
    } else {
      getList();
    }
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const viewReport = (markerId) => {
    if (markerId) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Cutting/MarkerInfo/MarkerInfoPage.aspx?";

      src = src + "tkcnfrce=" + Token + "&markerId=" + markerId;
      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  const [pendingPaperList, setPendingPaperList] = useState({});
  const [approvePaperLayoutList, setApprovePaperLayoutList] = useState({});
  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [approveMenus, setApproveMenus] = useState({});
  const [page, setPage] = useState(1);
  const [comments, setComments] = useState("");
  const countPerPage = 15;

  const [reqOption, setReqOption] = useState(null);
  const [selectedReq, setSelectedReq] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState(null);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [isShow, setIsShow] = useState(false);
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    // const reloadCount = localStorage.getItem("ratio");
    // if (reloadCount < 1) {
    //   localStorage.setItem("ratio", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("ratio");
    // }
    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
  }, []);

  useEffect(() => {
    // getGridList();
    getGridList(
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value ? selectedSeason.value : 0,
      selectedStyle.value ? selectedStyle.value : 0,
      selectedReq.value ? selectedReq.value : 0,
      selectedFloorId.value ? selectedFloorId.value : 0
    );
  }, []);
  // }, [page]);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  // const loadRequisitionNo = () => {
  //   return instance
  //     .post("Common/get_requisition_no")
  //     .then((res) => setReqOption(res.data.res));
  // };

  const loadRequisitionNo = (value) => {
    //debugger;
    //var cutNo=value
    return instance
      .post(`Common/get_requisition_no/${encodeURIComponent(value)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    instance
      .post(`Laycutting/Get_cutting_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBrand = (brandId) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = selectedBuyer.value;
    instance
      .post(`Laycutting/GetCuttingBuyerWiseSeason/${encodeURIComponent(buyer)}/${encodeURIComponent(brandId)}`)
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Laycutting/getCuttingStyleBuyerSeason/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedBrand.value)}/${encodeURIComponent(val)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  // const handleChangeBuyer = (value) => {
  //   setSelectedStyle({ label: "", value: "" });
  //   setStyleOption(null);

  //   var buyer = value;
  //   instance
  //     .post(`Common/buyerwiseseason/${buyer}`)
  //     .then((res) => setSeason(res.data.res));
  // };

  // const loadStyleOptions = (val) => {
  //   return instance
  //     .post(`Common/getStyleBuyerSeason/${selectedBuyer.value}/${val}`)
  //     .then((res) => setStyleOption(res.data.res));
  // };

  const [data, setData] = useState({});

  const getList = async () => {
    setIsShow(false);

    setFilterApprovedList(false);
    debugger;
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;

    await instance
      .post(
        "Laycutting/Get_Marker_Approval_Pending_List/?param1=" +
        param1 +
        "&param2=" +
        param2 +
        "&param3=" +
        param3 +
        "&param4=" +
        param4 +
        "&param5=" +
        0 +
        "&param6=" +
        param5
        // data
      )
      .then((res) => {
        setIsShow(true);
        setPendingPaperList(res.data.res);
      })
      .catch((err) => {
        setPendingPaperList({});
      });
  };

  const getApproveList = async () => {
    setIsShow(false);
    debugger;
    setFilterApprovedList(true);
    // var data1 = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;

    await instance
      .post(
        "Laycutting/Get_Marker_Approval_List/?param1=" +
        param1 +
        "&param2=" +
        param2 +
        "&param3=" +
        param3 +
        "&param4=" +
        param4 +
        "&param5=" +
        1 +
        "&param6=" +
        param5
        // data1
      )
      .then((res) => {
        setIsShow(true);
        setApprovePaperLayoutList(res.data.res);
      })
      .catch((err) => {
        setApprovePaperLayoutList({});
      });
  };

  const getGridList = async (byrr, sgn, styl, reqno, floor) => {
    // setIsShow(false);
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };
    debugger;
    var param1 =
      byrr == undefined
        ? selectedBuyer.value == "" || undefined
          ? 0
          : selectedBuyer.value
        : byrr;
    var param2 =
      sgn == undefined
        ? selectedSeason.value == "" || undefined
          ? 0
          : selectedSeason.value
        : sgn;
    var param3 =
      styl == undefined
        ? selectedStyle.value == "" || undefined
          ? 0
          : selectedStyle.value
        : styl;
    var param4 =
      reqno == undefined
        ? selectedReq.value == "" || undefined
          ? 0
          : selectedStyle.value
        : reqno;

    var param5 =
      floor == undefined
        ? selectedFloorId.value == "" || undefined
          ? 0
          : selectedFloorId.value
        : floor;

    if (filterApprovedList == true) {
      instance
        .post(
          "Laycutting/Get_Marker_Approval_List/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          1 +
          "&param6=" +
          param5
          // data
        )
        .then((res) => {
          setApprovePaperLayoutList(res.data.res);
          setIsShow(true);
        })
        .catch((err) => {
          setApprovePaperLayoutList({});
        });
    } else {
      instance
        .post(
          "Laycutting/Get_Marker_Approval_Pending_List/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          0 +
          "&param6=" +
          param5
          // data
        )
        .then((res) => {
          setPendingPaperList(res.data.res);
          setIsShow(true);
        })
        .catch((err) => {
          setPendingPaperList({});
        });
    }
  };

  const customStyles = {
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const handleView = (row) => {
    const id = row.id;
    history.push({
      pathname: "/MarkerRatioApproval/MarkerRatioView/" + id,
    });
  };

  const columns = [
    {
      name: "Action",
      center: true,
      width: "140px",
      selector: (row) => (
        <ul className="list-inline mt-1 mb-1 ml-0 mr-0 p-0">
          <li className="list-inline-item m-0 p-0">
            <button
              className="btn btn-warning rounded-2 p-2"
              onClick={() => handleView(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >
              View
            </button>
            <button
              className="btn btn-success rounded-2 p-2"
              onClick={() => handleApprove(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Approve"
            >
              Approve
            </button>

          </li>
        </ul>
      ),
    },
    { name: "ID", selector: "id", hide: 2000 },
    { name: "prodMstIsApproved", selector: "prodMstIsApproved", hide: 2000 },
    { name: "markerId", selector: "markerId", width: "100px", hide: 2000 },
    { name: "markerIsApproved", selector: "markerIsApproved", hide: 2000 },
    { name: "comments", selector: "comments", width: "100px", hide: 2000 },
    {
      name: "CUT. NO",
      selector: "cutNo",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Buyer",
      selector: "buyer",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Brand",
      selector: "brandname",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Season",
      selector: "seasonName",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Style",
      selector: "styleName",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    { name: "Table No", selector: "tableNo", hide: 2000 },
    { name: "Company", selector: "companyName", hide: 2000 },
    {
      name: "Floor",
      selector: "floorName", //,  hide: 2000
    },
    { name: "Po", selector: "po", hide: 2000 },
    { name: "Color", selector: "color", hide: 2000 },
    { name: "prodMstLength", selector: "prodMstLength", hide: 2000 },
    { name: "width", selector: "width", hide: 2000 },
    { name: "year", selector: "year", hide: 2000 },
    { name: "Lay Qty", selector: "layQty", hide: 2000 },
    {
      name: "Fabric Item",
      selector: "fabricItem",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Fabric Color",
      selector: "fabricColor",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Cutting No",
      selector: "cuttingNo",
      wrap: true,
      width: "80px",
      grow: 3,
    },
    { name: "Marker No", selector: "markerNo", hide: 2000 },
    {
      name: "Marker Name",
      selector: "markerName",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Marker Date",
      selector: "markerDate",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Efficiency",
      selector: "efficiency",
      width: "90px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Length",
      selector: "markerLength",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Shrinkage Warp",
      selector: "shrinkageWarp",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Shrinkage Weft",
      selector: "shrinkageWeft",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Marker Note", selector: "markerNote", hide: 2000 },
    {
      name: "Approved",
      selector: (row) =>
        parseInt(row.markerIsApproved) === 1 ? (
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
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 1,
    },
  ];

  const columns2 = [
    {
      name: "Action",
      width: "110px",
      center: true,
      selector: (row) => (
        <ul className="list-inline mt-1 mb-1 ml-0 mr-0 p-0">
          <li className="list-inline-item m-0 p-0">
            <button
              className="btn btn-warning rounded-2 p-2"
              onClick={() => handleView(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >View
            </button>
            <button
              className="btn btn-info rounded-2 p-2"
              onClick={() => viewReport(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            ><i className="fa fa-eye"></i>
            </button>
          </li>
        </ul>
      ),
    },
    { name: "ID", selector: "id", hide: 2000 },
    { name: "prodMstIsApproved", selector: "prodMstIsApproved", hide: 2000 },
    //{ name: "markerId", selector: "markerId", width: "100px",  hide: 2000 },
    { name: "markerIsApproved", selector: "markerIsApproved", hide: 2000 },
    { name: "comments", selector: "comments", width: "100px", hide: 2000 },
    {
      name: "CUT. NO",
      selector: "cutNo",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Buyer",
      selector: "buyer",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Brand",
      selector: "brandname",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Season",
      selector: "seasonName",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Style",
      selector: "styleName",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    { name: "Table No", selector: "tableNo", hide: 2000 },
    {
      name: "Company",
      selector: "companyName",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Floor",
      selector: "floorName", //,  hide: 2000
    },
    { name: "Po", selector: "po", hide: 2000 },
    { name: "Color", selector: "color", hide: 2000 },
    { name: "prodMstLength", selector: "prodMstLength", hide: 2000 },
    { name: "width", selector: "width", hide: 2000 },
    { name: "year", selector: "year", hide: 2000 },
    { name: "Lay Qty", selector: "layQty", hide: 2000 },
    {
      name: "Fabric Item",
      selector: "fabricItem",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Fabric Color",
      selector: "fabricColor",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Cutting No",
      selector: "cuttingNo",
      wrap: true,
      width: "80px",
      grow: 3,
    },
    { name: "Marker No", selector: "markerNo", hide: 2000 },
    {
      name: "Marker Name",
      selector: "markerName",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Marker Date",
      selector: "markerDate",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Efficiency",
      selector: "efficiency",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Length",
      selector: "markerLength",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Shrinkage Warp",
      selector: "shrinkageWarp",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Shrinkage Weft",
      selector: "shrinkageWeft",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Marker Note", selector: "markerNote", hide: 2000 },
    {
      name: "Approved",
      width: "80",
      center: true,
      selector: (row) =>
        parseInt(row.markerIsApproved) ? (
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
      grow: 3,
    },
  ];

  const handleApprove = (row) => {
    debugger;
    row.ischeck = row.id;
    //row.id=row.markerId;
    var finaldata = { ...row, ...globalValue };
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
                  name="comments"
                  placeholder="Enter Remarks"
                  rows="4"
                  cols="40"
                  id="comments"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-5"></div>
              <div className="col-8">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    finaldata.comments = $("#comments").val();
                    instance
                      .post("Laycutting/MarkerApproval", finaldata)
                      .then((res) => getList())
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

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div
          className="row"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="col-md-12 ">
            <div className="row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">CUT. NO:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={reqOption}
                          onChange={(e) => {
                            onChange(e.label);

                            // getGridList(
                            //   selectedBuyer.value,
                            //   selectedSeason.value,
                            //   selectedStyle.value,
                            //   e.value,
                            //   selectedFloorId.value
                            // );
                            setSelectedReq({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          onInputChange={(e, value) => {
                            debugger;
                            if (e !== "") {
                              loadRequisitionNo(e);
                            }
                          }}
                          value={{
                            value: selectedReq.value,
                            label: selectedReq.label,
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
                    <label className="control-label">Floor:</label>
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
                          options={floorItemOption}
                          onChange={(e) => {
                            onChange(e.label);
                            // handleChangeBuyer(e.value);
                            // getGridList(
                            //   selectedBuyer.value,
                            //   selectedSeason.value,
                            //   selectedStyle.value,
                            //   selectedReq.value,
                            //   e.value
                            // );
                            // setSizeOption(null);

                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                            //setBuyerOption();
                            //setSelectedBuyer({ label: "", value: "" });
                            //setSeason([]);
                            //setSelectedSeason({ label: "", value: "" });
                            //setStyleOption([]);
                            //setSelectedStyle({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedFloorId.value,
                            label: selectedFloorId.label,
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
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            // handleChangeBuyer(e.value);
                            // getGridList(
                            //   e.value,
                            //   0,
                            //   0,
                            //   selectedReq.value,
                            //   selectedFloorId.value
                            // );

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            loadBrand(e.value);
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Brand:</label>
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
                          options={brandOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });

                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });

                            handleChangeBrand(e.value);

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season:</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              // getGridList(
                              //   selectedBuyer.value,
                              //   e.value,
                              //   0,
                              //   selectedReq.value,
                              //   selectedFloorId.value
                              // );
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyleOptions(e.value);
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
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
                  <div className="col-lg-7">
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
                              // getGridList(
                              //   selectedBuyer.value,
                              //   selectedSeason.value,
                              //   val.value,
                              //   selectedReq.value,
                              //   selectedFloorId.value
                              // ),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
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

              <div className="col-md-6">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      getGridList(
                        selectedBuyer.value ? selectedBuyer.value : 0,
                        selectedSeason.value ? selectedSeason.value : 0,
                        selectedStyle.value ? selectedStyle.value : 0,
                        selectedReq.value ? selectedReq.value : 0,
                        selectedFloorId.value ? selectedFloorId.value : 0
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
                    onClick={Reset}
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
        <br />

        <div className={classes.root}>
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
                label="Pending List"
                {...a11yProps(0)}
                onClick={
                  // getGridList
                  () => {
                    getList();
                    setSelectedReq({ label: "", value: "" });
                    setSelectedBuyer({ label: "", value: "" });
                    setSelectedSeason({ label: "", value: "" });
                    setSelectedStyle({ label: "", value: "" });
                    setSelectedFloorId({ label: "", value: "" });
                  }
                }
              />
              <Tab
                label="Approved List"
                {...a11yProps(1)}
                onClick={() => {
                  getApproveList();
                  setSelectedReq({ label: "", value: "" });
                  setSelectedBuyer({ label: "", value: "" });
                  setSelectedSeason({ label: "", value: "" });
                  setSelectedStyle({ label: "", value: "" });
                  setSelectedFloorId({ label: "", value: "" });
                }}
              />
            </Tabs>
          </AppBar>

          <TabPanel
            overflowY="hidden"
            value={value}
            index={0}
            dir={theme.direction}
          >
            <h5 className="mt-2 mb-2">Pending List</h5>
            <Grid overflowY="hidden" container spacing={1}>
              <Grid item xs={12}>
                {isShow ? (
                  <DataTable
                    style={{ overflow: "auto" }}
                    title="All List"
                    columns={columns}
                    data={pendingPaperList.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={pendingPaperList.totalCount}
                    paginationPerPage={countPerPage}
                    // touchScrollEnabled={true}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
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
                {isShow ? (
                  <DataTable
                    style={{ overflow: "auto" }}
                    title="Approved List"
                    columns={columns2}
                    data={approvePaperLayoutList.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={approvePaperLayoutList.totalCount}
                    paginationPerPage={countPerPage}
                    // touchScrollEnabled={true}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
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
        </div>
      </div>
    </Fragment>
  );
}

export default MarkerRatioPendingList;
