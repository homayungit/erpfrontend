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
require("./styles.css");

function ProcessBulletinList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const classes = useStyles();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChangeIndex = (index) => {
    setValue(index);
  };
  const AddNew = () => {
    history.push("/ie/stylebulletin/create-stylebulletin");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [styleValue, setStyleValue] = useState(null);
  const [filterApprovedList, setFilterApprovedList] = useState(false);

  const Reset = () => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);

    if (filterApprovedList == true) {
      getApproveList();
    } else {
      getList();
    }
  };

  const Search = (e) => {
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
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    if (filterApprovedList == true) {
      instance
        .post(
          "ProcessBulletIn/GetApproveAll/?param1=" +
            param1 +
            "&param2=" +
            param2,
          data
        )
        .then((res) => {
          setApproveMenus(res.data.res);
        })
        .catch((err) => {
          setApproveMenus({});
        });
    } else {
      instance
        .post(
          "ProcessBulletIn/GetAll/?param1=" + param1 + "&param2=" + param2,
          data
        )
        .then((res) => {
          setmenus(res.data.res);
        })
        .catch((err) => {
          setmenus({});
        });
    }
  };

  // const loadBuyerOptions = () => {
  //   return instance.post("Common/GetDropDownBuyer").then((res) => res.data.res);
  // };

  useEffect(() => {
    loadBuyerOptions();
    GetUserDeletepermission();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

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

  const handleChangeBuyer = (value) => {
    // console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    var id = value;
    instance
      .post(`Common/GetDropDownStylebyBuyerId/${id}`)
      .then((res) => setStyleValue(res.data.res));
  };
  // // ---------------------------------------

  const [menus, setmenus] = useState({});
  const [approveMenus, setApproveMenus] = useState({});
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  useEffect(() => {
    getList();
  }, [page]);

  const getList = async () => {
    setFilterApprovedList(false);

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
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // console.log(data)

    await instance
      .post(
        "ProcessBulletIn/GetAll/?param1=" + param1 + "&param2=" + param2,
        data
      )
      .then((res) => {
        setmenus(res.data.res);
        //  console.log(res.data.res);
      })
      .catch((err) => {
        setmenus({});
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
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // console.log(data)
    //var parm = "GET_GRID_Approved";
    await instance
      .post(
        "ProcessBulletIn/GetApproveAll/?param1=" + param1 + "&param2=" + param2,
        data1
      )
      .then((res) => {
        setApproveMenus(res.data.res);
        console.log(res.data.res);
      })
      .catch((err) => {
        setApproveMenus({});
      });
  };

  const customStyles = {
    headCells: {
      style: {
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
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
      name: "Season",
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
      name: "GMT.Type",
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
      name: "Ref StyleName",
      selector: "refStyleName",
      sortable: true,
      wrap: true,
    },

    {
      name: "F-SMV",
      selector: "smv",
      sortable: true,
      wrap: true,
    },

    // {
    //   name: "Efficiency",
    //   selector: "efficiency",
    //   sortable: true,
    // },
    {
      name: "Allocated Man",
      selector: "allocatedMan",
      sortable: true,
      wrap: true,
    },
    // {
    //   name: "Standard TGT",
    //   selector: "standerdTGT",
    //   sortable: true,
    // },
    {
      name: "Working Min",
      selector: "wMin",
      sortable: true,
      wrap: true,
    },
    {
      name: "Size",
      selector: "sizeName",
      sortable: true,
      wrap: true,
    },

    {
      name: "Approved",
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
    // {
    //   name: "Allocated OP",
    //   selector: "allocatedOP",
    //   sortable: true,
    // },
    {
      name: "Approved Remarks",
      selector: "comments",
      sortable: true,
    },
    {
      name: "Action",
      width: "30",
      right: true,
      grow: 3,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-info btn-sm rounded-0"
                onClick={() => handleView(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View"
              >
                <i className="fa fa-eye"></i>
              </button>
              <button
                className="btn btn-success btn-sm rounded-0"
                onClick={() => handleEdit(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
              >
                <i className="fa fa-edit"></i>
              </button>
              {isdeletePermit === true && (
                <button
                  className="btn btn-danger btn-sm rounded-0"
                  onClick={() => handleDelete(row)}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Delete"
                  disabled={row.isApproved === 0 ? false : true}
                >
                  <i className="fa fa-trash"></i>
                </button>
              )}
            </li>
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
      name: "Season",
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
      name: "GMT.Type",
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
      name: "Ref StyleName",
      selector: "refStyleName",
      sortable: true,
      wrap: true,
    },

    {
      name: "F-SMV",
      selector: "smv",
      sortable: true,
      wrap: true,
    },

    // {
    //   name: "Efficiency",
    //   selector: "efficiency",
    //   sortable: true,
    // },
    {
      name: "Allocated Man",
      selector: "allocatedMan",
      sortable: true,
      wrap: true,
    },
    // {
    //   name: "Standard TGT",
    //   selector: "standerdTGT",
    //   sortable: true,
    // },
    {
      name: "Working Min",
      selector: "wMin",
      sortable: true,
      wrap: true,
    },
    {
      name: "Size",
      selector: "sizeName",
      sortable: true,
      wrap: true,
    },

    {
      name: "Approved",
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
    // {
    //   name: "Allocated OP",
    //   selector: "allocatedOP",
    //   sortable: true,
    // },
    {
      name: "Approved Remarks",
      selector: "comments",
      sortable: true,
    },
    {
      name: "Action",
      width: "30",
      right: true,
      grow: 3,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-warning btn-sm rounded-0"
                onClick={() => handleEdit(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View"
              >
                <i className="fa fa-eye"></i>
              </button>

              {isdeletePermit === true && (
                <button
                  className="btn btn-danger btn-sm rounded-0"
                  onClick={() => handleDelete(row)}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Delete"
                  disabled={row.isApproved === 0 ? false : true}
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
                disabled={row.isApproved === 0 ? false : true}
              >
                <i className="fa fa-trash"></i>
              </button>
            </li> */}
          </ul>
        </div>
      ),
    },
  ];
  debugger;
  const handleDelete = (row) => {
    row.ischeck = 0;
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
                  .post("ProcessBulletIn/CreateUpdateMaster", finaldata)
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
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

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
    var src = ReportBaseURL + "IE/ProcessBulletin/ProcessBulletin.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "";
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
              <i className="fa fa-plus-circle"></i> Add New
            </button>
          </div>
          <div className="col-md-10 ">
            <div className="row">
              <div className="col-md-4">
                <div className="row form-group">
                  <label className="col-md-5  control-label">Buyer:</label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="buyerId"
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
                          options={buyerOption}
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
            <h4 className="mt-2 mb-2">All List</h4>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                {menus.items ? (
                  <DataTable
                    title="Process Bulletin List"
                    fixedHeader
                    fixedHeaderScrollHeight="600px"
                    columns={columns}
                    data={menus.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={menus.totalCount}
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
            <h4 className="mt-2">Approved List</h4>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                {approveMenus.items ? (
                  <DataTable
                    title="Process Bulletin List"
                    fixedHeader
                    fixedHeaderScrollHeight="600px"
                    columns={columns2}
                    data={approveMenus.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={approveMenus.totalCount}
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

export default ProcessBulletinList;
