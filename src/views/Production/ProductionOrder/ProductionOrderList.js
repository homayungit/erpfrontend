// import React, { useContext, useState, useEffect } from "react";
// import { Fragment } from "react";
// import { useHistory } from "react-router";
// import GlobalValue from "src/GlobalValue";
// import ToastLoad from "src/reusable/ToastLoad";
// import { ReactExcel, readFile, generateObjects } from "@ramonak/react-excel";
// import DecathlonExcelPage from "./Decathlon/excelPage";
// import instance from "src/axios/axiosHeader";
// import AsyncSelect from "react-select/async";
// import { Controller, useForm } from "react-hook-form";

// import MainChartExample from "src/views/charts/MainChartExample";
// import { makeStyles, useTheme } from "@material-ui/core/styles";
// import AppBar from "@material-ui/core/AppBar";
// import Tabs from "@material-ui/core/Tabs";
// import Tab from "@material-ui/core/Tab";

// import {
//   CBadge,
//   CButton,
//   CButtonGroup,
//   CCard,
//   CCardBody,
//   CCardFooter,
//   CCardHeader,
//   CCol,
//   CProgress,
//   CRow,
//   CCallout,
// } from "@coreui/react";
// import CIcon from "@coreui/icons-react";
// import CreateProductionOrder from "./CreateProductionOrder";
// import ProductionOrderUpload from "./ProductionOrderUpload";

// import TabPanel from "src/reusable/TabPanel";
// import EditProductionOrder from "./EditProductionOrder";
// import BuyerPoList from "./BuyerPoList";

// function ExcelDateToJSDate(serial) {
//   var utc_days = Math.floor(serial - 25569);
//   var utc_value = utc_days * 86400;
//   var date_info = new Date(utc_value * 1000);

//   var fractional_day = serial - Math.floor(serial) + 0.0000001;

//   var total_seconds = Math.floor(86400 * fractional_day);

//   var seconds = total_seconds % 60;

//   total_seconds -= seconds;

//   var hours = Math.floor(total_seconds / (60 * 60));
//   var minutes = Math.floor(total_seconds / 60) % 60;

//   return new Date(
//     date_info.getFullYear(),
//     date_info.getMonth(),
//     date_info.getDate(),
//     hours,
//     minutes,
//     seconds
//   );
// }
// function a11yProps(index) {
//   return {
//     id: `full-width-tab-${index}`,
//     "aria-controls": `full-width-tabpanel-${index}`,
//   };
// }
// function reload() {
//   return window.location.reload();
// }
// function ProductionOrderList() {
//   if (localStorage.getItem("reload") == null) {
//     debugger;
//     localStorage.setItem("reload", "Yes");
//   } else {

//   }
//   if (localStorage.getItem("reload") === "Yes") {
//     reload();
//     localStorage.removeItem("reload");
//     localStorage.setItem("reload", "No");
//   }

//   const useStyles = makeStyles((theme) => ({
//     root: {
//       backgroundColor: theme.palette.background.paper,
//       width: "1080",
//     },
//   }));
//   const classes = useStyles();
//   const theme = useTheme();
//   const [value, setValue] = React.useState(0);

//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//   };

//   const handleChangeIndex = (index) => {
//     setValue(index);
//   };

//   const globalValue = useContext(GlobalValue);

//   const [selectedFile, setSelectedFile] = useState(false);

//   const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

//   const [initialData, setInitialData] = useState(undefined);
//   const [currentSheet, setCurrentSheet] = useState({});
//   const [selectedComponent, setselectedComponent] = useState();
//   const [ExceletableData, setExceletableData] = useState([]);
//   const handleChangeBuyer = async (value) => {

//     setSelectedFile(false);

//     setExceletableData([]);
//     const result = await instance.post(
//       `ProductionOrder/ExcelTableData/${value}`
//     );

//     var tableData = JSON.parse(result.data.res);
//     setExceletableData(tableData);
//     setSelectedFile(true);

//   };

//   const handleUpload = (event) => {
//     const file = event.target.files[0];

//     readFile(file)
//       .then((readedData) => setInitialData(readedData))
//       .catch((error) => console.error(error));
//   };
//   function refreshPage() {
//     window.location.reload();
//   }

//   const save = () => {
//     const result = generateObjects(currentSheet);

//   };
//   const { register, control, handleSubmit, errors, reset } = useForm({
//     mode: "onTouched",
//   });

//   const renderSwitch = (param) => {
//     switch (param) {
//       case 1:
//         return (
//           <DecathlonExcelPage
//             title={selectedBuyer.label}
//             buyerid={selectedBuyer.value}
//             data={ExceletableData}
//             globalValue={globalValue}
//           />
//         );
//       default:
//         return (
//           <div
//             style={{
//               top: "50%",
//               left: "40%",
//               width: "auto",
//               height: "50px",
//               color: "white",
//               position: "absolute",
//               textAlign: "center",
//               margin: "auto",
//             }}
//           >
//             <h1 style={{ margin: "auto" }}>
//               Please select a Buyer for upload Excel file
//             </h1>
//           </div>
//         );
//     }
//   };
//   return (
//     <Fragment>
//       <div className={classes.root}>
//         <AppBar position="static" color="default">
//           <Tabs
//             value={value}
//             onChange={handleChange}
//             indicatorColor="primary"
//             textColor="primary"
//             variant="fullWidth"
//             aria-label="full width tabs example"
//           >
//             <Tab label="Chart" {...a11yProps(0)} />
//             <Tab label="PO/Order Entry" {...a11yProps(1)} />
//             <Tab label="PO/Order Edit" {...a11yProps(2)} />
//             <Tab label="PO Upload" {...a11yProps(3)} />
//             <Tab label="PO/Order List" {...a11yProps(4)} />
//           </Tabs>
//         </AppBar>

//         <TabPanel value={value} index={0} dir={theme.direction}>
//           <CCard>
//             <CCardBody>
//               <CRow>
//                 <CCol sm="5">
//                   <h4 id="traffic" className="card-title mb-0">
//                     Traffic
//                   </h4>
//                   <div className="small text-muted">November 2017</div>
//                 </CCol>
//                 <CCol sm="7" className="d-none d-md-block">
//                   <CButtonGroup className="float-right mr-3">
//                     {["Week", "Month"].map((value) => (
//                       <CButton
//                         color="outline-secondary"
//                         key={value}
//                         className="mx-0"
//                         active={value === "Month"}
//                       >
//                         {value}
//                       </CButton>
//                     ))}
//                   </CButtonGroup>
//                 </CCol>
//               </CRow>
//               <MainChartExample
//                 style={{ height: "300px", marginTop: "40px" }}
//               />
//             </CCardBody>
//           </CCard>
//         </TabPanel>

//         <TabPanel value={value} index={1} dir={theme.direction}>
//           <CreateProductionOrder data={ExceletableData} />
//         </TabPanel>
//         <TabPanel value={value} index={2} dir={theme.direction}>
//           <EditProductionOrder />
//         </TabPanel>
//         <TabPanel value={value} index={3} dir={theme.direction}>
//           <ProductionOrderUpload />
//         </TabPanel>
//         <TabPanel value={value} index={4} dir={theme.direction}>
//           <BuyerPoList />
//         </TabPanel>
//       </div>
//     </Fragment>
//   );
// }

// export default ProductionOrderList;

import React, { useState, useEffect } from "react";
import { Fragment } from "react";
import instance from "src/axios/axiosHeader";
import { Controller, useForm } from "react-hook-form";

import { makeStyles, useTheme } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Chart from "react-google-charts";

import Select from "react-select";

import TabPanel from "src/reusable/TabPanel";
import CreateProductionOrder from "./CreateProductionOrder";
import ProductionOrderUpload from "./ProductionOrderUpload";
import EditProductionOrder from "./EditProductionOrder";
import BuyerPoList from "./BuyerPoList";
import ProductionOrderCheck from "./ProductionOrderCheck";
import ProductionOrderSelectionList from "./ProductionOrderSelectionList.jsx";
import ProductionOrderForecast from "./ProductionOrderForecast.jsx";
import ProductionOrderProjection from "./ProductionOrderProjection.jsx";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function ProductionOrderList() {
  // if (localStorage.getItem("reload") == null) {
  //   debugger;
  //   localStorage.setItem("reload", "Yes");
  // } else {
  // }
  // if (localStorage.getItem("reload") === "Yes") {
  //   reload();
  //   localStorage.removeItem("reload");
  //   localStorage.setItem("reload", "No");
  // }
  const [setbuyerSeasonWiseProductionList] = useState([]);
  const [chartDataList, setChartDatalist] = useState([]);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const classes = useStyles();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const [ExceletableData] = useState([]);

  // const handleChangeBuyer = async (value) => {

  //   setSelectedFile(false);

  //   setExceletableData([]);
  //   const result = await instance.post(
  //     `ProductionOrder/ExcelTableData/${value}`
  //   );

  //   var tableData = JSON.parse(result.data.res);
  //   setExceletableData(tableData);
  //   setSelectedFile(true);

  // };

  const month1 = [];
  const month2 = [];
  const month3 = [];
  const month4 = [];
  const month5 = [];
  const month6 = [];
  const month7 = [];
  const month8 = [];
  const month9 = [];
  const month10 = [];
  const month11 = [];
  const month12 = [];
  debugger;
  const total_quantity_by_buyer_season = (buyer, season) => {
    var buyerid = buyer === undefined ? 0 : buyer;
    var seasonid = season === undefined ? 0 : season;

    return instance
      .post(
        `ProductionOrder/total_quantity_by_buyer_season?buyerid=${buyerid}&seasonid=${seasonid}`
      )
      .then((res) => {
        if (res.data && res.data.res && res.data.res.length > 0) {
          var data = JSON.parse(res.data.res[0].menujson);
          setbuyerSeasonWiseProductionList(data);

          // month1.push(data[0]);
          for (var i in data)
            if (i === "0") {
              month1.push(Object.values(data[i]));
            } else if (i === "1") {
              month2.push(Object.values(data[i]));
            } else if (i === "2") {
              month3.push(Object.values(data[i]));
            } else if (i === "3") {
              month4.push(Object.values(data[i]));
            } else if (i === "4") {
              month5.push(Object.values(data[i]));
            } else if (i === "5") {
              month6.push(Object.values(data[i]));
            } else if (i === "6") {
              month7.push(Object.values(data[i]));
            } else if (i === "7") {
              month8.push(Object.values(data[i]));
            } else if (i === "8") {
              month9.push(Object.values(data[i]));
            } else if (i === "9") {
              month10.push(Object.values(data[i]));
            } else if (i === "10") {
              month11.push(Object.values(data[i]));
            } else if (i === "11") {
              month12.push(Object.values(data[i]));
            }

          console.log(month1);
          setChartDatalist([
            ["Month", "MM", "Pc x 1Lac", "Conf.", "Proj. + Conf."],

            month1[0],

            month2[0],
            month3[0],
            month4[0],
            month5[0],
            month6[0],
            month7[0],
            month8[0],
            month9[0],
            month10[0],
            month11[0],
            month12[0],
          ]);
          console.log("Chart Data" + chartDataList);
        }
      });
  };

  useEffect(() => {
    loadBuyerOptions();
    total_quantity_by_buyer_season();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const { control } = useForm({
    mode: "onTouched",
  });
  debugger;
  // var january1 =  ['January', 665, 938, 522, 998];
  // var February =   ['February', 435, 1120, 599, 1268];
  // var March =    ['March', 957, 1167, 587, 807];
  // const chartDate = []
  // if(month1.length>0){
  //    chartDate =
  //   [

  //   ['Month', 'Quantity', 'Million Munites',  'Confirmation',  'Projection' ],
  //   ['January', 665, 938, 522, 998],
  //   ['February', 435, 1120, 599, 1268],
  //   ['March', 957, 1167, 587, 807],

  //   ['April', 539, 1110, 615, 968],
  //   ['May', 236, 691, 629, 1026],
  //   ['June', 536, 691, 629, 1026]
  // ]
  // }else{
  //   console.log("No Data Found")
  // }

  return (
    <Fragment>
      <div className={classes.root}>
        <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab label="Chart" {...a11yProps(0)} />
            <Tab label="PO/Order Entry" {...a11yProps(1)} />
            <Tab label="PO/Order Edit" {...a11yProps(2)} />
            <Tab label="PO Upload" {...a11yProps(3)} />
            <Tab label="PO/Order List" {...a11yProps(4)} />
            <Tab label="PO/Order Check" {...a11yProps(5)} />
            <Tab label="Order Selection" {...a11yProps(6)} />
            <Tab label="Forecast List" {...a11yProps(7)} />
            <Tab label="Projection List" {...a11yProps(8)} />
          </Tabs>
        </AppBar>
        <TabPanel value={value} index={0} dir={theme.direction}>
          {/* <TabPanel value={value} index={0} dir={theme.direction}>
          <CCard>
            <CCardBody>
              <CRow>
                <CCol sm="5">
                  <h4 id="traffic" className="card-title mb-0">
                    Traffic
                  </h4>
                  <div className="small text-muted">November 2017</div>
                </CCol>
                <CCol sm="7" className="d-none d-md-block">
                  <CButtonGroup className="float-right mr-3">
                    {["Week", "Month"].map((value) => (
                      <CButton
                        color="outline-secondary"
                        key={value}
                        className="mx-0"
                        active={value === "Month"}
                      >
                        {value}
                      </CButton>
                    ))}
                  </CButtonGroup>
                </CCol>
              </CRow>
              <MainChartExample
                style={{ height: "300px", marginTop: "40px" }}
              />
            </CCardBody>
          </CCard>
        </TabPanel> */}
          <form>
            <div className="row pt-5">
              <div className="form-group col-lg-2"></div>
              <div className="form-group col-lg-3">
                <div className="row">
                  <div className="col-lg-4">
                    <label className="required">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            total_quantity_by_buyer_season(e.value, 0);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: value,
                            label: value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div>
            </div>
          </form>

          <Chart
            width={"100%"}
            height={"800px"}
            chartType="ComboChart"
            loader={<div>Loading Chart</div>}
            data={
              chartDataList
              //list
            }
            options={{
              title: "One Year Production Plan",
              vAxis: {
                title:
                  selectedBuyer.label === ""
                    ? "All Buyer"
                    : selectedBuyer.label,
              },
              hAxis: {
                title: "Month",
                direction: 1,
                slantedText: true,
                slantedTextAngle: 90,
              },
              seriesType: "bars",
              series: { 2: { type: "line" }, 3: { type: "line" } },
            }}
            rootProps={{ "data-testid": "1" }}
          />
        </TabPanel>
        <TabPanel value={value} index={1} dir={theme.direction}>
          <CreateProductionOrder data={ExceletableData} />
        </TabPanel>
        <TabPanel value={value} index={2} dir={theme.direction}>
          <EditProductionOrder />
        </TabPanel>
        <TabPanel value={value} index={3} dir={theme.direction}>
          <ProductionOrderUpload />
        </TabPanel>
        <TabPanel value={value} index={4} dir={theme.direction}>
          <BuyerPoList />
        </TabPanel>
        <TabPanel value={value} index={5} dir={theme.direction}>
          <ProductionOrderCheck />
        </TabPanel>
        <TabPanel value={value} index={6} dir={theme.direction}>
          <ProductionOrderSelectionList />
        </TabPanel>
        <TabPanel value={value} index={7} dir={theme.direction}>
          <ProductionOrderForecast />
        </TabPanel>
        <TabPanel value={value} index={8} dir={theme.direction}>
          <ProductionOrderProjection />
        </TabPanel>
      </div>
    </Fragment>
  );
}

export default ProductionOrderList;
