import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import { Hidden } from "@material-ui/core";
// require("./styles2.css");
import ReportBaseURL from "src/axios/ReportUrl";
import $ from "jquery";
import TextareaAutosize from "@material-ui/core/TextareaAutosize";

function SizewiseOrderTrackingSummary() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver({ stripUnknown: true, abortEarly: false }),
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

  const [masterId, setMasterId] = useState(null);

  const globalValue = useContext(GlobalValue);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [isShow, setIsShow] = useState(false);

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const handleChangeStyle = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}`
      )
      .then((res) => setOperationValue(res.data.res));
  };

  const [operationValue, setOperationValue] = useState(null);

  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  const handleChangeOperation = (operation) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);

    return instance
      .post(
        `Common/get_color_by_buyer_season_style/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}`
      )
      .then((res) => {
        // setPOOption(res.data.res);
        setColorOption(res.data.res);
      });
  };

  //   const [poOption, setPOOption] = useState();
  //   const [selectedPO, setSelectedPO] = useState({ label: "", value: "" });

  //   const handleChangePo = (val) => {
  //     var buyer = selectedBuyer.value;
  //     var season = selectedSeason.value;
  //     var style = selectedStyle.label;
  //     var operation = selectedOperation.label;

  //     setSelectedColor({ label: "", value: "" });
  //     setColorOption(null);
  //     return instance
  //       .post(
  //         `ppc_linewise_output/get_order_po_color/${buyer}/${season}/${style}/${operation}/${val}`
  //       )
  //       .then((res) => {
  //         setColorOption(res.data.res);
  //       });
  //   };

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  //   const [date, setDate] = useState(null);

  const loadBuyerOptions = () => {
    return instance
      .post(`Planning_unit/get_buyer_by_incharge/${
        encodeURIComponent(globalValue.userid)}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  useEffect(() => {
    loadBuyerOptions();
    // getLine();
  }, []);

  debugger;
  const handleChangeBuyer = (value) => {
    setSelectedStyle([]);
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (season) => {
    var buyer = selectedBuyer.value;
    var season = season;

    return instance
      .post(`Common/getStyleBuyerSeason/${
      encodeURIComponent(buyer)}/${
        encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleViews = () => {
    debugger;
    // const fromdate = fromdates;
    // const todate = todates;
    const buyerId = selectedBuyer.value ? selectedBuyer.value : "";
    const seasonId = selectedSeason.value ? selectedSeason.value : "";
    const styleId = selectedStyle.value ? selectedStyle.value : "";
    const operation = selectedOperation.label;
    const color = selectedColor.label;
    // const floor = selectedFloorId.label;
    if (buyerId && seasonId && styleId && operation && color) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "PPC/SizewiseOrderTrackingSummary/SizewiseOrderTrackingSummary.aspx?";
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
        "&operation=" +
        operation +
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

  const resetForm = (e) => {
    setBuyerOption(null);
    setSelectedBuyer({ label: "", value: "" });

    setSeason(null);
    setSelectedSeason({ label: "", value: "" });

    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });

    setOperationValue(null);
    setSelectedOperation({ label: "", value: "" });

    // setPOOption([]);
    // setSelectedPO({ label: "", value: "" });

    setColorOption(null);
    setSelectedColor({ label: "", value: "" });

    loadBuyerOptions();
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            setSeason(null);
                            setSelectedSeason({ label: "", value: "" });

                            setStyleOption(null);
                            setSelectedStyle({ label: "", value: "" });

                            setOperationValue(null);
                            setSelectedOperation({ label: "", value: "" });

                            // setPOOption([]);
                            // setSelectedPO({ label: "", value: "" });

                            setColorOption(null);
                            setSelectedColor({ label: "", value: "" });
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
                    <label className="col-md-4  control-label required">
                      Season :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeSeason(e.value);

                              setStyleOption(null);
                              setSelectedStyle({ label: "", value: "" });

                              setOperationValue(null);
                              setSelectedOperation({ label: "", value: "" });

                              //   setPOOption([]);
                              //   setSelectedPO({ label: "", value: "" });

                              setColorOption(null);
                              setSelectedColor({ label: "", value: "" });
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
                      Style :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="style"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });

                              handleChangeStyle(e.value);

                              setOperationValue(null);
                              setSelectedOperation({ label: "", value: "" });

                              //   setPOOption([]);
                              //   setSelectedPO({ label: "", value: "" });

                              setColorOption(null);
                              setSelectedColor({ label: "", value: "" });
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="operation"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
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
                          options={operationValue ? operationValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              handleChangeOperation(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),

                              //   setPOOption([]),
                              //   setSelectedPO({ label: "", value: "" }),

                              setColorOption(null),
                              setSelectedColor({ label: "", value: "" })
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              {/* <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="pono"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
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
                              (val.label, val.value),
                              // handleChangeOperation(val.value),
                              handleChangePo(val.label),

                              setSelectedPO({
                                label: val.label,
                                value: val.value,
                              }),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              setData([])
                            )
                          }
                          value={{
                            label: selectedPO.label,
                            value: selectedPO.value,
                          }}
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div> */}

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="color"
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
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.label,
                              })
                              //   handleChangeColor(val.label),
                            )
                          }
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.value : "",
                          }}
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-5">
                <div className="row">
                  <div className="col-lg-7">
                    <button
                      className="btn btn-primary"
                      //disabled={data.length > 0}
                      onClick={handleViews}
                    >
                      <i className="fa fa-search"> </i> Find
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
      </div>
    </>
  );
}
export default SizewiseOrderTrackingSummary;
