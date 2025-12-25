import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import { parseInt } from "lodash";
import ReportBaseURL from "src/axios/ReportUrl";

import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import SamplePatternReCheckGrid from "./SampleComponents/SamplePatternReCheckGrid";
import PatternCostingRecheckApp from "./CostingComponents/PatternCostingCheckList";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}
function PatternReCheckGrid() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [value, setValue] = React.useState(0);
  const theme = useTheme();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  return (
    <>
      <div>
        <ToastLoad />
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
                <SamplePatternReCheckGrid key={1}></SamplePatternReCheckGrid>
              </TabPanel>

              <TabPanel
                value={value}
                index={1}
                dir={theme.direction}
                style={{ width: "100%" }}
              >
                <PatternCostingRecheckApp key={2}></PatternCostingRecheckApp>
              </TabPanel>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default PatternReCheckGrid;
