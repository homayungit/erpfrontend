import React, { useState, useEffect, useContext, useRef } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import { VideoBaseUrl } from "src/axios/VideoUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
require("./Bulletinvideo.css");

function ProcessVideo() {
  const history = useHistory();
  const theme = useTheme();
  const globalValue = useContext(GlobalValue);

  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState(null);

  const [styleValue, setStyleValue] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [seasonOption, setSeasonOption] = useState();
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOperationOption, setStyleOperaOption] = useState(null);
  const [selectedStyleOpera, setSelectedStyleOpera] = useState({
    label: "",
    value: "",
  });

  const [partOption, setPartOption] = useState(null);
  const [selectedPart, setSelectedPart] = useState({
    label: "",
    value: "",
  });

  const [operationOption, setOperationOption] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  const [show, setshow] = useState(false);
  const initValue = {
    Id: 0,
    buyerId: 0,
    buyerName: "",
    styleId: 0,
    styleName: "",
    partName: "",
    operationId: 0,
    operationName: "",
    videoName: "",
    videoSrc: "",
    videoFile: null,
  };
  const [datas, SetDatas] = useState(initValue);
  const [value, setValue] = useState(0);
  const resetForm = () => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedSeason({ label: "", value: "" });
    setSeasonOption(null);
    setSelectedPart({ label: "", value: "" });
    setPartOption(null);
    setSelectedStyleOpera({ label: "", value: "" });
    setStyleOperaOption(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationOption(null);
    SetDatas(initValue);
  };
  const backToList = () => {
    history.goBack();
    reset();
  };
  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyerStyleVideo")
      .then((res) => setBuyerOption(res.data.res));
  };
  const { register, control, errors, reset, getValues } = useForm({
    mode: "onTouched",
  });

  const loadstyleOperation = (buyer, season, style) => {
    debugger
    setSelectedStyleOpera({ label: "", value: "" });
    setStyleOperaOption([]);
    instance
      .post(
        `ProcessBulletIn/get_operation_by_Buyer_season_style_Video/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
      )
      .then((res) => {
        setStyleOperaOption(res.data.res);
      });
  };


  const loadSeasonOptions = (buyerId) => {
    return instance
      .post(`Common/get_season_by_buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeBuyer = (buyer, season) => {
    // console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);

    setSelectedPart({ label: "", value: "" });
    setPartOption(null);

    setSelectedOperation({ label: "", value: "" });
    setOperationOption(null);

    instance
      .post(`ProcessBulletIn/get_Style_by_Buyer_season_Video/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}`)

      .then((res) => {
        SetDatas(initValue);
        setStyleValue(res.data.res);
      });
    //console.log(styleValue);
  };


  const handleChangeStyle = (buyer, season, style, operation) => {
    debugger
    setSelectedPart({ label: "", value: "" });
    setPartOption(null);

    setSelectedOperation({ label: "", value: "" });
    setOperationOption(null);

    instance
      .post(
        `ProcessBulletIn/get_parts_by_Buyer_season_style_Video/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(operation)}`
      )
      .then((res) => {
        setPartOption(res.data.res);
        SetDatas(initValue);
      });
  };

  const handleChangePartname = (buyer, season, style, operation, parts) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationOption(null);

    instance
      .post(
        `ProcessBulletIn/get_process_by_Buyer_season_style_Video/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(operation)}/${encodeURIComponent(parts)}`

      )
      .then((res) => {
        setOperationOption(res.data.res);
        SetDatas(initValue);
      });
  };
  const handleChangePartnameOperaion = (value) => {

    var operationid = value;
    instance
      .post(`ProcessBulletIn/get_process_by_Buyer_season_style_Video_view/${encodeURIComponent(
        selectedBuyer.value)}/${encodeURIComponent(
          selectedSeason.value)}/${encodeURIComponent(
            selectedStyle.value)}/${encodeURIComponent(
              selectedStyleOpera.value)}/${encodeURIComponent(
                selectedPart.label)}/${encodeURIComponent(
                  operationid)}`
      )
      .then((res) => {
        SetDatas(initValue);
        var arr = JSON.parse(res.data.res);

        if (res.data.res) {
          console.log(arr[0]);
          setshow(true);
          instance
            .post(`ProcessBulletIn/DownloadFromFtpServer/${encodeURIComponent(arr[0].URL)}`)
            .then((res) => {
              SetDatas({
                Id: arr[0].Id,
                buyerId: arr[0].BuyerId,
                buyerName: arr[0].BuyerName,
                styleId: arr[0].StyleId,
                styleName: arr[0].StyleName,
                partName: arr[0].PartName,
                operationId: arr[0].OperationId,
                operationName: arr[0].OperationName,
                videoName: arr[0].URL,
                videoSrc: VideoBaseUrl + arr[0].URL,
              });
            });
        }
      });

  };

  return (
    <>
      <div
        className="card-body"
        style={{ backgroundColor: "#b6e2b6" }}
      >
        <div className="row ">
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label required">
                  Buyer :
                </label>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="buyerId"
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
                        options={buyerOption ? buyerOption : ""}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            loadSeasonOptions(val.value),

                            setSelectedBuyer({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedBuyer.label,
                          value: selectedBuyer.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="buyerId" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label required">Season:</label>
              </div>
              <div className="col-lg-8">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      options={seasonOption}
                      onChange={(e) => {
                        onChange(e.label);
                        handleChangeBuyer(selectedBuyer.value, e.value);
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
                  name="season"
                  control={control}
                />
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label required">
                  Style:
                </label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="styleId"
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
                        options={styleValue ? styleValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            loadstyleOperation(selectedBuyer.value, selectedSeason.value, val.value),
                            setSelectedStyle({
                              label: val.label,
                              value: val.value,
                            })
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

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="styleId" />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label required">
                  Operation:
                </label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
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
                        options={styleOperationOption ? styleOperationOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            handleChangeStyle(selectedBuyer.value, selectedSeason.value, selectedStyle.value, val.value),
                            setSelectedStyleOpera({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedStyleOpera.label,
                          value: selectedStyleOpera.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="styleId" />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label required">
                  Part Name:
                </label>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="styleId"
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
                        options={partOption ? partOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            handleChangePartname(selectedBuyer.value, selectedSeason.value, selectedStyle.value, selectedStyleOpera.value, val.label),
                            setSelectedPart({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedPart.label,
                          value: selectedPart.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="partId" />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label required">
                  Process:
                </label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="styleId"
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
                        options={operationOption ? operationOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            handleChangePartnameOperaion(val.value),
                            setSelectedOperation({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedOperation.label,
                          value: selectedOperation.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="operaionId" />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <ul className="list-inline m-0 pull-right">
              {/* <li className="list-inline-item">
                    <button
                      className="btn btn-primary"
                      id="submit"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Save"
                    >
                      <i className="fa fa-floppy-o"></i> View
                    </button>
                  </li> */}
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
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <hr />
      {datas && datas.videoSrc ? (
        <div className="row parent">
          <div className="player-wrapper container">
            <video
              width="500"
              height="300"
              controls
              controlsList="nodownload"
            >
              <source src={datas.videoSrc} type="video/mp4" />
            </video>
          </div>
        </div>
      ) : null}
      <hr />
    </>
  );
}
export default ProcessVideo;
