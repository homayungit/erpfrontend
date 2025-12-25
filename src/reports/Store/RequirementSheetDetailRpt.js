import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";

function RequirementSheetDetailsRpt() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [bomNo, setBomNo] = useState("");
  const [trueFalseValidated, setTrueFalseValidated] = useState(true);
  const [fromDates, setFromDates] = useState("");
  const [toDates, setToDates] = useState("");

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");

  const [orderGroupOption, setOrderGroupOption] = useState([]);
  const [selectedOrderGroup, setSelectedOrderGroup] = useState([]);
  const [bulkOrderGroup, setBulkOrderGroup] = useState("0");

  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("0");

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

  useEffect(() => {
    loadBuyerOptions();
    //onChangeValidateFn();
  }, []);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };

  //   const handleChangeBuyer = (value) => {
  //     setBomNo("");
  //     setSelectedSeason({ label: "", value: 0 });
  //     setSelectedStyle([]);
  //     setBulkStyle("0");
  //     setStyleOption([]);

  //     setSelectedOrderGroup([]);
  //     setBulkOrderGroup("0");
  //     setOrderGroupOption([]);

  //     setSelectedPO([]);
  //     setBulkPO("0");
  //     setPOOption([]);

  //     var buyer = value;
  //     instance
  //       .post(`Common/buyerwiseseason/${buyer}`)
  //       .then((res) => setSeasonOption(res.data.res));
  //   };

  const handleChangeBuyer = (value) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setBulkStyle("0");
    setStyleOption([]);

    setSelectedOrderGroup([]);
    setBulkOrderGroup("0");
    setOrderGroupOption([]);

    setSelectedPO([]);
    setBulkPO("0");
    setPOOption([]);

    var buyer = value;
    var brand = "0";
    debugger;

    instance
      .post(`CommonBrand/get_brand_by_buyer/${
        encodeURIComponent(buyer)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBrand = (byr, value) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setBulkStyle("0");
    setStyleOption([]);

    setSelectedOrderGroup([]);
    setBulkOrderGroup("0");
    setOrderGroupOption([]);

    setSelectedPO([]);
    setBulkPO("0");
    setPOOption([]);
    debugger;
    var buyer = byr;
    var brand = value;
    instance
      .post(`CommonBrand/get_season_by_buyer_brand/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(brand)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  //   const handleChangeSeason = (season) => {
  //     setBulkStyle("0");
  //     setStyleOption([]);

  //     setSelectedOrderGroup([]);
  //     setBulkOrderGroup("0");
  //     setOrderGroupOption([]);

  //     setSelectedPO([]);
  //     setBulkPO("0");
  //     setPOOption([]);

  //     var buyer = selectedBuyer.value;
  //     var season = season;
  //     instance
  //       .post(`Common/getStyleBuyerSeason/${buyer}/${season}`)
  //       .then((res) => setStyleOption(res.data.res));
  //   };

  const handleChangeSeason = (byr, brnd, sgn, styl) => {
    setBulkStyle("0");
    setStyleOption([]);

    setSelectedOrderGroup([]);
    setBulkOrderGroup("0");
    setOrderGroupOption([]);

    setSelectedPO([]);
    setBulkPO("0");
    setPOOption([]);
    var buyer = byr == undefined || byr == "" ? 0 : byr;
    var brand = brnd == undefined || brnd == "" ? 0 : brnd;
    var season = sgn == undefined || sgn == "" ? 0 : sgn;
    var style = styl == undefined || styl == "" ? 0 : styl;

    return instance
      .post(
        `CommonBrand/get_style_buyer_season_brand_wise/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(brand)}/${
              encodeURIComponent(season)}/${
                encodeURIComponent(style)}`
      )
      .then((res) => {
        var data = res.data.res;
        // data.unshift({ value: 0, label: " All " });
        setStyleOption(res.data.res);
      });
  };
  const handleChangeStyle = (value) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    setBulkOrderGroup("0");
    setOrderGroupOption([]);

    setSelectedPO([]);
    setBulkPO("0");
    setPOOption([]);

    instance
      .post(`Common/GetDropDownOrderGroup/${
        encodeURIComponent(buyerid)}/${
        encodeURIComponent(seasonid)}/${
          encodeURIComponent(styleid)}`)
      .then((res) => setOrderGroupOption(res.data.res));
  };

  const handleChangeOrderGroup = (styleValue, ordergroupValue) => {
    setSelectedPO([]);
    setBulkPO("0");
    instance
      .post(
        `Common/GetDropDownPOByStore/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(styleValue)}/${
                encodeURIComponent(ordergroupValue)}`
      )
      .then((res) => setPOOption(res.data.res));
  };

  const resetForm = (e) => {
    setFromDates("");
    setToDates("");
    setSelectedBuyer({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });

    setStyleOption([]);
    setSelectedStyle([]);
    setBulkStyle("0");

    setOrderGroupOption([]);
    setSelectedOrderGroup([]);
    setBulkOrderGroup("0");

    setPOOption([]);
    setSelectedPO([]);
    setBulkPO("0");
  };

  const handleViews = () => {
    if (bomNo != "" || (selectedBuyer.value > 0 && selectedSeason.value > 0)) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "store/requirementsheet/requirementsheetdetails.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromDates +
        "&todate=" +
        toDates +
        "&buyerid=" +
        selectedBuyer.value +
        "&brandid=" +
        selectedBrand.value +
        "&seasonid=" +
        selectedSeason.value +
        "&styleid=" +
        bulkStyle +
        "&ordergroup=" +
        bulkOrderGroup +
        "&pono=" +
        bulkPO +
        "&bomno=" +
        bomNo;

      /*var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';*/
      window.open(src, "_blank");
      window.focus();
    } else {
      debugger;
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
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-md-5 text-right">
                    <label className="control-label">
                      RequirementSheet No:
                    </label>
                  </div>
                  <div className="col-md-3">
                    <input
                      type="text"
                      style={inputStyle}
                      name="bomNo"
                      id="bomNo"
                      value={bomNo}
                      onChange={(e) => {
                        setBomNo(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            {bomNo == "" ? (
              <div className="form-row pt-2">
                <div className="form-group col-md-12">
                  <hr />
                  <h1 className="text-center">OR</h1>
                  <hr />
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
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
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Brand :</label>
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

                              setSeasonOption([]);
                              setSelectedSeason({ value: "", label: "  " });
                              setStyleOption([]);
                              setSelectedStyle({ value: "", label: "  " });
                              // setPo([]);
                              // setSelectedPo({ value: "", label: "  " });

                              handleChangeBrand(selectedBuyer.value, e.value);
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
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Season:
                      </label>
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
                              options={seasonOption}
                              onChange={(e) => {
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedStyle([]);
                                setBulkStyle("0");
                                // handleChangeSeason(e.value);
                                handleChangeSeason(
                                  selectedBuyer.value
                                    ? selectedBuyer.value
                                    : "0",
                                  selectedBrand.value
                                    ? selectedBrand.value
                                    : "0",
                                  e.value,
                                  "0"
                                );
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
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
                      <label className="col-md-4  control-label">Style :</label>
                      <div className="col-md-8 ">
                        <Controller
                          control={control}
                          name="styleId"
                          render={() => (
                            <Select
                              isMulti
                              isClearable
                              className="basic-multi-select"
                              classNamePrefix="select"
                              options={styleOption ? styleOption : []}
                              value={selectedStyle}
                              components={animatedComponents}
                              styles={{
                                clearIndicator: ClearIndicatorStyles,
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 99999,
                                }),
                              }}
                              onChange={(e) => {
                                if (e) {
                                  setSelectedStyle(e);
                                  var styleGrp = BulkDataToStringFn(e, "value");
                                  setBulkStyle(styleGrp);
                                  handleChangeStyle(styleGrp);
                                  handleChangeOrderGroup(
                                    styleGrp,
                                    bulkOrderGroup
                                  );
                                } else {
                                  setSelectedStyle([]);
                                  setBulkStyle("0");
                                }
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
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Order Group:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="orderGroup"
                        render={() => (
                          <Select
                            isMulti
                            isClearable
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={orderGroupOption ? orderGroupOption : []}
                            value={selectedOrderGroup}
                            components={animatedComponents}
                            styles={{
                              clearIndicator: ClearIndicatorStyles,
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                            }}
                            onChange={(e) => {
                              if (e) {
                                setSelectedOrderGroup(e);
                                var orderGroupId = BulkDataToStringFn(
                                  e,
                                  "value"
                                );
                                setBulkOrderGroup(orderGroupId);
                                handleChangeOrderGroup(bulkStyle, orderGroupId);
                              } else {
                                setSelectedOrderGroup([]);
                                setBulkOrderGroup("0");
                              }
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">PO:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="pono"
                        render={() => (
                          <Select
                            isMulti
                            isClearable
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={pOOption ? pOOption : []}
                            value={selectedPO}
                            components={animatedComponents}
                            styles={{
                              clearIndicator: ClearIndicatorStyles,
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                            }}
                            onChange={(e) => {
                              if (e) {
                                setSelectedPO(e);
                                var poVal = BulkDataToStringFn(e, "value");
                                setBulkPO(poVal);
                              } else {
                                setSelectedPO([]);
                                setBulkPO("0");
                              }
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">From Date: </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromDates"
                        id="fromDates"
                        value={fromDates}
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
                      <label className="control-label">To Date: </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="toDates"
                        id="toDates"
                        value={toDates}
                        onChange={(e) => {
                          setToDates(e.target.value);
                        }}
                        ref={register}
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
                <hr />
                <div className="text-center">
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
    </>
  );
}

export default RequirementSheetDetailsRpt;
