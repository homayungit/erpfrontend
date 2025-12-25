import React, { useContext, useState, useEffect } from "react";
import { Fragment } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import { ReactExcel, readFile, generateObjects } from "@ramonak/react-excel";
import instance from "src/axios/axiosHeader";
import AsyncSelect from "react-select/async";
import DataTable from "react-data-table-component";
import { Controller, useForm } from "react-hook-form";
import tableIcons from "src/views/table_mui/TableMui";

import MainChartExample from "src/views/charts/MainChartExample";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Chart from "react-google-charts";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import Select from "react-select";
import TabPanel from "src/reusable/TabPanel";

import ReportBaseURL from "src/axios/ReportUrl";
import Dropdown from "react-bootstrap/Dropdown";

function CuttingConsumptionList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const theme = useTheme();
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const AddNew = () => {
    history.push("/consumption/CuttingConsumption/Cutting-consumption-create-new");
  };

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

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

  const [value, setValue] = useState(0);
  const [data, setData] = useState([]);
  const globalValue = useContext(GlobalValue);
  const [reqNoOption, setReqNoOption] = useState([]);
  const [selectedReqNo, setSelectedReqNo] = useState({
    label: "",
    value: "",
  });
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

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState({
    label: "",
    value: "",
  });

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [yearOption, setYearOption] = useState([]);
  const [selectedYear, setSelectedYear] = useState({
    label: "",
    value: "",
  });

  const [buyDateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: "",
  });

  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: "",
  });

  const handleChange = (event, newValue) => {
    debugger;
    setData([]);
    setValue(newValue);
    getGridPendingList(newValue, false);
  };

  useEffect(() => {
    loadBuyer('0');
    loadreq('0');
    getGridPendingList(value, false);
    GetUserDeletepermission();
  }, [page]);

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
      });
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const loadreq = (req) => {
    instance.post(`HoThread/get_sample_requisition_list/${req}`).then((res) => {
      setReqNoOption(res.data.res);
    });
  };

  // const loadBuyer = () => {
  //   instance.post(`Common/GetDropDownBuyer`).then((res) => {
  //     setBuyerOption(res.data.res);
  //   });
  // };

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadYear = (reqno, buyer) => {
    instance
      .post(`HoThread/get_ho_thread_year/${reqno ? reqno : "0"}/${buyer}`)
      .then((res) => {
        setYearOption(res.data.res);
      });
  };


  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };


  const loadStyle = (buyerId, seasonId) => {
    if(seasonId){
    return instance
      .post(
        `Common/get_style_buyer_season_captype/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          0
        )}/${encodeURIComponent(0)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
    }
  };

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
      vMethodType = "Smp_Cutting_Consumption_Grid";
    } else {
      vMethodType = "Smp_Cutting_Consumption_Grid";
    }

    await instance
      .post(
        "cuttingConsumption/" +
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
    //debugger;
    var data = {
      skip: 1,
      take: 15,
    };
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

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

  const handleEdit = (id) => {
    history.push({
      pathname: "/consumption/Cutting-consumption-edit/" + id,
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

const loadBuyDate = (buyerId, seasonId, styleid) => {
      if(styleid){
 return instance
      .post(
        `cuttingConsumption/get_buydate_buyer_season_style/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleid)}`
         
      )
      .then((res) => {
        setBuyDateOption(res.data.res);
      });
      }
   
  };

  const loadColor = (buyer, season, style, buydate) => {
    debugger
    setSelectedGmtColor({ label: "", value: "" });
  
  
    if ((buyer == 1 || buyer == 64) && !buydate) {
     
      return; 
    }
  
    return instance
      .post(
        `cuttingConsumption/get_color_by_buyer_season_style_buydate/${encodeURIComponent( buyer )}/${encodeURIComponent( season )}/${encodeURIComponent( style )}/${encodeURIComponent( buydate||'0')}`,
      )
      .then((res) => {
        const color = res.data.res;
        if (color) {
          
          setGmtColorOption(color);
        }
      });
  };


  const resetForm = (e) => {
    setSelectedYear({ label: "", value: "" });
    setYearOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setModelOption([]);
    setSelectedModel({ label: "", value: "" });
    setSelectedReqNo({ label: "", value: "" });
    setData([]);
    getGridPendingList(value, true);
  };

  const handleReqReport = (row,hoVersion,FcVersion) => {
    debugger
    const win = window.open(
      "/#/consumption/thread-consumption-approval-view/" + row.id + "/Approved"  +"/"+ hoVersion +"/"+ FcVersion,
      "_blank"
    );
    win.focus();
  };

  var columns = [
 {
      name: "ACTION",
      right: true,
      width: "170px",
      
     selector: (row) => (
  <div className="d-flex gap-2">
    <button
      onClick={() => {
        handleEdit(row.id)
      }}
      type="button"
      className="btn btn-outline-danger btn-md"
    >
      <i className="fa fa-edit"></i>
    </button>

    <button
      onClick={() =>handleView(row) }
      type="button"
      className="btn btn-outline-primary btn-md"
    >
      <i className="fa fa-file-pdf-o"></i>
    </button>
  </div>
)

 
      // grow: 3,
    },
    {
      name: "Buyer",
      selector: "buyer",
      wrap: true,
     
    },
     {
      name: "Season",
      selector: "season",
      wrap: true,
      
    },
    {
      name: "Style",
      selector: "style",
      wrap: true,
     
    },
    {
      name: "BuyDate",
      selector: "buydate",
      wrap: true,
     
    },
    {
      name: "Gmt Color",
      selector: "color",
      wrap: true,
      
    },
    {
      name: "Po",
      selector: "po",
      wrap: true,
    },   
   
  ];
// handleReqReport(row, row.versionNo, row.factoryVersionNo); 
  var columns2 = [
    {
      name: "ACTION",
      right: true,
      width: "170px",
     selector: (row) => (
  <div className="d-flex gap-2">
    <button
      onClick={() => {
        handleReqReport(row, row.versionNo, row.factoryVersionNo); 
      }}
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
  </div>
)

      // grow: 3,
    },

    {
      name: "Requisition No",
      selector: "threadReqNo",
      wrap: true,
      width: "220px",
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


    // {
    //   name: "ACTION",
    //   right: true,
    //   width: "10%",
    //   selector: (row) => (
    //     <ul className="list-inline m-0">
    //       <li className="list-inline-item">
    //         <button
    //           onClick={() => {
    //             handleReqReport(row, row.versionNo, row.factoryVersionNo); 
    //           }}
    //           type="button"
    //           className="btn btn-outline-primary btn-md"
    //         >
    //           <i className="fa fa-eye"></i>
    //         </button>
    //       </li>
    //     </ul>
    //   ),
    // },
  ];

  return (
    <>
      <ToastLoad />
      <div className="col-md-2" style={{ paddingTop: "0px", paddingLeft: "0px", marginTop: "-20px" }}>
        <button
          id="btnAddNew"
          className="btn btn-primary"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
      </div>
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
           
             <div className="form-group col-md-2">
  <div className="row align-items-center"> 
    <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
      <label className="control-label required mb-0">Buyer:</label>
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
            options={buyerOption}
            onChange={(e) => {
              onChange(e.label);
              setSelectedBuyer({
                label: e.label,
                value: e.value,
              });

              setSeasonOption([]);
              setSelectedSeason({ label: "", value: "" });
              setStyleOption([]);
              setSelectedStyle({ label: "", value: "" });
              setSelectedGmtColor({ label: "", value: "" });
              handleChangeBuyer(e.value);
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
             

                     
 <div className="form-group col-md-2">
               <div className="row align-items-center"> 
    <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
      <label className="control-label required mb-0">Season:</label>
    </div>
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
                             loadStyle(selectedBuyer.value,e.value )
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedGmtColor({label:'',value:''});
                     
               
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
              {/* </div> */}
            </div>


             <div className="form-group col-md-2">
              <div className="row align-items-center"> 
    <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
      <label className="control-label required mb-0">Style:</label>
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
                           loadBuyDate(selectedBuyer.value, selectedSeason.value, val.value)
                            loadColor(selectedBuyer.value, selectedSeason.value, val.value, '0');
                 
    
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

              
                     <div hidden={!(selectedBuyer?.value == 1 || selectedBuyer?.value == 64)}  className="form-group col-md-2">
                              <div className="row align-items-center"> 
                  <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
                    <label className="control-label required mb-0">BuyDate:</label>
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
                                      options={buyDateOption}
                                      onChange={(val) => {
                         
                                          loadColor(selectedBuyer.value, selectedSeason.value, selectedStyle.value,   val.label);
                                        setSelectedBuyDate({
                                          label: val.label,
                                          value: val.value,
                                        });
                                       
                                      }}
                                      value={{
                                        label: selectedBuyDate.label,
                                        value: selectedBuyDate.value,
                                      }}
                                    />
                                  )}
                                  rules={{ required: "Please Select" }}
                                />
                              </div>
                            </div>
                          </div>


            
          <div className="form-group col-md-2">
               <div className="row align-items-center"> 
    <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
      <label className="control-label required mb-0">Color:</label>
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
                        options={gmtColorOption}
                        onChange={(val) => {
                        
                          setSelectedGmtColor({
                            label: val.label,
                            value: val.value,
                          });
                    
        
                        }}
                        value={{
                          label: selectedGmtColor.label,
                          value: selectedGmtColor.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>


              
              <div className="form-group col-md-2 pull-right">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info ml-3"
                  // onClick={resetForm}
                  onClick={() => {
                    getGridPendingList(value, false);
                    //  getGridPendingList()
                    // getGridPendingList(
                    //   selectedBuyer.value ? selectedBuyer.value : "0",
                    //   selectedSeason.value ? selectedSeason.value : "0",
                    //   selectedStyle.value ? selectedStyle.value : "0"
                    // );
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

      {/* <AppBar position="static" color="default">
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
          />
          <Tab
            style={{
              backgroundColor: "#F7EEDD",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Complete List"
            {...a11yProps(1)}
          />{" "}
        </Tabs>
      </AppBar> */}

      <TabPanel
        value={value}
        index={0}
        dir={theme.direction}
        style={{ width: "100%" }}
      >
        <>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <DataTable
                style={{ overflow: "auto" }}
                title=""
                columns={columns}
                data={data.items}
                icons={tableIcons}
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
            </Grid>
          </Grid>
        </>
      </TabPanel>
      {/* <TabPanel
        value={value}
        index={1}
        dir={theme.direction}
        style={{ width: "100%" }}
      >
        <>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <DataTable
                style={{ overflow: "auto" }}
                title=""
                columns={columns2}
                data={data.items}
                icons={tableIcons}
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
            </Grid>
          </Grid>
        </>
      </TabPanel> */}
    </>
  );
}
export default CuttingConsumptionList;
