import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
import PendingList from "./InspectionOfferNew/PendingList";
import PrefinalList from "./InspectionOfferNew/PrefinalList";
import FinalList from "./InspectionOfferNew/FinalList";
import FailList from "./InspectionOfferNew/FailList";
import PassList from "./InspectionOfferNew/PassList";
import OnRequest from "./InspectionOfferNew/OnRequest.jsx";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function InspectionOfferListNew() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);
  const theme = useTheme();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [data, setData] = useState([]);

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [searchStatus, setSearchStatus] = useState("No");
  const [inspectionStatusOption, setInspectionStatusOption] = useState([
    { label: "", value: "" },
  ]);
  const [selectedInspectionStatus, setSelectedInspectionStatus] = useState({
    label: "",
    value: "",
  });
  const [inspectionOfferDate, setInspectionOfferDate] = useState("");
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [userList, setUserList] = useState([]);

  const backToList = () => {
    window.close();
    reset();
  };

  useEffect(() => {
    if (searchStatus == "Yes") {
      getGridListForSearch();
    } else if (searchStatus == "No") {
      // handleChangeBuyer(26);
      getGridList("Pending");

      // setInspectionStatusOption([
      //   { label: "Prefinal", value: "Prefinal" },
      //   { label: "Final", value: "Final" },
      // ]);

      setInspectionStatusOption([{ label: "Prefinal", value: "Prefinal" }]);

      setSelectedInspectionStatus({
        label: "Prefinal",
        value: "Prefinal",
      });
    }
    getDateTime();
    loadUserOptions();
    loadBuyer();
    loadPo(0, 0, 0, 0);
    loadStyle(0, 0);
  }, [page]);

  const getDateTime = () => {
    var vDate;
    var now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    vDate = now.toISOString().slice(0, 16);
    setInspectionOfferDate(
      ["99", "141", "7918"].includes(globalValue.userid) ? vDate : null
    );
  };

  const loadUserOptions = (id) => {
    id === undefined ? (id = "undefined") : (id = id);
    debugger;
    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
        var arr = [];
        var result = res.data.res;
        result.forEach((element) => {
          element.value = element.id;
          element.label = element.username;
          arr.push(element);
        });
        setUserList(arr);
      });
  };

  const loadBuyer = () => {
    instance
      .post(`PackingList/get_packing_list_buyer_for_search`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(
        `PackingList/get_packing_list_season_for_search/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyer, season) => {
    instance
      .post(
        `PackingList/get_packing_list_style_for_search/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        console.log(res);
        setStyleOption(res.data.res);
      });
  };

  const loadPo = (buyerid, seasonid, styleid, pono) => {
    instance
      .post(
        `PackingList/get_packing_list_po_for_search/${encodeURIComponent(
          buyerid ? buyerid : 0
        )}/${encodeURIComponent(seasonid ? seasonid : 0)}/${encodeURIComponent(
          styleid ? styleid : 0
        )}/${encodeURIComponent(pono ? pono : 0)}`
      )
      .then((res) => {
        console.log(res);
        setPoOption(res.data.res);
      });
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);

    setData([]);
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });

    setSearchStatus("No");

    if (newValue == 0) {
      getGridList("Pending");
      // setInspectionStatusOption([
      //   { label: "Prefinal", value: "Prefinal" },
      //   { label: "Final", value: "Final" },
      // ]);

      setInspectionStatusOption([{ label: "Prefinal", value: "Prefinal" }]);
    } else if (newValue == 1) {
      getGridList("Prefinal");
      setInspectionStatusOption([
        { label: "Final", value: "Final" },
        { label: "Offer Cancel", value: "Offer Cancel" },
      ]);
    } else if (newValue == 2) {
      getGridList("Final");
      setInspectionStatusOption([
        { label: "Final Offer Cancel", value: "Final Offer Cancel" },
      ]);
    } else if (newValue == 3) {
      getGridList("Pass");
    } else if (newValue == 4) {
      getGridList("Fail");
    } else if (newValue == 5) {
      getGridList("OnRequest");
    }

    // handleChangeBuyer(26);
  };

  const getGridList = async (status) => {
    debugger;
    var data = {
      skip: 1,
      take: 15,
    };
    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = globalValue.userid;
    var param6 = status;

    await instance
      .post(
        "PackingList/get_inspection_offer_list/?param1=" +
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
        data
      )
      .then((res) => {
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const getGridListForSearch = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = selectedBuyer.value ? selectedBuyer.value : "0";
    var param2 = selectedSeason.value ? selectedSeason.value : "0";
    var param3 = selectedStyle.value ? selectedStyle.value : "0";
    var param4 = selectedPo.value ? selectedPo.value : "0";
    var param5 = globalValue.userid;
    var param6;

    if (value == 0) {
      param6 = "Pending";
    } else if (value == 1) {
      param6 = "Prefinal";
    } else if (value == 2) {
      param6 = "Final";
    } else if (value == 3) {
      param6 = "Pass";
    } else if (value == 4) {
      param6 = "Fail";
    }

    await instance
      .post(
        "PackingList/get_inspection_offer_list/?param1=" +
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
        data
      )
      .then((res) => {
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const resetForm = () => {
    setValue(0);
    setData([]);
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setPoOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setSelectedUser({ label: "", value: "" });
    setUserList([]);
    getDateTime();
    loadUserOptions();
    loadBuyer();
    loadPo(0, 0, 0, 0);
    loadStyle(0, 0);

    setSearchStatus("No");
    getGridList("Pending");
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "1px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-lg-6">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: "" });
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
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Season :</label>
                  <div className="col-md-6">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          options={seasonOption}
                          onChange={(e) => {
                            onChange(e.label);

                            loadStyle(selectedBuyer.value, e.value, 0);
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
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
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Style:</label>
                </div>
                <div className="col-lg-8">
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
                            }),
                            loadPo(
                              selectedBuyer.value,
                              selectedSeason.value,
                              val.value,
                              0
                            )
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadStyle(
                              selectedBuyer.value,
                              selectedSeason.value,
                              e
                            );
                          }
                        }}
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
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">PO:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="po"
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
                        options={poOption ? poOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedPo({
                              label: val.label,
                              value: val.label,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadPo(
                              selectedBuyer.value,
                              selectedSeason.value,
                              selectedStyle.value,
                              e
                            );
                          }
                        }}
                        value={{
                          label: selectedPo.label,
                          value: selectedPo.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <button
                style={{ borderRadius: "5px" }}
                type="button"
                className="btn btn-info ml-3"
                onClick={() => {
                  getGridListForSearch();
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
          <div
            className="form-row"
            style={{
              backgroundColor: "#82CAFF",
              paddingTop: "7px",
              borderRadius: "4px",
            }}
          >
            {["99", "141", "7918"].includes(globalValue.userid) && (
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Offer Date:
                    </label>
                  </div>
                  <div className="col-lg-6">
                    <input
                      type="datetime-local"
                      style={inputStyle}
                      name="date"
                      id="date"
                      // defaultValue={date}
                      value={inspectionOfferDate}
                      onChange={(e) => {
                        setInspectionOfferDate(e.target.value);
                      }}
                    />
                    <p
                      style={{
                        fontSize: "11px",
                        marginBottom: "0px",
                        color: "#1684e9",
                      }}
                    >
                      (MM/DD/YYYY HH:MI AM)
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">GP QC:</label>
                </div>
                <div className="col-lg-7">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        // cacheOptions
                        // defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                            width: 400,
                          }),
                        }}
                        // getOptionLabel={(e) => e.username}
                        // getOptionValue={(e) => e.id}
                        options={userList ? userList : []}
                        onInputChange={(val) => {
                          if (typeof val === "string") {
                            loadUserOptions(val);
                            //   setisView(false);
                          }
                        }}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedUser({
                              label: val.username,
                              value: val.id,
                            })
                          )
                        }
                        value={{
                          value: selectedUser.value,
                          label: selectedUser.label,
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
          </div>
        </div>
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
              label="Pending List"
              {...a11yProps(0)}
            />
            <Tab
              style={{
                backgroundColor: "#ffbb99",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Prefinal List"
              {...a11yProps(1)}
            />
            <Tab
              style={{
                backgroundColor: "#33B5E5",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Final List"
              {...a11yProps(2)}
            />
            <Tab
              style={{
                backgroundColor: "#7FFFD4",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Inspection Pass List"
              {...a11yProps(3)}
            />
            <Tab
              style={{
                backgroundColor: "#FFAAAA",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Inspection Fail List"
              {...a11yProps(4)}
            />{" "}
            <Tab
              style={{
                backgroundColor: "#EDE8DC",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="On Request List"
              {...a11yProps(5)}
            />{" "}
          </Tabs>
        </AppBar>

        <TabPanel value={value} index={0} dir={theme.direction}>
          <div className="form-row pt-1">
            <PendingList
              key={1}
              setPage={setPage}
              page={page}
              countPerPage={countPerPage}
              data={data}
              setSearchStatus={setSearchStatus}
              inspectionStatusOption={inspectionStatusOption}
              setSelectedInspectionStatus={setSelectedInspectionStatus}
              selectedInspectionStatus={selectedInspectionStatus}
              globalValue={globalValue}
              inspectionOfferDate={inspectionOfferDate}
              selectedUser={selectedUser}
              getGridListForSearch={getGridListForSearch}
            ></PendingList>
          </div>
        </TabPanel>

        <TabPanel value={value} index={1} dir={theme.direction}>
          <div className="form-row pt-1">
            <PrefinalList
              key={2}
              setPage={setPage}
              page={page}
              countPerPage={countPerPage}
              data={data}
              setSearchStatus={setSearchStatus}
              inspectionStatusOption={inspectionStatusOption}
              setSelectedInspectionStatus={setSelectedInspectionStatus}
              selectedInspectionStatus={selectedInspectionStatus}
              globalValue={globalValue}
              inspectionOfferDate={inspectionOfferDate}
              selectedUser={selectedUser}
              getGridListForSearch={getGridListForSearch}
            ></PrefinalList>
          </div>
        </TabPanel>

        <TabPanel value={value} index={2} dir={theme.direction}>
          <div className="form-row pt-1">
            <FinalList
              key={2}
              setPage={setPage}
              page={page}
              countPerPage={countPerPage}
              data={data}
              setSearchStatus={setSearchStatus}
              inspectionStatusOption={inspectionStatusOption}
              setSelectedInspectionStatus={setSelectedInspectionStatus}
              selectedInspectionStatus={selectedInspectionStatus}
              globalValue={globalValue}
              inspectionOfferDate={inspectionOfferDate}
              selectedUser={selectedUser}
              getGridListForSearch={getGridListForSearch}
            ></FinalList>
          </div>
        </TabPanel>

        <TabPanel value={value} index={3} dir={theme.direction}>
          <div className="form-row pt-1">
            {" "}
            <PassList
              key={3}
              setPage={setPage}
              page={page}
              countPerPage={countPerPage}
              data={data}
              setSearchStatus={setSearchStatus}
            ></PassList>
          </div>
        </TabPanel>

        <TabPanel value={value} index={4} dir={theme.direction}>
          <div className="form-row pt-1">
            {" "}
            <FailList
              key={4}
              setPage={setPage}
              page={page}
              countPerPage={countPerPage}
              data={data}
              setSearchStatus={setSearchStatus}
            ></FailList>
          </div>
        </TabPanel>
        <TabPanel value={value} index={5} dir={theme.direction}>
          <div className="form-row pt-1">
            {" "}
            <OnRequest
              key={4}
              setPage={setPage}
              page={page}
              countPerPage={countPerPage}
              data={data}
              setSearchStatus={setSearchStatus}
            ></OnRequest>
          </div>
        </TabPanel>
      </div>
    </>
  );
}
export default InspectionOfferListNew;
