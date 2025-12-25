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
    history.push("/capacity/company-default-capacity");
  };
  const Edit = () => {
    history.push("/capacity/company-default-capacity-edit");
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
  const [param1, setparam1] = useState(2);
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [page, setPage] = useState(1);
  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({label: "", value: "",});
  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({label: "", value: "", });
     const [lineValue, setLineValue] = useState(null);
     const [selectedLine, setSelectedLine] = useState({
       label: "",
       value: "",
     });

           
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [month, setMonth] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });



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
      
         var result = res.data.res
        // setFloor(result); 
        const allFloorOption = { value: 0, label: "All Floor", Remarks: "All Floor" };
      const updatedFloors = [allFloorOption, ...result];

      setFloor(updatedFloors);
      });
  };

      const loadLine = (floorID) => {
        setSelectedLine({ label: "", value: "" });
    
        var companyid = selectedCompany.value;
        return instance
          .post(`Common/getLineByFloorCompany/${
            encodeURIComponent(companyid)}/${
              encodeURIComponent(floorID)}`)
          .then((res) => {
            var result = res.data.res;
           const allLineOption = { id: 0, linename: "All Lines" };
           const updatedLines = [allLineOption, ...result];
          
            setLineValue(updatedLines)
          }
    );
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
     loadDataList();
    loadCompany();
    loadYear();
    loadMonth();
    GetUserDeletepermission();
    // setTimeout(function () {
    //   $("#full-width-tab-0").trigger("click");
    // }, 100);
  }, [page]);

    
      const loadYear = () => {
        debugger;
        var currentYear = new Date().getFullYear();
        var yearVal = 0;
        instance.post("sample/get_year").then((res) => {
          setYearOption(res.data.res);
          // var details = res.data.res;
    
          // var year = details.filter((x) => x.label == currentYear);
          // yearVal = year[0].value;
          // setSelectedYear({ label: currentYear, value: yearVal });
          // loadDataList(currentYear);
        });
    
        // setData([]);
      };
  
      const loadMonth = ()=>{
         instance.post("Common/GetMonth").then((res) => {
           setMonth(res.data.res);
         })
      }




  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const resetForm = (e) => {
    setSelectedYear({ label: "", value: "" });
    setSelectedMonth({ label: "", value: "" });
    setSelecteCompany({ label: "", value: "" });
    setSelecteFloor({ label: "", value: "" });
    setFloor(null);
    setSelectedLine({ label: "", value: "" });
    setLineValue(null);
     loadDataList();
    // setTimeout(function () {
    //   $("#full-width-tab-0").trigger("click");
    // }, 20);
  };


  const handleClose = () => setShow(false);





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
  const loadDataList = async () => {
    debugger;
      var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };
  
      var param1 = selectedYear.label?selectedYear.label:'0';
      var param2 = selectedMonth.value ? selectedMonth.value : '0';
      var param3 = selectedCompany.value ? selectedCompany.value : '0';
      var param4 = selectedFloor.value ? selectedFloor.value : '0';
      var param5 = selectedLine.value ? selectedLine.value : '0';
 
    
  
      await instance
  
        .post(
          "CapacityPlanning/PP_Cap_Company_Capacity_Grid/?param1=" +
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
      name: "Year",
      selector: "year",
      sortable: true,

      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    {
      name: "Month",
      selector: "month",
      sortable: true,
      width: "250px", 
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    

    {
      name: "Company",
      selector: "company",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    {
      name: "Floor",
      selector: "floor",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    {
      name: "Line",
      selector: "line",
      sortable: true,
      center: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    {
      name: "Total Minutes",
      selector: "totalminutes",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" }; 
      },
    },
    
  ];
 


  const handleEdit = (row) => {
    history.push({
      pathname:
        "/quilting/quilting-requisition-edit/" + row.id,
    });
  };

  return (
    <Fragment>
      <div className="col-md-4">
        <button
          id="btnAddNew"
          className="btn btn-primary"
          type="button"
          onClick={AddNew}
          style={{marginTop:"-20px",marginLeft:"-20px"}}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
         <button
          id="btnAddNew"
          className="btn btn-info"
          type="button"
          onClick={Edit}
          style={{marginTop:"-20px",}}
        >
          <i className="fa fa-edit"></i> Modify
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
                    <label className="col-md-4  control-label required">Year :</label>
                    <div className="col-md-7 ">
                      <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Month :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="styleId"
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
                            options={month ? month : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedMonth({
                                  label: val.label,
                                  value: val.value,
                                }),
                             
                            
                              )
                            }
                            value={{
                              label: selectedMonth.label,
                              value: selectedMonth.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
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
                                loadLine(val.value),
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Line : </label>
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
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.linename}
                            getOptionValue={(e) => e.id}
                            options={lineValue ? lineValue : []}
                            onChange={(val) => {
                              onChange(
                                (val.id, val.linename),
                                setSelectedLine({
                                  label: val.linename,
                                  value: val.id,
                                })
                              );
                            }}
                            value={{
                              linename: selectedLine.label,
                              id: selectedLine.value,
                            }}
                           
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                  </div>
                </div>
              </div>

                <div className="form-group col-md-2">
                  
                  <div className="pull-right">
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                  <div className="pull-right">
                    <button
                      id="Search"
                      className="btn btn-info"
                    
                      onClick={()=>{
                        loadDataList()
                      }}
                    >
                      <i className="fa fa-search"> </i> Find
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
