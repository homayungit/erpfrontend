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
import StyleComments from "./SampleComponents/StyleComments";
import TodaysWorkList from "./SampleComponents/TodaysWorkList";
import OverallList from "./SampleComponents/OverallList";
import PreviousPendingList from "./SampleComponents/PreviousPendingList";
import UpcomingList from "./SampleComponents/UpcomingList";
import LoaderBar from "src/reusable/LoaderBar";
import { format } from "date-fns";
import ImageBaseURL from "src/axios/ImageUrl";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}
function SampleFlashMeetingList() {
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

  const countPerPage = 15;
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [isModalShow, setIsModalShow] = useState(false);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [selectedRow, setSelectedRow] = useState([]);

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState();
  const [flashMeetingId, setFlashMeetingId] = useState(0);
  const [userList, setUserList] = useState([]);
  const [selectedPatternMaster, setSelectedPatternMaster] = useState({
    label: "",
    value: "",
  });
  const [selectedMerchand, setSelectedMerchand] = useState({
    label: "",
    value: "",
  });
  const [selectedTechnician, setSelectedTechnician] = useState({
    label: "",
    value: "",
  });
  const [selectedQc, setSelectedQc] = useState({
    label: "",
    value: "",
  });
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [selectedDoc, setSelectedDoc] = useState("");
  const [selectedOption, setSelectedOption] = useState("Yes");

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

  const loadUserOptions = async (search) => {
    var searchValue = search ? search : 0;
    await instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(searchValue)}`)
      .then((res) => {
        var result = res.data.res;
        if (result)
          setUserList(
            result.map((element) => ({
              value: element.id,
              label: element.username,
            }))
          );
      });
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
    loadUserOptions(0);
  }, []);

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

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  useEffect(() => {
    loadDataList(false, page, value);
  }, [page]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData({});
    if (newValue !== 0) loadDataList(false, 1, newValue);
  };

  const loadDataList = async (isReset, pageNo, tabNo) => {
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = fromdate && !isReset ? fromdate : 0;
    var param2 = selectedReq.value && !isReset ? selectedReq.value : 0;
    var param3 = selectedBuyer.value && !isReset ? selectedBuyer.value : 0;
    var param4 = selectedSeason.value && !isReset ? selectedSeason.value : 0;
    var param5 = selectedStyle.value && !isReset ? selectedStyle.value : 0;
    var param6 = globalValue.userid;
    var param7 = tabNo - 1;

    var param8 = "0";
    var param9 = "0";
    var param10 = "0";

    await instance
      .post(
        "MaterialsRequisition/SampleFlashMeetingPendingListByParam/?param1=" +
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

  const getMeetingInformation = (reqId) => {
    instance
      .post(
        `MaterialsRequisition/get_Sample_Flash_Meeting_by_id/${encodeURIComponent(
          reqId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setSelectedOption(result[0].startTime ? "Yes" : "No");
          setFlashMeetingId(result[0].id);
          setSelectedPatternMaster({
            label: result[0].patternMasterName,
            value: result[0].patternMasterId,
          });
          setSelectedMerchand({
            label: result[0].merchandName,
            value: result[0].merchandId,
          });
          setSelectedTechnician({
            label: result[0].technicianName,
            value: result[0].technicianId,
          });
          setSelectedQc({ label: result[0].qcName, value: result[0].qcId });
          setStartTime(result[0].startTime);
          setEndTime(result[0].endTime);
          setSelectedDoc({ data: "", url: result[0].documentUrl });
          if (result[0].documentUrl) {
            instance.post(
              `MaterialsRequisition/DownloadImageFromFtpServer/${encodeURIComponent(
                reqId
              )}/${encodeURIComponent(result[0].documentUrl)}`
            );
          }
        }
      });
  };

  const resetForm = () => {
    document.getElementById("fromdate").value = "";
    setFromDate();
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedReq({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setPage(1);
    setData({});
    loadDataList(true, 1, value);
  };

  const handleChangeUpload = (e) => {
    if (e.target.files.length > 0) {
      setSelectedDoc({
        data: e.target.files[0],
        url: URL.createObjectURL(e.target.files[0]),
      });
    } else {
      setSelectedDoc("");
    }
  };

  const closeModal = () => {
    setIsModalShow(false);
    setSelectedRow([]);
    setFlashMeetingId(0);
    setSelectedPatternMaster({ label: "", value: "" });
    setSelectedMerchand({ label: "", value: "" });
    setSelectedTechnician({ label: "", value: "" });
    setSelectedQc({ label: "", value: "" });
    setStartTime("");
    setEndTime("");
    setSelectedDoc("");
    setSelectedOption("Yes");
  };

  const openModal = (row) => {
    setSelectedRow(row);
    getMeetingInformation(row.id);
    setIsModalShow(true);
  };

  const onSubmit = async () => {
    setIsSubmitDisable(true);
    if (
      !(selectedOption == "No") &&
      !(selectedOption == "Yes" && selectedRow.id && startTime && endTime)
    ) {
      toast.error("Select Required Fields !");
      setIsSubmitDisable(false);
      return;
    }

    const formData = new FormData();
    formData.append("id", flashMeetingId);
    formData.append("requisitionId", selectedRow.id ? selectedRow.id : "");
    formData.append(
      "patternMasterId",
      selectedPatternMaster.value ? selectedPatternMaster.value : ""
    );
    formData.append(
      "merchandId",
      selectedMerchand.value ? selectedMerchand.value : ""
    );
    formData.append(
      "technicianId",
      selectedTechnician.value ? selectedTechnician.value : ""
    );
    formData.append("qcId", selectedQc.value ? selectedQc.value : "");
    formData.append(
      "startTime",
      startTime ? format(new Date(startTime), "yyyy-MM-dd HH:mm:ss.SSS") : ""
    );
    formData.append(
      "endTime",
      endTime ? format(new Date(endTime), "yyyy-MM-dd HH:mm:ss.SSS") : ""
    );
    formData.append("docFile", selectedDoc.data ? selectedDoc.data : "");
    formData.append("doctUrl", selectedDoc.url ? selectedDoc.url : "");
    formData.append("userid", globalValue.userid);
    formData.append("adloginid", globalValue.adloginid);

    await instance
      .post(
        "MaterialsRequisition/CreateUpdateSampleFlashMeetingImageFtpServer",
        formData
      )
      .then((res) => {
        var result = res.data.res;
        if (result) {
          if (parseInt(result) > 0) toast.success("Successfully Saved !");
          else toast.error("Failed to Save !");
        } else {
          toast.error("Failed to Save !");
        }
      })
      .catch((err) => {
        toast.error("Failed to Save !");
      });
    loadDataList(false, page, value);
    closeModal();
    setIsSubmitDisable(false);
  };

  const columns = [
    // {
    //   name: "Action",
    //   width: "115px",
    //   center: true,
    //   selector: (row) => (
    //     <ul className="list-inline m-0 p-0">
    //       <li className="list-inline-item">
    //         <button
    //           style={{
    //             borderRadius: "4px",
    //             fontSize: "10px",
    //           }}
    //           className="btn btn-primary btn-sm"
    //           onClick={() => {
    //             openModal(row);
    //           }}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Add Flash Meeting Info"
    //         >
    //           <i className="fa fa-plus"></i>
    //         </button>
    //         {/*
    //         <button
    //           style={{
    //             borderRadius: "4px",
    //             fontSize: "10px",
    //           }}
    //           className="btn btn-info btn-sm"
    //           onClick={() => handleViews(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Report"
    //         >
    //           <i className="fa fa-eye"></i>
    //         </button>
    //         <button
    //           style={{
    //             borderRadius: "4px",
    //             color: "yellow",
    //             fontSize: "11px",
    //           }}
    //           className="btn btn-outline-info btn-sm"
    //           onClick={() => handleEdit(row)}
    //           type="button"
    //         >
    //           pattern details
    //         </button>
    //         {isdeletePermit === true && parseInt(row.patternmasterid) > 0 ? (
    //           <button
    //             style={{
    //               borderRadius: "4px",
    //               fontSize: "11px",
    //             }}
    //             className="btn btn-danger btn-sm"
    //             onClick={() => handleDelete(row)}
    //             type="button"
    //           >
    //             <i className="fa fa-trash"></i>
    //           </button>
    //         ) : (
    //           <button
    //             style={{
    //               borderRadius: "4px",
    //               fontSize: "11px",
    //               visibility: "hidden",
    //             }}
    //             className="btn btn-danger btn-sm"
    //             type="button"
    //           >
    //             <i className="fa fa-trash"></i>
    //           </button>
    //         )} */}
    //       </li>
    //     </ul>
    //   ),
    // },
    {
      name: "Done",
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
            fontWeight: "600",
          }}
        >
          {rowData.acceptedstatus == "Yes" ? "Yes" : "No"}
        </span>
      ),

      grow: 4,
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
      <div className="card mb-2">
        <div
          className="form-row card-body p-0 m-0 pt-2"
          style={{ backgroundColor: "#b6e2b6" }}
        >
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
          <div className="form-group col-md-2 d-flex flex-column align-items-end pr-4">
            <div className="row">
              <button
                type="button"
                className="btn btn-info rounded"
                onClick={() => {
                  setPage(1);
                  setData({});
                  loadDataList(false, page, value);
                }}
                data-toggle="tooltip"
                data-placement="Find"
                title="Find"
              >
                <i className="fa fa-search"> </i>
              </button>
              <button
                type="button"
                className="btn btn-danger rounded"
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
                backgroundColor: "#4C787E",
                fontWeight: "bolder",
                fontSize: "13px",
                color: "white",
              }}
              label="Style Comments"
              {...a11yProps(0)}
            />
            {/* <Tab
              style={{
                backgroundColor: "#33a05e",
                fontWeight: "bolder",
                fontSize: "13px",
                color: "white",
              }}
              label="Todays Work List"
              {...a11yProps(1)}
            /> */}
            <Tab
              style={{
                backgroundColor: "#FFA500",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Pending List"
              {...a11yProps(1)}
            />
            {/* <Tab
              style={{
                backgroundColor: "#abdbe3",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Upcoming List"
              {...a11yProps(3)}
            /> */}
            <Tab
              style={{
                backgroundColor: "#2596be",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Overall List"
              {...a11yProps(2)}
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
          <StyleComments
            key={1}
            // checkLengthForData={checkLengthForData}
            // data={data}
            // setPage={setPage}
            // page={page}
            // columns={columns}
          />
        </TabPanel>

        {/* <TabPanel
          value={value}
          index={1}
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
        </TabPanel> */}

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
        {/* 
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
        </TabPanel> */}

        <TabPanel
          value={value}
          index={2}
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
        size="xl"
        // dialogClassName="my-modal"
        show={isModalShow}
        onHide={() => closeModal()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp;{" "}
            <b>{`Review Meeting Information ( ${selectedRow.requisitionno} )`}</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "#b6e2b6" }}>
          <div className="col-lg-12">
            <div>
              <label className="custom-radio ml-3">
                <input
                  type="radio"
                  value="Option 1"
                  style={{ width: "17px", height: "17px" }}
                  checked={selectedOption === "Yes"}
                  onChange={() => setSelectedOption("Yes")}
                />
                <span className="radio-label ml-2" style={{ fontSize: "20px" }}>
                  Yes
                </span>
              </label>
              <label className="custom-radio ml-3">
                <input
                  type="radio"
                  value="Option 2"
                  style={{ width: "17px", height: "17px" }}
                  checked={selectedOption === "No"}
                  onChange={() => {
                    setSelectedOption("No");
                    setSelectedPatternMaster({ label: "", value: "" });
                    setSelectedMerchand({ label: "", value: "" });
                    setSelectedTechnician({ label: "", value: "" });
                    setSelectedQc({ label: "", value: "" });
                    setStartTime("");
                    setEndTime("");
                    setSelectedDoc("");
                  }}
                />
                <span className="radio-label ml-2" style={{ fontSize: "20px" }}>
                  No
                </span>
              </label>
            </div>
            {selectedOption == "Yes" && (
              <div className="row mt-3">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">P. Master :</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={userList ? userList : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadUserOptions(val);
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedPatternMaster({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              value: selectedPatternMaster.value,
                              label: selectedPatternMaster.label,
                            }}
                          />
                        )}
                      />
                      {errors.id && (
                        <span style={{ color: "hotpink" }}>
                          {errors.id.id.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Merchand :</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={userList ? userList : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadUserOptions(val);
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedMerchand({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              value: selectedMerchand.value,
                              label: selectedMerchand.label,
                            }}
                          />
                        )}
                      />
                      {errors.id && (
                        <span style={{ color: "hotpink" }}>
                          {errors.id.id.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Technician :</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={userList ? userList : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadUserOptions(val);
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedTechnician({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              value: selectedTechnician.value,
                              label: selectedTechnician.label,
                            }}
                          />
                        )}
                      />
                      {errors.id && (
                        <span style={{ color: "hotpink" }}>
                          {errors.id.id.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Qc :</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={userList ? userList : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadUserOptions(val);
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedQc({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              value: selectedQc.value,
                              label: selectedQc.label,
                            }}
                          />
                        )}
                      />
                      {errors.id && (
                        <span style={{ color: "hotpink" }}>
                          {errors.id.id.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Start Time :
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="datetime-local"
                        style={inputStyle}
                        defaultValue={startTime}
                        onChange={(e) => {
                          if (endTime) {
                            if (e.target.value > endTime) {
                              e.target.value = "";
                              toast.error(
                                `Start Time cannot be bigger than End Time`
                              );
                            }
                          }
                          setStartTime(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        End Time :
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="datetime-local"
                        style={inputStyle}
                        defaultValue={endTime}
                        onChange={(e) => {
                          setEndTime(e.target.value);
                          if (!startTime) {
                            e.target.value = "";
                            toast.error(`Select Start Time First`);
                          } else if (e.target.value < startTime) {
                            e.target.value = "";
                            toast.error(
                              `End Time cannot be less than Start Time`
                            );
                          } else {
                          }
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Doc :</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="file"
                        id="flash-meeting-doc"
                        accept=".pdf"
                        onChange={handleChangeUpload}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  {selectedDoc.url && !selectedDoc.data && (
                    <div>
                      <a
                        href={
                          selectedDoc.url
                            ? ImageBaseURL + "SampleImages/" + selectedDoc.url
                            : selectedDoc.url
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={
                            selectedDoc.url
                              ? ImageBaseURL +
                                "SampleImages/" +
                                selectedDoc?.url
                              : selectedDoc?.url
                          }
                          alt={
                            selectedDoc.url
                              ? selectedDoc?.url
                              : selectedDoc?.data?.name
                          }
                          width="50"
                          height="50"
                          style={{ border: "2px solid black" }}
                        />
                      </a>
                      <i
                        className="fa fa-close ml-2 text-danger"
                        onClick={() => setSelectedDoc("")}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => closeModal()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
          <Button
            disabled={isSubmitDisable}
            Button
            variant="success"
            onClick={() => onSubmit()}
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
export default SampleFlashMeetingList;
