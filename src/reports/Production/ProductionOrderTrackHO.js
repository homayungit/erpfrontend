import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";
import ToastLoad from "src/reusable/ToastLoad";
import makeAnimated from "react-select/animated";

function ProductionOrderTrackHO() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  // const [selectedBuyer, setSelectedBuyer] = useState({ label: "All", value: 0 });
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();
  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });

  const [selectedStyleList, setSelectedStyleList] = useState(null);
  const [fromdates, setFromDates] = useState(null);

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [btnDisable, setBtnDisable] = useState(true);

  const inputStyle = {
    width: "100%",
    height: "36px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    //color: state.isFocused ? "blue" : "black",
  });

  useEffect(() => {
    loadBuyerOptions();
    loadCompanyOptions();
  }, []);
  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompany(res.data.res));
  };
  const loadBuyerOptions = () => {
    return instance.post("Common/GetDropDownBuyer").then((res) => {
      var data = res.data.res;
      // data.unshift({ value: 0, label: " All " });
      setBuyerOption(res.data.res);
    });
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    var brand = "0";
    debugger;

    instance
      .post(`CommonBrand/get_brand_by_buyer/${
        encodeURIComponent(buyer)}`)
      .then((res) => setBrandOption(res.data.res));

    instance
      .post(`CommonBrand/get_season_by_buyer_brand/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(brand)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeBrand = (byr, value) => {
    debugger;
    var buyer = byr;
    var brand = value;
    instance
      .post(`CommonBrand/get_season_by_buyer_brand/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(brand)}`)
      .then((res) => setSeason(res.data.res));
  };

  const { register, reset, control } = useForm({
    mode: "onTouched",
  });

  const resetForm = (e) => {
    e.preventDefault();
    setBrandOption([]);
    setSelectedBrand({ value: "", label: "  " });
    setStyleOption([]);
    setSelectedStyle({ value: "", label: "  " });
    setFromDates("");
    setSelectedBuyer({ label: "", value: "" });
    setSeason([]);
    setSelectedSeason({ label: "", value: "" });
    setSelectedCompany({ label: "", value: "" });
    reset({
      buyer: null,
      style: null,
      addnodeafter: "",
      fromdate: null,
      todate: null,
    });
  };

  // const handelChangeBuyer = (buyerid) => {
  //   setSeason([]);
  //   setSelectedSeason({ label: "", value: "" });
  //   //setStyleOption([]);
  //   //setSelectedStyle({ label: "All", value: 0 });

  //   return instance.post(`Common/buyerwiseseason/${buyerid}`).then((res) => {
  //     var data = res.data.res;

  //     setSeason(res.data.res);
  //   });
  // };

  // const handleChangeSeason = (value) => {
  //   debugger;
  //   var buyer = selectedBuyer.value;
  //   instance
  //     .post(`Common/get_cutting_style/${buyer}/${value}`)
  //     .then((res) => setStyleOption(res.data.res));
  // };

  const handleChangeSeason = (byr, brnd, value) => {
    var vBrnd = brnd ? brnd : "0";
    debugger;
    instance
      .post(`CommonBrand/get_cutting_style_brand_wise/${
        encodeURIComponent(byr)}/${
          encodeURIComponent(vBrnd)}/${
            encodeURIComponent(value)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleViews = () => {
    debugger;
    var fromdate = fromdates ? fromdates : "";
    var buyerid = selectedBuyer.value === undefined ? "0" : selectedBuyer.value;
    var brandid = selectedBrand.value === undefined ? "0" : selectedBrand.value;
    var seasonid =
      selectedSeason.value === undefined ? "0" : selectedSeason.value;
    var styleid = selectedStyle.value === undefined ? "0" : selectedStyle.value;
    var company =
      selectedCompany.label === undefined ? "0" : selectedCompany.label;
    // if(todate === null || todate === '' && fromdate === null || fromdate === ''  && fromdate>todate ){
    //   toast.warn("From Date cannot be grater then To Date");
    //   return
    // }else{

    if (fromdate && selectedBuyer.value > 0 && selectedSeason.value > 0) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Production/ProductionOrderTrackHO/ProductionOrderTrackHO.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&buyerid=" +
        buyerid +
        "&brandid=" +
        brandid +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        styleid +
        "&company=" +
        company;
      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  return (
    <>
      <ToastLoad />

      <div id="accordion">
        <div className="card">
          <div className="card-header" id="headingOne">
            <h5 className="mb-0">
              <button
                className="btn btn-link"
                data-toggle="collapse"
                data-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
                style={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  fontFamily: "Roboto",
                  color: "rgb(60, 141, 188)",
                }}
              ></button>
            </h5>
          </div>

          <div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Date: </label>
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
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={buyerOption}
                            onChange={(e) => {
                              setBrandOption([]);
                              setSelectedBrand({ value: "", label: "  " });
                              setSeason([]);
                              setSelectedSeason({ value: "", label: "  " });
                              setStyleOption([]);
                              setSelectedStyle({ value: "", label: "  " });
                              onChange(e.label);
                              handleChangeBuyer(e.value);
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              //how to access label here?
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
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Brand :</label>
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

                              setSeason([]);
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
                        Season :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="season"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={season}
                              onChange={(e) => {
                                setStyleOption([]);
                                setSelectedStyle({ value: "", label: "  " });
                                onChange(e.label);
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                // handleChangeSeason(e.value);
                                handleChangeSeason(
                                  selectedBuyer.value,
                                  selectedBrand.value,
                                  e.value
                                );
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
                      <label className="col-md-4  control-label">
                        Company :
                      </label>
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

                <div className="form-group col-md-12">
                  <div className=" col-lg-12 pull-right">
                    <ul className="list-inline mb-1 pull-right">
                      <li className="list-inline-item">
                        <button
                          style={{ borderRadius: "4px" }}
                          //disabled={btnDisable}
                          disabled=""
                          type="submit"
                          onClick={() => handleViews()}
                          className="btn btn-primary"
                          data-placement="top"
                          title="View"
                          data-toggle="collapse"
                          data-target="#collapseOne"
                          aria-expanded="true"
                          aria-controls="collapseOne"
                        >
                          <i className="fa fa-search"></i>View
                        </button>
                      </li>

                      <li className="list-inline-item">
                        <button
                          style={{ borderRadius: "4px" }}
                          type="reset"
                          className="btn btn-danger"
                          onClick={resetForm}
                          data-toggle="tooltip"
                          data-placement="Reset"
                          title="Reset"
                        >
                          <i className="fa fa-repeat"> </i> Reset
                        </button>
                      </li>
                    </ul>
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

export default ProductionOrderTrackHO;
