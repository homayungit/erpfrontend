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

function RecheckRequisitionAppList() {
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

  const AddNew = () => {
    history.push("/recheck/recheck-requisition-create");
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

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [data, setData] = useState([]);

  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [reqNoOption, setReqNoOption] = useState([]);
  const [selectedReqNo, setSelectedReqNo] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const globalValue = useContext(GlobalValue);

  useEffect(() => {
    loadReq("0");
    loadBuyer();
    handleChangeBuyer(0);
    loadStyle(0, 0);
    loadPo(0, 0, 0);
    getGridList(
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value ? selectedSeason.value : 0,
      selectedStyle.value ? selectedStyle.value : 0,
      selectedPo.value ? selectedPo.value : 0,
      selectedReqNo.value ? selectedReqNo.value : 0
    );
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

  const changeButtonColor = (Id) => {
    document.getElementById(Id).className = "formatForButton";
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const loadReq = (value) => {
    var vReqNo = value ? value : "0";

    instance
      .post(`PackingList/get_recheck_requisition_no/${
        encodeURIComponent(vReqNo)}`)
      .then((res) => setReqNoOption(res.data.res));
  };

  const loadBuyer = () => {
    instance
      .post(`PackingList/get_packing_list_buyer_for_search`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(`PackingList/get_packing_list_season_for_search/${
        encodeURIComponent(value)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyer, season) => {
    instance
      .post(`PackingList/get_packing_list_style_for_search/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => {
        console.log(res);
        setStyleOption(res.data.res);
      });
  };

  const loadPo = (buyerid, seasonid, styleid) => {
    instance
      .post(
        `PackingList/get_recheck_list_po_for_search/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}`
      )
      .then((res) => {
        console.log(res);
        setPoOption(res.data.res);
      });
  };

  const getGridList = async (byr, sgn, styl, po, reqNo) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // var param1 = selectedBuyer.value ? selectedBuyer.value : 0;
    // var param2 = selectedSeason.value ? selectedSeason.value : 0;
    // var param3 = selectedStyle.value ? selectedStyle.value : 0;
    // var param4 = selectedPo.value ? selectedPo.value : 0;
    var param1 = byr;
    var param2 = sgn;
    var param3 = styl;
    var param4 = po;
    var param5 = reqNo;

    await instance
      .post(
        "PackingList/Recheck_Grid/?param1=" +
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

  const getGridListForReset = async () => {
    var data = {
      skip: 1,
      take: 15,
    };
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;

    await instance
      .post(
        "PackingList/Recheck_Grid/?param1=" +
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

  const ReqApprove = (id) => {
    history.push({
      pathname: "/recheck/recheck-requisition-approval/" + id,
    });
  };

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
      ...globalValue,
    };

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
                debugger;
                instance
                  .post(
                    "PackingList/DeleteRecheckMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(
                          selectedBuyer.value ? selectedBuyer.value : 0,
                          selectedSeason.value ? selectedSeason.value : 0,
                          selectedStyle.value ? selectedStyle.value : 0,
                          selectedPo.value ? selectedPo.value : 0,
                          selectedReqNo.value ? selectedReqNo.value : 0
                        );
                      }, 2000);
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

  const resetForm = (e) => {
    setSelectedReqNo({ label: "", value: "" });
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });

    loadBuyer();
    handleChangeBuyer(0);
    loadStyle(0, 0);
    loadPo(0, 0, 0);
    setData([]);

    getGridListForReset();
  };

  var columns = [
    {
      name: "Req no",
      selector: "id",
      wrap: true,
    },
    {
      name: "req Date",
      selector: "recheckreqdate",
      wrap: true,
    },
    {
      name: "buyer",
      selector: "buyerName",
      wrap: true,
    },
    {
      name: "season",
      selector: "season",
      wrap: true,
    },
    {
      name: "style",
      selector: "style",
      wrap: true,
    },
    {
      name: "po",
      selector: "po",
      wrap: true,
    },
    {
      name: "req CTN QTY",
      selector: "reqcartonQty",
    },
    {
      name: "pcs Qty",
      selector: "reqpcsQty",
    },
    {
      name: "cbm",
      selector: "reqcbm",
    },
    {
      name: "appr status",
      selector: "reqappstatus",
    },
    {
      name: "ACTION",
      right: true,
      width: "15%",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-success btn-sm"
              onClick={() => ReqApprove(row.id)}
              type="button"
            >
              <span style={{ fontSize: "10px" }}> approve </span>
            </button>
          </li>
        </ul>
      ),
      // grow: 3,
    },
  ];

  const PackingListReport = (packingMasterId) => {
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Finishing/PackingList/PackingList.aspx?";
    src = src + "tkcnfrce=" + Token + "&PackingListId=" + packingMasterId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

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
                    <label className="control-label">Req No:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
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
                          options={reqNoOption ? reqNoOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedReqNo({
                                label: val.label,
                                value: val.label,
                              })
                            )
                          }
                          onInputChange={(e) => {
                            debugger;
                            if (e !== "") {
                              loadReq(e);
                            }
                          }}
                          value={{
                            label: selectedReqNo.label,
                            value: selectedReqNo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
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
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            handleChangeBuyer(e.value);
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
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);

                              loadStyle(selectedBuyer.value, e.value, 0);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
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
                    <label className="control-label">Style:</label>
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
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value
                              )
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e
                              );
                            }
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
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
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
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.label,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedStyle.value
                              );
                            }
                          }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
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
                    getGridList(
                      selectedBuyer.value ? selectedBuyer.value : 0,
                      selectedSeason.value ? selectedSeason.value : 0,
                      selectedStyle.value ? selectedStyle.value : 0,
                      selectedPo.value ? selectedPo.value : 0,
                      selectedReqNo.value ? selectedReqNo.value : 0
                    );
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
      <div>
        <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
            style={{ borderRadius: "5px" }}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
      </div>
      <ToastLoad />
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
          <br />
          {/* <MaterialTable
            title=""
            columns={columns}
            data={data.items}
            icons={tableIcons}
            options={{
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#066791",
                color: "#fff",
                fontSize: "13px",
                fontWeight: "300",
                textTransform: "Uppercase",
              },
              rowStyle: {
                fontSize: "12px",
                fontWeight: "400",
              },
              maxBodyHeight: "500px",
              selection: false,
            }}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={20}
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
            onChangePage={(page) => setPage(page)}
            paginationPerPage={countPerPage}
          /> */}
        </Grid>
      </Grid>
    </>
  );
}
export default RecheckRequisitionAppList;
