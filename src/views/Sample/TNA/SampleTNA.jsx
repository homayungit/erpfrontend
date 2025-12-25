import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import ReportBaseURL from "src/axios/ReportUrl";
import NotDone from "../TNA/NotDone";
import Done from "../TNA/Done";
// require("./Customstyles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleTNA() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const classes = useStyles();
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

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
  const backToList = () => {
    history.goBack();
    reset();
  };

  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState("");

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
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
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    loadBuyerOptions();
    loadReqOptions();
  }, []);

  const handleEdit = (row) => {
    const id = row.id;
    const BuyerId = row.buyerid;
    const TnaType = "Pattern";

    history.push({
      pathname: `/sample/tna-creates/${id}/${TnaType}/${BuyerId}`,
    });
    // window.open(`/#/sample/tna-creates/${id}/${TnaType}/${BuyerId}`, "_blank");
    // window.focus();
  };

  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const handleViews = (row) => {
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Sample/SampleRequisition/SampleRequisition.aspx?";
    src = src + "tkcnfrce=" + Token + "&RequisitionId=" + id;

    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const handleEdit2 = (row) => {
    debugger;
    const win = window.open(
      "/#/sample/smp-requisition-view/" + row.id,
      "_blank"
    );
    win.focus();
  };

  useEffect(() => {
    loadDataList(0, page, value);
  }, [page]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData({});
    loadDataList(0, 1, newValue);
  };

  const loadDataList = async (isReset, pageNO, tabNo) => {
    var data = {
      skip: (pageNO - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = fromdate && isReset == 0 ? fromdate : 0;
    var param2 = selectedReq.value && isReset == 0 ? selectedReq.value : 0;
    var param3 = selectedBuyer.value && isReset == 0 ? selectedBuyer.value : 0;
    var param4 =
      selectedSeason.value && isReset == 0 ? selectedSeason.value : 0;
    var param5 = selectedStyle.value && isReset == 0 ? selectedStyle.value : 0;
    var param6 = "Pattern";
    var param7 = globalValue.userid;
    var param8 = tabNo;
    //var param7 = 1790 jashim;
    await instance
      .post(
        "sample/TnaGetGrid/?param1=" +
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
        setData(res.data.res);

        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const countPerPage = 15;

  const columns = [
    {
      name: "Action",
      width: "345px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-info"
              onClick={() => handleViews(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-secondary"
              onClick={() => handleEdit2(row)}
            >
              {/* <i className="fa fa-edit"></i> */}
              view
            </button>
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-success "
              onClick={() => handleEdit(row)}
              type="button"
            >
              add tna pattern
            </button>
          </li>
        </ul>
      ),
    },

    {
      name: "Req. No",
      selector: "requisitionno",
      title: "Requirement Sheet No.",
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
      grow: 3,
    },
    {
      name: "Delivery Date",
      selector: "deliverydate",
      title: "Delivery Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 5 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 3 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 5 },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 5 },
    { name: "Model", selector: "model", sortable: true, wrap: true, grow: 5 },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Style Status",
      selector: "stylestatus",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Assumes SMV",
      selector: "assumedsmv",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "task complete status",
      selector: "taskcompletestatus",
      sortable: true,
      wrap: true,
      grow: 5,
    },
  ];

  const resetForm = (e) => {
    setFromDate("");
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setData([]);
    loadDataList(1, 1, value);
  };

  return (
    <>
      <ToastLoad />
      <div className="card p-0 m-0 mb-2">
        <div
          className="card-body p-0 m-0 pt-2"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-row">
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Date: </label>
                </div>
                <div className="col-lg-8">
                  <input
                    type="date"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    defaultValue={fromdate}
                    // value={fromdate}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      loadReqOptions(e.target.value);
                      setSelectedReq({ label: "", value: 0 });
                      setSelectedBuyer({ label: "", value: 0 });
                      setSeasonOption([]);
                      setSelectedSeason({ label: "", value: 0 });
                      setStyleOption([]);
                      setSelectedStyle({ label: "", value: 0 });
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Req No:</label>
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
                          setSelectedReq({ label: e.label, value: e.value });
                          setSelectedBuyer({ label: "", value: 0 });
                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: 0 });
                          setStyleOption([]);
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
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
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
                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: 0 });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: 0 });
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
            <div className="form-group col-md-2">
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
                            setSelectedStyle({ label: "", value: 0 });
                            setStyleOption([]);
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
            <div className="form-group col-md-2">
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

            <div className="form-group col-md-2 d-flex justify-content-end">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary rounded"
                  onClick={() => {
                    setData([]);
                    loadDataList(0, 1, value);
                  }}
                >
                  <i className="fa fa-search"> </i> Find
                </button>
                <button className="btn btn-danger rounded" onClick={resetForm}>
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* 
      <div className="form-row">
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
                backgroundColor: "#33a05e",
                fontWeight: "bolder",
                fontSize: "13px",
                color: "white",
              }}
              label="Not Done"
              {...a11yProps(0)}
            />
            <Tab
              style={{
                backgroundColor: "#FFA500",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Done"
              {...a11yProps(1)}
            />
          </Tabs>
        </AppBar>

        <TabPanel
          value={value}
          index={0}
          dir={theme.direction}
          overflowy="hidden"
          style={{ width: "100%" }}
        >
          {data.items ? (
            <NotDone
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={columns}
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
          {data.items ? (
            <Done
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>

      </div> */}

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
            <Tab label="Not Done" {...a11yProps(0)} />
            <Tab label="Done" {...a11yProps(1)} />
          </Tabs>
        </AppBar>

        <TabPanel
          overflowy="hidden"
          value={value}
          index={0}
          dir={theme.direction}
        >
          {data.items ? (
            <NotDone
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>

        <TabPanel value={value} index={1} dir={theme.direction}>
          {data.items ? (
            <Done
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>
      </div>
    </>
  );
}
export default SampleTNA;
