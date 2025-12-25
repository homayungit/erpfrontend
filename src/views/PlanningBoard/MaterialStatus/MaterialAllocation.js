import React, { useState, useEffect, useContext, useRef } from "react";
import { useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import ToastLoad from "src/reusable/ToastLoad";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { useTheme } from "@material-ui/core/styles";
import MaterialStatusStyleWise from "./components/MaterialStatusStyleWise";
import MaterialStatusTable from "./components/MaterialStatusTable";
import LoaderBar from "src/reusable/LoaderBar";
// import "./font.css";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}
function MaterialStatus() {
  const linkRef = useRef();
  const { Id } = useParams();

  const theme = useTheme();
  const [value, setValue] = React.useState(0);
  const [allMaterialStatusQty, setAllMaterialStatusQty] = useState([]);
  const [materialReceivedQty, setMaterialReceivedQty] = useState([]);
  const [pendingmaterialList, setPendingmaterialList] = useState([]);
  const [materialSummaryQty, setMaterialSummaryQty] = useState([]);

  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState([]);

  const [itemGroup, setItemGroup] = useState([]);
  const history = useHistory();

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const backToList = () => {
    // history.goBack();
    window.close();
    reset();
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const globalValue = useContext(GlobalValue);

  useEffect(() => {
    GetById();
    GetSumarryById();
  }, [Id]);

  const GetById = async () => {

    console.log(Id);

    setLoading(true);
    await instance
      .post(`PlanningDashboard/GetMaterialStatusByJobId/${Id}`)
      .then((res) => {
        debugger;
        setLoading(false);
        if (res.data.res === null) {
          setResultData([]);
        } else {
          let result = JSON.parse(res.data.res);
          setResultData(result);
          const materialReceived = result.filter((obj) => obj.receivedqty > 0);
          // Group array by color
          const allGroupedByColor = result.reduce((acc, obj) => {
            const color = obj.modelcolor;
            if (!acc[color]) {
              acc[color] = [];
            }
            acc[color].push(obj);
            return acc;
          }, {});
          setAllMaterialStatusQty([allGroupedByColor]);

          const receivedGroupedByColor = materialReceived.reduce((acc, obj) => {
            const color = obj.modelcolor;
            if (!acc[color]) {
              acc[color] = [];
            }
            acc[color].push(obj);
            return acc;
          }, {});
          setMaterialReceivedQty([receivedGroupedByColor]);


          const materialPending = result.filter((obj) => obj.receivedqty < 1);
          const pendingList =materialPending.reduce((acc, obj) => {
            const color = obj.modelcolor;
            if (!acc[color]) {
              acc[color] = [];
            }
            acc[color].push(obj);
            return acc;
          }, {});
          setPendingmaterialList([pendingList]);
          
        }
      });
  };


  const GetSumarryById = async () => {
    debugger;
    console.log(Id);

    setLoading(true);
    await instance
      .post(`PlanningDashboard/GetMaterialSummaryByJobId/${Id}`)
      .then((res) => {
       
        setLoading(false);
        if (res.data.res === null) {
          setMaterialSummaryQty([]);
        } else {
          let result = JSON.parse(res.data.res);
          setMaterialSummaryQty(result);
        }
      });
  };



  return (
    <>
      <ToastLoad />
      {loading == true ? (
        <LoaderBar />
      ) : (
        <div>
          <head>
            <link
              href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
              rel="stylesheet"
            />
          </head>

          <div
            className=""
            style={{
              fontFamily: "Poppins, sans-serif !important",
              fontWeight: "700",
            }}
          >
            <AppBar position="static" color="default">
              <Tabs
                value={value}
                onChange={handleChange}
                indicatorColor="primary"
                textColor="primary"
                variant="fullWidth"
                aria-label="full width tabs example"
                style={{ height: "10px" }}
              >
                <Tab
                  style={{
                    backgroundColor: "#e6f2ff",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Stylewise Material"
                  {...a11yProps(0)}
                />

                <Tab
                  style={{
                    backgroundColor: "#ffbb99",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Received Material Status"
                  {...a11yProps(1)}
                />
                 <Tab
                  style={{
                    backgroundColor: "#F9EB92",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Pending Material List"
                  {...a11yProps(2)}
                />
              </Tabs>
            </AppBar>

            <TabPanel value={value} index={0} dir={theme.direction}>
              {materialSummaryQty?.length > 0 ? (
                <MaterialStatusStyleWise key={0} tableData={materialSummaryQty} />
              ) : (
                <h3>No Data Found</h3>
              )}
            </TabPanel>
             {/* <TabPanel value={value} index={0} dir={theme.direction}>
              {resultData?.length > 0 ? (
                <MaterialStatusTable key={0} tableData={allMaterialStatusQty} />
              ) : (
                <h3>No Data Found</h3>
              )}
            </TabPanel> */}

            <TabPanel value={value} index={1} dir={theme.direction}>
              {resultData?.length > 0 ? (
                <MaterialStatusTable key={1} tableData={materialReceivedQty} />
              ) : (
                <h3>No Data Found</h3>
              )}
            </TabPanel>
            <TabPanel value={value} index={2} dir={theme.direction}>
              {resultData?.length > 0 ? (
                <MaterialStatusTable key={2} tableData={pendingmaterialList} />
              ) : (
                <h3>No Data Found</h3>
              )}
            </TabPanel>
          </div>
        </div>
      )}
    </>
  );
}
export default MaterialStatus;
