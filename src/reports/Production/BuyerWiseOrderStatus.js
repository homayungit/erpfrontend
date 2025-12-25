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

function BuyerWiseOrderStatus() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  // const [selectedBuyer, setSelectedBuyer] = useState({ label: "All", value: 0 });
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();

  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });

  // const [selectedStyle, setSelectedStyle] = useState({ label: "All", value: 0 });
  // const [styleOption, setStyleOption] = useState();

  const [selectedStyle, setSelectedStyle] = useState(null);
  const [styleOption, setStyleOption] = useState();
  const [selectedStyleList, setSelectedStyleList] = useState(null);

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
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
  }, []);

  const loadBuyerOptions = () => {
    return instance.post("Common/GetDropDownBuyer").then((res) => {
      var data = res.data.res;
      // data.unshift({ value: 0, label: " All " });
      setBuyerOption(res.data.res);
    });
  };

  const { register, reset, control } = useForm({
    mode: "onTouched",
  });

  const resetForm = (e) => {
    e.preventDefault();

    setSelectedBuyer({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({
      label: "",
      value: "",
    });
    setSeason([]);
    setSelectedSeason({ label: "", value: "" });
    // setSelectedBuyer({ label: "All", value: 0 });
    //setSelectedStyle([]);
    setStyleOption(null);
    setSelectedStyle([]);
    setSelectedStyleList([]);
    setStyleOption(null);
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

  const handleChangeBuyer = (value) => {
    var buyer = value;
    var brand = "0";
    debugger;

    // instance
    //   .post(`CommonBrand/get_brand_by_buyer/${buyer}`)
    //   .then((res) => setBrandOption(res.data.res));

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

  const loadStyleOptions = (byr, brnd, sgn, styl) => {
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

  //   const handelChangeBuyer = (buyerid)=>{

  //     return instance
  //     .post(`Common/get_production_style_bu_buyer/${buyerid}`)
  //     .then((res) => {
  //         var data =res.data.res;
  //        // data.unshift({ value: 0, label: " All " });
  //         setStyleOption(res.data.res)
  //     }
  //     );
  //   }

  const handleViews = () => {
    debugger;
    var buyerid = selectedBuyer.value === undefined ? "0" : selectedBuyer.value;
    var brandid = selectedBrand.value === undefined ? "0" : selectedBrand.value;
    var seasonid =
      selectedSeason.value === undefined ? "0" : selectedSeason.value;
    var styleid = selectedStyleList.length;

    //var styleid = selectedStyle.value === undefined ? '0' : selectedStyle.value;

    // if(todate === null || todate === '' && fromdate === null || fromdate === ''  && fromdate>todate ){
    //   toast.warn("From Date cannot be grater then To Date");
    //   return
    // }else{

    if (
      selectedBuyer.value &&
      // selectedBrand.value &&
      selectedSeason.value &&
      styleid > 0
    ) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Production/ProductionOrderStatus/ProductionOrderStatus.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerid=" +
        buyerid +
        "&brandid=" +
        brandid +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        selectedStyleList;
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
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-lg-6">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });

                              setSelectedBrand({
                                label: "",
                                value: "",
                              });
                              setSelectedSeason({
                                label: "",
                                value: "",
                              });
                              handleChangeBuyer(e.value);
                              setStyleOption(null);
                              setSelectedStyle([]);
                              setSelectedStyleList([]);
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

                {/* <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Brand :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="buyer"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={brandOption}
                              onChange={(e) => {
                                onChange(e.label);

                                setSelectedBrand({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedSeason({
                                  label: "",
                                  value: "",
                                });
                                setStyleOption(null);
                                setSelectedStyle([]);
                                setSelectedStyleList([]);
                                handleChangeBrand(selectedBuyer.value, e.value);
                              }}
                              value={{
                                value: selectedBrand.value,
                                label: selectedBrand.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div> */}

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
                                onChange(e.label);
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });

                                setStyleOption(null);
                                setSelectedStyle([]);
                                setSelectedStyleList([]);
                                loadStyleOptions(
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
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Style:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="size"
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
                              options={styleOption ? styleOption : []}
                              value={selectedStyle}
                              components={animatedComponents}
                              style={{ clearIndicator: ClearIndicatorStyles }}
                              onChange={(e) => {
                                if (e) {
                                  setSelectedStyle(e);
                                  var style = e.map(function (item) {
                                    return item["value"];
                                  });

                                  var abc = style.join(",");

                                  //var poGrp = po.toString();
                                  setSelectedStyleList(abc);
                                } else {
                                  setSelectedStyle([]);
                                  // setStyleOption(null);
                                }
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* <div className="form-group col-md-3">
                                    <div className="row">
                                        <div className="col-lg-4 text-right">
                                            <label className="control-label required">Style:</label>
                                        </div>
                                        <div className="col-lg-6">
                                            <Controller
                                                render={({ onChange, value }) => (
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
                                                            //how to access label here?
                                                            value: selectedStyle.value,
                                                            label: selectedStyle.label,
                                                        }}
                                                       
                                                    />
                                                )}
                                                name="style"
                                                control={control}
                                            />
                                        </div>
                                    </div>
                                </div> */}

                <div className="form-group col-md-3">
                  <div className=" col-lg-12 pull-left">
                    <ul className="list-inline mb-1 pull-left">
                      <li className="list-inline-item">
                        <button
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

export default BuyerWiseOrderStatus;
