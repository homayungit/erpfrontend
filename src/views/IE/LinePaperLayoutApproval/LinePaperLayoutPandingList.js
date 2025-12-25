import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import PendingList from "./PendingList";
import ApprovedList from "./ApprovedList";
import DataTable from "react-data-table-component";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import AsyncSelect from "react-select/async";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import $ from "jquery";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";

require("../Processbulletin/styles.css");

function LinePaperLayoutPandingList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const classes = useStyles();
  const theme = useTheme();
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [value, setValue] = React.useState(0);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();

  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [styleValue, setStyleValue] = useState(null);

  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [companyOption, setCompanyOption] = useState();

  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [floorOption, setFloorOption] = useState();

  const [selectedLine, setSelectedLine] = useState({ label: "", value: "" });
  const [lineOption, setLineOption] = useState();
  const [pendingPaperList, setPendingPaperList] = useState({});
  const [approvePaperLayoutList, setApprovePaperLayoutList] = useState({});
  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [approveMenus, setApproveMenus] = useState({});

  const [comments, setComments] = useState("");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // useEffect(() => {
  //   GetUserDeletepermission();
  //   loadBuyerOptions();
  //   loadCompanyOptions();
  //   loadFloorOptions();
  //   loadLineOptions();
  // }, []);

  // // ---------------------------------------

  useEffect(() => {
    // getList();
    // getGridList();
    <PendingList></PendingList>;
  }, [page]);

  // useEffect(() => {
  //   getApproveList();
  // }, [page]);

  // // debugger;
  // const getList = async () => {
  //   setFilterApprovedList(false);
  //   var data = {
  //     skip: (page - 1) * countPerPage + 1,
  //     take: page * countPerPage,
  //   };

  //   var param1 = 0;
  //   var param2 = 0;
  //   var param3 = 0;
  //   var param4 = 0;
  //   var param5 = 0;

  //   await instance
  //     .post(
  //       "MasterLineInfo/LineMasterGeNotApprovedtGrid/?param1=" +
  //         param1 +
  //         "&param2=" +
  //         param2 +
  //         "&param3=" +
  //         param3 +
  //         "&param4=" +
  //         param4 +
  //         "&param5=" +
  //         param5,
  //       data
  //     )
  //     .then((res) => {
  //       //   debugger;
  //       setPendingPaperList(res.data.res);
  //       // setValue(res.data.res);
  //       //  console.log(res.data.res);
  //     })
  //     .catch((err) => {
  //       setPendingPaperList({});
  //     });
  // };

  // const getApproveList = async () => {
  //   setFilterApprovedList(true);
  //   var data1 = {
  //     skip: (page - 1) * countPerPage + 1,
  //     take: page * countPerPage,
  //   };

  //   var param1 = 0;
  //   var param2 = 0;
  //   var param3 = 0;
  //   var param4 = 0;
  //   var param5 = 0;

  //   // console.log(data)
  //   //var parm = "GET_GRID_Approved";
  //   await instance
  //     .post(
  //       "MasterLineInfo/GridApprove_LineMaster/?param1=" +
  //         param1 +
  //         "&param2=" +
  //         param2 +
  //         "&param3=" +
  //         param3 +
  //         "&param4=" +
  //         param4 +
  //         "&param5=" +
  //         param5,
  //       data1
  //     )
  //     .then((res) => {
  //       debugger;
  //       console.log("approve list", res.data.res);
  //       setApprovePaperLayoutList(res.data.res);
  //       console.log(res.data.res);
  //     })
  //     .catch((err) => {
  //       setApprovePaperLayoutList({});
  //     });
  // };

  const customStyles = {
    headCells: {
      style: {
        // fontSize: "10px",
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
        // width: "500px",
      },
    },
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const handleViews = (row) => {
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/LinePaperLayout/LinePaperLayout.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "1";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  // ---------------------------------------

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className={classes.root}>
          {/* <ul className="nav nav-tabs">
                        <li className="nav-item">
                            <a href="#home" className="nav-link active" data-toggle="tab">All List</a>
                        </li>
                        <li className="nav-item">
                            <a href="#profile" className="nav-link" data-toggle="tab" onClick={getApproveList}>Approved List</a>
                        </li>
                    </ul> */}

          <AppBar position="static" color="default">
            <Tabs
              value={value}
              onChange={handleChange}
              indicatorColor="primary"
              textColor="primary"
              // variant="fullWidth"
              aria-label="full width tabs example"
            >
              <Tab
                label="Pending List"
                {...a11yProps(0)}
                onClick={<PendingList></PendingList>}
                // onClick={() => {
                //   getList();
                // }}
              />
              <Tab
                label="Approved List"
                {...a11yProps(1)}
                onClick={<ApprovedList></ApprovedList>}
              />
            </Tabs>
          </AppBar>

          <TabPanel
            overflowY="hidden"
            value={value}
            index={0}
            dir={theme.direction}
          >
            {/* <h5 className="mt-2 mb-2">Pending List</h5> */}
            {/* <h2 className="mt-2 mb-2">Pending List</h2> */}
            <PendingList />
          </TabPanel>

          <TabPanel
            overflowY={"hidden"}
            value={value}
            index={1}
            dir={theme.direction}
          >
            <ApprovedList />
          </TabPanel>

          {/* </div>
          </div> */}
        </div>
      </div>
    </Fragment>
  );
}

export default LinePaperLayoutPandingList;
