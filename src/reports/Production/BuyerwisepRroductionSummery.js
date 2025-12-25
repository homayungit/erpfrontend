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

function BuyerwisepRroductionSummery() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();

  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const inputStyle2 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const inputStyle3 = {
    width: "200px",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.30rem",
  };

  const resetForm = (e) => {
    e.preventDefault();
    setSelectedBuyer({ label: "", value: "" });

    setBrandOption(null);
    setSelectedBrand({ label: "", value: "" });

    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
  };

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const { control } = useForm({
    mode: "onTouched",
  });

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

  const backToList = () => {
    history.goBack();
  };
  const handleViews = () => {
    debugger;
    const buyerid = selectedBuyer.value;
    const brandid = selectedBrand.value;
    const seasonid = selectedSeason.value;
    if (
      buyerid === 0 ||
      brandid === "" ||
      brandid === 0 ||
      (buyerid === "" && seasonid === 0) ||
      seasonid === ""
    ) {
      toast.warn("Please select buyer ,brand & season");
      return;
    } else {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Production/BuyerwiseSeasonSummery/BuyerwiseSeasonSummery.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerid=" +
        buyerid +
        "&brandid=" +
        brandid +
        "&seasonid=" +
        seasonid;
      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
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

          <div
          // id="collapseOne"
          // className="collapse show"
          // aria-labelledby="headingOne"
          // data-parent="#accordion"
          >
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Buyer :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="buyer"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={buyerOption}
                              onChange={(e) => {
                                onChange(e.label);

                                setSelectedBuyer({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedSeason({
                                  label: "",
                                  value: "",
                                });
                                setSelectedBrand({
                                  label: "",
                                  value: "",
                                });
                                handleChangeBuyer(e.value);
                              }}
                              value={{
                                value: selectedBuyer.value,
                                label: selectedBuyer.label,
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
                                onChange(e.label);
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

                <div className="form-group col-md-4">
                  <div className=" col-lg-12 pull-left">
                    <ul className="list-inline mb-1 pull-left">
                      <li className="list-inline-item">
                        {/* <button
                className="btn btn-warning  rounded-0"
               
                onClick={() => handleViews()}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View"
              >
                View
              </button> */}

                        <button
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

export default BuyerwisepRroductionSummery;
