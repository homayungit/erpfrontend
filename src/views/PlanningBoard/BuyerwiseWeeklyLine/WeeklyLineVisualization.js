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
import DataVisualization from "./DataVisualization";
import { Row, Col, Form } from 'react-bootstrap';
import { Table,Container,Button, Modal } from 'react-bootstrap';
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import "./Table.css";
function WeeklyLineVisualization() {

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
  const [planDetailsData, setPlanDetailsData] = useState([]);
  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });


  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);
  const [buyer, setBuyer] = useState([]);

  const [
    showModal,
    setShowModal,
  ] = useState(false);


  var Year = "";
  var Month = "";
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyer(res.data.res));
  };

  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };




  const resetForm = (e) => {
    e.preventDefault();
    setFormData([]);
    setFilteredData([]);
    setShowForm(false);
    setSelecteCompany({ label: "", value: "" });
    setFromDate(null);
    setToDate(null);
    reset({ buyer: null, fromdate: null, todate: null });
    // loadSection();
  };

  const inputStyle2 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

 


  useEffect(() => {
    loadCompany();
      const today = new Date();
    const twoMonthsLater = new Date();
    twoMonthsLater.setMonth(today.getMonth() + 3);
    const formatDate = (date) => {
      return date.toISOString().split('T')[0]; // Format: YYYY-MM-DD
    };

          setFromDate(formatDate(today));
          setToDate(formatDate(twoMonthsLater));
      viewReport(formatDate(today),formatDate(twoMonthsLater),'0');
    loadBuyerOptions();

  }, []);

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  


  const handelDateChange = (e) => {
    setFromDate(e.target.value);
  };

  const handelCloseDateChange = (e) => {
    setToDate(e.target.value);
  };



  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );



 
  // const grouped = {};
  const [maxGrp, setMaxGrp] = useState(0);
  const [grouped, setGrouped] = useState({}); // this will be passed to the form

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState([]); // this will be passed to the form
  const [filteredData, setFilteredData] = useState([]);


const viewReport = (fromdate, todate, company) => {
  if (fromdate && todate) {
    instance
      .post(`ProductionPlanning/get_buyerwise_line/${encodeURIComponent(fromdate)}/${encodeURIComponent(todate)}/${encodeURIComponent(company)}`)
      .then((res) => {
        const result = JSON.parse(res.data.res);
        if (result) {
          setShowForm(true);

          // 🔄 Normalize into 3 rows per buyer (Selected, Forecast, Actual)
          const planRows = [];

          const weekGroups = {};

          result.forEach(row => {
            const week = row.weekNumber;
            const buyer = row.buyer;
            const buyerid = row.buyerid;
            // Prepare group for week-based column header
            if (!weekGroups[week]) weekGroups[week] = [];
            weekGroups[week].push(row);
            planRows.push(
              {
                 buyerid,
                buyer,
                planType: "Capacity Allocation",
                weekNumber: week,
                planQty: row.totalCapacityLine,
              },
              {
                 buyerid,
                buyer,
                planType: "Selection/Projection Plan",
                weekNumber: week,
                planQty: row.totalSelectionLine,
              },
              {
                 buyerid,
                buyer,
                planType: "Forecast And Confirm Plan",
                weekNumber: week,
                planQty: row.totalActualLine,
              },
              {
                 buyerid,
                buyer,
                planType: "Remaining Projection",
                weekNumber: week,
                planQty: row.totalRemaining,
              }
            );
          });

          // 🔄 Group by buyer to organize in frontend
          const groupedByBuyer = {};
          planRows.forEach(row => {
            const key = row.buyer;
            if (!groupedByBuyer[key]) groupedByBuyer[key] = [];
            groupedByBuyer[key].push(row);
          });

          const normalizedData = Object.keys(groupedByBuyer).map(buyer => ({
            buyer,
            rows: groupedByBuyer[buyer]
          }));

          setFormData(normalizedData);
          setFilteredData(normalizedData);
          setGrouped(weekGroups);
          setMaxGrp(Math.max(...Object.keys(weekGroups).map(Number)));
        } else {
          toast.error("No Data Found");
        }
      });
  }
};

const showLineDetails =(data,fromdate,todate,PlanType)=>{
  setPlanDetailsData([]);
  debugger
 var weekno = data.weekNumber; 
 var fromdate =fromdate; 
 var todate = todate; 
 var buyer = data.buyerid; 
 var plantype = PlanType
var company = selectedCompany.value || '0'
if(weekno && fromdate && todate && buyer && plantype)
instance
      .post(`ProductionPlanning/get_weekly_details_of_buyer/${encodeURIComponent(weekno)}/${encodeURIComponent(fromdate)}/${encodeURIComponent(todate)}/${encodeURIComponent(buyer)}/${encodeURIComponent(plantype)}/${encodeURIComponent(company)}`)
      .then((res) => {
        const result = JSON.parse(res.data.res);
        if (result) {
        setPlanDetailsData(result);
        setShowModal(true);
        }})
}


  var detailsColumn = [
    {

      title: "SL",
      field: "SL",
      filtering: false,
      width: 20,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Company",
      field: "company",
      width: 150,
      filtering: false,
    },

    
    {
      title: "Floor",
      field: "floorname",
      width: 150,
      filtering: false,
    },
    {
      title: "Line",
      field: "line",
      width: 150,
      filtering: false,
    },

 {
      title: "Line Target",
      field: "linetarget",
      width: 150,
      filtering: false,
    },


  ]
 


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
  

  
  const cellSticky = (left, zIndex) => ({
    position: "sticky",
    left: left,
    background: "#fff",
    zIndex: zIndex,
    textAlign: "center",
    color:"black",
    fontSize:"12PX",
    fontWeight:"bold"
  });
  


const [filters, setFilters] = useState({
  buyer: '',
});


const handleFilterChange = (field, value) => {

  setFilters(prevFilters => ({
    ...prevFilters,
    [field]: value,
  }));


  const newFilteredData = formData.filter(item => {
    const buyerMatch = item.buyer?.toLowerCase().includes(field === 'buyer' ? value.toLowerCase() : filters.buyer.toLowerCase());  
    return buyerMatch;
  });

  setFilteredData(newFilteredData);
};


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
                    <label className="col-md-4  control-label">Company :</label>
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
                             
                                setFormData([]),
                                setFilteredData([]),
                                setShowForm(false)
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">From Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"

                      value={fromdate}
                      onChange={handelDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todate}
                      onChange={handelCloseDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="pull-left">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={ ()=>{
                          viewReport(
                          fromdate,
                          todate,
                          selectedCompany.value?selectedCompany.value:0,
                        )}}
                        className="btn btn-primary"
                        data-placement="top"
                        title="View"
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <i className="fa fa-search"></i>View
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
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {showForm && (
        

 <Container fluid style={{
  padding: 0,
  height: '80vh',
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
      minWidth: '100%', 
    }}
  >
<colgroup>
  <col style={{ width: 30 }} />
  <col style={{ width: 150 }} />
  <col style={{ width: 180 }} />
  {Object.keys(grouped).sort((a, b) => Number(a) - Number(b)).map((week) => (
    <col key={`colgroup-${week}`} style={{ width: 100 }} />
  ))}
</colgroup>

<thead>
  <tr>
    <th rowSpan={2} style={headerSticky(0, 0, 1001)}>SL.</th>
    <th  style={headerSticky(0, 30, 1001)}>Buyer</th>
    <th rowSpan={2} style={headerSticky(0, 180, 1001)}>Plan Details</th>
    {Object.keys(grouped).sort((a, b) => Number(a) - Number(b)).map((week) => {
      const weekData = grouped[week]?.[0];
      return (
        <th
          key={`grp-label-${week}`}
          rowSpan={4}
          style={{
            position: "sticky",
            top: 0,
            backgroundColor: 'rgb(38 141 169)',
            color: "white",
            fontWeight: "bolder",
            fontSize: "15px",
            zIndex: 5,
            textAlign: "center",
            verticalAlign: "middle",
            borderRight: '5px solid white'
          }}
        >
          Week- {weekData?.weekNumber || week}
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
  </tr>
</thead>

<tbody>
  {filteredData.map((buyerItem, index) => {
    const buyer = buyerItem.buyer;
    const rows = [ "Capacity Allocation", "Selection/Projection Plan",  "Forecast And Confirm Plan","Remaining Projection"];

    return rows.map((planType, planIndex) => (
      <tr key={`${buyer}-${planType}`}>
        {planIndex === 0 && (
          <>
            <td rowSpan={4} style={{...cellSticky(0, 3), verticalAlign:"middle"}}>{index + 1}</td>
            <td rowSpan={4} style={{...cellSticky(30, 3), verticalAlign:"middle"}}>{buyer}</td>
          </>
        )}

        <td style={cellSticky(180, 3)}>{planType}</td> {/* Always render this */}

        {Object.keys(grouped)
          .sort((a, b) => Number(a) - Number(b))
          .map((week) => {
            const row = buyerItem.rows?.find(
              r => r.planType === planType && r.weekNumber === Number(week)
            );
            return (
              <td
               className="hover-underline"
               onClick={()=>(showLineDetails(row,fromdate,todate, planType))}
                key={`${buyer}-${week}-${planType}`}
                style={{
                  // backgroundColor:
                  //   planType === "Forecast And Confirm Plan"
                  //     ? "#2e597d"
                  //     : planType === "Capacity Allocation"
                  //     ? "#446d4f"
                  //     : "#816c3b",
                  // color: "white",
                  color:"black",
                  fontSize: "12px",
                  fontWeight: "bold",
                  borderRight: "5px solid white",
                }}
              >
                {row?.planQty ?? 0}
              </td>
            );
          })}
      </tr>
    ));
  })}
</tbody>

<tfoot>
  {[
    { label: "Capacity Allocation", key: "totalCapacityLine" },
    { label: "Selection/Projection Plan", key: "totalSelectionLine" },
    { label: "Forecast And Confirm Plan",   key: "totalActualLine" },
    { label: "Remaining Projection",   key: "totalRemaining" },
  ].map((plan, idx, arr) => {
    // bottom offset so they stack: bottom: 2*30, 1*30, 0*30
    const bottom = (arr.length - 1 - idx) * 30; 
    return (
      <tr
        key={plan.key}
        style={{
          position: "sticky",
          bottom: `${bottom}px`,
          zIndex: 3 + idx,
          background: "#dcdcdc"
        }}
      >
        {idx === 0 && (
          <td
            rowSpan={4}
            colSpan={2}            // SPAN SL., Buyer, Plan Details
            style={{
              position: "sticky",
              left: 0,
              zIndex: 10,
              fontWeight: "bold",
              background: "#dcdcdc",
              borderRight: "1px solid #ccc",
              verticalAlign :"middle",
              color: "white",
              fontSize: "12px",
              fontWeight: "bold",
              backgroundColor:"rgb(131 133 145)"
            }}
          >
            Weekly Summary
          </td>
        )}

        {/* plan‐type label, sticky at left = summary span width */}
        <td
          style={{
            position: "sticky",
            left: 180,                // 30 + 150 + 250
            zIndex: 9,
            fontWeight: "bold",
            background: "#dcdcdc",
            borderRight: "1px solid #ccc",
             color: "white",
              fontSize: "12px",
              fontWeight: "bold",
              backgroundColor:"rgb(131 133 145)"
          }}
        >
          {plan.label}
        </td>

        {Object.keys(grouped)
          .sort((a, b) => Number(a) - Number(b))
          .map((week) => {
            // sum up across all your original rows for that week
            const total = grouped[week].reduce((sum, row) => {
              return sum + (row[plan.key] || 0);
            }, 0);
            return (
              <td key={`${plan.key}-${week}`} style={{ fontWeight: "bold", color: "white",
              fontSize: "12px",
              fontWeight: "bold",
              backgroundColor:"rgb(131 133 145)",
                borderRight: "5px solid white", }}>
                {total.toFixed(2)}
              </td>
            );
          })}
      </tr>
    );
  })}
</tfoot>



  </Table>
</Container>


      )}
      </div>


       <Modal
      show={showModal}
      dialogClassName="fullscreen-modal"
    >
      <Modal.Header 
       onClick={(e) => {setShowModal(false); setPlanDetailsData([])}}
      closeButton 
      style={{ backgroundColor: "rgb(5 140 17)" }}
      >
        <Modal.Title>
          <h1 style={{ color: "white", fontWeight: "bold" }} className="text-center p-0">
            <u> {planDetailsData[0]?.planDetails} Week Details</u>
          </h1>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ height: 'calc(100vh - 200px)', overflowY: 'auto' }}>
          <Grid container spacing={1}>
 <Grid item xs={12}>
     <MaterialTable
             columns={detailsColumn}
             title={'Detail List'}
              data={planDetailsData}
             style={{
                 whiteSpace: "pre",
                 overflowY: "auto",
                 overflowX: "auto",
                 textOverflow: "ellipsis",
               }}
             localization={{
                 toolbar: {
                 exportCSVName: "Export Excel",
                 exportPDFName: "Export PDF",
                 },
             }}
             options={{
                 selection: false,
                 showTitle: false,
                 toolbar: false,
                 search: false,
                 paging: false,
     
                 headerStyle: {
                   position: "static",
                   top: "0",
                   backgroundColor: "#3c8dbc",
                   color: "#fff",
     
                   height: 10,
                   width: 10,
                   fontSize: "12px",
                   overflow: "hidden",
                   textAlign: "center",
                 },
                 cellStyle: {
                   color: "#000000",
                   height: 25,
                   width: 5,
                   padding: 2,
                   textAlign: "center",
                 },
                 rowStyle: {
              
                   height: 25,
                   padding: 2,
                 },
                 width: "600px",
                 maxBodyHeight: "2000px",
                 overflowY: "inherit",
                 overflowX: "inherit",
                 actionsColumnIndex: -1,
                 addRowPosition: "first",
               }}
          
             />
         </Grid>
</Grid>
      </Modal.Body>
      {/* <Modal.Footer>
        <label style={{ fontWeight: "bold", color: "blue", marginRight: "55px" }}>
          Total Yds: 
        </label>
        <label style={{ fontWeight: "bold", color: "blue", marginRight: "55px" }}>
          Total Roll:
        </label>
      </Modal.Footer> */}
    </Modal>

    </>
  );
}

export default WeeklyLineVisualization;
