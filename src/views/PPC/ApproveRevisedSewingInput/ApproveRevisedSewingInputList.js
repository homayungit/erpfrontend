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

  const Reset = () => {
    setRequisitionNo("");
    if (param1 === 2) {
      getGridList('0','0','0','0');
    } else getApproveList();
  };

  const AddNew = () => {
    history.push("/CuttingRoomManagement/CuttingFabricsRequisitionCreate");
  };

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
  const [lineOption, setLineOption] = useState(null);
  const [selectedLine, setSelectedLine] = useState({ label: "", value: 0 });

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
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };


  const handleReqReport = (row) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "StoreRoom/StoreSampleRequisitionAndIssu/StoreSampleRequisitionAndIssu.aspx?";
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
    setSelectedPo({ label: "", value: "" });
    setSelectedLine({ label: "", value: "" });
    getGridList("0", "0", "0", "0");
  };

  const Search = (e) => {
    var param2 =
      requisitionNo === undefined ||
        requisitionNo === "" ||
        requisitionNo === null
        ? ""
        : requisitionNo;

    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    debugger;
    if (!param2) {
      toast.error("Please Enter Requisition No");
      return;
    }

    instance
      .post(
        `CuttingRoomMagt/MasterGridApproved/?param1=${param1 ? param1 : 2
        }+&param2=${param2}`,
        data
      )
      .then((res) => {
        if (param1 === 1) {
          setData2(res.data.res);
        } else setData(res.data.res);
      })
      .catch((err) => {
        if (param1 === 1) {
          setData2({});
        } else setData({});
      });
  };

  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const handleClose = () => setShow(false);

  useEffect(() => {
    getGridList("0", "0", "0", "0");
    handleChangeStyle('0');
    GetUserDeletepermission();
    loadBuyerOptions();
    loadReqOptions();
  }, [page]);

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(
        `CuttingRoomMagt/get_reqNo_for_cutting/${encodeURIComponent(
          d
        )}/${encodeURIComponent(globalValue.userid)}`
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
    setStyleOption(null);
    instance
      .post(`sewing_line/sewing_revise_season/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(
        `sewing_line/sewing_revise_style/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (style) => {
    debugger;
    var buyer = selectedBuyer.value?selectedBuyer.value: "0" ;
    var season = selectedSeason.value?selectedSeason.value: "0" ;
    
    instance
      .post(
        `sewing_line/sewing_revise_line/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
          
      )
      .then((res) => setLineOption(res.data.res));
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

  const getGridList = (byr, sgn, styl, line) => {
    

    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = byr ? byr : '0';
    var param2 = sgn ? sgn : '0';
    var param3 = styl ? styl : '0';
    var param4 = line ? line : '0';
    var param5 =  "0";
    var param6 = globalValue.userid;

    instance

      .post(
        "sewing_line/revisesewinginputapproval/?param1=" +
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

  debugger;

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
    debugger;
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
        // paddingLeft: "10px",
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        textAlign: "center"
        // paddingLeft: '0 8px'
      },
    },

  };

  const columns = [
    { name: "ID", selector: "id", hide: 2000, paddingRight: "3px" },
    {
      name: "View List",
    
      // paddingLeft: "10px",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-info  rounded-0 pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleIssue(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >
              <i className="fa fa-eye" aria-hidden="true"></i>
            </button>

          </li>
        </ul>
      ),
      wrap: false,
      width: "100px",
      grow: 2
    },
    
    {
      name: "Approval Status",
      width: "100px",
      center : true,
      selector: (row) =>
        row.isApproved === 1 ? (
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
    { name: "Reqested Date", width: "100px", selector: "requestdate", sortable: true , grow: 2  },
    { name: "Reqested By", width: "150px", selector: "requestedby", sortable: true , grow: 3  },
    { name: "Reqested Line", width: "120px", selector: "requestedline", sortable: true , grow: 3  },
    { name: "Buyer", selector: "buyer", sortable: true , grow: 3 },
    { name: "Season", selector: "season", sortable: true , grow: 3 },
    { name: "Style", selector: "style", sortable: true, wrap: true , grow: 3 },
    { name: "Operation", selector: "operation", sortable: true, wrap: true, grow: 2 },
    { name: "Job Title", selector: "jobTitle", sortable: true, wrap: true, grow: 4 },
    { name: "Challan No", width: "150px", selector: "challanNo", sortable: true, wrap: true, grow: 2 },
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

  const handleDelete = (row) => {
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
                    "CuttingRoomMagt/DeleteMaster",
                    JSON.stringify({ ...row, ...globalValue })
                  )
                  .then((res) => {
                    if (res) {
                      debugger;
                      toast.success("SuccessFully Deleted");
                      getGridList();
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

  const handleEdit = (row) => {
    history.push({
      pathname: "/store/sample-grn-issue-edit/" + row.requisitionid + '/' + row.id,
    });
  };

  const handleIssue = (row) => {
    history.push({
      pathname: "/sewing/view-revise-sewing/" + row.id,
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
                              getGridList(
                                e.value,
                                '0',
                               '0',
                               '0'
                              );
                              setSelectedSeason({ label: "", value: 0 });
                              setSelectedStyle({ label: "", value: 0 });
                              setSelectedPo({ label: "", value: 0 });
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
                                getGridList(
                                  selectedBuyer.value ? selectedBuyer.value : 0,
                                  e.value,
                                  '0',
                                  '0'
                                );

                                setSelectedStyle({ label: "", value: 0 });
                                setSelectedPo({ label: "", value: 0 });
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
                                getGridList(
                                 
                                  selectedBuyer.value ? selectedBuyer.value : 0,
                                  selectedSeason.value ? selectedSeason.value : 0,
                                  e.value,
                                  '0'
                                );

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
                      <label className="col-md-4  control-label">Line :</label>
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
                              options={lineOption}
                              onChange={(e) => {
                                setSelectedLine({
                                  label: e.label,
                                  value: e.value,
                                });
                                
                                getGridList(
                                 
                                  selectedBuyer.value ? selectedBuyer.value : '0',
                                  selectedSeason.value ? selectedSeason.value : '0',
                                  selectedStyle.value?selectedStyle.value:'0',
                                  e.value
                                );


                              
                              }}
                              value={{
                                value: selectedLine.value,
                                label: selectedLine.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    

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
              {/* <div className="form-row pt-2">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
        <br />
        {/* <AppBar position="static" color="default">
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        indicatorColor="primary"
                        textColor="primary"
                        // variant="fullWidth"
                        aria-label="full width tabs example"
                    >
                        <Tab label="All List" {...a11yProps(0)}
                            onClick={getOnclickMultiFum}
                        />
                        <Tab
                            label="Approved List"
                            {...a11yProps(1)}
                            onClick={getOnclickMultiFum2}
                        />
                    </Tabs>
                </AppBar> */}
        <TabPanel
          overflowY="hidden"
          value={value}
          index={0}
          dir={theme.direction}
        >
          <h5 className="mt-2 mb-2">All List</h5>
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
              <br />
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
