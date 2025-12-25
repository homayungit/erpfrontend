import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import makeAnimated from "react-select/animated";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";

function ProductionOrderSelectionCreate() {
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const globalValue = useContext(GlobalValue);
  const [isDisabled, setIsDisabled] = useState(false);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [zoneOption, setZoneOption] = useState();
  const [selectedZone, setSelectedZone] = useState({
    label: "",
    value: "",
  });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({
    label: "",
    value: "",
  });
  const [model, setModel] = useState();
  const [color, setColor] = useState();
  const [quantity, setQuantity] = useState();

  useEffect(() => {
    loadBuyerOptions();
    loadYear();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    return instance
      .post(`Common/Get_Brand_By_Buyer/${buyerId}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const loadYear = () => {
    return instance.post(`Common/GetYear`).then((res) => {
      setYearOption(res.data.res);
    });
  };

  const loadSeason = (buyerId, brandId) => {
    return instance
      .post(`CommonBrand/get_season_by_buyer_brand/${buyerId}/${brandId}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadIman = (seasonId) => {
    var buyerId = selectedBuyer.value;
    var brandId = selectedBrand.value ? selectedBrand.value : "0";
    var styleId = "0";

    return instance
      .post(
        `CommonBrand/get_style_buyer_season_brand_wise/${buyerId}/${brandId}/${seasonId}/${styleId}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadZone = (value) => {
    const param = value || "0";
    instance
      .post(
        `master_po_management/get_order_selection_zone/${encodeURIComponent(
          param
        )}`
      )
      .then((res) => {
        setZoneOption(res.data.res);
      });
  };

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedBrand({ label: "", value: "" });
    setBrandOption([]);
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setZoneOption([]);
    setSelectedZone({ label: "", value: "" });
    setSelectedYear({ label: "", value: "" });
    setModel("");
    setColor("");
    setQuantity(0);
    setIsDisabled(false);
  };

  const onSubmit = (e) => {
    var finalarray = [],
      tempArr = [],
      array = [];

    if (
      selectedBuyer.value &&
      selectedBrand.value &&
      selectedYear.label &&
      selectedSeason.value &&
      selectedStyle.value &&
      model &&
      quantity &&
      selectedZone.label
    ) {
      tempArr.id = 0;
      tempArr.buyerid = selectedBuyer.value;
      tempArr.buyer = selectedBuyer.label;
      tempArr.brandid = selectedBrand.value;
      tempArr.brand = selectedBrand.label;
      tempArr.year = selectedYear.label;
      tempArr.seasonid = selectedSeason.value;
      tempArr.season = selectedSeason.label;
      tempArr.imanid = selectedStyle.value;
      tempArr.iman = selectedStyle.label;
      tempArr.model = model;
      tempArr.color = color;
      tempArr.crqty = quantity;
      tempArr.drqty = "0";
      tempArr.zoneid = selectedZone.value ? selectedZone.value : "0";
      tempArr.zone = selectedZone.label;
      tempArr.status = "Manual";
      tempArr.userid = globalValue.userid;
      tempArr.adloginid = globalValue.adloginid;

      array = { ...tempArr, ...globalValue };

      finalarray.push(array);

      instance
        .post(
          `master_po_management/AddUpdateSelectionOrderData`,
          JSON.stringify(finalarray)
        )
        .then((res) => {
          if (res.data.res === "Success") {
            resetForm();
            toast.success("Successfully Saved");
          } else {
            setIsDisabled(false);
            toast.error("Data not saved.");
          }
        });
    } else {
      setIsDisabled(false);
      toast.error(`Please select all required filed`);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div className="card-body" style={{ paddingTop: "5px" }}>
            <div className="form-row">
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4  control-label required">
                    Buyer :
                  </label>
                  <div className="col-sm-8 ">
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
                          onChange={(val) => {
                            loadBrand(val.value);
                            loadSeason(val.value, "0");

                            setSelectedBrand({ label: "", value: "" });
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedZone({ label: "", value: "" });
                            setSelectedYear({ label: "", value: "" });
                            setModel("");
                            setColor("");
                            setQuantity(0);

                            setSelectedBuyer({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedBuyer.label,
                            value: selectedBuyer.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4 control-label required">
                    Brand:
                  </label>
                  <div className="col-sm-8 ">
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
                          onChange={(val) => {
                            loadSeason(selectedBuyer.value, val.value);

                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedZone({ label: "", value: "" });
                            setSelectedYear({ label: "", value: "" });
                            setModel("");
                            setColor("");
                            setQuantity(0);

                            setSelectedBrand({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedBrand.label,
                            value: selectedBrand.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4  control-label required">
                    Year:
                  </label>
                  <div className="col-sm-8 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={yearOption}
                          onChange={(val) => {
                            setSelectedYear({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedYear.label,
                            value: selectedYear.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4  control-label required">
                    Season:
                  </label>
                  <div className="col-sm-8 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={seasonOption}
                          onChange={(val) => {
                            loadIman(val.value);
                            setSelectedStyle({ label: "", value: "" });

                            setSelectedStyle({ label: "", value: "" });
                            setSelectedZone({ label: "", value: "" });
                            setSelectedYear({ label: "", value: "" });
                            setModel("");
                            setColor("");
                            setQuantity(0);

                            setSelectedSeason({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedSeason.label,
                            value: selectedSeason.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4  control-label required">
                    Style/ Iman:
                  </label>
                  <div className="col-sm-8 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={styleOption}
                          onChange={(val) => {
                            setSelectedZone({ label: "", value: "" });
                            setSelectedYear({ label: "", value: "" });
                            setModel("");
                            setColor("");
                            setQuantity(0);

                            setSelectedStyle({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Model:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      //   autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="model"
                      id="model"
                      value={model}
                      onChange={(e) => {
                        setModel(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      //   autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="color"
                      id="color"
                      value={color}
                      onChange={(e) => {
                        setColor(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Quantity:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      type="number"
                      style={inputStyle}
                      name="quantity"
                      id="quantity"
                      value={quantity || ""}
                      onChange={(e) => {
                        setQuantity(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Zone:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="nameoftoid"
                      defaultValue={{
                        value: selectedZone.value ? selectedZone.value : "",
                        label: selectedZone.label ? selectedZone.label : "",
                      }}
                      render={({ onChange, value, label, name, ref }) => (
                        <Autocomplete
                          // readOnly={isReadOnly}
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedZone.value ? selectedZone.value : "",
                            label: selectedZone.label ? selectedZone.label : "",
                          }}
                          options={zoneOption || []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, val) => {
                            if (val) {
                              setSelectedZone({
                                label: val.label,
                                value: val.value,
                              });
                            } else {
                              setSelectedZone({
                                label: "",
                                value: "",
                              });
                            }
                            // if (e) {
                            //     e.preventDefault();
                            //     var dddd =
                            //       e.target.value === 0
                            //         ? e.target.innerText
                            //         : e.target.value;

                            //     setSelectedZone({
                            //       label: dddd,
                            //       value: dddd,
                            //     });
                            //   }
                          }}
                          onInputChange={(e, value) => {
                            if (e) {
                              loadZone(value);
                              if (value !== "") {
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;
                                setSelectedZone({
                                  label: dddd,
                                  value: "0",
                                });
                              }
                            }
                          }}
                          style={{
                            // width: auto,
                            background: "white",
                            color: "black",
                            // fontWeight: 300,
                          }}
                          renderInput={(params) => (
                            <TextField
                              // type="number"
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-9 text-right">
                <button
                  disabled={isDisabled}
                  className="btn btn-info"
                  style={{ height: "38px", borderRadius: "5px" }}
                  onClick={(e) => {
                    setIsDisabled(true);
                    onSubmit(e);
                  }}
                >
                  SUBMIT
                </button>
                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  style={{ height: "38px", borderRadius: "5px" }}
                  onClick={resetForm}
                >
                  Reset
                  <i className="fa fa-repeat"> </i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default ProductionOrderSelectionCreate;
