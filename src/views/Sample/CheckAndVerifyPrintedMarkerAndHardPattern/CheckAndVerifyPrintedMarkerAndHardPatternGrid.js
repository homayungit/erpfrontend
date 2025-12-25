import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";

import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import { parseInt } from "lodash";
import LoaderBar from "src/reusable/LoaderBar";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function CheckAndVerifyPrintedMarkerAndHardPatternGrid() {
  const animatedComponents = makeAnimated();
  const theme = useTheme();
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
  const [fromdate, setFromDate] = useState(null);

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
    GetUserDeletepermission();
    loadReqOptions();
  }, []);

  useEffect(() => {
    loadDataList(page, 0, value);
  }, [page]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData({});
    loadDataList(1, 0, newValue);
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

  const printedMarkerAndHardPattern = (row) => {
    debugger;
    history.push({
      pathname: `/sample/check-and-verify-printed-marker-and-hard-pattern/${row.id}`,
    });
  };

  //   const handleEdit = (row) => {
  //     var url = window.location.href.split("#")[0];
  //     window.open(
  //       url + `#/sample/pattern-check/${row.id}/${row.requisitionno}`
  //       // "_blank",
  //       //"noopener,noreferrer"
  //     );
  //   };

  const AddNew = () => {
    history.push("/sample/pattern-check");
  };

  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const loadDataList = async (pageNo, isReset, tabNo) => {
    if (pageNo == 1) setIsLoading(true);
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = fromdate && isReset == 0 ? fromdate : 0;
    var param2 = selectedReq.value && isReset == 0 ? selectedReq.value : 0;
    var param3 = selectedBuyer.value && isReset == 0 ? selectedBuyer.value : 0;
    var param4 =
      selectedSeason.value && isReset == 0 ? selectedSeason.value : 0;
    var param5 = selectedStyle.value && isReset == 0 ? selectedStyle.value : 0;
    var param5 = selectedStyle.value && isReset == 0 ? selectedStyle.value : 0;
    var param6 = globalValue.userid;
    var param7 = tabNo;

    await instance
      .post(
        // "MaterialsRequisition/SamplePatternPendingListForMarkerVerify/?param1=" +
        "MaterialsRequisition/SampleMarkerPrintedAndHardPattern/?param1=" +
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
        setIsLoading(false);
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

  const countPerPage = 15;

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

  const columns = [
    {
      name: "Req. No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 4 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 4 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 4 },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
      grow: 4,
    },
    { name: "Model", selector: "model", sortable: true, wrap: true, grow: 4 },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
      grow: 3.5,
    },
    {
      name: "Style Status",
      selector: "stylestatus",
      sortable: true,
      wrap: true,
      grow: 4,
    },
    // {
    //   name: "SMV",
    //   selector: "assumedsmv",
    //   sortable: true,
    //   wrap: true,
    //   grow: 2,
    // },
    {
      name: "accepted",
      center: true,
      // selector: "acceptedstatus",
      selector: (rowData) =>
        rowData.acceptedstatus == "Yes" && (
          <div
            style={{
              color: "blue",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "rgb(232 226 235)",
              padding: "5px 50px 5px 50px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            {rowData.acceptedstatus}
          </div>
        ),

      grow: 4,
    },
    {
      name: "Action",
      width: "400px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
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
              //   style={{
              //     borderRadius: "4px",
              //     color: "yellow",
              //     fontSize: "11px",
              //   }}
              className="btn btn-primary "
              //   onClick={AddNew}
              onClick={() => printedMarkerAndHardPattern(row)}
              type="button"
            >
              Printed Marker & Hard Pattern
            </button>
          </li>
        </ul>
      ),
    },
  ];

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedReq({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setFromDate("");
    loadDataList(1, 1, value);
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
                        loadDataList(page, 0, value);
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

  return (
    <>
      <ToastLoad />
      <div className="card mb-2">
        <div
          className="card-body form-row p-0 m-0 pt-2"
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
                  defaultValue={fromdate}
                  // value={fromdate}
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
                  loadDataList(1, 0, value);
                }}
                data-toggle="tooltip"
                data-placement="Find"
                title="Find"
              >
                <i className="fa fa-search" />
              </button>
              <button
                type="button"
                className="btn btn-danger rounded"
                onClick={resetForm}
                data-toggle="tooltip"
                data-placement="Reset"
                title="Reset"
              >
                <i className="fa fa-repeat" />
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
          {isLoading ? (
            <LoaderBar />
          ) : data.items.length == 0 ? (
            <div style={{ backgroundColor: "white", padding: "10px" }}>
              No data found !
            </div>
          ) : (
            <DataTable
              //   title="Sample Requisition List"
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
          )}
        </TabPanel>

        <TabPanel
          value={value}
          index={1}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {isLoading ? (
            <LoaderBar />
          ) : data.items.length == 0 ? (
            <div style={{ backgroundColor: "white", padding: "10px" }}>
              No data found !
            </div>
          ) : (
            <DataTable
              //   title="Sample Requisition List"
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
          )}
        </TabPanel>
      </div>
    </>
  );
}
export default CheckAndVerifyPrintedMarkerAndHardPatternGrid;
