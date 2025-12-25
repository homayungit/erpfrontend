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
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";

function QuiltingProductionList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const countPerPage = 15;
 const [page, setPage] = useState(1);

  const AddNew = () => {
    history.push("/quilting/create-quilting-entry");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const [tableData, setTableData] = useState([]);
  const [mli, setMli] = useState(null);
  const [show, setShow] = useState(false);
  const [value, setValue] = React.useState(0);
  const [data, setData] = useState({});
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
  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [shouldSearch, setShouldSearch] = useState(false); // NEW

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

  useEffect(() => {


    
    loadReqOptions();
    GetUserDeletepermission();
    loadBuyerOptions();
    Search('0','0','0','0');
    // setTimeout(function () {
    //   $("#full-width-tab-0").trigger("click");
    // }, 100);
  }, []);

  // useEffect(() => {
  //   getApproveList();

  //   loadBuyerOptions();
  //   // loadReqOptions();
  // }, [pageApp]);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const resetForm = (e) => {
    setReqDate("");
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
 Search('0','0','0','0');
 setTimeout(() => {
  
    $("#full-width-tab-0").trigger("click");
  }, 10); // Or 10–20ms for extra safety
  };

  // useEffect(() => {
  //   getGridList();
  // }, []);
  // useEffect(() => {
  //   getGridList();
  // }, [page, pageApp]);

  // useEffect(() => {
  //   getApproveList();
  // }, []);
  // useEffect(() => {
  //   getApproveList();
  // }, [pageApp]);

  const handleClose = () => setShow(false);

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

  const handleReqReport = (row) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "StoreRoom/RequisitionAndIssu/RequisitionAndIssu.aspx?";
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

  const handleReqReportDetails = (row) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "StoreRoom/RequisitionAndIssuDetails/RequisitionAndIssuDetails.aspx?";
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

  const GetUserDeletepermission = async () => {
    // debugger;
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

  const Search = ( buyer, season,style,po) => {
    debugger;

     setData({});

    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // var param1 = selectedBuyer.value ? selectedBuyer.value : 0;
    // var param2 = selectedSeason.value ? selectedSeason.value : 0;
    // var param3 = selectedStyle.value ? selectedStyle.value : 0;
    // var param4 = selectedPo.value ? selectedPo.value : 0;
    // var param5 = reqDate == undefined || reqDate == "" ? 0 : reqDate;
    // var param6 = '0'
    var param1 = buyer;
    var param2 = season;
    var param3 = style;
    var param4 = po;
    var param5 = '0';
    var param6 = '0'

    instance
        .post(
          "quilting/Quilting_Production_GRID/?param1=" +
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
          // JSON.stringify(data)
        )
        .then((res) => {
          debugger;
          setData((f) => res.data.res);
          debugger;
        })
        .catch((err) => {
          setData({});
        });

  };
  const getGridList = async () => {


    // var param1 = selectedReq.value ? selectedReq.value : 0;
    var param1 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param2 = selectedSeason.value ? selectedSeason.value : 0;
    var param3 = selectedStyle.value ? selectedStyle.value : 0;
    var param4 = selectedPo.value ? selectedPo.value : 0;
    var param5 = reqDate == undefined || reqDate == "" ? 0 : reqDate;
    var param6 = '0'
    // console.log(data)
    debugger;
    await instance
      .post(
        "quilting/Quilting_Production_GRID/?param1=" +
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
        //data
      )
      .then((res) => {
        debugger;
        setData((f) => res.data.res);
        debugger;
      })
      .catch((err) => {
        setData({});
      });
  };

  const customStyles = {
    headCells: {
      style: {
        // fontSize: "10px",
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
      name: "Action",
      // left: true,
      center: true,
      width: "170px",
      selector: (row) => (
        <ul className="list-inline m-0">
  <li className="list-inline-item">
    <button
      className="btn btn-primary rounded-0"
      onClick={() => handleReqReportDetails(row)}
      type="button"
      data-toggle="tooltip"
      data-placement="top"
      title="Report"
    >
      <i className="fa fa-eye fa-sm"></i>
    </button>
    <button
      className="btn btn-success rounded-0"
      onClick={() => handleEdit(row)}
      type="button"
      data-toggle="tooltip"
      data-placement="top"
      title="Edit"
    >
      <i className="fa fa-edit fa-sm"></i>
    </button>
  </li>
</ul>

      ),
      wrap: false,
    },
    
    {
      name: "ID",
      selector: "id",
      center: true,
      // width: "150px",
      hide: 2000,
    },
    {
      name: "Production Start Date",
      selector: "productionStartDate",
      sortable: true,
      // width: "200px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
  
    
    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      // width: "150px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Season",
      selector: "season",
      sortable: true,
      // width: "160px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Style",
      selector: "style",
      sortable: true,
      // width: "150px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Buydate",
      selector: "buyDate",
      sortable: true,
      // width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Po",
      selector: "po",
        // width: "100px", // added line here
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Color",
      selector: "color",
      sortable: true,
      // width: "150px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    // {
    //   name: "Order QTY (pcs)",
    //   selector: "orderqty",
    //   sortable: true,
    //   width: "100px", // added line here
    //   headerStyle: (selector, id) => {
    //     return { textAlign: "center" }; // removed partial line here
    //   },
    // },

    {
      name: "Production Qty (yds)",
      selector: "productionqty",
      sortable: true,
      // width: "100px", // added line here
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    // {
    //   name: "Issue qty(yds)",
    //   selector: "issueQty",
    //   sortable: true,
    //   width: "100px", // added line here
    //   headerStyle: (selector, id) => {
    //     return { textAlign: "center" }; // removed partial line here
    //   },
    // },
    // {
    //   name: "Balance (yds)",
    //   selector: "balance",
    //   sortable: true,
    //   width: "100px", // added line here
    //   headerStyle: (selector, id) => {
    //     return { textAlign: "center" }; // removed partial line here
    //   },
    // },
  ];



  const handleEdit = (row) => {
    history.push({
      pathname:
        "/quilting/edit-quilting-entry/" + row.id,
    });
  };

  return (
    <Fragment>
       <button
       style={{marginTop:"-12px"}}
          //  style={{height:"30px", width:"50px"}}
          id="btnAddNew"
          className="btn btn-primary"
          type="button"
          onClick={AddNew}
        >Add New</button>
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
              <div className="form-row pt-3">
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
                                //  getGridList();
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
                                handleChangeStyle(e.value);
                                //  getGridList();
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
                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Po :</label>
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
                              options={poOption}
                              onChange={(e) => {
                                setSelectedPo({
                                  label: e.label,
                                  value: e.value,
                                });
                               
                              }}
                              value={{
                                value: selectedPo.value,
                                label: selectedPo.label,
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
                  <div className="pull-left" style={{ marginRight: ".5em" }}>
                    <button
                      id="Search"
                      className="btn btn-info"
                      onClick={()=>{Search(
                          selectedBuyer.value ? selectedBuyer.value : 0,
                          selectedSeason.value ? selectedSeason.value : 0,
                          selectedStyle.value ? selectedStyle.value : 0,
                          selectedPo.value ? selectedPo.value : 0
                      )}}
                    >
                      <i className="fa fa-search"> </i> Find
                    </button>
                  </div>
                  <div className="pull-left">
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
       
            </div>
          </div>
        </div>
        <br />
       
       
          <Grid overflowY="hidden" container spacing={1}>
            <Grid item xs={12}>
               {data?.items ? (
                             <DataTable
                               style={{ overflow: "scroll" }}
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
                               striped
                               responsive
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
      
        
      </div>
    </Fragment>
  );
}

export default QuiltingProductionList;
