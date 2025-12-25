import React, { useContext, useEffect } from "react";
import { Fragment } from "react";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import { useForm } from "react-hook-form";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import SampleOutputEntry from "./SampleOutputEntry";
// import SampleSewingEdit from "./SampleSewingEdit";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}
function SampleOutputList() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const classes = useStyles();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (newValue) => {
    setValue(newValue);
  };
  useEffect(() => {}, []);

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
              label="Sample Sewing Output"
              {...a11yProps(0)}
            />
          </Tabs>
        </AppBar>
        <TabPanel value={value} index={0} dir={theme.direction}>
          <SampleOutputEntry />
        </TabPanel>
      </div>
    </Fragment>
  );
}

export default SampleOutputList;
