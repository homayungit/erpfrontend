import React, { useEffect, useState, useContext, Fragment } from "react";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory, useParams } from "react-router";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import BulkPatternCheckList from "../SampleComponents/BulkPatternCheckList";
import BulkPatternView from "../SampleComponents/BulkPatternView";

function BulkPatternCheckAddEdit() {
  const globalValue = useContext(GlobalValue);
  const { Id, Version } = useParams();
  const [value, setValue] = React.useState(0);
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const theme = useTheme();


  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-12">
            <AppBar position="static" color="default">
              <Tabs
                value={value}
                onChange={handleChange}
                indicatorColor="secondary"
                textColor="primary"
                aria-label="full width tabs example"
              >
                <Tab
                  style={{ fontSize: "16px" }}
                  label="Pattern Checklist"
                  {...a11yProps(0)}
                />
                <Tab
                  style={{ fontSize: "16px" }}
                  label="Pattern View"
                  {...a11yProps(1)}
                />
              </Tabs>
            </AppBar>

            <TabPanel
              overflowY="hidden"
              value={value}
              index={0}
              dir={theme.direction}
            ><BulkPatternCheckList Id={Id} Version={Version} />
            </TabPanel>
            <TabPanel
              overflowY="hidden"
              value={value}
              index={1}
              dir={theme.direction}
            ><BulkPatternView Id={Id} Version={Version} />
            </TabPanel>
          </div>
        </div>
      </div>
    </Fragment>
  );
}

export default BulkPatternCheckAddEdit;
