import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function SmpDailyWashReport() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);

  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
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
  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });
  const [reqOption, setReqOption] = useState([]);
  const [reqOptionMain, setReqOptionMain] = useState([]);
  const [optionValueFilterQty, setOptionValueFilterQty] = useState(50);
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

  const history = useHistory();

  const radioValue = {
    RequisitionRadio: false,
    ProductionRadio: false,
    IssueRadio: false,
    ShipoutRadio: false,
  };

  const [radioButtonValue, setRadioButtonValue] = useState(radioValue);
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

  useEffect(() => {
    loadCompanyOptions();
    loadBuyerOptions();
    loadSampleTypeOptions();
    loadReqOptions();
  }, []);

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    var date = date || "0";
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(date)}`)
      .then((res) => {
        var vResult = res.data.res;
        setReqOptionMain(vResult);
        setReqOption(vResult.slice(0, optionValueFilterQty));
      });
  };

  const handleInputChange = (inputValue) => {
    if (!inputValue) {
      setReqOption(reqOptionMain.slice(0, optionValueFilterQty));
      return;
    }

    const filtered = reqOptionMain.filter((item) =>
      item.label.toLowerCase().includes(inputValue.toLowerCase())
    );
    setReqOption(filtered.slice(0, optionValueFilterQty));
  };

  const loadCompanyOptions = () => {
    return instance
      .post("PolyPackCommon/get_ppc_company_poly_rpt")
      .then((res) => setCompany(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };

  const handleChangeBuyer = (buyer) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);
    var year = "0";
    instance
      .post(
        `sample/get_all_seasonbybuyer_season/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(year)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, year, seasonId, style) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = 0;
    var param3 = seasonId ? seasonId : 0;
    var param4 = 0;

    instance
      .post(
        `sample/get_all_style_by_buyer_year_season_from_sample/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadSampleTypeOptions = () => {
    return instance
      .post("MerchantSample/get_gatepass_type")
      .then((res) => setSampleTypeOption(res.data.res));
  };

  const resetForm = (e) => {
    setSeasonOption([]);
    setStyleOption([]);

    setFromDates("");
    setSelectedReq({ value: "", label: "" });
    setSelectedCompany({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedSampleType({ value: "", label: "" });
  };

  const handleViews = () => {
    const fromDates = fromdates;
    const requisition = selectedReq?.value || "0";
    const companyId = selectedCompany?.value || "0";
    const buyerId = selectedBuyer?.value || "0";
    const seasonId = selectedSeason?.value || "0";
    const styleId = selectedStyle?.value || "0";
    const sampletype = selectedSampleType?.value || "0";

    if (selectedReq.value ? selectedReq.value && fromDates : fromDates) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Sample/SmpDailyWash/SmpDailyWashReport.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromDates=" +
        fromDates +
        "&requisition=" +
        requisition +
        "&companyId=" +
        companyId +
        "&buyerId=" +
        buyerId +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId +
        "&sampletype=" +
        sampletype;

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

  function onRadioChange(e) {
    if (e.target.checked === true) {
      setRadioButtonValue({
        RequisitionRadio: e.target.id === "RequisitionRadio" ? true : false,
        ProductionRadio: e.target.id === "ProductionRadio" ? true : false,
        IssueRadio: e.target.id === "IssueRadio" ? true : false,
        ShipoutRadio: e.target.id === "ShipoutRadio" ? true : false,
      });
    }
  }

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Date :</label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdates}
                      onChange={(e) => {
                        setFromDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Req No :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Controller
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={reqOption}
                                onInputChange={handleInputChange}
                                onChange={(e) => {
                                  setSelectedReq({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  setSelectedCompany({ label: "", value: 0 });
                                  setSelectedBuyer({ label: "", value: 0 });
                                  setSelectedSeason({ label: "", value: 0 });
                                  setSelectedStyle({ label: "", value: 0 });
                                }}
                                value={{
                                  value: selectedReq.value,
                                  label: selectedReq.label,
                                }}
                              />
                            )}
                            name="buyerid"
                            control={control}
                            ref={register({ required: true })}
                            // isDisabled={data.length>0}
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
                    <label className="col-md-4  control-label">Company :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isDisabled={selectedReq.value}
                            options={company ? company : 0}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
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
                    {selectedReq.value ? (
                      <label className="control-label">Buyer :</label>
                    ) : (
                      <label className="control-label">Buyer :</label>
                    )}
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          isDisabled={selectedReq.value}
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
                            setSelectedYear({ label: "", value: "" });

                            handleChangeBuyer(e.value, "0");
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
                    {selectedReq.value ? (
                      <label className="col-md-4  control-label">
                        Season :
                      </label>
                    ) : (
                      <label className="col-md-4  control-label">
                        Season :
                      </label>
                    )}

                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isDisabled={selectedReq.value}
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              loadStyle(
                                selectedBuyer.value,
                                selectedYear.label,
                                e.value,
                                "0"
                              );
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedStyle({ label: "", value: "" });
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style/Article :</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isDisabled={selectedReq.value}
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
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadStyle(
                                selectedBuyer.value,
                                selectedYear.label,
                                e.value,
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

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label ">
                      Sample Type :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            isDisabled={selectedReq.value}
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={sampleTypeOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSampleType({
                                label: e.label,
                                value: e.value,
                              });

                              //have to use  --> selectedSampleType.label
                            }}
                            value={{
                              value: selectedSampleType.value,
                              label: selectedSampleType.label,
                            }}
                          />
                        )}
                        name="sample type"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3 pull-right">
                <div className="row">
                  <div className="form-group col-md-12 justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "2.5em" }}
                    >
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
        </div>
      </div>
    </>
  );
}

export default SmpDailyWashReport;
