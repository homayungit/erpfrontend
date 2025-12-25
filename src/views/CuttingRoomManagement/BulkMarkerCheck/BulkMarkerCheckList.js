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

function BulkMarkerCheckList() {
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
    loadRequisitionNo(0);
    getGridList(true, value, 1);
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
    getGridList(false, newValue, 1);
  };

  const viewReport = (markerId) => {
    if (markerId) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Cutting/MarkerInfo/MarkerInfoPage.aspx?";

      src = src + "tkcnfrce=" + Token + "&markerId=" + markerId;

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

  const [data, setData] = useState({});
  const [page, setPage] = useState(1);
  const countPerPage = 20;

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
    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
  }, []);

  useEffect(() => {
    getGridList(true, value, 1);
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadRequisitionNo = (value) => {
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
      .post(
        `Laycutting/Get_cutting_Brand_By_Buyer/${encodeURIComponent(buyerId)}`
      )
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBrand = (brandId) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = selectedBuyer.value;
    instance
      .post(
        `Laycutting/GetCuttingBuyerWiseSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Laycutting/getCuttingStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedBrand.value)}/${encodeURIComponent(
          val
        )}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const getGridList = async (isReset, tabNo, pageNo) => {
    setIsShow(false);
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: pageNo * countPerPage,
    };
    var param1 = !isReset && selectedReq.value ? selectedReq.value : "0";
    var param2 =
      !isReset && selectedFloorId.value ? selectedFloorId.value : "0";
    var param3 = !isReset && selectedBuyer.value ? selectedBuyer.value : "0";
    var param4 = !isReset && selectedBrand.value ? selectedBrand.value : "0";
    var param5 = !isReset && selectedSeason.value ? selectedSeason.value : "0";
    var param6 = !isReset && selectedStyle.value ? selectedStyle.value : "0";
    var param7 = tabNo;

    await instance
      .post(
        "Laycutting/GetBuklMarkerCheckList/?param1=" +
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
          param7,
        data
      )
      .then((res) => {
        setData(res.data.res);
        setIsShow(true);
      })
      .catch((err) => {
        setData({});
      });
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

  const columns = [
    {
      name: "Action",
      center: true,
      width: "160px",
      selector: (row) => (
        <button
          className="btn btn-info rounded-0 m-0"
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="View"
          onClick={() => handleView(row)}
        >
          Marker Check
        </button>

        // <button
        //   className="btn btn-warning rounded-0"
        //   onClick={() => handleView(row)}
        //   type="button"
        //   data-toggle="tooltip"
        //   title="View"
        // >
        //   View
        // </button>
      ),
    },
    {
      name: "Approved",
      selector: (row) => (
        <button
          className={`btn ${
            parseInt(row.markerIsApproved) === 1 ? "btn-default" : "btn-warning"
          } btn-sm rounded-0`}
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="Not Approved Yet"
        >
          <i
            className={`fa ${
              parseInt(row.markerIsApproved) === 1 ? "fa fa-check" : "fa-times"
            }`}
            aria-hidden="true"
          ></i>
        </button>
      ),
      width: "100px",
      sortable: true,
      grow: 1,
    },
    {
      name: "Is Copy",
      selector: (row) => (
        <button
          className={`btn ${
            parseInt(row.isCopy) === 1 ? "btn-default" : "btn-warning"
          } btn-sm rounded-0`}
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="Not Approved Yet"
        >
          <i
            className={`fa ${
              parseInt(row.isCopy) === 1 ? "fa fa-check" : "fa-times"
            }`}
            aria-hidden="true"
          ></i>
        </button>
      ),
      width: "100px",
      sortable: true,
      grow: 1,
    },
    { name: "ID", selector: "id", hide: 2000 },
    { name: "prodMstIsApproved", selector: "prodMstIsApproved", hide: 2000 },
    { name: "markerId", selector: "markerId", width: "100px", hide: 2000 },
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
                      .then((res) => getGridList(false, value, 1))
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
    if (parseInt(row.markerIsApproved) === 0) {
      toast.error("Need Correction And Approval !");
      return;
    }
    const id = row.id;
    // history.push({
    //   pathname: "/marker-check/marker-check-view/" + id,
    // });
    window.open("#/marker-check/marker-check-view/" + id, "_blank").focus();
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
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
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
                      getGridList(false, value, 1);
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
              <Tab label="Pending" {...a11yProps(0)} />
              <Tab label="Fail" {...a11yProps(1)} />
              <Tab label="Pass" {...a11yProps(2)} />
            </Tabs>
          </AppBar>

          <TabPanel
            overflowY="hidden"
            value={value}
            index={0}
            dir={theme.direction}
          >
            <Grid overflowY="hidden" container spacing={1}>
              <Grid item xs={12}>
                {isShow ? (
                  <DataTable
                    style={{ overflow: "auto" }}
                    //title="All List"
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
                ) : (
                  <LoaderBar />
                )}
                <br />
              </Grid>
            </Grid>
          </TabPanel>

          <TabPanel value={value} index={1} dir={theme.direction}>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                {isShow ? (
                  <DataTable
                    style={{ overflow: "auto" }}
                    //title="Approved List"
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
                ) : (
                  <LoaderBar />
                )}
                <br />
              </Grid>
            </Grid>
          </TabPanel>

          <TabPanel value={value} index={2} dir={theme.direction}>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                {isShow ? (
                  <DataTable
                    style={{ overflow: "auto" }}
                    //title="Approved List"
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

export default BulkMarkerCheckList;
