import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
// require("./Customstyles.css");

function SelectionJobList() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );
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

  const countPerPage = 15;
  const [page, setPage] = useState(1);
  const [data, setData] = useState({});
  const [isdeletePermit, setIsdeletePermit] = useState(false);
  const [isByrDKT, setIsByrDKT] = useState(null);

  const [jobsOption, setJobsOption] = useState([]);
  const [selectedJob, setSelectedJob] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });
  const [yearOptions, setYearOptions] = useState([]);
  const [selectedYear, setSelectedYear] = useState({ label: "", value: "" });
  const [seasonOptions, setSeasonOptions] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const handleDelete = (row) => {
    var masterJob = {
      id: parseInt(row.id),
      active: 2,
      detaildata: [],
      ...globalValue,
    };

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this Job ?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    "SelectionOrders/Add_Update_Selection_Job",
                    JSON.stringify(masterJob)
                  )
                  .then((res) => {
                    var result = JSON.parse(res.data.res);
                    if (result) {
                      if (parseInt(result) > 0) {
                        toast.success("Successfully Deleted !");
                        getJobList(true, page);
                      } else toast.error("Failed to Delete !");
                    } else {
                      toast.error("Failed to Delete !");
                    }
                  })
                  .catch((error) => toast.error("Failed to Delete !"))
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

  useEffect(() => {
    loadJobs(0);
    loadBuyer();
    GetUserDeletepermission();
  }, []);

  const loadJobs = (searchText) => {
    return instance
      .post(
        `SelectionOrders/get_selection_Jobs/${encodeURIComponent(searchText)}`
      )
      .then((res) => setJobsOption(res.data.res));
  };

  const loadBuyer = () => {
    return instance
      .post("Common/get_common_ho_buyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  /////////////////        Selection Ho DropDown Loader for DkT        //////////////////////
  const loadSelectionBrand = (buyerId) => {
    return instance
      .post(
        `SelectionOrders/GetDropDownHOBrandByBuyerId/${encodeURIComponent(
          buyerId
        )}`
      )
      .then((res) => {
        setBrandOption(res.data.res);
      });
  };

  const loadSelectionYear = (buyerId) => {
    return instance
      .post(
        `SelectionOrders/GetDropDownHOYearByBuyerId/${encodeURIComponent(
          buyerId
        )}`
      )
      .then((res) => {
        setYearOptions(res.data.res);
      });
  };

  const loadSelectionSeason = (buyerId, yearId) => {
    return instance
      .post(
        `SelectionOrders/GetDropDownHOSeasonByBuyerIdandYearId/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(yearId)}`
      )
      .then((res) => {
        setSeasonOptions(res.data.res);
      });
  };

  const loadSelectionStyle = (seasonId, zoneId, monthId) => {
    var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    var brandId = selectedBrand.value ? selectedBrand.value : 0;
    var yearId = selectedYear.value ? selectedYear.value : 0;

    return instance
      .post(
        `SelectionOrders/ho_get_style_by_buyer_brand_year_season_zone/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          yearId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          zoneId
        )}/${encodeURIComponent(monthId)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  /////////////////        Others Ho DropDown Loader         //////////////////////

  const loadBrand = (buyerId) => {
    instance
      .post(
        `Common/get_common_ho_brand_by_buyer/${encodeURIComponent(buyerId)}`
      )
      .then((res) => setBrandOption(res.data.res));
  };

  const loadYear = () => {
    instance.post("Common/get_common_ho_year").then((res) => {
      setYearOptions(res.data.res);
    });
  };

  const loadSeason = (brandId) => {
    var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    instance
      .post(
        `Common/get_common_ho_season_by_buyer_brand/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => setSeasonOptions(res.data.res));
  };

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
        console.log(err);
      });
  };

  const resetForm = () => {
    setSelectedJob({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setYearOptions([]);
    setSelectedYear({ label: "", value: "" });
    setSeasonOptions([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    getJobList(true, 1);
  };

  const handleEdit = (row) => {
    history.push({
      pathname: "/selectionPlanning/selection-job-edit/" + row.id,
    });
  };

  useEffect(() => {
    getJobList(false, page);
  }, [page]);

  const getJobList = (isReset, pageNo) => {
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = selectedJob.value && !isReset ? selectedJob.value : 0;
    var param2 = selectedBuyer.value && !isReset ? selectedBuyer.value : 0;
    var param3 = selectedBrand.value && !isReset ? selectedBrand.value : 0;
    var param4 = selectedYear.value && !isReset ? selectedYear.value : 0;
    var param5 = selectedSeason.value && !isReset ? selectedSeason.value : 0;
    var param6 = selectedStyle.label && !isReset ? selectedStyle.label : 0;

    instance
      .post(
        "SelectionOrders/Get_Selection_Job_Grid/?param1=" +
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
          param6,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

  const columns = [
    {
      name: "Action",
      width: "150px",
      grow: 5,
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row)}
              disabled={row.isPlaned === 0 ? false : true}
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
                disabled={row.isPlaned === 0 ? false : true}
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
    },
    {
      name: "Is Planned",
      selector: (row) =>
        row.isPlaned === 1 ? (
          <button
            style={{ background: "#8071ce" }}
            className="btn btn-default btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Planned"
          >
            <i className="fa fa-check" aria-hidden="true"></i>
          </button>
        ) : (
          <button
            className="btn btn-warning btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Not Planned Yet"
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
    },
    {
      name: "Job",
      selector: "jobNo",
      sortable: true,
      center: true,
      width: "200px",
    },
    {
      name: "Buyer",
      selector: "buyerName",
      sortable: true,
      center: true,
      width: "150px",
    },
    {
      name: "Brand",
      selector: "brandName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Year",
      selector: "yearName",
      sortable: true,
      center: true,
      width: "70px",
    },
    {
      name: "Month",
      selector: "monthName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Zone",
      selector: "zoneName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Model",
      selector: "model",
      sortable: true,
      wrap: true,
    },
    {
      name: "Man Power",
      selector: "manPower",
      sortable: true,
      wrap: true,
    },
    {
      name: "Working Hour",
      selector: "workhr",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Efficiency",
      selector: "efficiency",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "SMV", selector: "smv", sortable: true },
    { name: "QTY", selector: "quantity", sortable: true },
  ];

  const AddNew = () => {
    history.push("/selectionPlanning/selection-job-create");
  };

  return (
    <>
      <div>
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
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Jobs:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="jobs"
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
                            options={jobsOption ? jobsOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.label, val.value),
                                setSelectedJob({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedJob.label,
                              value: selectedJob.value,
                            }}
                            onInputChange={(e) => {
                              loadJobs(e === "" ? "0" : e);
                            }}
                          />
                        )}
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
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setBrandOption([]);
                              setSelectedBrand({ label: "", value: "" });
                              setYearOptions([]);
                              setSelectedYear({ label: "", value: "" });
                              setSeasonOptions([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: 0 });

                              if (parseInt(e.value) === 1) {
                                setIsByrDKT(true);
                                loadSelectionBrand(e.value);
                              } else {
                                setIsByrDKT(false);
                                loadBrand(e.value);
                              }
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
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Brand:</label>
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
                            options={brandOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedBrand({
                                label: e.label,
                                value: e.value,
                              });
                              setYearOptions([]);
                              setSelectedYear({ label: "", value: "" });
                              setSeasonOptions([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: 0 });

                              if (isByrDKT) {
                                loadSelectionYear(selectedBuyer.value);
                              } else {
                                loadYear();
                              }
                            }}
                            value={{
                              value: selectedBrand.value,
                              label: selectedBrand.label,
                            }}
                          />
                        )}
                        name="brand"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Year :</label>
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
                              options={yearOptions}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedYear({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSeasonOptions([]);
                                setSelectedSeason({ label: "", value: "" });
                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: 0 });

                                if (isByrDKT) {
                                  loadSelectionSeason(
                                    selectedBuyer.value,
                                    e.value
                                  );
                                } else {
                                  loadSeason(selectedBrand.value);
                                }
                              }}
                              value={{
                                value: selectedYear.value,
                                label: selectedYear.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Season :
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
                              options={seasonOptions}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: 0 });
                                loadSelectionStyle(e.value, 0, 0);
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
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className={`col-md-4 control-label required`}>
                        Style:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="styleId"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={styleOption}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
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
                </div>
                <div className="form-group col-md-12">
                  <div className="pull-right">
                    <button
                      className="btn btn-primary"
                      onClick={() => getJobList(false, 1)}
                    >
                      <i className="fa fa-search"> </i> Find
                    </button>
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="tab-content">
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
    </>
  );
}
export default SelectionJobList;
