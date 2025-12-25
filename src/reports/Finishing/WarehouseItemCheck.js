import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
// import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";
require("../../views/Store/GrnIssue/issue.css");

function WarehouseItemCheck() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [receivedDates, setReceivedDates] = useState("");
  const [buyDates, setBuyDates] = useState("");

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);

  const [sizeOption, setSizeOption] = useState();
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: 0,
  });

  const [poOption, setPoOption] = useState();
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: 0,
  });

  const [modelData, setModelData] = useState([]);
  const [selectedModel, setSelectedModel] = useState({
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
    loadBuyerOptions();
  }, []);

  const loadModel = (style) => {
    debugger;
    setSelectedModel({ label: "", value: 0 });
    var buyer = selectedBuyer.value;
    var season = selectedSeason.label;

    instance
      .post(
        `CustomInformation/get_color_for_itemCheck/${buyer}/${season}/${style}`
      )
      .then((res) => setModelData(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };
  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);

    setStyleOption([]);
    setSelectedSize({ label: "", value: 0 });
    setSizeOption([]);
    setPoOption([]);
    setSelectedPo({ label: "", value: 0 });

    setReceivedDates("");
    setBuyDates("");

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (byr, season) => {
    debugger;

    setSelectedStyle([]);
    setStyleOption([]);

    var buyerid = byr;
    var seasonid = season ? season : 0;
    instance
      .post(`CustomInformation/get_style_for_itemCheck/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(seasonid)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(`Common/GetDropDownOrderGroup/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(seasonid)}/${
            encodeURIComponent(styleid)}`)
      .then((res) => console.log("Changed Style"));
  };

  const loadSize = (styl, color) => {
    setSelectedSize({ label: "", value: 0 });
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.label;
    var style = styl;
    var color = color;
    instance
      .post(
        `CustomInformation/get_size_for_itemCheck/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(color)}`
      )
      .then((res) => setSizeOption(res.data.res));
  };

  const loadPo = (styl, color, size) => {
    setSelectedPo({ label: "", value: 0 });
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.label;
    var style = styl;
    var color = color;
    var size = size;

    instance
      .post(
        `CustomInformation/get_po_for_itemCheck/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(color)}/${
                  encodeURIComponent(size)}`
      )
      .then((res) => setPoOption(res.data.res));
    // setSelectedBuyer({ label: "", value: 0 });
  };

  const resetForm = (e) => {
    setReceivedDates("");
    setBuyDates("");
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setPoOption([]);
    setSelectedPo({ label: "", value: 0 });

    setSizeOption([]);
    setSelectedSize({ label: "", value: 0 });

    setStyleOption([]);
    setSelectedStyle([]);
  };

  const handleViews = () => {
    debugger;
    if (selectedBuyer.value && selectedSeason.label && selectedStyle.label) {
      var buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
      var seasonid = selectedSeason.value ? selectedSeason.value : 0;
      var style = selectedStyle.label ? selectedStyle.label : 0;
      var model = selectedModel.label ? selectedModel.label : 0;
      var size = selectedSize.label ? selectedSize.label : "";
      var po = selectedPo.label ? selectedPo.label : "";
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "Finishing/WarehouseItemCheck/WarehouseItemTrack.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyer=" +
        buyerid +
        "&season=" +
        seasonid +
        "&style=" +
        style +
        "&color=" +
        model +
        "&size=" +
        size +
        "&po=" +
        po;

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
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            handleChangeBuyer(e.value);
                            loadStyle(e.value, 0);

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
                              // loadStoreTypeOptions('0');
                              loadStyle(selectedBuyer.value, e.label);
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
                    <label className="col-md-4  control-label required">
                      Style:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="Style"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOption}
                            onChange={(e) => {
                              loadModel(e.label);
                              loadPo(e.label, "0", "0");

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
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group pull-right col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Model/Color:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={modelData}
                          onChange={(e) => {
                            onChange(e.label);
                            loadSize(
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.label
                            );
                            loadPo(
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.label,
                              "0"
                            );
                            setSelectedModel({
                              label: e.label,
                              value: e.value,
                            });

                            //    handleChangeItemGroup(e.value);
                          }}
                          value={{
                            value: selectedModel.value,
                            label: selectedModel.label,
                          }}
                          // isDisabled
                        />
                      )}
                      name="itemgroup"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label ">Size:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={sizeOption ? sizeOption : []}
                          onChange={(e) => {
                            setSelectedSize({
                              label: e.label,
                              value: e.value,
                            });
                            loadPo(
                              selectedStyle.label ? selectedStyle.label : "0",
                              selectedModel.label ? selectedModel.label : "0",
                              e.label
                            );
                          }}
                          value={{
                            value: selectedSize.value,
                            label: selectedSize.label,
                          }}
                          // isDisabled={data.length > 0 && true}
                        />
                      )}
                      name="buyerid"
                      control={control}
                      ref={register({ required: true })}
                      // isDisabled={data.length>0}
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
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={poOption ? poOption : []}
                          onChange={(e) => {
                            setSelectedPo({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedPo.value,
                            label: selectedPo.label,
                          }}
                        />
                      )}
                      name="invoice"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "2.5em" }}>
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

export default WarehouseItemCheck;
