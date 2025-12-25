import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import PatternSample from "./PatternSample";
import PatternBulk from "./PatternBulk";
import PatternCosting from "./PatternCosting";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SamplePatternList() {
  const history = useHistory();
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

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
                    backgroundColor: "#96CEB4",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Bulk"
                  {...a11yProps(1)}
                />
                <Tab
                  style={{
                    backgroundColor: "#ffbb99",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Costing"
                  {...a11yProps(2)}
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
              <PatternSample key={0} />
            </TabPanel>

            <TabPanel
              value={value}
              index={1}
              dir={theme.direction}
              overflowY="hidden"
              style={{ width: "100%" }}
            >
              <PatternBulk key={1} />
            </TabPanel>

            <TabPanel
              value={value}
              index={2}
              dir={theme.direction}
              style={{ width: "100%" }}
            >
              <PatternCosting key={2} />
            </TabPanel>
          </div>
        </div>
      </div>
    </>
  );
}
export default SamplePatternList;
