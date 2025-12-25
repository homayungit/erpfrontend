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
  
  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);
  const [month, setMonth] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [manpower, setManpower] = useState('');
  const [workingHour, setWorkingHour] = useState('');
  const [efficiency, setEfficiency] = useState('');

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
  
      // setData([]);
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
    setEfficiency(''); 
    setManpower(''); 
    setWorkingHour(''); 
    setFromDate(null);
    setToDate(null);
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
        // setFloor(result); 
        const allFloorOption = { value: 0, label: "All Floor", Remarks: "All Floor" };
       const updatedFloors = [allFloorOption, ...result];
       setSelectedFloor({ label: updatedFloors[0].label, value: updatedFloors[0].value });
        loadLine(companyid,'0');
      setFloor(updatedFloors);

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
         const allLineOption = { value: 0, label: "All Lines" };
         const updatedLines = [allLineOption, ...result];
        setSelectedLine({ label: updatedLines[0].label, value: updatedLines[0].value  });
          setLineValue(updatedLines)
        }
  );
    };


    
      const postAllData = async () => {
        debugger;
    
        var DetailArray = [];
        var masterData = {};
    
        
        if (selectedYear.label && selectedMonth.value && selectedCompany.value && manpower && workingHour && efficiency) {
       
          masterData.yearid = parseInt(selectedYear.label);
          masterData.monthid = parseInt(selectedMonth.value);
          masterData.companyid = parseInt(selectedCompany.value);
          masterData.floorid = parseInt(selectedFloor?.value ?? 0);
          masterData.lineid = parseInt(selectedLine?.value ?? 0);
          masterData.mp = parseInt(manpower);
          masterData.wh = parseInt(workingHour);
          masterData.efficiency = parseInt(efficiency);
          masterData.userid = globalValue.userid;
          masterData.adloginid = globalValue.adloginid;
          const master = { ...masterData, ...globalValue };
    
          await instance
            .post(
              "CapacityPlanning/Company_CapacityInsertUpdate",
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
                    <label className="col-md-4  control-label">Floor :</label>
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
                    <label className="col-md-4  control-label">Line :</label>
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
                                })
                              );
                            }}
                            value={{
                              label: selectedLine.label,
                              value: selectedLine.value,
                            }}
                           isDisabled = {selectedFloor.value==0 || selectedFloor.value=='' ?true:false}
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


              <div className="col-md-12">
                <div className="pull-right">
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

        {/* {showForm && (
        

<Container fluid style={{
  padding: 0,
  height: '70vh',
  overflow: 'auto', 
  position: 'relative',
}}>
  <Table 
    bordered
    className="text-center align-middle"
    style={{
      borderCollapse: 'separate',
      borderSpacing: 0,
      tableLayout: 'fixed',
      minWidth: '1800px', 
    }}
  >
    <colgroup>
      <col style={{ width: 30 }} />
      <col style={{ width: 150 }} />
      <col style={{ width: 100 }} />
      <col style={{ width: 150 }} />
      <col style={{ width: 150 }} />
      {Object.keys(grouped).sort((a, b) => Number(a) - Number(b)).map((week) => (
        <React.Fragment key={`colgroup-${week}`}>
          <col style={{ width: 70 }} />
          <col style={{ width: 80 }} />
          <col style={{ width: 120 }} />
        </React.Fragment>
      ))}
    </colgroup>


<thead>

  <tr>
    <th rowSpan={2} style={headerSticky(0, 0, 1001)}>SL.</th>

    <th style={headerSticky(0, 30, 1001)}>Buyer</th>
    <th style={headerSticky(0, 180, 1001)}>Season</th>
    <th style={headerSticky(0, 280, 1001)}>Style</th>

    <th rowSpan={2} style={headerSticky(0, 430, 1001)}>Order Qty</th>


    {Object.keys(grouped).sort((a, b) => Number(a) - Number(b)).map((week) => {
      const weekData = grouped[week]?.[0];
      return (
        <th
          key={`grp-label-${week}`}
          colSpan={3}
          style={{
            position: "sticky",
            top: 0,
            backgroundColor: 'rgb(70 75 72)',
            color: "white",
            fontWeight: "bolder",
            fontSize: "15px",
            zIndex: 5,
            textAlign: "center",
            borderRight: '8px solid white'
          }}
        >
          Week No: {weekData?.weekNumber || week}
        </th>
      );
    })}
  </tr>


  <tr>


    <th style={{ ...headerSticky(45, 30, 1001), padding: 0, minWidth: '120px' }}>
      <input
        type="text"
        placeholder="Filter Buyer"
        style={{ width: '100%', height: '100%', border: 'none', padding: '5px' }}
        onChange={(e) => handleFilterChange('buyer', e.target.value)}
      />
    </th>

    <th style={{ ...headerSticky(45, 180, 1001), padding: 0, minWidth: '120px' }}>
      <input
        type="text"
        placeholder="Filter Season"
        style={{ width: '100%', height: '100%', border: 'none', padding: '5px' }}
        onChange={(e) => handleFilterChange('season', e.target.value)}
      />
    </th>

    <th style={{ ...headerSticky(45, 280, 1001), padding: 0, minWidth: '120px' }}>
      <input
        type="text"
        placeholder="Filter Style"
        style={{ width: '100%', height: '100%', border: 'none', padding: '5px' }}
        onChange={(e) => handleFilterChange('style', e.target.value)}
      />
    </th>


    {Object.keys(grouped).sort((a, b) => Number(a) - Number(b)).map((week) => (
      <React.Fragment key={`grp-header-${week}`}>
        <th style={subHeaderSticky(45)}>Plan Qty</th>
        <th style={subHeaderSticky(45)}>Production</th>
        <th style={subHeaderSticky(45)}>Total Production</th>
      </React.Fragment>
    ))}
  </tr>
</thead>

   
<tbody>
  {Object.entries(groupedByBuyerSeason).map(([buyer, seasons]) => {
    const buyerRowCount = Object.values(seasons).reduce((sum, items) => sum + items.length, 0);
    let buyerRendered = false;

    return Object.entries(seasons).map(([season, items]) => {
      const seasonRowCount = items.length;
      let seasonRendered = false;

      return items.map((item, index) => {
        const currentSerial = serialCounter++; 
        return (
          <tr key={`${buyer}-${season}-${item.style}-${index}`}>
            <td style={cellSticky(0, 3)}>{currentSerial}</td>

            {!buyerRendered && (
              <td rowSpan={buyerRowCount} style={cellStickyGroup(30, 3)}>{buyer}</td>
            )}

            {!seasonRendered && (
              <td rowSpan={seasonRowCount} style={cellStickyGroup(180, 3)}>{season}</td>
            )}

            <td style={cellSticky(280, 3)}>{item.style}</td>
            <td style={cellSticky(430, 3)}>{item.OrderQty}</td>

            {Object.keys(grouped).sort((a, b) => Number(a) - Number(b)).map((week) => {
              const rowMatch = grouped[week]?.find(
                (d) => d.buyer === item.buyer && d.season === item.season && d.style === item.style
              ) || {};
              return (
                <React.Fragment key={`row-${buyer}-${season}-${item.style}-${week}`}>
                  <td style={{ backgroundColor: '#2e597d', color: 'white', fontSize: "10px", fontWeight: "bold" }}>
                    {rowMatch.planQty || 0}
                  </td>
                  <td style={{ backgroundColor: '#fff2cc', borderRight: '1px solid white', fontSize: "10px", fontWeight: "bold" }}>
                    {0}
                  </td>
                  <td style={{ backgroundColor: 'rgb(44 113 44)', color: "white", borderRight: '8px solid white', fontSize: "10px", fontWeight: "bold" }}>
                    {0}
                  </td>
                </React.Fragment>
              );
            })}
            {(() => {
              buyerRendered = true;
              seasonRendered = true;
            })()}
          </tr>
        );
      });
    });
  })}
</tbody>




  </Table>
</Container>


      )} */}
      </div>
    </>
  );
}

export default LinewiseStyleAllocation;
