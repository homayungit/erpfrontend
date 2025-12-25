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
    if (callOption === 2) {
      getGridList();
    }
    // getApproveList();
    else getGridList();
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
  const [callOption, setCallOption] = useState(2);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [poOption, setPoOption] = useState(null);
  const [reqDate, setReqDate] = useState("");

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
  // const getOnclickMultiFum = () => {
  // //  getGridList();
  //   getPendingList();
  //   setCallOption(2);
  //   setRequisitionNo("");
  // };
  // const getOnclickMultiFum2 = () => {
  //   // getApproveList();
  //   // getApprovedList();
  //   setCallOption(1);
  //   setRequisitionNo("");
  // };

  const handleView = (id, Status) => {
    debugger;
    const win = window.open(
      "#/sample/ho-sample-bom/" + id + "/" + Status,
      "_blank"
    );
    win.focus();
  };

  const resetForm = (e) => {
    setReqDate("");
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: "" });
    setStyleOption([]);
    setSelectedYear({ label: "", value: "" });
    setYearOption([]);
    // getGridList("0", "0", "0", "0");
    getGridList("0", "0", "0", "0");
  };

  // const Search = (e) => {
  //   var param2 =
  //     requisitionNo === undefined ||
  //       requisitionNo === "" ||
  //       requisitionNo === null
  //       ? ""
  //       : requisitionNo;

  //   e.preventDefault();
  //   var data = {
  //     skip: (page - 1) * countPerPage + 1,
  //     take: page * countPerPage,
  //   };
  //   debugger;
  //   if (!param2) {
  //     toast.error("Please Enter Requisition No");
  //     return;
  //   }

  //   instance
  //     .post(
  //       `CuttingRoomMagt/MasterGridApproved/?param1=${param1 ? param1 : 2
  //       }+&param2=${param2}`,
  //       data
  //     )
  //     .then((res) => {
  //       if (param1 === 1) {
  //         setData2(res.data.res);
  //       } else setData(res.data.res);
  //     })
  //     .catch((err) => {
  //       if (param1 === 1) {
  //         setData2({});
  //       } else setData({});
  //     });
  // };

  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const handleClose = () => setShow(false);

  useEffect(() => {
   // getGridList("0", "0", "0", "0");
   getPendingList("0", "0", "0", "0");
    GetUserDeletepermission();
    loadBuyerOptions("0");
    loadReqOptions("0");
 // }, [callOption, page]);
}, [page]);

  const loadReqOptions = (req) => {
    // setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);

    instance
      .post(`hoRequisition/get_sample_req/${encodeURIComponent(req)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = (req) => {
    instance
      .post(`hoRequisition/get_sample_buyer/${req}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadYears = (req, buyer) => {
    instance
      .post(`hoRequisition/get_sample_year/${req}/${buyer}`)
      .then((res) => setYearOption(res.data.res));
  };

  const handleChangeBuyer = (req, buyer, year) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption(null);
    instance
      .post(
        `hoRequisition/get_sample_season/${encodeURIComponent(
          req
        )}/${encodeURIComponent(buyer)}/${encodeURIComponent(year)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (req, buyer, year, season) => {
    setSelectedStyle({ label: "", value: 0 });

    instance
      .post(
        `hoRequisition/get_sample_style/${encodeURIComponent(
          req
        )}/${encodeURIComponent(buyer)}/${encodeURIComponent(
          year
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (style) => {
    debugger;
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

  const getGridList = (reqId, byr, year, sgn, styl) => {
    
    if(callOption==1){
     
      var data1 = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };

      var param1 = reqId ? reqId : "0";
      var param2 = byr ? byr : "0";
      var param3 = year ? year : "0";
      var param4 = sgn ? sgn : "0";
      var param5 = styl ? styl : "0";
      var param6 = globalValue.userid;

      instance

        .post(
          "hoRequisition/GET_ho_sample_bom_approved_GRID/?param1=" +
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
          data1
        )
        .then((res) => {
          setData2(res.data.res);
        })
        .catch((err) => {
          setData2({});
        });

    }else{
 
      debugger;
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };

      var param1 = reqId ? reqId : "0";
      var param2 = byr ? byr : "0";
      var param3 = year ? year : "0";
      var param4 = sgn ? sgn : "0";
      var param5 = styl ? styl : "0";
      var param6 = globalValue.userid;

      instance

        .post(
          "hoRequisition/GET_ho_sample_bom_pending_GRID/?param1=" +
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
    }
  };

  const getApprovedList = (reqId, byr, year, sgn, styl) => {
    debugger
        setCallOption(1);
        setRequisitionNo("");

      var data1 = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };
    
      var param1 = reqId ? reqId : '0';
      var param2 = byr ? byr : '0';
      var param3 = year?year:'0'
      var param4 = sgn ? sgn : '0';
      var param5 = styl ? styl : '0';
      var param6 = globalValue.userid;
  
      instance
  
      .post(
        "hoRequisition/GET_ho_sample_bom_approved_GRID/?param1=" +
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
        data1
      )
        .then((res) => {
          setData2(res.data.res);
        })
        .catch((err) => {
          setData2({});
        });

    
   
  };

  const getPendingList = (reqId, byr, year, sgn, styl) => {
    
        setCallOption(2);
        setRequisitionNo("");
      debugger;
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };
  
      var param1 = reqId ? reqId : '0';
      var param2 = byr ? byr : '0';
      var param3 = year?year:'0'
      var param4 = sgn ? sgn : '0';
      var param5 = styl ? styl : '0';
      var param6 = globalValue.userid;
  
      instance
  
        .post(
          "hoRequisition/GET_ho_sample_bom_pending_GRID/?param1=" +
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

  // const getApproveList = (reqId, byr, year, sgn, styl) => {
  //   var data1 = {
  //     skip: (page - 1) * countPerPage + 1,
  //     take: page * countPerPage,
  //   };

  //   var param1 = reqId ? reqId : '0';
  //   var param2 = byr ? byr : '0';
  //   var param3 = year?year:'0'
  //   var param4 = sgn ? sgn : '0';
  //   var param5 = styl ? styl : '0';
  //   var param6 = globalValue.userid;

  //   instance

  //   .post(
  //     "hoRequisition/GET_ho_sample_bom_approved_GRID/?param1=" +
  //     param1 +
  //     "&param2=" +
  //     param2 +
  //     "&param3=" +
  //     param3 +
  //     "&param4=" +
  //     param4 +
  //     "&param5=" +
  //     param5 +
  //     "&param6=" +
  //     param6,
  //     data1
  //   )
  //     .then((res) => {
  //       setData2(res.data.res);
  //     })
  //     .catch((err) => {
  //       setData2({});
  //     });
  // };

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
    // { name: "ID", selector: "id", hide: 2000, paddingRight: "3px" },
    {
      name: "",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-info rounded-0"
              onClick={() => handleView(row.id, "pending")}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>
          </li>
        </ul>
      ),
      wrap: false,
      width: "150px",
    },

    {
      name: "Req. Date",
      width: "170px",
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
      name: "Material Requisition No",
      width: "150px",
      wrap: true,
      selector: "merchantreqno",
      sortable: true,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      width: "100px",
      center: true,
    },
    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      width: "100px",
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
    { name: "R3 Code", selector: "model", sortable: true, wrap: true, grow: 2 },
    { name: "Sample QTY", selector: "smpqty", sortable: true, width: "80px" },
  ];

  const columns2 = [
    // { name: "ID", selector: "id", hide: 2000, paddingRight: "3px" },
    {
      name: "",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-info rounded-0"
              onClick={() => handleView(row.id, "approved")}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>
          </li>
        </ul>
      ),
      wrap: false,
      width: "150px",
    },

    {
      name: "Req. Date",
      width: "170px",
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
      name: "Material Requisition No",
      width: "150px",
      wrap: true,
      selector: "merchantreqno",
      sortable: true,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      width: "100px",
      center: true,
    },
    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      width: "100px",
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
    { name: "R3 Code", selector: "model", sortable: true, wrap: true, grow: 2 },
    { name: "Sample QTY", selector: "smpqty", sortable: true, width: "80px" },
  ];

  const handleEdit = (row) => {
    history.push({
      pathname:
        "/store/sample-grn-issue-edit/" + row.requisitionid + "/" + row.id,
    });
  };

  const handleIssue = (row) => {
    history.push({
      pathname: "/store/material-transfer-requisition/" + row.id,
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
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadReqOptions(val);
                              }
                            }}
                            onChange={(e) => {
                              setSelectedReq({
                                label: e.label,
                                value: e.value,
                              });
                              loadBuyerOptions(e.value);

                              setSelectedBuyer({ label: "", value: 0 });
                              setSelectedSeason({ label: "", value: 0 });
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
                              loadYears(selectedReq.value, e.value);

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });

                              setSelectedSeason({ label: "", value: 0 });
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
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Year:</label>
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
                            options={yearOption}
                            onChange={(e) => {
                              handleChangeBuyer(
                                selectedReq.value ? selectedReq.value : "0",
                                selectedBuyer.value,
                                e.value
                              );
                              setSelectedYear({
                                label: e.label,
                                value: e.value,
                              });

                              setSelectedSeason({ label: "", value: 0 });
                              setSelectedStyle({ label: "", value: 0 });
                            }}
                            value={{
                              value: selectedYear.value,
                              label: selectedYear.label,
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
                                handleChangeSeason(
                                  selectedReq.value ? selectedReq.value : "0",
                                  selectedBuyer.value,
                                  selectedYear.label,
                                  e.value
                                );

                                setSelectedStyle({ label: "", value: 0 });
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
                  <div className="pull-left" style={{ marginRight: "1.5em" }}>
                    <button
                      style={{ borderRadius: "5px" }}
                      type="button"
                      className="btn btn-info ml-3"
                      onClick={() => {
                        getGridList(
                          selectedReq.value,
                          selectedBuyer.value,
                          selectedYear.label,
                          selectedSeason.value,
                          selectedStyle.value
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
        <AppBar position="static" color="default">
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        indicatorColor="primary"
                        textColor="primary"
                        // variant="fullWidth"
                        aria-label="full width tabs example"
                    >
                        <Tab label="Pending List" {...a11yProps(0)}
                           // onClick={getOnclickMultiFum}
                            onClick={()=>{  getPendingList()}}
                        />
                        <Tab
                            label="View List"
                            {...a11yProps(1)}
                            // onClick={getOnclickMultiFum2}
                            onClick={()=>{  getApprovedList()}}
                           
                        />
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
          {/* <h5 className="mt-2">View List</h5> */}
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <DataTable
                style={{ overflow: "hidden" }}
                title="Process Bulletin List"
                columns={columns2}
                 data={data2.items}
               // data={data.items}
                highlightOnHover
                pagination
                paginationServer
                paginationTotalRows={data2.totalCount}
             //  paginationTotalRows={data.totalCount}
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
