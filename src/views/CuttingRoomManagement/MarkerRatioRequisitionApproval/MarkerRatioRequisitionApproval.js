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
// require("../Processbulletin/styles.css");

function MarkerRatioRequisitionApproval() {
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

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [isShow, setIsShow] = useState(false);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [pendingPaperList, setPendingPaperList] = useState({});
  const [approvePaperLayoutList, setApprovePaperLayoutList] = useState({});
  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [approveMenus, setApproveMenus] = useState({});
  // const [page, setPage] = useState(1);
  const [comments, setComments] = useState("");
  // const countPerPage = 15;
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const Reset = (e) => {
    e.preventDefault();
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedFloorId({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });

    if (filterApprovedList == true) {
      getApproveList();
    } else {
      getList();
    }
  };

  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    instance
      .post(`Laycutting/Get_cutting_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  // const handleChangeBuyer = (value) => {
  //   setSelectedStyle({ label: "", value: "" });
  //   setStyleOption(null);

  //   var buyer = value;
  //   instance
  //     .post(`Common/buyerwiseseason/${buyer}`)
  //     .then((res) => setSeason(res.data.res));
  // };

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

  // const loadStyleOptions = (val) => {
  //   return instance
  //     .post(`Common/getStyleBuyerSeason/${selectedBuyer.value}/${val}`)
  //     .then((res) => setStyleOption(res.data.res));
  // };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  const getGridList = async (byr, sgn, styl, reqno, floor) => {
    debugger;
    // setIsShow(false);
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    var param1 =
      byr == undefined
        ? selectedBuyer.value == "" || undefined
          ? 0
          : selectedBuyer.value
        : byr;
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

    var param6 =
      floor == undefined
        ? selectedFloorId.value == "" || undefined
          ? 0
          : selectedFloorId.value
        : floor;

    // e.preventDefault();

    if (filterApprovedList == true) {
      // var data = {
      //   skip: (page - 1) * countPerPage + 1,
      //   take: page * countPerPage,
      // };

      instance
        .post(
          "Laycutting/Marker_ratio_requisition_list_approval/?param1=" +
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
          param6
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
      // var data = {
      //   skip: (page - 1) * countPerPage + 1,
      //   take: page * countPerPage,
      // };

      instance
        .post(
          "Laycutting/Marker_ratio_requisition_list_approval/?param1=" +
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
          param6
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

  useEffect(() => {
    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  // // ---------------------------------------

  useEffect(() => {
    // getList(0,0,0,0)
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

  const getList = async () => {
    setIsShow(false);
    debugger;
    setFilterApprovedList(false);
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    // var  param1 =   selectedBuyer.value=="" || undefined?0:selectedBuyer.value;
    // var  param2 = selectedSeason.value=="" || undefined?0:selectedSeason.value;
    // var  param3 = selectedStyle.value =="" || undefined?0:selectedStyle.value;
    // var  param4 = selectedReq.value =="" || undefined?0:selectedStyle.value;

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;
    var param6 = 0;
    await instance
      .post(
        "Laycutting/Marker_ratio_requisition_list_approval/?param1=" +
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
        // data
      )
      .then((res) => {
        //   debugger;
        setIsShow(true);
        setPendingPaperList(res.data.res);
        // setValue(res.data.res);
        //  console.log(res.data.res);
      })
      .catch((err) => {
        setPendingPaperList({});
      });
  };

  const getApproveList = async () => {
    setIsShow(false);
    setFilterApprovedList(true);
    // var data1 = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };
    // var  param1 =   selectedBuyer.value=="" || undefined?0:selectedBuyer.value;
    // var  param2 = selectedSeason.value=="" || undefined?0:selectedSeason.value;
    // var  param3 = selectedStyle.value =="" || undefined?0:selectedStyle.value;
    // var  param4 = selectedReq.value =="" || undefined?0:selectedStyle.value;
    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 1;
    var param6 = 0;
    await instance
      .post(
        "Laycutting/Marker_ratio_requisition_list_approval/?param1=" +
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
        // data1
      )
      .then((res) => {
        debugger;
        setIsShow(true);
        setApprovePaperLayoutList(res.data.res);
        console.log(res.data.res);
      })
      .catch((err) => {
        setApprovePaperLayoutList({});
      });
  };

  const customStyles = {
    headCells: {
      style: {
        // fontSize: "10px",
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const handleEdit = (id) => {
    history.push({
      pathname:
        "/MarkerRatioRequisitionApproval/MarkerRatioRequisitionAppView/" + id,
    });
  };
  const handleViews = (row) => {
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/LinePaperLayout/LinePaperLayout.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "1";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  // ---------------------------------------

  const columns = [
    {
      name: "Action",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0 pull-left">
          <li className="list-inline-item pull-left">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-info"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >
              <i className="fa fa-eye"></i>
            </button>

            <button
              className="btn btn-success"
              // style={{ fontSize: '0.75rem' }}
              style={{ width: "150px", textAlign: "left", borderRadius: "4px" }}
              onClick={() => handleApprove(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Approve"
            // disabled={row.isApproved === 0 ? false : true}
            >
              Approve
            </button>
          </li>
        </ul>
      ),
      grow: 4,
    },
    { name: "ID", selector: "id", hide: 2000 },
    { name: "CUT. NO", selector: "cutno", sortable: true, wrap: true },
    {
      name: "Company",
      selector: "companyName",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    { name: "Floor", selector: "floorName", hide: 2000 },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true },
    {
      name: "Brand",
      selector: "brandname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
      grwo: 1,
    },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Operation",
      selector: "operation",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Po No",
      selector: "po",
      sortable: true,
      width: "100px",
      wrap: true,
      grow: 2,
    },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 3 },
    { name: "Width", selector: "width", hide: 2000 },
    {
      name: "Lay QTY",
      selector: "layqty",
      width: "100px",
      sortable: true,
      grow: 1,
    },
    {
      name: "Fabric Item",
      selector: "fabricItem",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Fabric Color",
      selector: "fabricColor",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    // {
    //   name: "Cutting No",
    //   selector: "cuttingNo",
    //   width: "100px",
    //   sortable: true,
    //   grow: 1,
    // },
    // {
    //   name: "Marker Status",
    //   selector: "markerStatusName",
    //   // width: "100px",
    //   wrap: true,
    //   sortable: true,
    //   grow: 1,
    // },
  ];
  //

  const columns2 = [
    {
      name: "Action",
      width: "40",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-info rounded-0"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >
              <i className="fa fa-eye"></i>
            </button>

            {/* <button
              className="btn btn-info rounded-0"
              onClick={() => handleViews(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              Report
            </button> */}
          </li>
        </ul>
      ),
      grow: 3,
    },
    { name: "ID", selector: "id", hide: 2000 },
    { name: "CUT. NO", selector: "cutno", sortable: true, wrap: true },
    { name: "Company", selector: "companyName", sortable: true, wrap: true },
    { name: "Floor", selector: "floorName", hide: 2000 },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true },
    {
      name: "Brand",
      selector: "brandname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Season", selector: "seasonName", sortable: true, wrap: true },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Operation",
      selector: "operation",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    { name: "Po No", selector: "po", sortable: true, wrap: true, grow: 3 },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 3 },
    { name: "Width", selector: "width", hide: 2000 },
    {
      name: "Lay QTY",
      selector: "layqty",
      width: "100px",
      sortable: true,
      grow: 1,
    },
    {
      name: "Fabric Item",
      selector: "fabricItem",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Fabric Color",
      selector: "fabricColor",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Cutting No",
      selector: "cuttingNo",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Marker Status",
      selector: "markerStatusName",
      // width: "100px",
      wrap: true,
      sortable: true,
      grow: 2,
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
    },
  ];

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
              <div className="col-8">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    debugger;
                    finaldata.comments = $("#comments").val();
                    instance
                      .post(
                        "Laycutting/Cut_Lay_Prod_Master_Approval",
                        finaldata
                      )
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

  // const handleView = (row) => {
  //   const Id = row.id;
  //   //debugger
  //   history.push({
  //     pathname: "/IE/LinePaperLayoutApproval/line-paper-layout-view/" + Id,

  //     state: { detail: row },
  //   });
  // };

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div
          className="row"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="col-md-12">

            <div className="form-row">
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
                            // handleChangeBuyer(e.value);
                            // getGridList(0, 0, 0, e.value);
                            // setSizeOption(null);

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
                            debugger;
                            // getGridList(0, 0, 0, 0, e.value);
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
                    <label className="control-label ">Buyer:</label>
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
                            // getGridList(e.value, 0, 0, selectedReq.value);
                            // setSizeOption(null);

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

                            handleChangeBrand(e.value);

                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });

                            // handleChangeBrand(e.value);

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });

                            // setSelectedOperation([]);
                            // setOperationValue(null);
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

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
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
                              //   selectedReq.value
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
                              //   selectedReq.value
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
              <div className="form-group col-md-6 pull-right">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{ borderRadius: "4px" }}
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
                    style={{ borderRadius: "4px" }}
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
          {/* <ul className="nav nav-tabs">
                        <li className="nav-item">
                            <a href="#home" className="nav-link active" data-toggle="tab">All List</a>
                        </li>
                        <li className="nav-item">
                            <a href="#profile" className="nav-link" data-toggle="tab" onClick={getApproveList}>Approved List</a>
                        </li>
                    </ul> */}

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
                onClick={() => {
                  getList();
                  setSelectedReq({ label: "", value: "" });
                  setSelectedBuyer({ label: "", value: "" });
                  setSelectedSeason({ label: "", value: "" });
                  setSelectedStyle({ label: "", value: "" });
                  setSelectedFloorId({ label: "", value: "" });
                }}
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
            overflowy="hidden"
            value={value}
            index={0}
            dir={theme.direction}
          >
            {/* <h5 className="mt-2 mb-2">Pending List</h5> */}
            {/* <h2 className="mt-2 mb-2">Pending List</h2> */}
            <Grid overflowy="hidden" container spacing={1}>
              <Grid item xs={12}>
                {isShow ? (
                  <DataTable
                    style={{ overflow: "hidden" }}
                    title="Requisition Pending List"
                    columns={columns}
                    data={pendingPaperList.items}
                    highlightOnHover
                    // pagination
                    // paginationServer
                    // paginationTotalRows={pendingPaperList.totalCount}
                    // paginationPerPage={countPerPage}
                    // // touchScrollEnabled={true}
                    // paginationComponentOptions={{
                    //   noRowsPerPage: true,
                    // }}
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
            {/* <h5 className="mt-2">Approved List</h5> */}
            <Grid container spacing={1}>
              <Grid item xs={12}>
                {isShow ? (
                  <DataTable
                    style={{ overflow: "hidden" }}
                    title="Requisition Approval List"
                    columns={columns2}
                    data={approvePaperLayoutList.items}
                    highlightOnHover
                    // pagination
                    // paginationServer
                    // paginationTotalRows={approvePaperLayoutList.totalCount}
                    // paginationPerPage={countPerPage}
                    // // touchScrollEnabled={true}
                    // paginationComponentOptions={{
                    //   noRowsPerPage: true,
                    // }}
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

          {/* </div>
          </div> */}
        </div>
      </div>
    </Fragment>
  );
}

export default MarkerRatioRequisitionApproval;
