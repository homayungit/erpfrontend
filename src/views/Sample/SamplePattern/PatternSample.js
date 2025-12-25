import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import { parseInt } from "lodash";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { Button, Modal } from "react-bootstrap";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import TodaysWorkList from "./SampleComponents/TodaysWorkList";
import OverallList from "./SampleComponents/OverallList";
import PreviousPendingList from "./SampleComponents/PreviousPendingList";
import UpcomingList from "./SampleComponents/UpcomingList";
import LoaderBar from "src/reusable/LoaderBar";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}
function PatternSample() {
  const [value, setValue] = React.useState(0);
  const theme = useTheme();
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

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData({});
    if (newValue === 0) {
      loadDataList(0, 0, 0, 0, 0, 0);
    } else if (newValue === 1) {
      loadDataList(0, 0, 0, 0, 0, 1);
    } else if (newValue === 2) {
      loadDataList(0, 0, 0, 0, 0, 2);
    } else if (newValue === 3) {
      loadDataList(0, 0, 0, 0, 0, 3);
    }

    // if (newValue == 0) {
    //   getGridList("Pending");
    //   setInspectionStatusOption([
    //     { label: "Prefinal", value: "Prefinal" },
    //     { label: "Final", value: "Final" },
    //   ]);
    // } else if (newValue == 1) {
    //   getGridList("Prefinal");
    //   setInspectionStatusOption([
    //     { label: "Final", value: "Final" },
    //     { label: "Offer Cancel", value: "Offer Cancel" },
    //   ]);
    // }
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [isModalShow, setIsModalShow] = useState(false);
  const [comment, setComment] = useState("");
  const [smpReqId, setSmpReqId] = useState(0);

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState();

  const loadReqOptions = (date, searchValue) => {
    var d = date || 0;
    var search = searchValue || 0;
    instance
      .post(
        `MaterialsRequisition/get_PatternReqNo_List/${d}/${
          globalValue.userid
        }/${encodeURIComponent(search)}`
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
    setStyleOption([]);
    instance
      .post(`Common/buyerwiseseason/${val}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${selectedBuyer.value}/${season}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    if (value === 0) {
      loadDataList(0, 0, 0, 0, 0, 0);
    } else if (value === 1) {
      loadDataList(0, 0, 0, 0, 0, 1);
    } else if (value === 2) {
      loadDataList(0, 0, 0, 0, 0, 2);
    } else if (value === 3) {
      loadDataList(0, 0, 0, 0, 0, 3);
    }

    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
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

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const loadDataList = async (
    fromdate,
    reqno,
    buyerid,
    seasonid,
    styleid,
    index
  ) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };

    // var param1 = fromdate ? fromdate : 0;
    // var param2 = selectedReq.value ? selectedReq.value : 0;
    // var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
    // var param4 = selectedSeason.value ? selectedSeason.value : 0;
    // var param5 = selectedStyle.value ? selectedStyle.value : 0;
    // var param6 = globalValue.userid;
    // var param7 = value;

    var param1 = fromdate || 0;
    var param2 = reqno;
    var param3 = buyerid;
    var param4 = seasonid;
    var param5 = styleid;
    var param6 = globalValue.userid;
    var param7 = index;

    var param8 = "0";
    var param9 = "0";
    var param10 = "0";

    await instance

      .post(
        "MaterialsRequisition/SamplePatternPendingListByParam/?param1=" +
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
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const countPerPage = 15;

  const resetForm = () => {
    document.getElementById("fromdate").value = "";
    setFromDate();
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedReq({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    // loadDataListForReset();
  };

  const handleViews = (row) => {
    debugger;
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

  const handleEdit = (row) => {
    history.push({
      pathname: "/sample/sample-pattern-requsition/" + row.id,
    });
  };

  const handleDelete = (row) => {
    debugger;
    var DetailArray = [];

    const masterData = {};
    masterData.id = row.patternmasterid;
    masterData.requisitionid = row.id;
    masterData.patternby = 0;
    // masterData.patternstartdate = "";
    // masterData.patternenddate = "";
    masterData.imageurl = "";
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.detailsData = DetailArray;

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
                instance
                  .post(
                    "MaterialsRequisition/DeletePatternReq",
                    JSON.stringify(master)
                  )
                  .then((res) => {
                    if (res) {
                      var vMasterId = parseInt(res.data.res);
                      if (parseInt(vMasterId) > 0) {
                        toast.success("SuccessFully Deleted");
                        loadDataList(0, 0, 0, 0, 0, 3);
                      } else {
                        toast.error(`Data not deleted`);
                      }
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

  const handleCloseModal = () => {
    setComment("");
    setSmpReqId(0);
    setIsModalShow(false);
  };

  const commentClisk = (row) => {
    setComment(row.comments);
    setSmpReqId(row.id);
    setIsModalShow(true);
  };

  const SaveComment = async () => {
    const commentData = {
      requisitionid: smpReqId,
      taskid: 2,
      taskname: "Pattern Make",
      remarks: comment,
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
    loadDataList(0, 0, 0, 0, 0, 1);
    setIsModalShow(false);
  };

  const columns = [
    // {
    //   name: "SL",
    //   width: "50px",
    //   center: true,
    //   cell: (row, index) => index + 1,
    // },
    {
      name: "Action",
      width: "330px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0 p-0">
          <li className="list-inline-item">
            {/* <button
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
            </button> */}

            <button
              style={{
                borderRadius: "4px",
                fontSize: "10px",
              }}
              className="btn btn-info btn-sm"
              onClick={() => handleViews(row)}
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
                color: "yellow",
                fontSize: "11px",
              }}
              className="btn btn-outline-info btn-sm"
              onClick={() => handleEdit(row)}
              type="button"
            >
              pattern details
            </button>
            {isdeletePermit === true && parseInt(row.patternmasterid) > 0 ? (
              <button
                style={{
                  borderRadius: "4px",
                  fontSize: "11px",
                }}
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(row)}
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            ) : (
              <button
                style={{
                  borderRadius: "4px",
                  fontSize: "11px",
                  visibility: "hidden",
                }}
                className="btn btn-danger btn-sm"
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
    },
    {
      name: "Correction",
      center: true,
      selector: (rowData) => (
        <span
          className={`${
            rowData.patternCorrection === 1 ? "text-success" : "text-danger"
          } p-4 rounded rounded-lg`}
          style={{
            backgroundColor: `${
              rowData.patternCorrection === 1 ? "#C1F2B0" : "#FFC3C3"
            }`,
            fontSize: "16px",
            fontWeight: "500",
          }}
        >
          {rowData.patternCorrection === 1 ? "Yes" : "No"}
        </span>
      ),
      grow: 2,
    },
    {
      name: "accepted",
      center: true,
      selector: (rowData) => (
        <span
          className={`${
            rowData.acceptedstatus == "Yes" ? "text-success" : "text-danger"
          } p-4 rounded rounded-lg`}
          style={{
            backgroundColor: `${
              rowData.acceptedstatus == "Yes" ? "#C1F2B0" : "#FFC3C3"
            }`,
            fontSize: "16px",
            fontWeight: "500",
          }}
        >
          {rowData.acceptedstatus == "Yes" ? "Yes" : "No"}
        </span>
      ),
      grow: 2,
    },
    {
      name: "Req. No",
      selector: "requisitionno",
      title: "Requirement Sheet No.",
      sortable: true,
      wrap: true,
      grow: 5,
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
      name: "Buyer Delivery Date",
      selector: "buyerdate",
      title: "Buyer Delivery Date",
      sortable: true,
      wrap: true,
      grow: 3,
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
      name: "Total Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      grow: 4,
    },
  ];

  return (
    <>
      <ToastLoad />

      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
          >
            <div className="form-row pt-2">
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
                      // defaultValue={fromdate}
                      value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
                        // loadDataList(0, 0, 0, e.target.value, 0);
                        loadReqOptions(e.target.value, 0);
                        setSelectedReq({ label: "", value: 0 });
                        setSelectedBuyer({ label: "", value: 0 });
                        setSelectedSeason({ label: "", value: 0 });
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
                            // handleChangeBuyer(e.value);
                            setSelectedReq({
                              label: e.label,
                              value: e.value,
                            });
                            // loadDataList(0, 0, 0, fromdate, e.value);
                            setSelectedBuyer({ label: "", value: 0 });
                            setSelectedSeason({ label: "", value: 0 });
                            setSelectedStyle({ label: "", value: 0 });
                          }}
                          onInputChange={(e, value) => {
                            loadReqOptions(fromdate, e);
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
              <div className="form-group col-md-2">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info ml-3"
                  onClick={() => {
                    loadDataList(
                      fromdate,
                      selectedReq.value,
                      selectedBuyer.value,
                      selectedSeason.value,
                      selectedStyle.value,
                      value
                    );
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  style={{ borderRadius: "5px" }}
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
              label="Todays Work List"
              {...a11yProps(0)}
            />
            <Tab
              style={{
                backgroundColor: "#FFA500",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Previous Pending List"
              {...a11yProps(1)}
            />
            <Tab
              style={{
                backgroundColor: "#abdbe3",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Upcoming List"
              {...a11yProps(2)}
            />
            <Tab
              style={{
                backgroundColor: "#2596be",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Overall List"
              {...a11yProps(3)}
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
            <TodaysWorkList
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
            <PreviousPendingList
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
          index={2}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {data.items ? (
            <UpcomingList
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
          index={3}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {data.items ? (
            <OverallList
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>
      </div>

      {/* ------------Delivery Modal------------------------------------ */}
      <Modal
        size="lg"
        // dialogClassName="my-modal"
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        // size="lg"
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
              <div className="col-lg-12">
                <div className="col-lg-1 text-right" />
                <div className="col-lg-12">
                  <textarea
                    rows="4"
                    style={{
                      width: "100%",
                      borderRadius: "4px",
                      color: "black",
                    }}
                    value={comment}
                    onChange={(e) => {
                      setComment(e.target.value);
                    }}
                  />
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
          </Button>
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
export default PatternSample;
