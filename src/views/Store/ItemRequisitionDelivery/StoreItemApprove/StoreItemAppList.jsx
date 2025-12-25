import React, { useContext, useState, useEffect } from "react";
import { Fragment } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import { ReactExcel, readFile, generateObjects } from "@ramonak/react-excel";
import instance from "src/axios/axiosHeader";
import AsyncSelect from "react-select/async";
import DataTable from "react-data-table-component";
import { Controller, useForm } from "react-hook-form";
import tableIcons from "src/views/table_mui/TableMui";

import MainChartExample from "src/views/charts/MainChartExample";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Chart from "react-google-charts";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import Select from "react-select";
import TabPanel from "src/reusable/TabPanel";

import ReportBaseURL from "src/axios/ReportUrl";
import Dropdown from "react-bootstrap/Dropdown";

function StoreItemAppList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const theme = useTheme();
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const AddNew = () => {
    history.push("/store/bwh/stock-delivery-req-create");
  };

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  const [value, setValue] = useState(0);
  const [data, setData] = useState([]);
  const globalValue = useContext(GlobalValue);
  const [reqNoOption, setReqNoOption] = useState([]);
  const [selectedReqNo, setSelectedReqNo] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState({
    label: "",
    value: "",
  });
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const handleChange = (event, newValue) => {
    setData([]);
    setValue(newValue);
    getGridList(newValue, false);
  };

  useEffect(() => {
    loadBuyer();
    loadReqNo();
    // getGridList(
    //     selectedBuyer.value ? selectedBuyer.value : "0",
    //     selectedSeason.value ? selectedSeason.value : "0",
    //     selectedStyle.label ? selectedStyle.label : "0",
    //     selectedModel.label ? selectedModel.label : "0",
    //     selectedReqNo.value ? selectedReqNo.value : "0"
    // );
    getGridList(value, false);
    GetUserDeletepermission();
  }, [page]);

  const GetUserDeletepermission = async () => {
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
      });
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const getModelColor = (buyerId, seasonId, styleId) => {
    instance
      .post(
        `Grn/get_gmt_size_for_model/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${"0"}/${"0"}/${encodeURIComponent("0")}`
      )
      .then((res) => {
        setModelOption(res.data.res);
      });
  };

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadReqNo = () => {
    instance.post(`ItemDeliveryReq/get_req_no`).then((res) => {
      setReqNoOption(res.data.res);
    });
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, seasonId) => {
    return instance
      .post(
        `Common/get_style_buyer_season_captype/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          0
        )}/${encodeURIComponent(0)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const getGridList = async (tabNumner, reset) => {
    //debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = selectedBuyer.value && !reset ? selectedBuyer.value : "0";
    var param2 = selectedSeason.value && !reset ? selectedSeason.value : "0";
    var param3 = selectedStyle.label && !reset ? selectedStyle.label : "0";
    var param4 = selectedModel.label && !reset ? selectedModel.label : "0";
    var param5 = selectedReqNo.value && !reset ? selectedReqNo.value : "0";
    var param6 = tabNumner;
    var param7 = globalValue.userid;

    await instance
      .post(
        "ItemDeliveryReq/GetGridStoreItemReqApp/?param1=" +
        param1 +
        "&param2=" +
        param2 +
        "&param3=" +
        param3 +
        "&param4=" +
        param4 +
        "&param5=" +
        param5 +
        "&param6=" +
        param6 +
        "&param7=" +
        param7,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const getGridListForReset = async () => {
    //debugger;
    var data = {
      skip: 1,
      take: 15,
    };
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    var param1 = "0";
    var param2 = "0";
    var param3 = "0";
    var param4 = "0";
    var param5 = "0";

    await instance
      .post(
        "ItemDeliveryReq/GetGridStoreItemReqApp/?param1=" +
        param1 +
        "&param2=" +
        param2 +
        "&param3=" +
        param3 +
        "&param4=" +
        param4 +
        "&param5=" +
        param5,
        data
      )
      .then((res) => {
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const handleEdit = (id) => {
    history.push({
      pathname: "/store/stock-storeitem-approval/" + id,
    });
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setModelOption([]);
    setSelectedModel({ label: "", value: "" });
    setSelectedReqNo({ label: "", value: "" });
    setData([]);
    getGridList(value, true);
  };

  const handleView = (gatepassno, from, gatepasstype) => {
    if (gatepassno) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "StoreRoom/StoreItemGatePass/StoreItemGatePass.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&gatepassno=" +
        gatepassno +
        "&from=" +
        from +
        "&gatepasstype=" +
        gatepasstype +
        "&userid=" +
        globalValue.userid;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    }
  };

  var columns = [
    {
      name: "req no",
      selector: "reqno",
      wrap: true,
    },
    {
      name: "Item Type",
      selector: "itemtype",
      wrap: true,
    },
    {
      name: "Name Of To",
      selector: "nameofsendto",
      wrap: true,
    },
    {
      name: "Responsible Person",
      selector: "responsibleperson",
      wrap: true,
    },
    {
      name: "req create by",
      selector: "createby",
      wrap: true,
    },
    {
      name: "req create date",
      selector: "reqcreatedate",
      wrap: true,
    },
    {
      name: "item req qty",
      selector: "itemdeliveryqty",
      wrap: true,
    },
    {
      name: "ACTION",
      right: true,
      width: "10%",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              onClick={() => handleEdit(row.id)}
              type="button"
              className="btn btn-outline-primary btn-md"
            >
              <i className="fa fa-eye"></i>
            </button>
          </li>
        </ul>
      ),
      // grow: 3,
    },
  ];

  var columns2 = [
    {
      name: "req no",
      selector: "reqno",
      wrap: true,
    },
    {
      name: "gate pass no",
      selector: "gatepassno",
      wrap: true,
    },
    {
      name: "Item Type",
      selector: "itemtype",
      wrap: true,
    },
    {
      name: "Name Of To",
      selector: "nameofsendto",
      wrap: true,
    },
    {
      name: "Responsible Person",
      selector: "responsibleperson",
      wrap: true,
    },
    {
      name: "req create by",
      selector: "createby",
      wrap: true,
    },
    {
      name: "req create date",
      selector: "reqcreatedate",
      wrap: true,
    },
    {
      name: "item req qty",
      selector: "itemdeliveryqty",
      wrap: true,
    },
    {
      name: "ACTION",
      right: true,
      width: "15%",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              onClick={() => {
                handleView(
                  row.gatepassno,
                  "StoreItemDelivery",
                  "Store Item Delivery"
                );
              }}
              type="button"
              className="btn btn-outline-success btn-md"
            >
              <i className="fa fa-bullseye"></i>
            </button>
            <button
              onClick={() => handleEdit(row.id)}
              type="button"
              className="btn btn-outline-primary btn-md"
            >
              <i className="fa fa-eye"></i>
            </button>
          </li>
        </ul>
      ),
      // grow: 3,
    },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Req No:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={reqNoOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedReqNo({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedReqNo.value,
                            label: selectedReqNo.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>{" "}
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setModelOption([]);
                            setSelectedModel({ label: "", value: "" });

                            handleChangeBuyer(e.value);
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Season:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setModelOption([]);
                              setSelectedModel({ label: "", value: "" });

                              loadStyle(selectedBuyer.value, e.value);
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label  required">Style:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleOption ? styleOption : []}
                          onChange={(val) => {
                            setSelectedStyle({
                              label: val.label,
                              value: val.value,
                            });

                            setModelOption([]);
                            setSelectedModel({ label: "", value: "" });

                            getModelColor(
                              selectedBuyer.value,
                              selectedSeason.value,
                              val.value
                            );
                          }}
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>{" "}
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Model/Color:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={modelOption}
                          onChange={(val) => {
                            setSelectedModel({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedModel.label,
                            value: selectedModel.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info ml-3"
                  // onClick={resetForm}
                  onClick={() => {
                    getGridList(value, false);
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={resetForm}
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
      </div>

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
              backgroundColor: "#E1F0DA",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Unapprove List"
            {...a11yProps(0)}
          />
          <Tab
            style={{
              backgroundColor: "#F7EEDD",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Approved List"
            {...a11yProps(1)}
          />{" "}
        </Tabs>
      </AppBar>

      <TabPanel
        value={value}
        index={0}
        dir={theme.direction}
        // overflowY="hidden"
        style={{ width: "100%" }}
      >
        <>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <DataTable
                style={{ overflow: "auto" }}
                title=""
                columns={columns}
                data={data.items}
                icons={tableIcons}
                highlightOnHover
                pagination
                paginationServer
                paginationTotalRows={data.totalCount}
                paginationPerPage={countPerPage}
                paginationComponentOptions={{
                  noRowsPerPage: true,
                }}
                onChangePage={(page) => setPage(page)}
                customStyles={customStyles}
                noHeader={true}
              />
            </Grid>
          </Grid>
        </>
      </TabPanel>
      <TabPanel
        value={value}
        index={1}
        dir={theme.direction}
        style={{ width: "100%" }}
      >
        <>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <DataTable
                style={{ overflow: "auto" }}
                title=""
                columns={columns2}
                data={data.items}
                icons={tableIcons}
                highlightOnHover
                pagination
                paginationServer
                paginationTotalRows={data.totalCount}
                paginationPerPage={countPerPage}
                paginationComponentOptions={{
                  noRowsPerPage: true,
                }}
                onChangePage={(page) => setPage(page)}
                customStyles={customStyles}
                noHeader={true}
              />
            </Grid>
          </Grid>
        </>
      </TabPanel>
    </>
  );
}
export default StoreItemAppList;
