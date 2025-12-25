import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import GlobalValue from "src/GlobalValue";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import SampleMarkerRatioList from "./SampleComponents/SampleMarkerRatioList";
import CostingMarkerRatioList from "./CostingComponents/CostingMarkerRatioList.jsx";
function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function MarkerRatioList() {
  const [value, setValue] = React.useState(0);
  const theme = useTheme();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#EEEEEE", paddingTop: "1px" }}
        >
          <div className="form-row pt-1">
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
                    backgroundColor: "#ffe699",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Sample"
                  {...a11yProps(0)}
                />
                <Tab
                  style={{
                    backgroundColor: "#ffbb99",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Costing"
                  {...a11yProps(1)}
                />{" "}
              </Tabs>
            </AppBar>

            <TabPanel
              value={value}
              index={0}
              dir={theme.direction}
              overflowY="hidden"
              style={{ width: "100%" }}
            >
              <SampleMarkerRatioList key={1}></SampleMarkerRatioList>
            </TabPanel>
            <TabPanel
              value={value}
              index={1}
              dir={theme.direction}
              style={{ width: "100%" }}
            >
              <CostingMarkerRatioList key={2}></CostingMarkerRatioList>
            </TabPanel>
          </div>
        </div>
      </div>
    </>
  );
}
export default MarkerRatioList;
