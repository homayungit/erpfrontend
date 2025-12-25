import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import makeAnimated from "react-select/animated";
import ReportBaseURL from "src/axios/ReportUrl";

function OTR() {

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const [fromdates, setFromDates] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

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

   const [modelOption, setModelOption] = useState();
    const [selectedModel, setSelectedModel] = useState([]);
    const [bulkModel, setBulkModel] = useState("0");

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
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/get_planned_buyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/get_planned_season_by_buyer/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (value) => {
    var buyer = selectedBuyer.value;
    instance
      .post(
        `Common/get_planned_style_by_season_and_buyer/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSeason(null);
    setSelectedStyle({ value: "", label: "" });
    setStyleOption(null);
    setFromDates("");
  };

   const handleChangeStyle = (buyer, season, style) => {
      debugger;
      setSelectedModel([]);
      setBulkModel("0");
      instance
        .post(
          `Grn/get_gmt_size_for_model/${
            encodeURIComponent(buyer)}/${
              encodeURIComponent(season)}/${
                encodeURIComponent(style)}/${
                  encodeURIComponent("0")}/${
                    encodeURIComponent("0")}/${
                      encodeURIComponent("0")}`
        )
        .then((res) => setModelOption(res.data.res));
    };

  const handleViews = () => {
    debugger;
    var fromdate = fromdates ? fromdates : "";
    const BuyerId = selectedBuyer.value;
    const SeasonId = selectedSeason.value;
    const StyleId = selectedStyle.value ? selectedStyle.value : "0";
    var color = bulkModel ? bulkModel : "0";

    if (fromdate && BuyerId && SeasonId) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Planning/OTR/OTR.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
         "&fromdate=" +
        fromdate +
        "&BuyerId=" +
        BuyerId +
        "&SeasonId=" +
        SeasonId +
        "&StyleId=" +
        StyleId +
        "&color=" +
        color;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label required">Date:</label>
                  </div>
                  <div className="col-lg-9">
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
                  <div className="col-lg-3 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-9">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedSeason({ value: "", label: "" });
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedSeason({ value: "", label: "" });
                            setSelectedStyle({ value: "", label: "" });
                            // setSelectedOperation({ value: "", label: "" });
                            // setSelectedJob({ value: "", label: "" });
                            // setSelectedPo({ value: "", label: "" });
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
                    <label className="col-md-3  control-label required">
                      Season :
                    </label>
                    <div className="col-md-9 ">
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
                              handleChangeSeason(e.value);
                              setSelectedStyle({ value: "", label: "" });
                              //   setSelectedOperation({ value: "", label: "" });
                              //   setSelectedJob({ value: "", label: "" });
                              //   setSelectedPo({ value: "", label: "" });

                              setStyleOption(null);
                              //   setOperationOption(null);
                              //   setJobOption(null);
                              //   setPo(null);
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
                    <label className="col-md-3  control-label">Style :</label>
                    <div className="col-md-9 ">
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
                              handleChangeStyle(selectedBuyer.value, selectedSeason.value, e.value);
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
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3  control-label">Model/Color :</label>
                    <div className="col-md-9">
                    <Controller
                      control={control}
                      name="pono"
                      render={() => (
                        <Select
                          isClearable
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={modelOption ? modelOption : []}
                          value={selectedModel}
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
                              debugger;
                              setSelectedModel(e);
                              var modelVal = e.label;
                              setBulkModel(modelVal);
                            } else {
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


              <div className="form-group col-md-9">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-danger"
                    onClick={resetForm}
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

export default OTR;
