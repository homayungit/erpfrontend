import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

function OrderSum() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [isShow, setIsShow] = useState(false);

  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const resetForm = (e) => {
    e.preventDefault();

    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setSeason([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    loadBuyerOptions();
    setFromDates("");
    setToDates("");
  };

  const inputStyle2 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  useEffect(() => {
    loadBuyerOptions();
  }, []);
  const schema = Yup.object().shape({
    id: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  // const handleViews = () => {
  //   const fromdate = fromdates;
  //   const todate = todates;}
  const handleChangeBuyer = (value) => {
    var buyer = value;
    var brand = "0";
    debugger;

    instance
      .post(`CommonBrand/get_brand_by_buyer/${encodeURIComponent(buyer)}`)
      .then((res) => setBrandOption(res.data.res));
    handleChangeBrand(value, "0");
  };
  const handleChangeBrand = (byr, value) => {
    debugger;
    var buyer = byr;
    var brand = value;
    instance
      .post(
        `CommonBrand/get_season_by_buyer_brand/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brand)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  //   const handleChangeBuyer = (value) => {
  //     setSelectedStyle({ label: "", value: "" });
  //     setStyleOption(null);
  //     var buyer = value;
  //     instance
  //       .post(`Common/buyerwiseseason/${buyer}`)
  //       .then((res) => setSeason(res.data.res));
  //   };

  //   const loadStyleOptions = (val) => {
  //     return instance
  //       .post(`Common/getStyleBuyerSeason/${selectedBuyer.value}/${val}`)
  //       .then((res) => setStyleOption(res.data.res));
  //   };

  const loadStyleOptions = (byr, brnd, sgn, styl) => {
    var buyer = byr == undefined || byr == "" ? 0 : byr;
    var brand = brnd == undefined || brnd == "" ? 0 : brnd;
    var season = sgn == undefined || sgn == "" ? 0 : sgn;
    var style = styl == undefined || styl == "" ? 0 : styl;

    return instance
      .post(
        `CommonBrand/get_style_buyer_season_brand_wise/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brand)}/${encodeURIComponent(
          season
        )}/${encodeURIComponent(style)}`
      )
      .then((res) => {
        var data = res.data.res;
        // data.unshift({ value: 0, label: " All " });
        setStyleOption(res.data.res);
      });
  };

  const viewReport = () => {
    var buyerid = selectedBuyer.value === undefined ? 0 : selectedBuyer.value;
    var brandid = selectedBrand.value === undefined ? 0 : selectedBrand.value;
    var seasonid =
      selectedSeason.value === undefined ? 0 : selectedSeason.value;
    var styleid = selectedStyle.value === undefined ? 0 : selectedStyle.value;

    if (fromdates && todates && buyerid) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Planning/OrderSum/OrderSum.aspx?";

      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdates +
        "&todate=" +
        todates +
        "&buyerId=" +
        buyerid +
        "&brandId=" +
        brandid +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        styleid;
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

  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <>
      <ToastLoad />

      <div id="accordion">
        <div className="card">
          <div className="card-body">
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      From Ship Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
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
                    <label className="control-label required">
                      To Ship Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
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
              <div className="form-group col-md-3">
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
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setBrandOption([]);
                            setSelectedBrand({ label: "", value: "" });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">Brand :</label>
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
                    <label className="col-md-4  control-label ">Season :</label>
                    <div className="col-md-8 ">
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
                              loadStyleOptions(
                                selectedBuyer.value ? selectedBuyer.value : "0",
                                selectedBrand.value ? selectedBrand.value : "0",
                                e.value,
                                "0"
                              );
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });

                              //setSelectedJobs({label:"",value:""});
                              //setJobs(null);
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
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              })
                              //setSelectedJobs({label:"",value:""}),
                              //setJobs(null),
                            )
                          }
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
              <div className="col-md-3">
                <div className="pull-right">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={viewReport}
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
                        onClick={resetForm}
                        className="btn btn-danger"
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
    </>
  );
}

export default OrderSum;
