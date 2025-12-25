import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import { Controller, useForm } from "react-hook-form";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import Select from "react-select";

function GrnIssueList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [tableData, setTableData] = useState([]);
  const [mli, setMli] = useState(null);
  const [show, setShow] = useState(false);
  const [value, setValue] = React.useState(0);
  const [data, setData] = useState({});
  const [data2, setData2] = useState({});
  const [requisitionNo, setRequisitionNo] = useState("");
  const [param1, setparam1] = useState(2);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: 0 });
  const [reqDate, setReqDate] = useState("");
  const [fromdate, setFromDate] = useState(null);
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const theme = useTheme();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  // const resetTable = () => {
  //     setTableData([]);
  // }
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const handleReqReport = (row) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "StoreRoom/StoreSampleRequisitionAndIssu/StoreSampleRequisitionAndIssu.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&RequisitionId=" +
      row.id +
      "&Buyerid=" +
      "0" +
      "&Seasonid=" +
      "0";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const resetForm = (e) => {
    setReqDate("");
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setFromDate("");
  };

  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const handleClose = () => setShow(false);

  useEffect(() => {
    GetUserDeletepermission();
    loadBuyerOptions();
    loadReqOptions("0");
  }, []);

  useEffect(() => {
    getGridList(
      selectedReq.value,
      selectedBuyer.value,
      selectedSeason.value,
      selectedStyle.value,
      fromdate
    );
  }, [page]);

  const loadReqOptions = (search) => {
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);

    instance
      .post(`sample/sample_req_number/${encodeURIComponent(search || "0")}`)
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
    setStyleOption(null);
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

  const handleChangeStyle = (style) => {
    var req = selectedReq.value == undefined ? "0" : selectedReq.value;
    instance
      .post(
        `CuttingRoomMagt/get_polist_for_cutting_req/${encodeURIComponent(
          req
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          selectedSeason.value
        )}/${encodeURIComponent(style)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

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

  const getGridList = (reqId, byr, sgn, styl, date) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = reqId || "0";
    var param2 = byr || "0";
    var param3 = sgn || "0";
    var param4 = styl || "0";
    var param5 = date || "0";
    var param6 = "0";

    instance

      .post(
        "MaterialsReceive/merchant_material_req_issue_to_rec/?param1=" +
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
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

  const getGridListReset = () => {
    var data = {
      skip: 1,
      take: 15,
    };

    var param1 = "0";
    var param2 = "0";
    var param3 = "0";
    var param4 = "0";
    var param5 = "0";
    var param6 = "0";

    instance

      .post(
        "MaterialsReceive/merchant_material_req_issue_to_rec/?param1=" +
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
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

  const tableShowHandler = (mli) => {
    setMli(parseInt(mli));
    setTableData([]);
    //loadTableData(mli);
    setShow(true);
  };

  const getApproveList = () => {
    var data1 = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post(`CuttingRoomMagt/MasterGridApproved/?param1=${1}`, data1)
      .then((res) => {
        setData2(res.data.res);
      })
      .catch((err) => {
        setData2({});
      });
  };

  const customStyles = {
    headCells: {
      style: {
        // fontSize: "10px",
        paddingLeft: "0px",
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
  };

  const columns = [
    {
      name: "",
      paddingLeft: "0px",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-info "
              onClick={() => handleReqReport(row)}
              type="button"
              style={{ borderRadius: "4px" }}
            >
              <i className="fa fa-eye"></i> Summary
            </button>
            <button
              className="btn btn-outline-secondary"
              onClick={() => handleIssue(row)}
              type="button"
              style={{ borderRadius: "4px" }}
            >
              Received
            </button>
          </li>
        </ul>
      ),
      wrap: false,
      width: "280px",
      // grow: 10
    },
    {
      name: "Issue Status",
      selector: "isComplete",
      width: "100px",
      selector: (rowData) => (
        <div
          style={{
            textAlign: "center",
            color: "white",
            width: "60px",
            heigh: "40px",
            borderRadius: "5px 40px 5px 40px",
            paddingTop: "5px",
            paddingBottom: "5px",
            backgroundColor:
              rowData.isComplete == 1
                ? "#45cd45"
                : rowData.isComplete == 2
                ? "rgb(171 106 106)"
                : rowData.isComplete == 3
                ? "#33B5E5"
                : "gray",
            fontWeight: "bold",
          }}
        >
          {rowData.isComplete == 1
            ? "Done"
            : rowData.isComplete == 2
            ? "Partial"
            : "Pending"}
        </div>
      ),
    },
    {
      name: "Received Status",
      selector: "receivedisdone",
      width: "100px",
      selector: (rowData) => (
        <div
          style={{
            textAlign: "center",
            color: "white",
            width: "60px",
            heigh: "40px",
            borderRadius: "5px 40px 5px 40px",
            paddingTop: "5px",
            paddingBottom: "5px",
            backgroundColor:
              rowData.receivedisdone == 1
                ? "#45cd45"
                : rowData.receivedisdone == 2
                ? "rgb(171 106 106)"
                : rowData.receivedisdone == 3
                ? "#33B5E5"
                : "gray",
            fontWeight: "bold",
          }}
        >
          {rowData.receivedisdone == 1
            ? "Done"
            : rowData.receivedisdone == 2
            ? "Partial"
            : "Pending"}
        </div>
      ),
    },
    {
      name: "Req. Date",
      width: "100px",
      selector: "materialreqdate",
      sortable: true,
    },

    {
      name: "Sample Requisition No",
      width: "150px",
      wrap: true,
      selector: "requisitionno",
      sortable: true,
    },
    {
      name: "Material HO Date",
      width: "100px",
      wrap: true,
      selector: "materialhandoverdate",
      sortable: true,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      width: "80px",
      center: true,
    },
    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      width: "150px",
      center: true,
    },
    { name: "Season", selector: "season", sortable: true },
    { name: "Style", selector: "style", sortable: true, wrap: true },
    {
      name: "Color",
      selector: "colorname",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    // { name: "R3 Code", selector: "model", sortable: true, wrap: true, grow: 2 },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      width: "80px",
    },
    { name: "Sample QTY", selector: "smpqty", sortable: true, width: "80px" },
  ];
  const columns2 = [
    { name: "ID", selector: "id", hide: 2000 },
    {
      name: "Requisition No",
      selector: "requisitionNo",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Floor", selector: "floor", sortable: true },
    { name: "Department", selector: "dept", sortable: true },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 3 },
    { name: "Season", selector: "season", sortable: true },
    { name: "Style", selector: "style", sortable: true },
    { name: "Po", selector: "po", sortable: true, wrap: true, grow: 3 },
    { name: "Order QTY", selector: "orderQty", sortable: true, grow: 3 },
    { name: "Cut QTY", selector: "cutQty", sortable: true, grow: 3 },
    { name: "Total Cut", selector: "totalCut", sortable: true, grow: 3 },
    { name: "Balance", selector: "balance", sortable: true, grow: 3 },
    {
      name: "Action",
      selector: (row) => (
        <button
          style={{ width: "50px" }}
          className="btn btn-info  rounded-0"
          onClick={() => handleReqReport(row.id)}
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="View"
        >
          <i className="fa fa-eye"></i>
        </button>
      ),
    },
  ];

  const handleIssue = (row) => {
    history.push({
      pathname: "/store/sample-material-issue-received/" + row.id,
    });
  };

  return (
    <Fragment>
      {/* <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div> */}
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Requisition No:</label>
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
                              setSelectedReq({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedBuyer({ label: "", value: 0 });
                              setSelectedSeason({ label: "", value: 0 });
                              setSelectedStyle({ label: "", value: 0 });
                              setSelectedPo({ label: "", value: 0 });
                            }}
                            onInputChange={(inputValue, { action }) => {
                              if (action == "input-change") {
                                loadReqOptions(inputValue);
                              }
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

                <div className="form-group col-md-3">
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

                              setSelectedSeason({ label: "", value: 0 });
                              setSelectedStyle({ label: "", value: 0 });
                              setSelectedPo({ label: "", value: 0 });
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
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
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
                                setSelectedPo({ label: "", value: 0 });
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
                <div className="form-group col-md-3">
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
                                handleChangeStyle(e.value);

                                setSelectedPo({ label: "", value: 0 });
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
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        {" "}
                        M.H Date :
                      </label>
                      <div className="col-md-8">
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
                </div>

                <div className="form-group col-md-9">
                  <div className="pull-left" style={{ marginRight: "1.5em" }}>
                    <button
                      style={{ borderRadius: "5px" }}
                      type="button"
                      className="btn btn-info ml-3"
                      onClick={() => {
                        getGridList(
                          selectedReq.value || "0",
                          selectedBuyer.value || "0",
                          selectedSeason.value || "0",
                          selectedStyle.value || "0",
                          fromdate || "0"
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
                      onClick={() => {
                        resetForm();
                        getGridListReset();
                      }}
                    >
                      <i className="fa fa-repeat"> </i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <TabPanel
          overflowY="hidden"
          value={value}
          index={0}
          dir={theme.direction}
        >
          <Grid overflowY="hidden" container spacing={1}>
            <Grid item xs={12}>
              <DataTable
                style={{ overflow: "scroll" }}
                //title="Process Bulletin List"
                columns={columns}
                data={data.items}
                highlightOnHover
                pagination
                paginationServer
                paginationTotalRows={data.totalCount}
                paginationPerPage={countPerPage}
                touchScrollEnabled={true}
                paginationComponentOptions={{
                  noRowsPerPage: true,
                }}
                onChangePage={(page) => setPage(page)}
                customStyles={customStyles}
                noHeader={true}
              />
            </Grid>
          </Grid>
        </TabPanel>
        <TabPanel value={value} index={1} dir={theme.direction}>
          <h5 className="mt-2">Approved List</h5>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <DataTable
                style={{ overflow: "hidden" }}
                title="Process Bulletin List"
                columns={columns2}
                data={data2.items}
                highlightOnHover
                pagination
                paginationServer
                paginationTotalRows={data2.totalCount}
                paginationPerPage={countPerPage}
                touchScrollEnabled={true}
                paginationComponentOptions={{
                  noRowsPerPage: true,
                }}
                onChangePage={(page) => setPage(page)}
                customStyles={customStyles}
                noHeader={true}
              />
              <br />
            </Grid>
          </Grid>
        </TabPanel>
      </div>
    </Fragment>
  );
}

export default GrnIssueList;
