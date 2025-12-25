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

function QuiltingRequisitionList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/additional/receive-cut-parts");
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
  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [page, setPage] = useState(1);
  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({label: "", value: "",});
  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({label: "", value: "", });
  const [section, setSection] = useState([]);
  const [selectedSection, setSelectedSection] = useState({label: "", value: "", });
            
           
         



      const loadCompany = ()=>{
           instance
                  .post(`Common/GetDropDownCompany`)
                  .then((res) => setCompanyValue(res.data.res));
      }
  
  const loadFloor = (companyid) => {
    debugger
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });

    return instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyid)}`)
      .then((res) => {
        setFloor(res.data.res)
      });
  };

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
    loadCompany();
    // loadDataList();
    loadReqOptions('0');
    GetUserDeletepermission();
    loadBuyerOptions();
    loadSection();
    setTimeout(function () {
      $("#full-width-tab-0").trigger("click");
    }, 100);
  }, []);

    const loadSection = () => {
      debugger
      return instance
        .post(`style_additional/get_additional_operation_by_user/${globalValue.userid}`)
        .then((res) => {
          var result = res.data.res;
          if(result){
            setSelectedSection({label:result[0].label,value:result[0].value});
            setSection(result);
            loadDataList(result[0].value)
          }
          
        });
    };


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

    setTimeout(function () {
      $("#full-width-tab-0").trigger("click");
    }, 20);
  };


  const handleClose = () => setShow(false);


  const loadReqOptions = (search) => {
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    var search = search == undefined || search == "" ? '0' : search;
    instance
      .post(
        `quilting/get_quilting_req_no/${encodeURIComponent(search)}`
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
        `quilting/get_quilting_style/${encodeURIComponent(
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
        `quilting/get_quilting_po/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          selectedSeason.value
        )}/${encodeURIComponent(style)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const handleReqReport = (row) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "StoreRoom/QuiltingRequisitionAndIssue/QuiltingIssue.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&RequisitionId=" +
      row.id ;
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
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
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

  const countPerPage = 15;
  const loadDataList = async (section) => {
    debugger;
    if(section){
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };
  
      var param1 = selectedCompany.value ? selectedCompany.value : 0;
      var param2 = selectedFloor.value ? selectedFloor.value : 0;
      var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
      var param4 = selectedSeason.value ? selectedSeason.value : 0;
      var param5 = selectedStyle.value ? selectedStyle.value : 0;
      var param6 = section ? section : 0;
    
  
      await instance
  
        .post(
          "style_additional/receiveCutParts/?param1=" +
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
          var result = res.data.res
          if(result){
            setData(res.data.res);
          }else{
            toast.error("No Data Found")
          }
          
         

        })
        .catch((err) => {
          setData({});
        });
    }else{
      toast.error("You dont have permission to any section")
    }
    
  };



  const getGridList = async () => {
    setFilterApprovedList(false);

    var param1 = selectedReq.value ? selectedReq.value : 0;
    var param2 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param3 = selectedSeason.value ? selectedSeason.value : 0;
    var param4 = selectedStyle.value ? selectedStyle.value : 0;
    var param5 = selectedPo.value ? selectedPo.value : 0;
    var param6 = reqDate == undefined || reqDate == "" ? 0 : reqDate;
    debugger;
    await instance
      .post(
        "quilting/Quilting_Requisition_Grid/?param1=" +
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
          param6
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
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",

      },
    },
  };

  const columns = [
    {
      name: "Action",
      center: true,
      width: "80px",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            

           <button
              className="btn btn-outline-secondary pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleReqReport(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-file-pdf-o"></i>{" "}
            </button>

             {/* <button
              className="btn btn-outline-primary pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>{" "}
            </button> */}
            {isdeletePermit === true && (
              <button
                className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}

          </li>
        </ul>
      ),
      wrap: false,
    },
    

    {
      name: "ID",
      selector: "id",
      center: true,
      width: "150px",
      hide: 2000,
    },
    {
      name: "Send To",
      selector: "section",
      sortable: true,

      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    {
      name: "Send Number",
      selector: "sendnumber",
      sortable: true,
      width: "250px", 
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    

    {
      name: "Send Date",
      selector: "senddate",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    {
      name: "Send By",
      selector: "fullname",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    {
      name: "Total Bundle",
      selector: "totalbundle",
      sortable: true,
      center: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    {
      name: "Total Qty",
      selector: "quantity",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    {
      name: "Status",
      selector: "isComplete",
      center:true,
      selector: (rowData) => (
        <div
        style={{
          display: "flex",
          justifyContent: "center",   // centers horizontally
          alignItems: "center",       // centers vertically
          height: "30px",
          width: "80px",
          textAlign: "center",
          color: rowData.isComplete > 0 ? "white" : "red",
          backgroundColor: "rgb(0 255 2)",
          fontWeight: "bold",
        }}
        >
          {rowData.isComplete > 0 ?'Received':'Pending'}
        </div>
      ),
    },
  ];
 

  const handleDelete = (row) => {

    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
      isCheck: 0,
      detailData : [],
      ...globalValue,
    };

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
                    "quilting/CreateUpdateMaster",
                    JSON.stringify(finaldata)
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
      pathname:
        "/quilting/quilting-requisition-edit/" + row.id,
    });
  };

  return (
    <Fragment>
      <div className="col-md-2">
        <button
          id="btnAddNew"
          className="btn btn-primary"
          type="button"
          onClick={AddNew}
          style={{marginTop:"-20px",marginLeft:"-20px"}}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
      </div>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">

              <div className="col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Section :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="buyerId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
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
                            options={section ? section : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedSection({
                                  label: val.label,
                                  value: val.value,
                                }),
                              )
                            }
                            value={{
                              label: selectedSection.label,
                              value: selectedSection.value,
                            }}
                            isDisabled ={section.length==1?true:false} 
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
                    <label className="control-label"> Company: </label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={company ? company : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              //setSizeOption(null),

                              loadFloor(val.label),
                              setSelecteCompany({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedCompany.label,
                            value: selectedCompany.value,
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
                    <label className="control-label"> Floor: </label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={floor ? floor : []}
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              //setSizeOption(null),

                              setSelecteFloor({
                                label: val.label,
                                value: val.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedFloor.label,
                            value: selectedFloor.value,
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
                

                <div className="form-group col-md-12">
                  <div className="pull-right">
                    <button
                      id="Search"
                      className="btn btn-info"
                    
                      onClick={()=>{
                        loadDataList(selectedSection.value)
                      }}
                    >
                      <i className="fa fa-search"> </i> Find
                    </button>
                  </div>
                  <div className="pull-right">
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            
            </div>
          </div>
        </div>
     
 {data?.items ? (
     <div className="tab-content">
          <div
            className="tab-pane fade show active"
            id="home"
            style={{ marginTop: "2px" }}
          >
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <DataTable
                  title="Process Bulletin List"
                  columns={columns}
                  data={data.items}
                  highlightOnHover
                  pagination
                  paginationServer
                  paginationTotalRows={data.totalCount}
                  paginationPerPage={countPerPage}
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
          </div>
        </div>
) : (
  <LoaderBar />
)}

      </div>
    </Fragment>
  );
}

export default QuiltingRequisitionList;
