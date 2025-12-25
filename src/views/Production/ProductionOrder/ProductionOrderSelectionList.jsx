import React, { useState, useEffect, useContext } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import makeAnimated from "react-select/animated";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import ProductionOrderSelection from "./ProductionOrderSelection.jsx";
import ProductionOrderSelectionAdjustment from "./ProductionOrderSelectionAdjustment.jsx";
import ProductionOrderSelectionAdjustmentGrid from "./ProductionOrderSelectionAdjustmentGrid.jsx";

import ProductionOrderSelectionCreate from "./ProductionOrderSelectionCreate.jsx";

function ProductionOrderSelectionList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="form-row" style={{ backgroundColor: "#EEF7FF" }}>
          <AppBar position="static" color="default">
            <Tabs
              value={value}
              onChange={handleChange}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
              aria-label="full width tabs example"
            >
              {/* <Tab
                style={{
                  // backgroundColor: "#E1F0DA",
                  fontWeight: "bolder",
                  fontSize: "16px",
                }}
                label="New create"
                {...a11yProps(0)}
              /> */}
              <Tab
                style={{
                  // backgroundColor: "#E1F0DA",
                  fontWeight: "bolder",
                  fontSize: "16px",
                }}
                label="File Upload"
                {...a11yProps(0)}
              />
              {/* <Tab
                style={{
                  // backgroundColor: "#F7EEDD",
                  fontWeight: "bolder",
                  fontSize: "16px",
                }}
                label="adjustment"
                {...a11yProps(2)}
              /> */}
              <Tab
                style={{
                  // backgroundColor: "#F7EEDD",
                  fontWeight: "bolder",
                  fontSize: "16px",
                }}
                label="Grid"
                {...a11yProps(1)}
              />{" "}
            </Tabs>
          </AppBar>
          {/* <TabPanel
            value={value}
            index={0}
            dir={theme.direction}
            overflowY="hidden"
            style={{ width: "100%" }}
          >
            <ProductionOrderSelectionCreate />
          </TabPanel> */}
          <TabPanel
            value={value}
            index={0}
            dir={theme.direction}
            overflowY="hidden"
            style={{ width: "100%" }}
          >
            <ProductionOrderSelection />
          </TabPanel>
          {/* <TabPanel
            value={value}
            index={2}
            dir={theme.direction}
            style={{ width: "100%" }}
          >
            <ProductionOrderSelectionAdjustment />
          </TabPanel> */}
          <TabPanel
            value={value}
            index={1}
            dir={theme.direction}
            style={{ width: "100%" }}
          >
            <ProductionOrderSelectionAdjustmentGrid />
          </TabPanel>
        </div>
      </div>
    </>
  );
}
export default ProductionOrderSelectionList;
