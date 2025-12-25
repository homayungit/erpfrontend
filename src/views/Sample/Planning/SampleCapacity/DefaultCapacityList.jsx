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

function DefaultCapacityList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/sample/sample-default-capacity-create");
  };

  const Edit = () => {
    history.push("/sample/sample-default-capacity-edit");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const [data, setData] = useState({});
  const [page, setPage] = useState(1);
  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [month, setMonth] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });
  const [sampleLineOption, setSampleLineOption] = useState([]);
  const [selectedSampleLine, setSelectedSampleLine] = useState({
    label: "",
    value: "",
  });

  const loadCompany = () => {
    instance
      .post(`Common/GetDropDownCompany`)
      .then((res) => setCompanyValue(res.data.res));
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const theme = useTheme();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  useEffect(() => {
    loadDataList();
    loadCompany();
    loadYear();
    loadMonth();
  }, [page]);

  const loadYear = () => {
    debugger;
    var currentYear = new Date().getFullYear();
    var yearVal = 0;
    instance.post("sample/get_year").then((res) => {
      setYearOption(res.data.res);
    });
  };

  const loadMonth = () => {
    instance.post("Common/GetMonth").then((res) => {
      setMonth(res.data.res);
    });
  };

  const loadSampleLineName = (companyid) => {
    instance
      .post(
        `SamplePlanning/get_listlist_by_company/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => {
        var vReulst = res.data.res;
        vReulst.unshift({ label: "All Line", value: "0" });
        setSampleLineOption(vReulst);
      });
  };

  const resetForm = (e) => {
    setSelectedYear({ label: "", value: "" });
    setSelectedMonth({ label: "", value: "" });
    setSelecteCompany({ label: "", value: "" });
    setSelectedSampleLine({
      label: "",
      value: "",
    });
    setSampleLineOption([]);
    loadDataList();
  };

  const handleReqReport = (row) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "StoreRoom/QuiltingRequisitionAndIssue/QuiltingIssue.aspx?";
    src = src + "tkcnfrce=" + Token + "&RequisitionId=" + row.id;
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const countPerPage = 15;
  const loadDataList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = selectedYear.label ? selectedYear.label : "0";
    var param2 = selectedMonth.value ? selectedMonth.value : "0";
    var param3 = selectedCompany.value ? selectedCompany.value : "0";
    var param4 = "0";
    var param5 = selectedSampleLine.value ? selectedSampleLine.value : "0";

    await instance

      .post(
        "SamplePlanning/Smp_Cap_Company_Capacity_Grid/?param1=" +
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
        var result = res.data.res;
        if (result) {
          setData(res.data.res);
        } else {
          toast.error("No Data Found");
        }
      })
      .catch((err) => {
        setData({});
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

  const columns = [
    {
      name: "Action",
      center: true,
      // width: "80px",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-secondary pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleReqReport(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-file-pdf-o"></i>{" "}
            </button>
          </li>
        </ul>
      ),
      wrap: false,
    },
    {
      name: "Year",
      selector: "year",
      sortable: true,

      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "Month",
      selector: "month",
      sortable: true,
      // width: "250px",
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },

    {
      name: "Company",
      selector: "company",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "Line",
      selector: "line",
      sortable: true,
      center: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
    {
      name: "Total Minutes",
      selector: "totalminutes",
      sortable: true,
      headerStyle: (selector, id) => {
        return { textAlign: "center" };
      },
    },
  ];

  return (
    <Fragment>
      <div className="col-md-4">
        <button
          id="btnAddNew"
          className="btn btn-primary"
          type="button"
          onClick={AddNew}
          style={{
            marginTop: "-20px",
            marginLeft: "-20px",
            borderRadius: "4px",
          }}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
        <button
          id="btnAddNew"
          className="btn btn-info"
          type="button"
          onClick={Edit}
          style={{ marginTop: "-20px", borderRadius: "4px" }}
        >
          <i className="fa fa-edit"></i> Modify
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
                <div className="col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Year :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={yearOption}
                              onChange={(e) => {
                                setSelectedYear({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedYear.value,
                                label: selectedYear.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Month :</label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="styleId"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              classNamePrefix="select"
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
                              options={month ? month : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedMonth({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedMonth.label,
                                value: selectedMonth.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label"> Company: </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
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
                            options={company ? company : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelecteCompany({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadSampleLineName(val.value)
                              )
                            }
                            value={{
                              label: selectedCompany.label,
                              value: selectedCompany.value,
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
                    <div className="col-lg-5 text-right">
                      <label className="control-label">Sample Line : </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="unitnameid"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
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
                            options={sampleLineOption ? sampleLineOption : []}
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                setSelectedSampleLine({
                                  label: val.label,
                                  value: val.value,
                                })

                                //   setTimeout(function () {
                                //     $("#Search").trigger("click");
                                //   }, 500)
                              );
                            }}
                            value={{
                              label: selectedSampleLine.label,
                              value: selectedSampleLine.value,
                            }}
                            defaultValue={{
                              label: selectedSampleLine.label,
                              value: selectedSampleLine.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-4">
                  <div className="pull-right">
                    <button
                      className="btn btn-danger"
                      onClick={resetForm}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                  <div className="pull-right">
                    <button
                      id="Search"
                      className="btn btn-info"
                      onClick={() => {
                        loadDataList();
                      }}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-search"> </i> Find
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {data?.items ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "2px" }}
            >
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    title="Process Bulletin List"
                    columns={columns}
                    data={data.items}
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
                </Grid>
              </Grid>
            </div>
          </div>
        ) : (
          <LoaderBar />
        )}
      </div>
    </Fragment>
  );
}

export default DefaultCapacityList;
