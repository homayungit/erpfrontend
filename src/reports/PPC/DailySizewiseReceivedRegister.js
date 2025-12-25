import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";

function DailySizewiseReceivedRegister() {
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

  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const animatedComponents = makeAnimated();

  const [fromdate, setFromDate] = useState(null);
  const [floorIdOption, setFloorIdOption] = useState([]);
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [lineValue, setLineValue] = useState([]);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setselectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [sizeOption, setSizeOption] = useState(null);
  const [selectedSize, setSelectedSize] = useState([]);
  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState([]);

  useEffect(() => {
    loadFloorId();
    loadLine();
    loadBuyerOptions();
  }, []);

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorIdOption(res.data.res));
  };

  const loadLine = () => {
    debugger;
    return instance
      .post("Common/get_daily_issue_linewise_line")
      .then((res) => setLineValue(res.data.res));
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadPoOptions = (val, po) => {
    return instance.post(`Common/get_po_by_buyer/${
      encodeURIComponent(val)}/${
        encodeURIComponent(po)}`).then((res) => {
      setPoOption(res.data.res);
    });
  };

  const loadStyleOptions = (val, styl) => {
    //debugger
    return instance
      .post(
        `Common/get_style_by_buyer_po/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(val)}/${
              encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadColorOptions = (byr, po, val, color) => {
    debugger;
    instance
      .post(`Common/get_color_by_buyer_po_style/${
        encodeURIComponent(byr)}/${
          encodeURIComponent(po)}/${
            encodeURIComponent(val)}/${
              encodeURIComponent(color)}`)
      .then((res) => setColorOption(res.data.res));
  };

  const resetForm = (e) => {
    setFromDate("");
    setFloorIdOption([]);
    setSelectedFloorId({ value: "", label: "" });
    setLineValue([]);
    setSelectedLine({ value: "", label: "" });

    setSelectedBuyer({ value: "", label: "" });
    setSeasonOption([]);
    setselectedSeason({ value: "", label: "" });
    setStyleOption([]);
    setSelectedStyle({ value: "", label: "" });
    setPoOption(null);
    setSelectedPo({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ value: "", label: "" });

    loadFloorId();
    loadLine();
    loadBuyerOptions();
  };

  const handleViews = () => {
    const fromDate = fromdate;
    const buyerId = selectedBuyer.value;
    const po = selectedPo.label;
    const styleId = selectedStyle.value;
    const color = selectedColor.label;
    const floorId = selectedFloorId.value ? selectedFloorId.value : "0";
    const lineId = selectedLine.value ? selectedLine.value : "0";
    //   const companyId = selectedCompany.value ? selectedCompany.value : 0;
    // const seasonId = selectedSeason.value ? selectedSeason.value : 0;
    //   const size = selectedSize.label ? selectedSize.label : 0;
    if (fromDate && buyerId && po && styleId && color) {
      var Token = localStorage.getItem("token");
      // var src = ReportBaseURL + "PPC/DailySizewiseReceivedRegister/DailySizewiseReceivedRegister.aspx?"; //Old api
      var src =
        ReportBaseURL + "PPC/OrderWiseProduction/OrderWiseProduction.aspx?";

      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromDate=" +
        fromDate +
        "&floorId=" +
        floorId +
        "&lineId=" +
        lineId +
        "&buyerId=" +
        buyerId +
        "&po=" +
        po +
        "&styleId=" +
        styleId +
        "&color=" +
        color;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please select all the required fields...!");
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
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      //defaultValue={fromdate}
                      value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Floor:</label>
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
                          options={floorIdOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedLine({ label: "", value: "" });
                            setLineValue([]);
                            loadLine();
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFloorId.value,
                            label: selectedFloorId.label,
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
                    <label className="control-label">Line:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          // getOptionLabel={(e) => e.label}
                          // getOptionValue={(e) => e.value}
                          options={lineValue ? lineValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedLine({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedLine.label,
                            value: selectedLine.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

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
                              loadPoOptions(e.value, 0);
                              // reset({season=""});
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedPo({ label: "", value: "" });
                              setPoOption([]);
                              setselectedSeason([]);
                              setSelectedColor([]);
                              setSelectedStyle([]);
                              setSelectedSize([]);
                              setSeasonOption([]);
                              setStyleOption([]);
                              setSizeOption([]);
                              setColorOption([]);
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">PO No:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.label,
                              }),
                              setStyleOption([]),
                              setSelectedStyle({ label: "", value: "" }),
                              loadStyleOptions(val.label, 0)
                              //   getColor(val.label),
                              //   getSizeList(val.label)
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadPoOptions(selectedBuyer.value, e);
                            }
                          }}
                          value={{
                            label: selectedPo ? selectedPo.label : "",
                            value: selectedPo ? selectedPo.label : "",
                          }}
                          //   isDisabled
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Style :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="style"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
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
                                }),
                                setSelectedColor([]),

                                setSelectedSize([]),
                                setSizeOption([]),
                                setColorOption([]),

                                loadColorOptions(
                                  selectedBuyer.value,
                                  selectedPo.label,
                                  val.value,
                                  "0"
                                )
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadStyleOptions(selectedPo.label, e);
                              }
                            }}
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label ">Season :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={seasonOption ? seasonOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setselectedSeason({
                                  label: val.label,
                                  value: val.value,
                                }),

                                setSelectedStyle({ label: "", value: "" }),
                                setSelectedPo({ label: "", value: "" }),
                                setPoOption([]),
                                setSelectedColor([]),
                                setSelectedSize([]),
                                setStyleOption([]),
                                loadStyleOptions(val.value),
                                setSizeOption([]),
                                setColorOption([])
                              )
                            }
                            value={{
                              label: selectedSeason.label,
                              value: selectedSeason.value,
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
                      Color :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="color"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={colorOption ? colorOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedColor({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedSize([])
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadColorOptions(
                                  selectedBuyer.value,
                                  selectedPo.label,
                                  selectedStyle.value,
                                  e
                                );
                              }
                            }}
                            value={{
                              label: selectedColor.label,
                              value: selectedColor.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* 
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      PO No:
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="color"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={poOption ? poOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedPo({
                                  label: val.label,
                                  value: val.value,
                                })
                                // setSelectedSize([]),
                                // loadSizeOptions(val.value)
                              )
                            }
                            value={{
                              label: selectedPo.label,
                              value: selectedPo.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div> */}

              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Size :
                    </label>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="size"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isMulti
                            isClearable
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={sizeOption ? sizeOption : []}
                            value={selectedSize}
                            components={animatedComponents}
                            styles={{ clearIndicator: ClearIndicatorStyles }}
                            onChange={(e) => {
                              if (e) {
                                setSelectedSize(e);
                              } else {
                                setSelectedSize([]);
                              }
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div> */}

              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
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
          </div>
        </div>
      </div>
    </>
  );
}

export default DailySizewiseReceivedRegister;
