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
import ReportBaseURL from "src/axios/ReportUrl";
import { parseInt } from "lodash";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import SamplePatternCheckGrid from "./SampleComponents/SamplePatternCheckGrid";
import PatternCostingCheckList from "./CostingComponents/PatternCostingCheckList.jsx";
import PatternCheckBulk from "./PatternCheckBulk";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}
function PatternCheckGrid() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const history = useHistory();

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const [value, setValue] = React.useState(0);
  const theme = useTheme();

  const backToList = () => {
    window.close();
    reset();
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);

    // if (newValue == 0) {
    //   getGridList("Pending");
    //   setInspectionStatusOption([
    //     { label: "Prefinal", value: "Prefinal" },
    //     { label: "Final", value: "Final" },
    //   ]);
    // } else if (newValue == 1) {
    //   getGridList("Prefinal");
    //   setInspectionStatusOption([
    //     { label: "Final", value: "Final" },
    //     { label: "Offer Cancel", value: "Offer Cancel" },
    //   ]);
    // }
  };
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
                <SamplePatternCheckGrid key={0}></SamplePatternCheckGrid>
              </TabPanel>
              <TabPanel
                value={value}
                index={1}
                dir={theme.direction}
                overflowY="hidden"
                style={{ width: "100%" }}
              >
                <PatternCheckBulk key={1} />
              </TabPanel>
              <TabPanel
                value={value}
                index={2}
                dir={theme.direction}
                style={{ width: "100%" }}
              >
                <PatternCostingCheckList key={2}></PatternCostingCheckList>
              </TabPanel>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default PatternCheckGrid;
