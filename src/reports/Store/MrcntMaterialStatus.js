import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
require("../../views/Store/GrnIssue/issue.css");

function MrcntMaterialStatus() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [buydates, setBuyDates] = useState(null);

  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });

  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });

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
    loadCompanyOptions();
    loadFloorId(0);
    loadBuyer();
    // loadStyle(0, 0, 0);
  }, []);

  const loadCompanyOptions = () => {
    return instance
      .post("PolyPackCommon/get_ppc_company_poly_rpt")
      .then((res) => setCompany(res.data.res));
  };

  const loadFloorId = (value) => {
    debugger;
    const companyId = value ? value : 0;
    return instance
      .post(`Common/get_fab_requision_floor/${
        encodeURIComponent(companyId)}`)
      .then((res) => setFloorItemOption(res.data.res));
  };

  const loadBuyer = () => {
    return instance.post(`Common/GetDropDownBuyer`).then((res) => {
      console.log("Buyer", res.data.res);
      setBuyerOption(res.data.res);
    });
  };

  // const handleChangeBuyer = (value) => {
  //   var buyerId = value;
  //   instance
  //     .post(`Common/GetDropDownSeasonByBuyerID/${buyerId}`)
  //     .then((res) => setSeasonOption(res.data.res));
  // };

  const handleChangeBuyer = (value) => {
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

    debugger;
    var buyer = byr;
    var brand = value;
    instance
      .post(`CommonBrand/get_season_by_buyer_brand/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(brand)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(`Common/get_style_buyer_season_style/${
        encodeURIComponent(param1)}/${
          encodeURIComponent(param2)}/${
            encodeURIComponent(param3)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setCompany([]);
    setFloorItemOption([]);
    setBuyerOption([]);
    setBrandOption([]);
    setSeasonOption([]);
    setStyleOption([]);

    setFromDates("");
    setToDates("");
    setSelectedCompany({ value: "", label: "" });
    setSelectedFloorId({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedBrand({ label: "", value: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    loadCompanyOptions();
    loadFloorId(0);
    loadBuyer();
    loadStyle(0, 0, 0);
  };

  const handleViews = () => {
    debugger;

    const fromdate = fromdates ? fromdates : "";
    const todate = todates ? todates : "";
    // const companyid = selectedCompany.value ? selectedCompany.value : 0;
    // const floorid = selectedFloorId.value ? selectedFloorId.value : 0;
    const buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
    const brandid = selectedBrand.value ? selectedBrand.value : 0;
    const seasonid = selectedSeason.value ? selectedSeason.value : 0;
    const styleid = selectedStyle.value ? selectedStyle.value : 0;

    //debugger;
    if ((fromdate && todate) || (buyerid && seasonid)) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "StoreRoom/MerchantMaterialStatus/MerchantMaterialStatus.aspx?";
      // var src = ReportBaseURL + "StoreRoom/RequisionList/RequisionList.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&todate=" +
        todate +
        "&buyerid=" +
        buyerid +
        "&brandid=" +
        brandid +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        styleid;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      //debugger;
      toast.error("Please Select Either Dates Neither Buyer && Season...!!!");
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
              <div className="form-row col-md-6">
                <div className="form-group col-md-6 mt-4">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      {fromdates ? (
                        <label className="control-label required">
                          From InHouse Date:{" "}
                        </label>
                      ) : (
                        <label className="control-label ">
                          From InHouse Date:{" "}
                        </label>
                      )}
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
                <div className="form-group col-md-6 mt-4">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      {fromdates ? (
                        <label className="control-label required">
                          To InHouse Date:{" "}
                        </label>
                      ) : (
                        <label className="control-label ">
                          To InHouse Date:{" "}
                        </label>
                      )}
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="todate"
                        id="todate"
                        value={todates}
                        onChange={(e) => {
                          setToDates(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-row col-md-6">
                <div className="form-group col-md-6 mt-4">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      {selectedBuyer.value ? (
                        <label className="control-label required">Buyer:</label>
                      ) : (
                        <label className="control-label">Buyer:</label>
                      )}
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
                              setBrandOption([]);
                              setSelectedBrand({ label: "", value: "" });
                              setSeasonOption([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              handleChangeBuyer(e.value);
                              loadStyle(e.value, 0, 0);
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
                <div className="form-group col-md-6 mt-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      {selectedBuyer.value && todates == null ? (
                        <label className="control-label required">
                          Brand :
                        </label>
                      ) : (
                        <label className="control-label">Brand :</label>
                      )}
                      {/* <label className="control-label ">Brand :</label> */}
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
              </div>
            </div>

            <div className="form-row pt-2">
              {/* <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label">Style:</label>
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
              </div> */}
              <div className="form-group col-md-3 mt-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    {selectedBuyer.value && todates == null ? (
                      <label className="col-md-5  control-label required">
                        Season :
                      </label>
                    ) : (
                      <label className="col-md-5  control-label">
                        Season :
                      </label>
                    )}
                    <div className="col-md-7 ">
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
              <div className="form-group col-md-9">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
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

export default MrcntMaterialStatus;
