import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function SelectionJobReport() {
  const { register, control } = useForm({
    mode: "onTouched",
  });
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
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

  useEffect(() => {
    loadJobs(0);
    loadBuyer();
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

  const viewReport = () => {
    var fromdate = 0;
    var todate = 0;
    var jobId = selectedJob.value || 0;
    var buyerId = selectedBuyer.value || 0;
    var brandId = selectedBrand.value || 0;
    var yearId = selectedYear.value || 0;
    var seasonId = selectedSeason.value || 0;
    var style = selectedStyle.label || 0;
    var Token = localStorage.getItem("token");

    var src = ReportBaseURL + "Planning/SelectionJob/SelectionJob.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&fromdate=" +
      fromdate +
      "&todate=" +
      todate +
      "&jobId=" +
      jobId +
      "&buyerId=" +
      buyerId +
      "&brandId=" +
      brandId +
      "&yearId=" +
      yearId +
      "&seasonId=" +
      seasonId +
      "&style=" +
      style;
    window.open(src, "_blank");
    window.focus();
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
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                {/* <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right required">
                      <label className="control-label">From Date: </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        value={fromDate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        To Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="closedate"
                        id="closedate"
                        value={toDate}
                        onChange={(e) => {
                          setToDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div> */}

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
                              loadSelectionBrand(e.value);
                              loadSelectionYear(e.value);
                              if (parseInt(e.value) === 1) {
                                setIsByrDKT(true);
                              } else {
                                setIsByrDKT(false);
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
                              loadSelectionYear(selectedBuyer.value);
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
                                loadSelectionSeason(
                                  selectedBuyer.value,
                                  e.value
                                );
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
                      <label className={`col-md-4 control-label`}>Style:</label>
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
                      onClick={() => viewReport()}
                    >
                      <i className="fa fa-search"> </i> View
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
      </div>
    </>
  );
}

export default SelectionJobReport;
