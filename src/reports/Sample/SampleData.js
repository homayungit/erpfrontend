import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import makeAnimated from "react-select/animated";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function SampleData() {
  const animatedComponents = makeAnimated();
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);

  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyerList, setSelectedBuyerList] = useState([]);
  const [allBuyers, setAllBuyers] = useState("");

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
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [type, setType] = useState("V1");

  const radioValue = {
    RequisitionRadio: false,
    ProductionRadio: false,
    IssueRadio: false,
    ShipoutRadio: false,
    PlanRadio: false,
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

  const handleTypeChange = (e) => {
    setType(e.target.value);
  };
  useEffect(() => {
    loadReqOptions();
    loadCompanyOptions();
    loadBuyerOptions();
    loadYear();
  }, []);
  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    var date = date ? 0 : date;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(date)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadCompanyOptions = () => {
    return instance
      .post("PolyPackCommon/get_ppc_company_poly_rpt")
      .then((res) => setCompany(res.data.res));
  };

  const loadYear = () => {
    //debugger;;
    var currentYear = new Date().getFullYear();
    var yearVal = 0;
    instance.post("sample/get_year").then((res) => {
      setYearOption(res.data.res);
      var details = res.data.res;

      var year = details.filter((x) => x.label == currentYear);
      yearVal = year[0].value;
      // setSelectedYear({ label: currentYear, value: yearVal });
    });

    // setData([]);
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (buyer, year) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);
    var buyer = buyer;
    var year = year;
    instance
      .post(
        `sample/get_all_season_by_buyer_year_from_sample/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(year)}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, year, seasonId, style) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = year ? year : 0;
    var param3 = seasonId ? seasonId : 0;
    var param4 = style ? style : 0;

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

  const resetForm = (e) => {
    setRadioButtonValue({
      RequisitionRadio: false,
      ProductionRadio: false,
      IssueRadio: false,
      ShipoutRadio: false,
      PlanRadio: false,
    });
    setType("V1");
    setSeasonOption([]);
    setStyleOption([]);

    setFromDates("");
    setToDates("");
    setSelectedReq({ label: "", value: 0 });
    setSelectedCompany({ value: "", label: "" });
    setSelectedBuyerList([]);
    setSelectedYear({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
  };

  const handleViews = () => {
    var radioValue;
    if (radioButtonValue.RequisitionRadio === true) {
      radioValue = "Requisition";
    } else if (radioButtonValue.ProductionRadio === true) {
      radioValue = "Production";
    } else if (radioButtonValue.IssueRadio === true) {
      radioValue = "Issue";
    } else if (radioButtonValue.DeliveryRadio === true) {
      radioValue = "Delivery";
    } else if (radioButtonValue.PlanRadio === true) {
      radioValue = "Plan";
    } else {
      radioValue = 0;
    }

    const fromDates = fromdates ? fromdates : 0;
    const toDates = todates ? todates : 0;
    const reqId = selectedReq.value ? selectedReq.value : 0;
    const companyId = selectedCompany.value ? selectedCompany.value : 0;
    const buyerId = allBuyers ? allBuyers : 0;
    const year = selectedYear.label ? selectedYear.label : 0;
    const seasonId = selectedSeason.value ? selectedSeason.value : 0;
    const styleId = selectedStyle.value ? selectedStyle.value : 0;

    const rpt =
      type == "V1"
        ? "/SampleData/SampleData.aspx?"
        : "/SampleTracking/SampleTracking.aspx?";

    if ((fromDates && toDates) || reqId !== 0) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Sample" + rpt;
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromDates=" +
        fromDates +
        "&toDates=" +
        toDates +
        "&reqId=" +
        reqId +
        "&companyId=" +
        companyId +
        "&buyerId=" +
        buyerId +
        "&year=" +
        year +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId +
        "&radioValue=" +
        radioValue;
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
        DeliveryRadio: e.target.id === "DeliveryRadio" ? true : false,
        PlanRadio: e.target.id === "PlanRadio" ? true : false,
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
            <div className="form-group col-md-3 mt-3 mb-4">
              <div className="row p-0 m-0">
                <div className="col-lg-4 text-right">For :</div>
                <div className="col-lg-8 p-0 pt-1 m-0">
                  <input
                    type="radio"
                    value="V1"
                    checked={type === "V1"}
                    onChange={handleTypeChange}
                  />{" "}
                  <span
                    style={{
                      color: "green",
                      fontWeight: "bold",
                      fontSize: "12px",
                    }}
                  >
                    V1
                  </span>
                  <input
                    style={{ marginLeft: "10px" }}
                    type="radio"
                    value="V2"
                    checked={type === "V2"}
                    onChange={handleTypeChange}
                  />{" "}
                  <span
                    style={{
                      color: "blue",
                      fontWeight: "bold",
                      fontSize: "12px",
                    }}
                  >
                    V2
                  </span>
                </div>
              </div>
            </div>
            {selectedReq.label ||
            selectedCompany.label ||
            allBuyers ||
            selectedYear.label ||
            selectedSeason.label ||
            selectedStyle.label ? (
              ""
            ) : (
              <div className="form-row pt-2 col-md-6 d-flex justify-content-around bg-white p-3">
                <div className="form-group  pt-1">
                  <div class="form-check ">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="flexRadioDefault"
                      id="RequisitionRadio"
                      checked={
                        radioButtonValue.RequisitionRadio == true ? true : false
                      }
                      onChange={onRadioChange}
                    />
                    <label class="form-check-label pl-3" for="RequisitionRadio">
                      Requisition
                    </label>
                  </div>
                </div>
                <div className="form-group  pt-1">
                  <div class="form-check ">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="flexRadioDefault"
                      id="PlanRadio"
                      checked={
                        radioButtonValue.PlanRadio == true ? true : false
                      }
                      onChange={onRadioChange}
                    />
                    <label class="form-check-label pl-3" for="PlanRadio">
                      Plan
                    </label>
                  </div>
                </div>
                <div className="form-group  pt-1">
                  <div class="form-check ">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="flexRadioDefault"
                      id="IssueRadio"
                      checked={
                        radioButtonValue.IssueRadio == true ? true : false
                      }
                      onChange={onRadioChange}
                    />
                    <label class="form-check-label pl-3" for="IssueRadio">
                      Issue
                    </label>
                  </div>
                </div>
                <div className="form-group  pt-1">
                  <div class="form-check ">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="flexRadioDefault"
                      id="ProductionRadio"
                      checked={
                        radioButtonValue.ProductionRadio == true ? true : false
                      }
                      onChange={onRadioChange}
                    />
                    <label class="form-check-label pl-3" for="ProductionRadio">
                      Production
                    </label>
                  </div>
                </div>
                <div className="form-group  pt-1">
                  <div class="form-check ">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="flexRadioDefault"
                      id="DeliveryRadio"
                      checked={
                        radioButtonValue.DeliveryRadio == true ? true : false
                      }
                      onChange={onRadioChange}
                    />
                    <label class="form-check-label pl-3" for="DeliveryRadio">
                      Delivery
                    </label>
                  </div>
                </div>
              </div>
            )}
            {!selectedReq.value && (
              <div className="form-row col-md-6  bg-white mt-2 p-3">
                <div className="form-group col-md-6 pt-1">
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
                <div className="form-group col-md-6  pt-1">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        To Date:{" "}
                      </label>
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
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {radioButtonValue.RequisitionRadio === false &&
            radioButtonValue.ProductionRadio === false &&
            radioButtonValue.IssueRadio === false &&
            radioButtonValue.ShipoutRadio === false ? (
              <div className="form-row pt-2">
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Req No :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="ReqNo"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={reqOption}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedReq({
                                  label: e.label,
                                  value: e.value,
                                });
                                setFromDates("");
                                setToDates("");
                                setSelectedBuyerList([]);
                                setSelectedYear({ label: "", value: 0 });
                                setSelectedSeason({ label: "", value: 0 });
                                setSelectedStyle({ label: "", value: 0 });
                              }}
                              value={{
                                value: selectedReq.value,
                                label: selectedReq.label,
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
                      <label className="col-md-4  control-label">
                        Company :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="company"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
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
                              isDisabled={selectedReq.value}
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
                      <label className="control-label ">Buyer:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="fabricColorCode"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isMulti
                            isClearable
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                            }}
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={buyerOption || []}
                            value={selectedBuyerList}
                            components={animatedComponents}
                            onChange={(e) => {
                              if (e) {
                                setSelectedBuyerList(e);
                                var buyers = e.map(function (item) {
                                  return item["value"];
                                });
                                setAllBuyers(buyers.toString());
                              } else {
                                setSelectedBuyerList([]);
                              }
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label ">Year:</label>
                      <div className="col-md-8">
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
                                handleChangeBuyer(allBuyers, e.label);
                                setSelectedYear({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedSeason({ label: "", value: "" });
                                setSelectedStyle({ label: "", value: "" });
                                setSelectedStyle([]);
                              }}
                              value={{
                                value: selectedYear.value,
                                label: selectedYear.label,
                              }}
                              isDisabled={selectedReq.value}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Season :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="season"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={seasonOption}
                              onChange={(e) => {
                                onChange(e.label);
                                loadStyle(
                                  allBuyers,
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
                              isDisabled={selectedReq.value}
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
                      <label className="control-label">Style/Article:</label>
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
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadStyle(
                                  allBuyers,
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
                            isDisabled={selectedReq.value}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              ""
            )}
            <div className="form-row pt-2">
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="form-group col-md-12 justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "2.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={() => handleViews()}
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
      </div>
    </>
  );
}

export default SampleData;
