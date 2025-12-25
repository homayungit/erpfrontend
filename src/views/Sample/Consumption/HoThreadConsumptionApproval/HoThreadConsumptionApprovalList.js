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

function HoThreadConsumptionApprovalList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/CuttingRoomManagement/CuttingFabricsRequisitionCreate");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const [pageApp, setPageApp] = useState(1);
  const countPerPageApp = 15;
  const [tableData, setTableData] = useState([]);
  const [mli, setMli] = useState(null);
  const [show, setShow] = useState(false);
  const [value, setValue] = React.useState(0);
  const [data, setData] = useState({});
  const [data2, setData2] = useState({});
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [selectedPo, setSelectedPo] = useState({ label: "", value: 0 });
  const [reqDate, setReqDate] = useState("");
  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [reqNoOption, setReqNoOption] = useState([]);
  const [selectedReqNo, setSelectedReqNo] = useState({
    label: "",
    value: "",
  });
      const [yearOption, setYearOption] = useState([]);
      const [selectedYear, setSelectedYear] = useState({
        label: "",
        value: "",
      });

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
    loadreq('0');
    GetUserDeletepermission();
    loadBuyerOptions('0');
    setTimeout(function () {
      $("#full-width-tab-0").trigger("click");
    }, 100);

  }, []);

    const loadreq = (req) => {
      instance.post(`HoThread/get_ho_thread_requisition_no_complete/${req}`).then((res) => {
        setReqNoOption(res.data.res);
      });
    };






  const resetForm = (e) => {
    setReqDate("");
    setSelectedReqNo({ label: "", value: "" });
    setSelectedYear({ label: "", value: "" });
    setYearOption([]);
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    if (filterApprovedList == true) {
      
        setPage(1)
      getApproveList();
    } else {
    setPageApp(1);
      getGridList();
    }
  };

  useEffect(() => {
    getGridList();

  }, [page]);

  useEffect(() => {
    getApproveList();

  }, [pageApp]);




  // ------------------------
  const getGridPendingList = async (tabNumner, reset) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = selectedReqNo.value ? selectedReqNo.value : "0";
    var param2 = selectedBuyer.value ? selectedBuyer.value : "0";
    var param3 = selectedYear.value ? selectedYear.value : "0";
    var param4 = selectedSeason.value ? selectedSeason.value : "0";
    var param5 = selectedStyle.value ? selectedStyle.value : "0";
    var vMethodType = "";

    if (parseInt(tabNumner) == 0) {
      vMethodType = "Ho_Thread_Consumption_Pending_Grid";
    } else {
      vMethodType = "Ho_Thread_Consumption_Complete_Grid";
    }

    await instance
      .post(
        "HoThread/" +
        vMethodType +
        "/?param1=" +
        param1 +
        "&param2=" +
        param2 +
        "&param3=" +
        param3 +
        "&param4=" +
        param4 +
        "&param5=" +
        param5,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const getGridListForReset = async () => {
    var data = {
      skip: 1,
      take: 15,
    };
  
    var param1 = "0";
    var param2 = "0";
    var param3 = "0";
    var param4 = "0";
    var param5 = "0";

    await instance
      .post(
        "HoThread/GetGridGeneralItemReqApp/?param1=" +
        param1 +
        "&param2=" +
        param2 +
        "&param3=" +
        param3 +
        "&param4=" +
        param4 +
        "&param5=" +
        param5,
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
  //--------------------------


  const loadBuyerOptions = (reqno) => {
        instance
          .post(`HoThread/get_ho_thread_buyer_complete/${reqno ? reqno : "0"}`)
          .then((res) => {
            setBuyerOption(res.data.res);
          });
  };


  const loadYear = (reqno, buyer) => {
        instance
          .post(`HoThread/get_ho_thread_year_complete/${reqno ? reqno : "0"}/${buyer}`)
          .then((res) => {
            setYearOption(res.data.res);
          });
      };

  
      const handleChangeBuyer = (req, buyer, year) => {
        instance
          .post(
            `HoThread/get_ho_thread_season_complete/${encodeURIComponent(req)}/${encodeURIComponent(buyer)}/${encodeURIComponent(year)}`
          )
          .then((res) => {
            setSeasonOption(res.data.res);
          });
      };




    const loadStyle = ( req, buyerId, year, seasonId) => {
      return instance
        .post(
          `HoThread/get_ho_thread_style_complete/${encodeURIComponent(req)}/${encodeURIComponent(buyerId)}/${encodeURIComponent(year )}/${encodeURIComponent(seasonId)}`
        )
        .then((res) => {
          setStyleOption(res.data.res);
        });
    };

    const sendToKafka = (row)=>{
      return instance
        .post(
          `HoThread/get_thread_consumption_data_for_kafka/${encodeURIComponent(row.id)}/${encodeURIComponent(row.versionNo)}/${encodeURIComponent(row.factoryVersionNo)}`
        )
        .then((res) => {
          toast.success("Data Successfully sent to Kafka");
        });
    }


  const handleReqReport = (row, Status,hoVersion,FcVersion) => {
    debugger
    const win = window.open(
      "/#/consumption/thread-consumption-approval-view/" + row.id +Status +"/"+ hoVersion +"/"+ FcVersion, 
      "_blank"
    );
    win.focus();
  };

  const GetUserDeletepermission = async () => {
    //debugger;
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



  const Search = () => {
    debugger
   
  
    //debugger;
    // e.preventDefault();
   


    // var param1 =
    //     selectedBuyer.label === undefined ||
    //     selectedBuyer.label === "" ||
    //     selectedBuyer.label === null
    //       ? 0
    //       : selectedBuyer.label;

    // var param1 = selectedReq.value ? selectedReq.value : 0;
    var param1 =  selectedReqNo.value ?  selectedReqNo.value : 0;
    var param2 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param3 = selectedSeason.value ? selectedSeason.value : 0;
    var param4 = selectedStyle.value ? selectedStyle.value : 0;
    var param5 = selectedPo.value ? selectedPo.value : 0;
    var param6 = reqDate == undefined || reqDate == "" ? 0 : reqDate;

    if (filterApprovedList == true) {
      setData2({});
          var data1 = {
      skip: (pageApp - 1) * countPerPageApp + 1,
      take: pageApp * countPerPageApp,
    };

      instance
        .post(
          "HoThread/GET_ho_thread_approval_done_GRID/?param1=" +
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
          JSON.stringify(data1)
        )
        .then((res) => {
          setData2((f) => res.data.res);
          //debugger;
        })
        .catch((err) => {
          setData2({});
        });
    } else {
         setData({});

       var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };


      instance
        .post(
          "HoThread/GET_ho_thread_approval_pending_GRID/?param1=" +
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
          JSON.stringify(data)
        )
        .then((res) => {
          setData((f) => res.data.res);
          //debugger;
        })
        .catch((err) => {
          setData({});
        });
    }
  };

  const getGridList = async () => {
    debugger
    //  setData({});
      setData2({});
    setFilterApprovedList(false);
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
   
    // var param1 = selectedReq.value ? selectedReq.value : 0;
     var param1 = selectedReqNo.value ?  selectedReqNo.value :0;
    var param2 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param3 = selectedSeason.value ? selectedSeason.value : 0;
    var param4 = selectedStyle.value ? selectedStyle.value : 0;
    var param5 = selectedPo.value ? selectedPo.value : 0;
    var param6 = reqDate == undefined || reqDate == "" ? 0 : reqDate;
    // console.log(data)
    //debugger;
    await instance
      .post(
        "HoThread/GET_ho_thread_approval_pending_GRID/?param1=" +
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
        setData((f) => res.data.res);
        //debugger;
      })
      .catch((err) => {
        setData({});
      });
  };


  const getApproveList = async () => {
     setData({});
      //  setData2({});
    setFilterApprovedList(true);
    var data1 = {
      skip: (pageApp - 1) * countPerPageApp + 1,
      take: pageApp * countPerPageApp,
    };

    var param1 = selectedReqNo.value ? selectedReqNo.value : 0;
    var param2 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param3 = selectedSeason.value ? selectedSeason.value : 0;
    var param4 = selectedStyle.value ? selectedStyle.value : 0;
    var param5 = selectedPo.value ? selectedPo.value : 0;
    var param6 = reqDate == undefined || reqDate == "" ? 0 : reqDate;
    // console.log(data)
    //debugger;
    await instance
      .post(
        "HoThread/GET_ho_thread_approval_done_GRID/?param1=" +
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
        setData2((f) => res.data.res);
        //debugger;
      })
      .catch((err) => {
        setData2({});
      });
  };

  // const customStyles = {
  //   headCells: {
  //     style: {
  //       // fontSize: "10px",
  //       fontSize: "10px",
  //       fontWeight: "300",
  //       textTransform: "uppercase",
  //       backgroundColor: "#3c8dbc",
  //       color: "#FFF",
        
  //       // paddingLeft: '0 8px'
  //     },
  //   },
  // };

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
    cells: {
      style: {
        paddingLeft: '0px', 
        paddingRight: '8px',
        
      },
    },
  };

  const columns = [
    // {
    //   name: "Action",
    //   // left: true,
    //   left: true,
    //   width: "300px",
    //   selector: (row) => (
    //     <ul className="list-inline m-0 p-0" style={{ marginLeft: 0 }}>
    //       <li className="list-inline-item">
    //       <button
    //           className="btn btn-danger rounded-0 me-1"
    //           onClick={() => handleApproved(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Approved"
    //         >Remove
    //         </button>

    //         <button
    //           className="btn btn-success rounded-0 me-1"
    //           onClick={() => handleApproved(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Approved"
    //         >Approve
    //         </button>
    //         <button
    //           className="btn btn-info rounded-0"
    //           onClick={() => handleReqReport(row,"/Pending")}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Report"
    //         >
    //           <i className="fa fa-eye"></i>
    //         </button>

    //       </li>
    //     </ul>
    //   ),
    //   wrap: false,
    // },

 

    {
      name: "Action",
      left: true,
      width: "380px",
      selector: (row) => (
        <ul className="list-inline m-0 p-0" style={{ marginLeft: 0 }}>
          <li className="list-inline-item">
            <button
              className="btn btn-danger rounded-0 me-1"
              onClick={() => changedata(row, row.versionNo, row.factoryVersionNo)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Change"
            >
              Change
            </button>
    
            <button
              className="btn btn-success rounded-0 me-1"
              onClick={() => handleApproved(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Approve"
            >
              Approve
            </button>
    
            {/* <button
              className="btn btn-info rounded-0"
              onClick={() => handleReqReport(row, "/Pending",row.versionNo, row.factoryVersionNo)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
              
            </button> */}

                <button
        onClick={() => handleReqReport(row, "/Pending",row.versionNo, row.factoryVersionNo)}
      type="button"
      className="btn btn-outline-danger btn-md"
    >
      <i className="fa fa-eye"></i>
    </button>

         <button
      onClick={() =>handleView(row) }
      type="button"
      className="btn btn-outline-primary btn-md"
    >
        <i className="fa fa-file-pdf-o"></i>
    
    </button>

          </li>
        </ul>
      ),
      wrap: false,
    },
    {
      name: "Requisition No",
      selector: "threadReqNo",
      wrap: true,
      width: "200px",
    },
       {
      name: "Ho Version",
      selector: "versionNo",
      wrap: true,
      width: "110px",
    },
    {
      name: "FC Version",
      selector: "factoryVersionNo",
      wrap: true,
      width: "110px",
    },
    {
      name: "Requisition Date",
      selector: "createdOn",
      wrap: true,
      width: "170px",
    },
    {
      name: "buyer",
      selector: "buyerName",
     
      wrap: true,
    },
    {
      name: "season",
      selector: "seasonName",
      wrap: true,
    },
    {
      name: "Year",
      selector: "yearName",
      wrap: true,
    },
    {
      name: "Style",
      selector: "styleName",
      wrap: true,
    },
  
    {
      name: "Buy Date",
      selector: "buyDate",
      wrap: true,
    },
    {
      name: "Base Size",
      selector: "baseSize",
      wrap: true,
    },
    
  ];



  const columns2 = [
    {
      name: "Action",
      width: "370px", // added line here
   
      selector: (row) => (
       <div className="d-flex gap-2" style={{ paddingLeft: 0, marginLeft: 0 }}>
        
          <button
        onClick={() => handleReqReport(row, "/Approved",row.versionNo, row.factoryVersionNo)}
      type="button"
      className="btn btn-outline-danger btn-md"
    >
      <i className="fa fa-eye"></i>
    </button>

         <button
      onClick={() =>handleView(row) }
      type="button"
      className="btn btn-outline-primary btn-md"
    >
        <i className="fa fa-file-pdf-o"></i>
    
    </button>

        <button
              className="btn btn-danger rounded-0 me-1"
              onClick={() => version(row, row.versionNo, row.factoryVersionNo)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Change"
            >
              Version
            </button>
            <button
              className="btn btn-success rounded-0 me-1"
              onClick={() => sendToKafka(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Change"
            >
              Send To Kafka
            </button>
       </div>
      ),
    },

    {
      name: "Requisition No",
      selector: "threadReqNo",
      wrap: true,
      width: "250px",
    },
       {
      name: "Ho Version",
      selector: "versionNo",
      wrap: true,
      width: "100px",
    },
    {
      name: "FC Version",
      selector: "factoryVersionNo",
      wrap: true,
      width: "100px",
    },
    {
      name: "Requisition Date",
      selector: "createdOn",
      wrap: true,
      width: "150px",
    },
    {
      name: "buyer",
      selector: "buyerName",
      wrap: true,
    },
    {
      name: "season",
      selector: "seasonName",
      wrap: true,
    },
    {
      name: "Year",
      selector: "yearName",
      wrap: true,
       width: "50px", // added line here
    },
    {
      name: "Style",
      selector: "styleName",
      wrap: true,
    },
  
    {
      name: "Buy Date",
      selector: "buyDate",
      wrap: true,
    },
    // {
    //   name: "Base Size",
    //   selector: "baseSize",
    //   wrap: true,
    // },
  

  ];

const changedata = (row, hoVersion,FcVersion)=>{
  // const win = window.open(
  //   "/#/sample/ho-thread-consumption-edit/" + row.id ,
  //   "_blank"
  // );
  // win.focus();
  history.push({
    pathname: "/sample/ho-thread-consumption-edit/" +  row.id +"/"+ hoVersion +"/"+ FcVersion,
  });
}

const version = (row, hoVersion,FcVersion)=>{
  // const win = window.open(
  //   "/#/sample/ho-thread-consumption-edit/" + row.id ,
  //   "_blank"
  // );
  // win.focus();
   debugger;
  history.push({
   
    pathname: "/consumption/ho-thread-consumption-version/" +  row.id +"/"+ hoVersion +"/"+ FcVersion,
  });
}

  const handleApproved = (row) => {
    debugger
    confirmAlert({
          customUI: ({ onClose }) => {
            return (
              <div className="alert alert-success">
                <h1>Are you sure?</h1>
                <p>You want to Approve this record?</p>
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    instance
                      .post(
                        `HoThread/approve_ho_thread_consumption/${encodeURIComponent(row.id)}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(row.versionNo)}/${encodeURIComponent(row.factoryVersionNo)}`
                      )
                      .then((res) => {
                        if (res) {
                          instance.post(
                            `HoThread/get_thread_consumption_data_for_kafka/${encodeURIComponent(row.id)}/${encodeURIComponent(row.versionNo)}/${encodeURIComponent(row.factoryVersionNo)}`
                          )
                          toast.success("SuccessFully Approved");
                          
                           setTimeout(function () {
                            Search();
                          }, 2000);
                        }else{
                             toast.error("Not Approved");
                         }
                      })
                      .catch((error) => console.log(error))
                      .finally();
                    onClose();
                  }}
                >
                  Yes, Approve it!
                </button>
              </div>
            );
          },
        });

 
  };




    const handleView = (row) => {
      var r=row.id;
      var ho=row.versionNo;
      var fc=row.factoryVersionNo;
    var Token = localStorage.getItem("token");
    var src =ReportBaseURL + "Consumption/HOThreadConAppList/HOThreadConAppList.aspx?";
    
      src = src + "tkcnfrce=" + Token + "&Id=" + r + "&HoVersion=" + ho + "&FcVersion=" + fc ;
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();

  };


  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
               

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Requisition No:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={reqNoOption}
                          onInputChange={(val) => {
                            if (val != '') {
                              loadreq(val?val:'0');
                            }
                          }}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedReqNo({
                              label: e.label,
                              value: e.value,
                            });


                          }}
                          value={{
                            value: selectedReqNo.value,
                            label: selectedReqNo.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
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
                              loadYear(selectedReqNo.value?selectedReqNo.value:'0', e.value);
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
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Year:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={yearOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedYear({
                            label: e.label,
                            value: e.value,
                          });

                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: "" });
                          setStyleOption([]);
                          setSelectedStyle([]);
                          handleChangeBuyer(selectedReqNo.value?selectedReqNo.value:'0', selectedBuyer.value, e.value);
                        
                        }}
                        value={{
                          value: selectedYear.value,
                          label: selectedYear.label,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Season:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              loadStyle(selectedReqNo.value?selectedReqNo.value:'0',selectedBuyer.value, selectedYear.value, e.value);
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
                          options={styleOption}
                          onChange={(val) => {
                            setSelectedStyle({
                              label: val.label,
                              value: val.value,
                            });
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
                  <div className="pull-left">
                    <button id="Search"
                      className="btn btn-info"
                      // onClick={() => {
                      //   getGridList();
                      //   getApproveList();
                      // }}
                      onClick={Search}
                    >
                      <i className="fa fa-search"> </i>
                    </button>
                  </div>
                  <div className="pull-left">
                    <button className="btn btn-danger" onClick={resetForm}> 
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
        {/* <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            // variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab
              label="Pending List"
              {...a11yProps(0)}
              onClick={getGridList}
            />
            <Tab
              label="Approved List"
              {...a11yProps(1)}
              onClick={getApproveList}
            />
          </Tabs>
        </AppBar> */}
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
                      backgroundColor: "#E1F0DA",
                      fontWeight: "bolder",
                      fontSize: "16px",
                    }}
                    label="Pending List"
                    {...a11yProps(0)}
                     onClick={getGridList}
                  />
                  <Tab
                    style={{
                      backgroundColor: "#F7EEDD",
                      fontWeight: "bolder",
                      fontSize: "16px",
                    }}
                    label="Approved List"
                    {...a11yProps(1)}
                      onClick={getApproveList}
                  />{" "}
                </Tabs>
              </AppBar>
        <TabPanel
          overflowY="hidden"
          value={value}
          index={0}
          dir={theme.direction}
        >
          <h5 className="mt-2 mb-2">Pending List</h5>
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
        </TabPanel>
        <TabPanel value={value} index={1} dir={theme.direction}>
          <h5 className="mt-2">Approved List</h5>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              {data2?.items ? (
                <DataTable
                  style={{ overflow: "scroll" }}
                  title="Process Bulletin List"
                  columns={columns2}
                  data={data2.items}
                  highlightOnHover
                  pagination
                  paginationServer
                  paginationTotalRows={data2.totalCount}
                  paginationPerPage={countPerPageApp}
                  touchScrollEnabled={true}
                  paginationComponentOptions={{
                    noRowsPerPage: true,
                  }}
                  onChangePage={(pageApp) => setPageApp(pageApp)}
                  customStyles={customStyles}
                  noHeader={true}
                />
              ) : (
                <LoaderBar />
              )}
              <br />
            </Grid>
          </Grid>
        </TabPanel>
      </div>
    </Fragment>
  );
}

export default HoThreadConsumptionApprovalList;
