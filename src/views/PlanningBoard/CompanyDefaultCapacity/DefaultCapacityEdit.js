import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { Row, Col, Form } from 'react-bootstrap';
import { Table,Container } from 'react-bootstrap';
import "./Table.css";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
function LinewiseStyleAllocation() {

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    todate: Yup.string().required("Please Select"),
    // todate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [isShow, setIsShow] = useState(false);

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelectedFloor] = useState({
    label: "",
    value: "",
  });

    const [lineValue, setLineValue] = useState(null);
    const [selectedLine, setSelectedLine] = useState({
      label: "",
      value: "",
    });
    const [dateOption, setDateOption] = useState([]);
    const [selectedFromDate, setSelectedFromDate] = useState({ label: "",value: "",});
    const [selectedToDate, setSelectedToDate] = useState({label: "", value: "",  });
     
  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);
  const [month, setMonth] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [manpower, setManpower] = useState('');
  const [workingHour, setWorkingHour] = useState('');
  const [efficiency, setEfficiency] = useState('');
  const [data, setData] = useState([]);

  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };



  
    const loadYear = () => {
      debugger;
      var currentYear = new Date().getFullYear();
      var yearVal = 0;
      instance.post("sample/get_year").then((res) => {
        setYearOption(res.data.res);
        var details = res.data.res;
  
        var year = details.filter((x) => x.label == currentYear);
        yearVal = year[0].value;
        setSelectedYear({ label: currentYear, value: yearVal });
      });
  

    };

    const loadMonth = ()=>{
       instance.post("Common/GetMonth").then((res) => {
         setMonth(res.data.res);
       })
    }




  const resetForm = (e) => {
    // e.preventDefault();
    setFormData([]);
    setFilteredData([]);
    setShowForm(false);
    setSelectedMonth({ label: "", value: "" });
    setSelecteCompany({ label: "", value: "" });
    setSelectedFloor({ label: "", value: "" });
    setFloor(null);
    setSelectedLine({ label: "", value: "" });
    setLineValue(null); 
    setSelectedFromDate({ label: "", value: "" });
    setSelectedToDate({ label: "", value: "" });
    setDateOption([]);
    setEfficiency(''); 
    setManpower(''); 
    setWorkingHour(''); 
    setFromDate(null);
    setToDate(null);
    setData([]);
    reset({ buyer: null, fromdate: null, todate: null });
  };

    const backToList = () => {
    history.goBack();
    reset();
  };

  const inputStyle2 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  useEffect(() => {
    loadCompany();
    loadYear();
    loadMonth();
  }, []);

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

 

  const loadFloor = (companyid, company) => {
    setFloor(null);
    setSelectedFloor({ label: "", value: "" });

    return instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(company)}`)
      .then((res) => {
         var result = res.data.res
        setFloor(result);

      });
  };

  
    const loadLine = (companyid,floorID) => {
      debugger
      setSelectedLine({ label: "", value: "" });
  
      // var companyid = selectedCompany.value;
      return instance
        .post(`CapacityPlanning/get_line_by_company_floor/${
          encodeURIComponent(companyid)}/${
            encodeURIComponent(floorID)}`)
        .then((res) => {
          var result = res.data.res;
          setLineValue(result)
        }
  );
    };


        const loadFromDateToDate = (line) => {
          setSelectedFromDate({ label: "", value: "" });
          setSelectedToDate({ label: "", value: "" });
          debugger
          var year = selectedYear.label;
          var month = selectedMonth.value;
          var company = selectedCompany.value;
          var floor = selectedFloor.value;
         
      return instance
        .post(`CapacityPlanning/get_date_by_company_floor_line/${
          encodeURIComponent(year)}/${
            encodeURIComponent(month)}/${
              encodeURIComponent(company)}/${
                encodeURIComponent(floor)}/${
                  encodeURIComponent(line)}`)
        .then((res) => {
          var result = res.data.res;
          setDateOption(result)
        }
  );
    };

    
      const postAllData = async () => {
        debugger;
    
        var DetailArray = [];
        var masterData = {};
    
        
        if (selectedYear.label && selectedMonth.value && selectedCompany.value && selectedFloor.value && selectedLine.value && selectedFromDate.value && selectedToDate.value &&  manpower && workingHour && efficiency) {
       
          masterData.yearid = parseInt(selectedYear.label);
          masterData.monthid = parseInt(selectedMonth.value);
          masterData.companyid = parseInt(selectedCompany.value);
          masterData.floorid = parseInt(selectedFloor.value);
          masterData.lineid = parseInt(selectedLine.value);
          masterData.fromdateid = parseInt(selectedFromDate.value);
          masterData.todateid = parseInt(selectedToDate.value);
          masterData.mp = parseInt(manpower);
          masterData.wh = parseInt(workingHour);
          masterData.efficiency = parseInt(efficiency);
          masterData.userid = globalValue.userid;
          masterData.adloginid = globalValue.adloginid;
          const master = { ...masterData, ...globalValue };
    
          await instance
            .post(
              "CapacityPlanning/Company_CapacityUpdate",
              JSON.stringify(master)
            )
            .then((res) => {
              if (res.data.res == "Successfully Processed") {
                resetForm();
                toast.success(res.data.res );
             
              } else {
                toast.error(res.data.res );
               
              }
            });
        } else {
          toast.error(`Please select all the required fields`);
        
        }
      };
    


  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );



  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState([]); // this will be passed to the form
  const [filteredData, setFilteredData] = useState([]);

  const viewReport = (company,buyer,season,style,section,fromdate,todate,floor) => {
        
  };




  const headerSticky = (top, left, zIndex) => ({
    position: "sticky",
    top: top,
    left: left,
    background: "#e0f7fa",
    zIndex: zIndex,
    fontWeight: "bold",
    fontSize: "15px",
    textAlign: "center",
    verticalAlign: "middle",
  });
  
  const subHeaderSticky = (top) => ({
    position: "sticky",
    top: top,
    backgroundColor: 'white',
    fontSize: "13px",
    fontWeight: "bolder",
    zIndex: 5,
    textAlign: "center",

  });
  
  const cellSticky = (left, zIndex) => ({
    position: "sticky",
    left: left,
    background: "#fff",
    zIndex: zIndex,
    textAlign: "center",
    color:"black",
    fontSize:"10PX",
    fontWeight:"bold"
  });
  

    const cellStickyGroup = (left, zIndex) => ({
    position: "sticky",
    left: left,
    background: "#fff",
    zIndex: zIndex,
    textAlign: "center",
    color:"black",
    fontSize:"10PX",
    fontWeight:"bold",
    verticalAlign:"middle"
  });

const [filters, setFilters] = useState({
  buyer: '',
  season: '',
  style: '',
});


  const loadData = async (todate) => {
          var year = selectedYear.label;
          var month = selectedMonth.value;
          var company = selectedCompany.value;
          var floor = selectedFloor.value;
          var line =  selectedLine.value;
          var fromdate =  selectedFromDate.value;

    if (
      year &&
      month &&
      company &&
      floor &&
      line &&
      fromdate &&
      todate
    ) {
      
      return instance
        .post(`CapacityPlanning/get_capacity_by_company_floor_line/${
          encodeURIComponent(year)}/${
            encodeURIComponent(month)}/${
              encodeURIComponent(company)}/${
                encodeURIComponent(floor)}/${
                  encodeURIComponent(line)}/${
                    encodeURIComponent(fromdate)}/${
                      encodeURIComponent(todate)}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result !== null) {
            setData(result);
          }
        });
    } else {
      toast.error(`Please select all required filed`);
    }
  };


var columns = [
    { title: "id", field: "id", hidden: true },


    {
      title: "date",
      field: "date",
    },
      {
      title: "Year",
      field: "year",
    },
      {
      title: "Month",
      field: "month",
    },
    {
      title: "COMPANY",
      field: "company",
    },
    {
      title: "FLOOR",
      field: "floor",
    },
      {
      title: "Line",
      field: "line",
    },
    {
      title: "Manpower",
      field: "mp",
    },
    {
      title: "Working Hour",
      field: "wh",
    },
    {
      title: "Efficiency",
      field: "efficiency",
    },
    {
      title: "Total Minutes",
      field: "totalminutes",
    },
    
  ];

const filteredToDateOptions = selectedFromDate?.label
  ? dateOption.filter(d => d.label >= selectedFromDate.label)
  : dateOption;

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div className="card-body">
            <div className="form-row">

              <div className="col-md-3">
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

              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">Month :</label>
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
                             
                                setFormData([]),
                                setFilteredData([]),
                                setShowForm(false)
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

             
             
              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">Company :</label>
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
                            options={company ? company : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelecteCompany({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadFloor(val.value, val.label ),
                                setFormData([]),
                                setFilteredData([]),
                                setShowForm(false),
                                setSelectedLine({ label: "", value: "" }),
                                setLineValue(null),
  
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
              </div>



              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">Floor :</label>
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
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={floor ? floor : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedFloor({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadLine(selectedCompany.value, val.value),
                                setFormData([]),
                                setFilteredData([]),
                                setShowForm(false),
                              )
                            }
                            value={{
                              label: selectedFloor.label,
                              value: selectedFloor.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">Line :</label>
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
                            options={lineValue ? lineValue : []}
                            onChange={(val) => {
                              onChange(
                                (val.id, val.linename),
                                setSelectedLine({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadFromDateToDate(val.value)
                              );
                            }}
                            value={{
                              label: selectedLine.label,
                              value: selectedLine.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

               <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">From Date :</label>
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
                            options={dateOption ? dateOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedFromDate({
                                  label: val.label,
                                  value: val.value,
                                }),
                              setSelectedToDate({label: '', value: '', }),
                                  
                              )
                            }
                            value={{
                              label: selectedFromDate.label,
                              value: selectedFromDate.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

               <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">To Date :</label>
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
                            options={filteredToDateOptions ? filteredToDateOptions : []}
                            onChange={(val) =>
                              onChange(
                                
                                (val.value, val.label),
                                setSelectedToDate({
                                  label: val.label,
                                  value: val.value,
                                }),
                                
                               loadData(val.value),
                             
                              )
                            }
                            value={{
                              label: selectedToDate.label,
                              value: selectedToDate.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>


                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Manpower :
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="number"
                        style={inputStyle}
                        placeholder="manpower"
                        name="manpower"
                        value={manpower}
                        onChange={(e)=>setManpower(e.target.value)}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
            <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Working Hour :
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="number"
                        style={inputStyle}
                        placeholder="workingHour"
                        name="workingHour"
                        value={workingHour}
                        onChange={(e)=>setWorkingHour(e.target.value)}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                   <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                       Efficiency :
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="number"
                        style={inputStyle}
                        placeholder="efficiency"
                        name="efficiency"
                        value={efficiency}
                        onChange={(e)=>setEfficiency(e.target.value)}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>


              <div className="col-md-6">
                <div className="pull-left">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={ ()=>{
                          postAllData()}}
                        
                        className="btn btn-primary"
                        data-placement="top"
                        title="View"
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <i className="fa fa-spinner" aria-hidden="true"></i> Process
                      </button>
                    </li>
                    <li className="list-inline-item">
                      <button
                    

                        type="reset"
                        onClick={resetForm}
                        className="btn btn-danger"
                        data-toggle="tooltip"
                        data-placement="Reset"
                        title="Reset"
                      >
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                    </li>
                     <li className="list-inline-item">
                       <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

{data.length>0&&(
 <div className="card">
 <div
   className="card-body"
   style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
 >
   <MaterialTable
     columns={columns}
     title="Previous Declared Capacity"
     icons={tableIcons}
     data={data}
     style={{
       boxShadow: "none",
       whiteSpace: "pre",
       overflowY: "auto",
       textOverflow: "ellipsis",
       overflow: "hidden",
     }}
     options={{
       title:false,
       selection: false,
       search : false,
       filtering: false,
       paging: false,
       headerStyle: {
         position: "sticky",
         top: "0",
         backgroundColor: "#3c8dbc",
         fontSize: "11px",
         textTransform: "uppercase",
       },
       rowStyle: {
         transition: "all 300ms ease 0s",
         backgroundColor: "white",
         color: "black",
       },
       maxBodyHeight: 500,
       actionsColumnIndex: -1,
       addRowPosition: "last",
       exportButton: false,
     }}
    //  actions={[
    //    {
    //      icon: () => <i className="fa fa-download"></i>,
    //      tooltip: "Export to Excel",
    //      isFreeAction: true,
    //      onClick: exportToExcel,
    //    },
    //  ]}
   />
 

   
 </div>
</div>
      )}
      
      </div>
    </>
  );
}

export default LinewiseStyleAllocation;
