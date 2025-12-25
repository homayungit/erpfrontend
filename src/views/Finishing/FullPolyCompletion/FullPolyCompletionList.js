import React, { useContext, useState, useEffect } from "react";
import { Fragment } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import { ReactExcel, readFile, generateObjects } from "@ramonak/react-excel";
import instance from "src/axios/axiosHeader";
import AsyncSelect from "react-select/async";
import { Controller, useForm } from "react-hook-form";

import MainChartExample from "src/views/charts/MainChartExample";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Chart from "react-google-charts";

import Select from "react-select";

import TabPanel from "src/reusable/TabPanel";
import CreateFullPolyCompletion from "./CreateFullPolyCompletion";
import EditFullPolyCompletion from "./EditFullPolyCompletion";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}
function reload() {
  return window.location.reload();
}
function FullPolyCompletionList() {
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

  const globalValue = useContext(GlobalValue);

  useEffect(() => {}, []);

  function refreshPage() {
    window.location.reload();
  }

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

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
            <Tab
              style={{ color: "#8c2b24", fontWeight: "bold", fontSize: "15px" }}
              label="POLY ENTRY"
              {...a11yProps(0)}
            />
            {/* <Tab style={{color:"#290ddb", fontWeight:"bold", fontSize:"15px"}} label="Production Sewing Input" {...a11yProps(1)} /> */}
          </Tabs>
        </AppBar>

        <TabPanel value={value} index={0} dir={theme.direction}>
          <CreateFullPolyCompletion />
        </TabPanel>
        {/* <TabPanel value={value} index={1} dir={theme.direction}>
          <EditSewingLineEntry />
        </TabPanel> */}
      </div>
    </Fragment>
  );
}

export default FullPolyCompletionList;
