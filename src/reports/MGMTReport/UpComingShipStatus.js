import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function PackingReport() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  const loadCompanyOptions = (value) => {
    return instance
      .post(
        `Common/get_order_company/${encodeURIComponent(
          fromdates
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => setCompany(res.data.res));
  };

  const loadBuyerOptions = (value) => {
    return instance
      .post(
        `Common/get_order_buyer/${encodeURIComponent(
          fromdates
        )}/${encodeURIComponent(todates)}/${encodeURIComponent(value)}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(
        `Common/get_order_season/${encodeURIComponent(
          fromdates
        )}/${encodeURIComponent(todates)}/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (value) => {
    debugger;
    instance
      .post(
        `Common/get_order_style/${encodeURIComponent(
          fromdates
        )}/${encodeURIComponent(todates)}/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}
        /${encodeURIComponent(value)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setSeason(null);
    setStyleOption(null);

    setSelectedBuyer({ value: "", label: "  " });
    setSelectedSeason({ value: "", label: "  " });
    setSelectedStyle({ value: "", label: "  " });
    setSelectedCompany({ value: "", label: "  " });
  };

  const handleViews = () => {
    debugger;
    const companyId = selectedCompany.value ? selectedCompany.value : "";
    const buyerId = selectedBuyer.value ? selectedBuyer.value : "";
    const seasonId = selectedSeason.value ? selectedSeason.value : "";
    const styleId = selectedStyle.value ? selectedStyle.value : "";

    if (fromdates && todates) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "MGMT/UpComingShipStatus/UpComingShipStatus.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdates=" +
        fromdates +
        "&todates=" +
        todates +
        "&companyId=" +
        companyId +
        "&buyerId=" +
        buyerId +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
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
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      From Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdates}
                      // value={fromdate}
                      onChange={(e) => {
                        setFromDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todates}
                      // value={fromdate}
                      onChange={(e) => {
                        setToDates(e.target.value);
                        loadCompanyOptions(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Company :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={company}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
                              loadBuyerOptions(e.value);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSeason(null);
                            setSelectedSeason({ value: "", label: "  " });
                            setStyleOption(null);
                            setSelectedStyle({ value: "", label: "  " });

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
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setStyleOption(null);
                              setSelectedStyle({ value: "", label: "  " });
                              handleChangeSeason(e.value);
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

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Style :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="style"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{ borderRadius: "4px" }}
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

export default PackingReport;
