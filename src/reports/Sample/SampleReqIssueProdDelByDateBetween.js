import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function SampleReqIssueProdDelByDateBetween() {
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
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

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
    loadYear();
  }, []);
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
    setSelectedBuyer({ label: "", value: 0 });
  };

  const handleChangeBuyer = (buyer, year) => {
    //debugger;;
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);

    var buyer = buyer;
    var year = year;
    instance
      .post(`sample/get_all_season_by_buyer_year_from_sample/${encodeURIComponent(buyer)}/${encodeURIComponent(year)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, year, seasonId, style) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = year ? year : 0;
    var param3 = seasonId ? seasonId : 0;
    var param4 = style ? style : 0;

    instance
      .post(
        `sample/get_all_style_by_buyer_year_season_from_sample/${encodeURIComponent(param1)}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}/${encodeURIComponent(param4)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setRadioButtonValue({
      RequisitionRadio: false,
      ProductionRadio: false,
      IssueRadio: false,
      ShipoutRadio: false,
    });

    setSeasonOption([]);
    setStyleOption([]);

    setFromDates("");
    setToDates("");
    setSelectedCompany({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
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
    } else if (radioButtonValue.ShipoutRadio === true) {
      radioValue = "Shipout";
    } else {
      radioValue = null;
    }
    const fromDates = fromdates ? fromdates : 0;
    const toDates = todates ? todates : 0;
    const companyId = selectedCompany.value ? selectedCompany.value : 0;
    const buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    const year = selectedYear.label ? selectedYear.label : 0;
    const seasonId = selectedSeason.value ? selectedSeason.value : 0;
    const styleId = selectedStyle.value ? selectedStyle.value : 0;
    debugger;
    if (fromDates && toDates) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Sample/SampleRequisitionDateBetween/SampleRequisitionDateBetween.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromDates=" +
        fromDates +
        "&toDates=" +
        toDates +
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
    debugger;
    if (e.target.checked === true) {
      setRadioButtonValue({
        RequisitionRadio: e.target.id === "RequisitionRadio" ? true : false,
        ProductionRadio: e.target.id === "ProductionRadio" ? true : false,
        IssueRadio: e.target.id === "IssueRadio" ? true : false,
        ShipoutRadio: e.target.id === "ShipoutRadio" ? true : false,
      });
    }
    debugger;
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
            {selectedCompany.label ||
              selectedBuyer.label ||
              selectedYear.label ||
              selectedSeason.label ||
              selectedStyle.label ? (
              ""
            ) : (
              <div className="form-row pt-2 col-md-6 d-flex justify-content-around bg-white p-3">
                <div className="form-group  pt-1">
                  <div className="form-check ">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="flexRadioDefault"
                      id="RequisitionRadio"
                      checked={
                        radioButtonValue.RequisitionRadio == true ? true : false
                      }
                      onChange={onRadioChange}
                    />
                    <label className="form-check-label pl-3" for="RequisitionRadio">
                      Requisition
                    </label>
                  </div>
                </div>
                <div className="form-group  pt-1">
                  <div className="form-check ">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="flexRadioDefault"
                      id="IssueRadio"
                      checked={
                        radioButtonValue.IssueRadio == true ? true : false
                      }
                      onChange={onRadioChange}
                    />
                    <label className="form-check-label pl-3" for="IssueRadio">
                      Issue
                    </label>
                  </div>
                </div>
                <div className="form-group  pt-1">
                  <div className="form-check ">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="flexRadioDefault"
                      id="ProductionRadio"
                      checked={
                        radioButtonValue.ProductionRadio == true ? true : false
                      }
                      onChange={onRadioChange}
                    />
                    <label className="form-check-label pl-3" for="ProductionRadio">
                      Production
                    </label>
                  </div>
                </div>
                <div className="form-group  pt-1">
                  <div className="form-check ">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="flexRadioDefault"
                      id="ShipoutRadio"
                      checked={
                        radioButtonValue.ShipoutRadio == true ? true : false
                      }
                      onChange={onRadioChange}
                    />
                    <label className="form-check-label pl-3" for="ShipoutRadio">
                      Shipout
                    </label>
                  </div>
                </div>
              </div>
            )}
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
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            {radioButtonValue.RequisitionRadio === false &&
              radioButtonValue.ProductionRadio === false &&
              radioButtonValue.IssueRadio === false &&
              radioButtonValue.ShipoutRadio === false ? (
              <div className="form-row pt-2">
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Company :
                      </label>
                      <div className="col-md-7 ">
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

                                // setFloorItemOption([]);
                                // setSelectedFloorId({
                                //   label: "",
                                //   value: "",
                                // });
                                // loadFloorId(e.value);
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
                      <label className="control-label ">Buyer:</label>
                    </div>
                    <div className="col-lg-7">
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
                      <label className="col-md-4 control-label ">Year:</label>
                      <div className="col-md-8 ">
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
                                handleChangeBuyer(selectedBuyer.value, e.label);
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
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="season"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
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
                      <label className="control-label">Style/Article:</label>
                    </div>
                    <div className="col-lg-7">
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

export default SampleReqIssueProdDelByDateBetween;
