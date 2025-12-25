import React, { useState, useEffect, useContext, useRef } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import ProcessVideo from "../BulletInVideo/ProcessVideo";
import InnovationVideo from "../BulletInVideo/InnovationVideo";
require("./Bulletinvideo.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function BulletinUploadVideoView() {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };


  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div className="form-row">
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
                    backgroundColor: "#33a05e",
                    fontWeight: "bolder",
                    fontSize: "13px",
                    color: "white",
                  }}
                  label="Process Video"
                  {...a11yProps(0)}
                />
                <Tab
                  style={{
                    backgroundColor: "#FFA500",
                    fontWeight: "bolder",
                    fontSize: "13px",
                  }}
                  label="Innovation Video"
                  {...a11yProps(1)}
                />
              </Tabs>
            </AppBar>

            <TabPanel
              value={value}
              index={0}
              dir={theme.direction}
              overflowy="hidden"
              style={{ width: "100%" }}
            >
              <ProcessVideo />
            </TabPanel>

            <TabPanel
              value={value}
              index={1}
              dir={theme.direction}
              style={{ width: "100%" }}
            >
              <InnovationVideo />
            </TabPanel>

          </div>
        </div>
      </div>
    </>
  );
}

export default BulletinUploadVideoView;
