import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import { Controller, useForm } from "react-hook-form";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import Select from "react-select";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import { Button, Modal } from "react-bootstrap";

function SendToWashList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/smp/setup/team-member");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const [pageApp, setPageApp] = useState(1);
  const countPerPageApp = 15;
  const [value, setValue] = React.useState(0);
  const [data, setData] = useState({});
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [teamOption, setTeamOption] = useState();
  const [selectedTeam, setSelectedTeam] = useState({ label: "", value: 0 });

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

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  useEffect(() => {
    loadTeam();
    GetUserDeletepermission();
    loadBuyerOptions();
    setTimeout(function () {
      $("#full-width-tab-0").trigger("click");
    }, 100);
  }, []);

  const loadTeam = () => {
    debugger;
    instance
      .post(`teamSetup/get_team_list/${
        encodeURIComponent("0")}`)
      .then((res) => setTeamOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(`Common/Get_Brand_By_Buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const resetForm = (e) => {
    setSelectedTeam({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedBrand({ label: "", value: 0 });
    getGridList();
  };

  useEffect(() => {
    getGridList();
  }, [page, pageApp]);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const gatePassReport = (status) => {
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Wash/GatePass/WshGatePass.aspx?";
    src = src + "tkcnfrce=" + Token + "&challanNo=" + "0" + "&status=" + status;
    // row.id;
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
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

  const Search = (e) => {
    debugger;
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var data1 = {
      skip: (pageApp - 1) * countPerPageApp + 1,
      take: pageApp * countPerPageApp,
    };

    var param1 = selectedTeam.value ? selectedTeam.value : 0;
    var param2 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param3 = selectedBrand.value ? selectedBrand.value : 0;

    instance
      .post(
        "teamSetup/TeamBuyer_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3,
        JSON.stringify(data)
      )
      .then((res) => {
        setData((f) => res.data.res);
        debugger;
      })
      .catch((err) => {
        setData({});
      });
  };
  const getGridList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = selectedTeam.value ? selectedTeam.value : 0;
    var param2 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param3 = selectedBrand.value ? selectedBrand.value : 0;
    // console.log(data)
    debugger;
    await instance
      .post(
        "teamSetup/TeamBuyer_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3,
        data
      )
      .then((res) => {
        setData((f) => res.data.res);
        debugger;
      })
      .catch((err) => {
        setData({});
      });
  };

  const customStyles = {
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
  };

  const columns = [
    { name: "ID", selector: "id", hide: 2000 },

    {
      name: "Team Name",
      selector: "teamname",
      sortable: true,

      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },

    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,

      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Brand",
      selector: "brand",
      sortable: true,

      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },
    {
      name: "Total Employee",
      selector: "totalemployee",
      sortable: true,

      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },

    {
      name: "Team Lead",
      selector: "teamlead",
      sortable: true,

      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },

    {
      name: "Co Lead",
      selector: "teamcolea",
      sortable: true,

      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },

    {
      name: "Contact No",
      selector: "teamleadphone",
      sortable: true,

      headerStyle: (selector, id) => {
        return { textAlign: "center" }; // removed partial line here
      },
    },

    {
      name: "Action",
      left: true,
      // center: true,
      width: "200px",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              id={row.id + "OTHERS"}
              style={{
                fontSize: "11px",
                fontWeight: "bold",
                borderRadius: "5px",
              }}
              className="btn btn-primary p-2 text-white"
              onClick={() => {
                debugger;
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="OTHERS"
            >
              Report
            </button>

            {/* <button
              className="btn btn-success p-2  rounded"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button> */}

            {isdeletePermit === true && (
              <button
                className="btn btn-danger  p-2 rounded"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      wrap: false,
    },
  ];

  const handleDelete = (row) => {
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
                  .post(
                    "teamSetup/deleteTeamMember",
                    JSON.stringify({ ...row, ...globalValue })
                  )
                  .then((res) => {
                    if (res) {
                      debugger;
                      toast.success("SuccessFully Deleted");
                      getGridList();
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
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
    debugger;
    history.push({
      pathname: "/smp/setup/team-member-edit/" + row.id,
    });
  };

  return (
    <>
      <Fragment>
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
        <ToastLoad />
        <div className="GridDiv" id="GridDiv">
          <div className="card">
            <div>
              <div
                className="card-body"
                style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
              >
                <div className="form-row pt-2">
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label">Team Name:</label>
                      </div>
                      <div className="col-md-8">
                        <Controller
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={teamOption}
                              onChange={(e) => {
                                setSelectedTeam({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedTeam.value,
                                label: selectedTeam.label,
                              }}
                            />
                          )}
                          name="buyerid"
                          control={control}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label">Buyer:</label>
                      </div>
                      <div className="col-md-8">
                        <Controller
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={buyerOption}
                              onChange={(e) => {
                                loadBrand(e.value);
                                setSelectedBuyer({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedBuyer.value,
                                label: selectedBuyer.label,
                              }}
                            />
                          )}
                          name="buyerid"
                          control={control}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4  control-label">
                          Brand:
                        </label>
                        <div className="col-md-8">
                          <Controller
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={brandOption}
                                onChange={(e) => {
                                  // handleChangeBuyer(e.value);
                                  setSelectedBrand({
                                    label: e.label,
                                    value: e.value,
                                  });
                                }}
                                value={{
                                  value: selectedBrand.value,
                                  label: selectedBrand.label,
                                }}
                                isDisabled={data.length > 0 && true}
                              />
                            )}
                            name="brandid"
                            control={control}
                            ref={register({ required: true })}
                            // isDisabled={data.length>0}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-2">
                    <div className="pull-left">
                      <button
                        id="Search"
                        className="btn btn-info"
                        onClick={Search}
                      >
                        <i className="fa fa-search"> </i> Find
                      </button>
                    </div>
                    <div className="pull-left" style={{ marginRight: "1.5em" }}>
                      <button className="btn btn-danger" onClick={resetForm}>
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <br />
          <AppBar position="static" color="default">
            <Tabs
              value={value}
              onChange={handleChange}
              indicatorColor="primary"
              textColor="primary"
              // variant="fullWidth"
              aria-label="full width tabs example"
            >
              <Tab label="All List" {...a11yProps(0)} onClick={getGridList} />
            </Tabs>
          </AppBar>
          <TabPanel
            overflowY="hidden"
            value={value}
            index={0}
            dir={theme.direction}
          >
            <h5 className="mt-2 mb-2">All List</h5>
            <Grid overflowY="hidden" container spacing={1}>
              <Grid item xs={12}>
                {data?.items ? (
                  <DataTable
                    style={{ overflow: "scroll" }}
                    //title="Process Bulletin List"
                    columns={columns}
                    data={data.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data.totalCount}
                    paginationPerPage={countPerPage}
                    touchScrollEnabled={true}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    striped
                    responsive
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
      </Fragment>
    </>
  );
}

export default SendToWashList;
