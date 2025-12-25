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
require("../Processbulletin/styles.css");

function PendingList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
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
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [value, setValue] = React.useState(0);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();

  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [styleValue, setStyleValue] = useState(null);

  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [companyOption, setCompanyOption] = useState();

  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [floorOption, setFloorOption] = useState();

  const [selectedLine, setSelectedLine] = useState({ label: "", value: "" });
  const [lineOption, setLineOption] = useState();
  const [pendingPaperList, setPendingPaperList] = useState({});
  const [approvePaperLayoutList, setApprovePaperLayoutList] = useState({});
  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [approveMenus, setApproveMenus] = useState({});

  const [comments, setComments] = useState("");

  const Reset = () => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedCompany({ label: "", value: "" });
    setFloorOption([]);
    setSelectedFloor({ label: "", value: "" });
    setSelectedLine({ label: "", value: "" });
    setStyleValue(null);
    getList();
    reset({ buyerId: "" });
    reset({ companyId: "" });
    reset({ floorId: "" });
    reset({ lineId: "" });
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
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

  const handleDelete = (row) => {
    debugger;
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
                debugger;
                instance
                  .post(
                    `MasterLineInfo/line_paper_layout_delete/${
                      encodeURIComponent(finaldata.id)}/${
                        encodeURIComponent(finaldata.userid)}`
                  )
                  .then((res) => {
                    var result = JSON.parse(res.data.res);
                    toast.success(`SuccessFully Deleted`);
                    // getList();
                    getGridList();
                  });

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

  useEffect(() => {
    GetUserDeletepermission();
    loadBuyerOptions();
    loadCompanyOptions();
    // loadFloorOptions();
    loadLineOptions();
  }, []);
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const handleChangeBuyer = (value) => {
    // console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    var id = value;
    instance
      .post(`PaperLayout/GetDropDownStyle/${
        encodeURIComponent(id)}`)
      .then((res) => setStyleValue(res.data.res));
  };

  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (companyId) => {
    setFloorOption([]);
    setSelectedFloor({ value: "", label: "" });

    return instance
      .post(`Common/getFloorByCompany/${
        encodeURIComponent(companyId)}`)
      .then((res) => {
        setFloorOption(res.data.res);
      });
  };

  // const loadFloorOptions = () => {
  //   return instance
  //     .post("Common/GetDropDownFloorName")
  //     .then((res) => setFloorOption(res.data.res));
  // };

  const loadLineOptions = () => {
    return instance
      .post("Common/GetDropDownLine")
      .then((res) => setLineOption(res.data.res));
  };
  // // ---------------------------------------

  useEffect(() => {
    // getList();
    getGridList();
  }, [page]);

  const getGridList = async () => {
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };
    // e.preventDefault();

    // if (filterApprovedList == true) {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // var param1 = 0;
    // var param2 = 0;
    // var param3 = 0;
    // var param4 = 0;
    // var param5 = 0;

    // console.log(data)
    //var parm = "GET_GRID_Approved";
    //   await instance
    //     .post(
    //       "MasterLineInfo/GridApprove_LineMaster/?param1=" +
    //         param1 +
    //         "&param2=" +
    //         param2 +
    //         "&param3=" +
    //         param3 +
    //         "&param4=" +
    //         param4 +
    //         "&param5=" +
    //         param5,
    //       data
    //     )
    //     .then((res) => {
    //       debugger;
    //       console.log("approve list", res.data.res);
    //       setApprovePaperLayoutList(res.data.res);
    //       console.log(res.data.res);
    //     })
    //     .catch((err) => {
    //       setApprovePaperLayoutList({});
    //     });
    // } else {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 =
      selectedBuyer?.label === undefined ||
      selectedBuyer?.label === "" ||
      selectedBuyer?.label === null
        ? 0
        : selectedBuyer?.label;
    var param2 =
      selectedStyle.label === undefined ||
      selectedStyle.label === "" ||
      selectedStyle.label === null
        ? 0
        : selectedStyle.label;

    var param3 =
      selectedCompany?.label === undefined ||
      selectedCompany?.label === "" ||
      selectedCompany?.label === null
        ? 0
        : selectedCompany?.label;

    var param4 =
      selectedFloor.label === undefined ||
      selectedFloor.label === "" ||
      selectedFloor.label === null
        ? 0
        : selectedFloor.label;

    var param5 =
      selectedLine.label === undefined ||
      selectedLine.label === "" ||
      selectedLine.label === null
        ? 0
        : selectedLine.label;

    await instance
      .post(
        "MasterLineInfo/LineMasterGeNotApprovedtGrid/?param1=" +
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
        debugger;
        setPendingPaperList(res.data.res);
        // setValue(res.data.res);
        //  console.log(res.data.res);
      })
      .catch((err) => {
        setPendingPaperList({});
      });
    // }
  };
  // debugger;
  const getList = async () => {
    setFilterApprovedList(false);
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;

    await instance
      .post(
        "MasterLineInfo/LineMasterGeNotApprovedtGrid/?param1=" +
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
        //   debugger;
        setPendingPaperList(res.data.res);
        // setValue(res.data.res);
        //  console.log(res.data.res);
      })
      .catch((err) => {
        setPendingPaperList({});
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
        // width: "500px",
      },
    },
  };

  const Search = (e) => {
    // setFilterApprovedList(false);
    var param1 =
      selectedBuyer?.label === undefined ||
      selectedBuyer?.label === "" ||
      selectedBuyer?.label === null
        ? 0
        : selectedBuyer?.label;
    var param2 =
      selectedStyle.label === undefined ||
      selectedStyle.label === "" ||
      selectedStyle.label === null
        ? 0
        : selectedStyle.label;

    var param3 =
      selectedCompany?.label === undefined ||
      selectedCompany?.label === "" ||
      selectedCompany?.label === null
        ? 0
        : selectedCompany?.label;

    var param4 =
      selectedFloor.label === undefined ||
      selectedFloor.label === "" ||
      selectedFloor.label === null
        ? 0
        : selectedFloor.label;

    var param5 =
      selectedLine.label === undefined ||
      selectedLine.label === "" ||
      selectedLine.label === null
        ? 0
        : selectedLine.label;
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // if (filterApprovedList == true) {
    //   instance
    //     .post(
    //       "MasterLineInfo/GridApprove_LineMaster/?param1=" +
    //         param1 +
    //         "&param2=" +
    //         param2 +
    //         "&param3=" +
    //         param3 +
    //         "&param4=" +
    //         param4 +
    //         "&param5=" +
    //         param5,
    //       data
    //     )
    //     .then((res) => {
    //       setApprovePaperLayoutList(res.data.res);
    //     })
    //     .catch((err) => {
    //       setApprovePaperLayoutList({});
    //     });
    // } else {
    instance
      .post(
        "MasterLineInfo/LineMasterGeNotApprovedtGrid/?param1=" +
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
        setPendingPaperList(res.data.res);
      })
      .catch((err) => {
        setPendingPaperList({});
      });
    // }
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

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
      name: "Buyer Name",
      selector: "buyername",
      sortable: true,
      wrap: true,
    },
    {
      name: "season Name",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Style Name",
      selector: "stylename",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Gmt.Type",
      selector: "itemname",
      sortable: true,
      wrap: true,
    },
    {
      name: "Operation",
      selector: "operation",
      sortable: true,
      wrap: true,
    },
    {
      name: "Size",
      selector: "size",
      sortable: true,
      wrap: true,
      grow: 1,
    },

    {
      name: "Total Work Station",
      selector: "totalworkstation",
      sortable: true,
      center: true,
      wrap: true,
    },
    ,
    {
      name: "Company",
      selector: "shortname",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Floor",
      selector: "floorname",
      sortable: true,
      wrap: true,
    },
    {
      name: "Line",
      selector: "linename",
      sortable: true,
      wrap: true,
    },
    {
      name: "F-SMV",
      selector: "smv",
      sortable: true,
      wrap: true,
    },
    {
      name: "Approved",
      wrap: true,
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
    {
      name: "Ready For Production",
      selector: "readyforproduction",
      sortable: true,
      center: true,
      wrap: true,
    },
    {
      name: "Start Date",
      selector: "stylestartdate",
      sortable: true,
      center: true,
      wrap: true,
    },
    {
      name: "Action",
      center: true,
      grow: 6,
      selector: (row) => (
        <ul className="list-inline m-0 pull-left">
          <li className="list-inline-item pull-left">
            <button
              className="btn btn-info rounded-0"
              onClick={() => handleViews(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>

            <button
              className="btn btn-success  rounded-0"
              // style={{ fontSize: '0.75rem' }}
              style={{ width: "100px", textAlign: "left" }}
              onClick={() => handleApprove(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Approve"
              // disabled={row.isApproved === 0 ? false : true}
            >
              Approve
            </button>

            {isdeletePermit === true && (
              <button
                className="btn btn-danger btn-sm rounded-0"
                // style={{ fontSize: '0.75rem' }}
                // style={{ width: "150px", textAlign: "left" }}
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
                // disabled={row.isApproved === 0 ? false : true}
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];
  //

  const handleApprove = (row) => {
    debugger;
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
              <div className="col-7">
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
                        "MasterLineInfo/IE_Line_Paper_Layout_Master_Approval",
                        finaldata
                      )
                      .then((res) =>
                        //getList()
                        getGridList()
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

  const handleView = (row) => {
    const Id = row.id;
    //debugger
    history.push({
      pathname: "/IE/LinePaperLayoutApproval/line-paper-layout-view/" + Id,

      state: { detail: row },
    });
  };

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-12 ">
            <div className="row">
              <div className="col-md-2 ml-0">
                <div className="row form-group">
                  <label className="col-md-5  control-label">Company :</label>
                  <div className="col-md-7 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            // handleChangeBuyer(e.value);

                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            loadFloor(e.label);
                          }}
                          value={{
                            value: value,
                            label: value,
                          }}
                          defaultValue={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
                          }}
                        />
                      )}
                      name="companyId"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-2">
                <div className="row form-group">
                  <label className="col-md-5  control-label">Floor :</label>
                  <div className="col-md-7 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={floorOption}
                          onChange={(e) => {
                            onChange(e.label);
                            // handleChangeBuyer(e.value);

                            setSelectedFloor({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            // value: value,
                            // label: value,
                            value: selectedFloor.value,
                            label: selectedFloor.label,
                          }}
                          defaultValue={{
                            value: selectedFloor.value,
                            label: selectedFloor.label,
                          }}
                        />
                      )}
                      name="floorId"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-2">
                <div className="row form-group">
                  <label className="col-md-5  control-label">Line :</label>
                  <div className="col-md-7 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={lineOption}
                          onChange={(e) => {
                            onChange(e.label);
                            // handleChangeBuyer(e.value);

                            setSelectedLine({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: value,
                            label: value,
                          }}
                          defaultValue={{
                            value: selectedLine.value,
                            label: selectedLine.label,
                          }}
                        />
                      )}
                      name="lineId"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-2">
                <div className="row form-group">
                  <label className="col-md-5  control-label">Buyer :</label>
                  <div className="col-md-7 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            handleChangeBuyer(e.value);
                            // reset({season=""});
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            //how to access label here?
                            value: value,
                            label: value,
                          }}
                          defaultValue={{
                            //how to access label here?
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

              <div className="col-md-2">
                <div className="row form-group">
                  <label className="col-md-5 control-label">Style:</label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleValue ? styleValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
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
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-2">
                {" "}
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={Search}
                  data-toggle="tooltip"
                  data-placement="Search"
                  title="Search"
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

          <h5 className="mt-2 mb-2">Pending List</h5>
          {/* <h2 className="mt-2 mb-2">Pending List</h2> */}
          <Grid overflowY="auto" container spacing={1} style={{ width: "80" }}>
            <Grid item xs={12}>
              {pendingPaperList.items ? (
                <DataTable
                  style={{ overflow: "auto" }}
                  title="Process Bulletin List"
                  columns={columns}
                  fixedHeader
                  fixedHeaderScrollHeight="600px"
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

          {/* </div>
          </div> */}
        </div>
      </div>
    </Fragment>
  );
}

export default PendingList;
