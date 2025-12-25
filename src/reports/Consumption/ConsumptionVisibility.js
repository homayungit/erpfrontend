import React, { useContext, useState, useEffect } from "react";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import instance from "src/axios/axiosHeader";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";

function ConsumptionVisibility() {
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
  const [yearOption, setYearOption] = useState([]);
  const [selectedYear, setSelectedYear] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    loadBuyer();
  }, []);

  const { control } = useForm({
    mode: "onTouched",
  });
  const loadBuyer = () => {
    instance.post(`Common/get_common_ho_buyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadYear = (buyerId) => {
    instance.post(`Common/get_common_ho_year`).then((res) => {
      setYearOption(res.data.res);
    });
  };

  const loadSeason = (yearId) => {
    var buyerId = selectedBuyer.value || 0;
    instance
      .post(
        `Common/get_common_ho_season_by_buyer_brand/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent("0")}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (seasonId) => {
    var buyerId = selectedBuyer.value || 0;
    var yearId = selectedYear.value || 0;
    return instance
      .post(
        `Common/get_common_ho_style_by_buyer_brand_year_season/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent("0")}/${encodeURIComponent(
          yearId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedYear({ label: "", value: "" });
    setYearOption([]);
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
  };

  const handleReqReport = () => {
    if (selectedBuyer.value > 0) {
      var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
      var yearId = selectedYear.value ? selectedYear.value : 0;
      var seasonId = selectedSeason.value ? selectedSeason.value : 0;
      var styleId = selectedStyle.value ? selectedStyle.value : 0;

      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Consumption/ConsumptionVisibility/ConsumptionVisibility.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerId=" +
        buyerId +
        "&yearId=" +
        yearId +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId;
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All The Required Fields...!!!");
    }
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
                            setYearOption([]);
                            setSelectedYear({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            loadYear(e.value);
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
                    <label className="control-label">Year:</label>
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
                          options={yearOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            loadSeason(e.value);
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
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
                    <label className="col-md-4  control-label">Season:</label>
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
                              loadStyle(e.value);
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
                          options={styleOption}
                          onChange={(val) => {
                            setSelectedStyle({
                              label: val.label,
                              value: val.value,
                            });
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
              <div className="form-group col-md-4">
                <div className="pull-right">
                  <button
                    className="btn btn-primary rounded"
                    onClick={() => handleReqReport()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    className="btn btn-danger rounded"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default ConsumptionVisibility;
