import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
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
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import TabPanel from "src/reusable/TabPanel";
// require("./styles.css");

function MasterPaperLayoutList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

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
  const [value, setValue] = React.useState(0);
  const [filterApprovedList, setFilterApprovedList] = useState(false);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChangeIndex = (index) => {
    setValue(index);
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const AddNew = () => {
    history.push("/ie/paperlayout/create-master-paper-layout");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();

  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [styleValue, setStyleValue] = useState(null);

  const [MasterPaperLayoutList, setPaperLayoutList] = useState({});
  const [approvePaperLayoutList, setApprovePaperLayoutList] = useState({});

  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const Reset = () => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    // getList();

    reset({ buyerId: "" });

    if (filterApprovedList == true) {
      getApproveList();
    } else {
      getResetList();
    }
  };
  const Search = (e) => {
    debugger;
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // var param1 =
    //     selectedBuyer.label === undefined ||
    //     selectedBuyer.label === "" ||
    //     selectedBuyer.label === null
    //       ? 0
    //       : selectedBuyer.label;

    var param1 =
      selectedBuyer.value === undefined ||
      selectedBuyer.value === "" ||
      selectedBuyer.value === null
        ? 0
        : selectedBuyer.value;

    var param2 =
      selectedStyle.label === undefined ||
      selectedStyle.label === "" ||
      selectedStyle.label === null
        ? 0
        : selectedStyle.label;

    if (filterApprovedList == true) {
      instance
        .post(
          "PaperLayout/GetApproveAll/?param1=" + param1 + "&param2=" + param2,
          data
        )
        .then((res) => {
          setApprovePaperLayoutList(res.data.res);
        })
        .catch((err) => {
          setApprovePaperLayoutList({});
        });
    } else {
      instance
        .post(
          "PaperLayout/GetAll/?param1=" + param1 + "&param2=" + param2,
          data
        )
        .then((res) => {
          setPaperLayoutList(res.data.res);
        })
        .catch((err) => {
          setPaperLayoutList({});
        });
    }
  };

  useEffect(() => {
    GetUserDeletepermission();
    loadBuyerOptions();
  }, []);

  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const handleChangeBuyer = (value) => {
    // console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    var id = value;
    instance
      .post(`PaperLayout/GetDropDownStyle/${encodeURIComponent(id)}`)
      .then((res) => setStyleValue(res.data.res));
  };
  // // ---------------------------------------

  useEffect(() => {
    getList();
    // getGridList();
  }, [page]);

  // const getGridList = async (byr, styl) => {
  //   // var data = {
  //   //   skip: (page - 1) * countPerPage + 1,
  //   //   take: page * countPerPage,
  //   // };

  //   var param1 =
  //     byr == undefined
  //       ? selectedBuyer.value == "" || undefined
  //         ? 0
  //         : selectedBuyer.value
  //       : byr;
  //   var param2 =
  //     styl == undefined
  //       ? selectedStyle.value == "" || undefined
  //         ? 0
  //         : selectedStyle.value
  //       : styl;

  //   // e.preventDefault();

  //   if (filterApprovedList == true) {
  //     var data = {
  //       skip: (page - 1) * countPerPage + 1,
  //       take: page * countPerPage,
  //     };

  //     instance
  //       .post(
  //         "PaperLayout/GetApproveAll/?param1=" + param1 + "&param2=" + param2,
  //         data
  //       )
  //       .then((res) => {
  //         setApprovePaperLayoutList(res.data.res);
  //       })
  //       .catch((err) => {
  //         setApprovePaperLayoutList({});
  //       });
  //   } else {
  //     var data = {
  //       skip: (page - 1) * countPerPage + 1,
  //       take: page * countPerPage,
  //     };

  //     instance
  //       .post(
  //         "PaperLayout/GetAll/?param1=" + param1 + "&param2=" + param2,
  //         data
  //       )
  //       .then((res) => {
  //         setPaperLayoutList(res.data.res);
  //       })
  //       .catch((err) => {
  //         setPaperLayoutList({});
  //       });
  //   }
  // };

  const getResetList = async () => {
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    var param1 = 0;
    var param2 = 0;

    // e.preventDefault();

    if (filterApprovedList == true) {
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };

      instance
        .post(
          "PaperLayout/GetApproveAll/?param1=" + param1 + "&param2=" + param2,
          data
        )
        .then((res) => {
          setApprovePaperLayoutList(res.data.res);
        })
        .catch((err) => {
          setApprovePaperLayoutList({});
        });
    } else {
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };

      instance
        .post(
          "PaperLayout/GetAll/?param1=" + param1 + "&param2=" + param2,
          data
        )
        .then((res) => {
          setPaperLayoutList(res.data.res);
        })
        .catch((err) => {
          setPaperLayoutList({});
        });
    }
  };
  const getList = async () => {
    setFilterApprovedList(false);
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 =
      selectedBuyer.label === undefined ||
      selectedBuyer.label === "" ||
      selectedBuyer.label === null
        ? 0
        : selectedBuyer.label;
    var param2 =
      selectedStyle.label === undefined ||
      selectedStyle.label === "" ||
      selectedStyle.label === null
        ? 0
        : selectedStyle.label;
    // var param1 = 0;
    // var param2 = 0;
    await instance
      .post("PaperLayout/GetAll/?param1=" + param1 + "&param2=" + param2, data)
      .then((res) => {
        setPaperLayoutList(res.data.res);
      })
      .catch((err) => {
        setPaperLayoutList({});
      });
  };

  const getApproveList = async () => {
    setFilterApprovedList(true);
    var data1 = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    var param1 =
      selectedBuyer.label === undefined ||
      selectedBuyer.label === "" ||
      selectedBuyer.label === null
        ? 0
        : selectedBuyer.label;
    var param2 =
      selectedStyle.label === undefined ||
      selectedStyle.label === "" ||
      selectedStyle.label === null
        ? 0
        : selectedStyle.label;

    // var param1 = 0;
    // var param2 = 0;
    await instance
      .post(
        "PaperLayout/GetApproveAll/?param1=" + param1 + "&param2=" + param2,
        data1
      )
      .then((res) => {
        setApprovePaperLayoutList(res.data.res);
        console.log(res.data.res);
      })
      .catch((err) => {
        setApprovePaperLayoutList({});
      });
  };

  const customStyles = {
    // title: {
    //   style: {
    //     fontSize: "15px",
    //   },
    // },
    // rows: {
    //   style: {
    //     minHeight: "20px", // override the row height
    //   },
    // },
    headCells: {
      style: {
        // fontSize: "10px",
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    // cells: {
    //   style: {
    //     fontSize: "13px",
    //     //paddingLeft: '0 8px',
    //   },
    // },
  };

  // ---------------------------------------

  const columns = [
    {
      name: "Buyer Name",
      selector: "buyerName",
      sortable: true,
      wrap: true,
    },
    {
      name: "season name",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style Name",
      selector: "styleName",
      sortable: true,

      wrap: true,
      grow: 3,
    },
    {
      name: "Gmt.Type",
      selector: "itemName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Operation",
      selector: "operationName",
      sortable: true,
      wrap: true,
    },

    {
      name: "Size",
      selector: "size",
      sortable: true,
      wrap: true,
    },
    {
      name: "Approved",
      wrap: true,
      selector: (row) =>
        row.isApproved === 1 ? (
          <button
            style={{ background: "#8071ce" }}
            className="btn btn-default btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Approved"
          >
            <i className="fa fa-check" aria-hidden="true"></i>
          </button>
        ) : (
          <button
            className="btn btn-warning btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Not Approved Yet"
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
    },
    {
      name: "Total WSN",
      selector: "totalWorkstation",
      sortable: true,
      wrap: true,
    },
    {
      name: "F-SMV",
      selector: "smv",
      sortable: true,
      wrap: true,
    },
    {
      name: "Action",
      width: "240px",
      // left:true,
      center: true,
      selector: (row) => (
        <div className="pull-center">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              {/* <button
            style={{width:'40px'}}
             
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleMcFlowChart(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Mc Flow Chart"
            >
             
               <i className="fa fa-file"></i>
            </button> */}
              <button
                style={{ background: "#8071ce", width: "40px" }}
                className="btn btn-default btn-sm rounded-0"
                onClick={() => handleView(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View"
              >
                {/* View <i className="fa fa-eye" aria-hidden="true"></i> */}
                <i className="fa fa-eye"></i>
              </button>
              {isdeletePermit === true && (
                <button
                  style={{ width: "40px" }}
                  className="btn btn-danger btn-sm rounded-0"
                  onClick={() => handleDelete(row)}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Delete"
                  disabled={
                    row.isApproved === 0 || row.isApproved === null
                      ? false
                      : true
                  }
                >
                  <i className="fa fa-trash"></i>
                </button>
              )}
            </li>

            {/* <li className="list-inline-item">

          <button
                className="btn btn-danger btn-sm rounded-0"
                 onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
                 disabled={row.isApproved === 0 || row.isApproved === null ? false : true}
              >
               Delete <i className="fa fa-trash"></i>
               
              </button>
              </li>   */}
          </ul>
        </div>
      ),
    },
  ];
  //--------------------------------------
  const columns2 = [
    {
      name: "Buyer Name",
      selector: "buyerName",
      sortable: true,
      wrap: true,
    },
    {
      name: "season name",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style Name",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Gmt.Type",
      selector: "itemName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Operation",
      selector: "operationName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Size",
      selector: "size",
      sortable: true,
      wrap: true,
    },

    {
      name: "Total WSN",
      selector: "totalWorkstation",
      sortable: true,
      wrap: true,
    },
    {
      name: "F-SMV",
      selector: "smv",
      sortable: true,
      wrap: true,
    },
    {
      name: "Action",
      width: "240px",
      center: true,
      selector: (row) =>
        row.isApproved === 1 ? (
          <ul className="list-inline m-0">
            {/* <li className="list-inline-item">
              <button
              
                className="btn btn-success btn-sm rounded-0"
                onClick={() => handleMcFlowChart(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Mc Flow Chart"
              >
                <i className="fa fa-file" aria-hidden="true"></i>
              </button>
            </li> */}
            <li className="list-inline-item">
              <button
                style={{ background: "#8071ce" }}
                className="btn btn-default btn-sm rounded-0"
                onClick={() => handleView(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View"
              >
                View <i className="fa fa-eye" aria-hidden="true"></i>
              </button>
            </li>
          </ul>
        ) : (
          <button
            style={{ background: "#8071ce" }}
            className="btn btn-default btn-sm rounded-0"
            onClick={() => handleView(row)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="View"
          >
            View <i className="fa fa-eye" aria-hidden="true"></i>
          </button>
        ),
    },
  ];
  debugger;
  const handleDelete = (row) => {
    row.ischeck = 2;
    var finaldata = { ...row, ...globalValue };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post("PaperLayout/CreateUpdateMaster", finaldata)
                  .then((res) => getList())
                  .catch((error) => console.log(error))
                  .finally(toast.success("SuccessFully Deleted"));
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };
  const handleEdit = (row) => {
    const id = row.id;
    history.push({
      pathname: "/ie/stylebulletin/edit-stylebulletin/" + id,
      state: { detail: row },
    });
  };
  const handleView = (row) => {
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/MasterPaperLayout/MasterPaperLayout.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const handleMcFlowChart = (row) => {
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/MasterPaperLayout/MCFlowChart.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id;
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-2">
            <button
              id="btnAddNew"
              className="btn btn-primary"
              type="button"
              onClick={AddNew}
            >
              <i className="fa fa-plus-circle"></i> Add New or Edit
            </button>
          </div>
          <div className="col-md-10 ">
            <div className="row">
              <div className="col-md-4">
                <div className="row form-group">
                  <label className="col-md-5  control-label">Buyer :</label>
                  <div className="col-md-7 ">
                    {/* <Controller
                                            control={control}
                                            name="buyerId"
                                            render={({ onChange, value, label, name, ref }) => (
                                                <AsyncSelect
                                                    cacheOptions
                                                    defaultOptions
                                                    styles={{
                                                        // Fixes the overlapping problem of the component
                                                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                    }}
                                                    getOptionLabel={(e) => e.label}
                                                    getOptionValue={(e) => e.value}
                                                    loadOptions={loadBuyerOptions}
                                                    onChange={(val) =>
                                                        onChange(
                                                            (val.value, val.label),
                                                            handleChangeBuyer(val.value),
                                                            setSelectedBuyer({
                                                                label: val.label,
                                                                value: val.value,
                                                            })
                                                        )
                                                    }
                                                    value={{
                                                        label: selectedBuyer.label,
                                                        value: selectedBuyer.value,
                                                    }}
                                                />
                                            )}
                                        /> */}
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={buyerOption ? buyerOption : ""}
                          // onClick={(e) => {
                          //   getGridList(e.value, 0);
                          // }}
                          onChange={(e) => {
                            onChange(e.value);
                            handleChangeBuyer(e.value);
                            // reset({season=""});
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          // value={{
                          //   //how to access label here?
                          //   value: value,
                          //   label: value,
                          // }}
                          value={{
                            //how to access label here?
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                        />
                      )}
                      name="buyerId"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="row form-group">
                  <label className="col-md-5 control-label">Style:</label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleValue ? styleValue : []}
                          // onClick={(e) => {
                          //   getGridList(0, e.value);
                          // }}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                {" "}
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={Search}
                  data-toggle="tooltip"
                  data-placement="Search"
                  title="Search"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={Reset}
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i>
                </button>
              </div>
            </div>
          </div>
        </div>
        <br />
        <div className={classes.root}>
          <AppBar position="static" color="default">
            <Tabs
              value={value}
              onChange={handleChange}
              indicatorColor="primary"
              textColor="primary"
              // variant="fullWidth"
              aria-label="full width tabs example"
            >
              <Tab label="All List" {...a11yProps(0)} onClick={getList} />
              <Tab
                label="Approved List"
                {...a11yProps(1)}
                onClick={getApproveList}
              />
            </Tabs>
          </AppBar>

          <TabPanel value={value} index={0} dir={theme.direction}>
            <h5 className="mt-2 mb-2">All List</h5>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                {MasterPaperLayoutList?.items ? (
                  <DataTable
                    title="Process Bulletin List"
                    columns={columns}
                    data={MasterPaperLayoutList?.items}
                    // style={{
                    //   width: "400px"
                    // }}
                    fixedHeader
                    fixedHeaderScrollHeight="600px"
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={MasterPaperLayoutList?.totalCount}
                    paginationPerPage={countPerPage}
                    // touchScrollEnabled={true}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                ) : (
                  <LoaderBar />
                )}
                <br />
              </Grid>
            </Grid>
          </TabPanel>
          <TabPanel value={value} index={1} dir={theme.direction}>
            <h5 className="mt-2">Approved List</h5>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                {approvePaperLayoutList?.items ? (
                  <DataTable
                    title="Process Bulletin List"
                    columns={columns2}
                    data={approvePaperLayoutList?.items}
                    highlightOnHover
                    // style={{
                    //   width: "400px"
                    // }}
                    fixedHeader
                    fixedHeaderScrollHeight="600px"
                    pagination
                    paginationServer
                    paginationTotalRows={approvePaperLayoutList?.totalCount}
                    paginationPerPage={countPerPage}
                    // touchScrollEnabled={true}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                ) : (
                  <LoaderBar />
                )}
                <br />
              </Grid>
            </Grid>
          </TabPanel>
        </div>
      </div>
    </Fragment>
  );
}

export default MasterPaperLayoutList;
