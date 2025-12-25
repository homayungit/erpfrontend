import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";

function SendFgUpcReport() {
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [checkBy, setCheckBy] = useState();
  const animatedComponents = makeAnimated();
  const checkByOptions = [
    { value: "SOL", label: "SOL" },
    { value: "SSL", label: "SSL" },
    { value: "Finishing", label: "Finishing" },
    { value: "Warehouse", label: "Warehouse" },
  ];
  const [destination, setDestination] = useState();
  const destinationOptions = [
    { value: "China", label: "China" },
    { value: "Japan", label: "Japan" },
    { value: "Korea", label: "Korea" },
    { value: "Russia", label: "Russia" },
    { value: "Others", label: "Others" },
  ];
  const [materialStyle, setMaterialStyle] = useState();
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
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [selectedStyleList, setSelectedStyleList] = useState(null);
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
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
    loadBuyer();
  }, []);

  const handleCheckByChange = (e) => {
    setCheckBy(e.target.value);
  };

  const handleDestinationChange = (e) => {
    setDestination(e.target.value);
  };

  const loadBuyer = () => {
    return instance
      .post(`SendFinishGoods/get_finishing_search_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(
        `SendFinishGoods/get_finishing_search_season/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `SendFinishGoods/get_finishing_search_style/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `SendFinishGoods/get_finishing_search_po_by_multiStyle/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const loadColor = (PoNo) => {
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });

    var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    var seasonId = selectedSeason.value ? selectedSeason.value : 0;
    var styleId = selectedStyleList ? selectedStyleList : 0;
    var color = "0";

    instance
      .post(
        `CustomInformation/get_color_by_multiStyle/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(PoNo)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const loadSize = (color) => {
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });

    var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    var seasonId = selectedSeason.value ? selectedSeason.value : 0;
    var styleId = selectedStyleList ? selectedStyleList : 0;
    var PoNo = selectedPo.label;

    instance
      .post(
        `CustomInformation/get_size_by_multiStyle/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(PoNo)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setSizeOption(res.data.res);
      });
  };

  const resetForm = (e) => {
    setSeasonOption([]);
    setStyleOption([]);
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle(null);
    setPoOption([]);
    setSelectedPo({ value: "", label: "" });
    setSizeOption([]);
    setSelectedColor({
      label: "",
      value: "",
    });
    setSelectedSize({
      label: "",
      value: "",
    });
    setColorOption([]);
    setMaterialStyle("");
    setCheckBy("");
    setDestination("");
  };

  const handleViews = () => {
    const buyerId = selectedBuyer.value;
    const seasonId = selectedSeason.value;
    const styleId = selectedStyleList;
    const po = selectedPo.label;
    const color = selectedColor.label ? selectedColor.label : "0";
    const size = selectedSize.label ? selectedSize.label : "0";

    if (
      buyerId &&
      seasonId &&
      styleId &&
      po &&
      materialStyle &&
      checkBy &&
      destination
    ) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Finishing/SendFgUpc/SendFgUpc.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerId=" +
        buyerId +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId +
        "&po=" +
        po +
        "&color=" +
        color +
        "&size=" +
        size +
        "&materialStyle=" +
        materialStyle +
        "&checkBy=" +
        checkBy +
        "&destination=" +
        destination;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error(`Please enter all required filed..`);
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
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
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
                            handleChangeBuyer(e.value);
                            setSelectedBuyer({ label: e.label, value: e.value });
                            setSelectedStyle(null);
                            setSelectedStyleList(null);
                            setSelectedPo({ label: "", value: "" });
                            setStyleOption([]);
                            setPoOption([]);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });
                            setMaterialStyle("");
                            setCheckBy("");
                            setDestination("");
                            // loadStyle(e.value, 0, 0);
                            // loadPo(e.value, 0, 0, 0);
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
                    <label className="col-md-4 control-label required">
                      Season :
                    </label>
                    <div className="col-lg-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedStyle(null);
                              setSelectedStyleList(null);
                              setSelectedPo({ label: "", value: "" });
                              setStyleOption([]);
                              setPoOption([]);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });
                              setMaterialStyle("");
                              setCheckBy("");
                              setDestination("");
                              loadStyle(selectedBuyer.value, e.value, 0);
                              // loadPo(selectedBuyer.value, e.value, 0, 0);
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
                    <label className="control-label required">Style:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isMulti
                          isClearable
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 99999,
                            }),
                            clearIndicator: ClearIndicatorStyles,
                          }}
                          className="basic-multi-select"
                          classNamePrefix="select"
                          components={animatedComponents}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleOption ? styleOption : []}
                          value={selectedStyle}
                          onChange={(val) => {
                            onChange(val);
                            setSelectedStyle(val);
                            var styles = val ? val.map((item) => item["value"]).toString() : "";
                            setSelectedStyleList(styles);
                            setSelectedPo({ label: "", value: "" });
                            setPoOption([]);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });
                            setMaterialStyle("");
                            setCheckBy("");
                            setDestination("");
                            loadPo(selectedBuyer.value, selectedSeason.value, styles, 0);
                          }}
                        // onInputChange={(e, value) => {
                        //   if (value !== "") {
                        //     loadStyle(
                        //       selectedBuyer.value,
                        //       selectedSeason.value,
                        //       e
                        //     );
                        //   }
                        // }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">PO:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="po"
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
                          options={poOption ? poOption : []}
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),
                              setSelectedColor({ label: "", value: "" }),
                              setSizeOption([]),
                              setSelectedSize({ label: "", value: "" }),
                              setMaterialStyle(""),
                              setCheckBy(""),
                              setDestination(""),
                              loadColor(val.label)
                            );
                          }}
                          onInputChange={(e, value) => {
                            if (e !== "") {
                              loadPo(selectedBuyer.value, selectedSeason.value, selectedStyleList, e);
                            }
                          }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7 ">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={colorOption}
                          onChange={(e) => {
                            setSelectedColor({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedSize({ label: "", value: "" });
                            loadSize(e.label);
                          }}
                          value={{
                            value: selectedColor.value,
                            label: selectedColor.label,
                          }}
                        />
                      )}
                      name="unitid"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Size:</label>
                  </div>
                  <div className="col-lg-7 ">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={sizeOption}
                          onChange={(e) => {
                            setSelectedSize({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSize.value,
                            label: selectedSize.label,
                          }}
                        />
                      )}
                      name="unitid"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
            </div>
            {selectedPo.label && (
              <div className="form-row">
                <div className="form-group col-md-3 pt-5">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Material/Style:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="text"
                        style={inputStyle}
                        value={materialStyle}
                        onChange={(e) => {
                          setMaterialStyle(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div
                  className={`form-group col-md-3 p-3 shadow-md rounded-lg transition-all ${checkByOptions ? "bg-green-200" : "bg-white"
                    }`}
                >
                  <div className="mb-2 text-gray-700 font-semibold text-lg required">
                    Check By:
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {checkByOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`flex items-center gap-3 px-4 py-2 rounded-full border transition-all cursor-pointer shadow-sm ${checkBy === option.value
                          ? "bg-green-300 border-green-500 text-green-700"
                          : "bg-gray-100 border-gray-300 hover:bg-gray-200"
                          }`}
                        style={{
                          // minWidth: "120px",
                          // textAlign: "center",
                          backgroundColor: "#A1E3F9",
                        }}
                      >
                        <input
                          type="radio"
                          value={option.value}
                          checked={checkBy === option.value}
                          onChange={handleCheckByChange}
                          className="hidden"
                        />
                        <div
                          className={`w-5 h-5 flex items-center justify-center border-2 rounded-full ${checkBy === option.value
                            ? "border-green-600 bg-green-600"
                            : "border-gray-400"
                            }`}
                        >
                          {checkBy === option.value && (
                            <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                          )}
                        </div>
                        <span className="font-semibold">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div
                  className={`form-group col-md-3 p-3 shadow-md rounded-lg transition-all ${destinationOptions ? "bg-green-200" : "bg-white"
                    }`}
                >
                  <div className="mb-2 text-gray-700 font-semibold text-lg required">
                    Destination:
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {destinationOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`flex items-center gap-3 px-4 py-2 rounded-full border transition-all cursor-pointer shadow-sm ${destination === option.value
                          ? "bg-green-300 border-green-500 text-green-700"
                          : "bg-gray-100 border-gray-300 hover:bg-gray-200"
                          }`}
                        style={{
                          // minWidth: "120px",
                          // textAlign: "center",
                          backgroundColor: "#A1E3F9",
                        }}
                      >
                        <input
                          type="radio"
                          value={option.value}
                          checked={destination === option.value}
                          onChange={handleDestinationChange}
                          className="hidden"
                        />
                        <div
                          className={`w-5 h-5 flex items-center justify-center border-2 rounded-full ${destination === option.value
                            ? "border-green-600 bg-green-600"
                            : "border-gray-400"
                            }`}
                        >
                          {destination === option.value && (
                            <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                          )}
                        </div>
                        <span className="font-semibold">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="form-group col-md-3 justify-content-end pt-5">
                  <div className="pull-right" style={{ marginRight: "2.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleViews()}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-search"> </i> View
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={resetForm}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default SendFgUpcReport;
