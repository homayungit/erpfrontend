import React, { useState, useEffect, useContext, useRef } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import { VideoBaseUrl } from "src/axios/VideoUrl";
require("./Bulletinvideo.css");

function BulletinUploadVideoView() {
  const history = useHistory();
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
  const resetForm = () => {
    setSelectedBuyer({ label: "", value: "" });

    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);

    setSelectedPart({ label: "", value: "" });
    setPartOption(null);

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
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyerStyleVideo")
      .then((res) => setBuyerOption(res.data.res));
  };
  const { register, control, errors, reset, getValues, setValue } = useForm({
    mode: "onTouched",
  });

  const handleChangeBuyer = (value) => {
    // console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);

    setSelectedPart({ label: "", value: "" });
    setPartOption(null);

    setSelectedOperation({ label: "", value: "" });
    setOperationOption(null);

    var id = value;
    instance
      .post(`Common/GetDropDownStylebyBuyerIdStyleVideo/${id}`)
      .then((res) => {
        SetDatas(initValue);
        setStyleValue(res.data.res);
      });
    //console.log(styleValue);
  };
  const handleChangeStyle = (value) => {
    setSelectedPart({ label: "", value: "" });
    setPartOption(null);

    setSelectedOperation({ label: "", value: "" });
    setOperationOption(null);
    var styleid = value;
    instance
      .post(
        `ProcessBulletIn/GetStylePartStyleVideo/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => {
        setPartOption(res.data.res);
        SetDatas(initValue);
      });
  };

  const handleChangePartname = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationOption(null);
    var partname = value;
    instance
      .post(
        `ProcessBulletIn/GetStylePartOperationVideoView/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedStyle.label)}/${encodeURIComponent(partname)}`
        // `ProcessBulletIn/GetStylePartOperationVideoView/${selectedBuyer.value}/${selectedStyle.value}/${partname}`
      )
      .then((res) => {
        setOperationOption(res.data.res);
        SetDatas(initValue);
      });
  };
  const handleChangePartnameOperaion = (value) => {
    debugger;

    var operationid = value;
    instance
      .post(
        `ProcessBulletIn/GetStylePartOperationVideo/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedStyle.label)}/${encodeURIComponent(selectedPart.label)}/${encodeURIComponent(operationid)}`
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
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="row ">
              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5  control-label required">
                      Buyer :
                    </label>
                    <div className="col-md-7 ">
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
                                handleChangeBuyer(val.value),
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
              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label required">
                      Style:
                    </label>
                    <div className="col-md-7 ">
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
                                handleChangeStyle(val.label),
                                // handleChangeStyle(val.value),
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
                                handleChangePartname(val.label),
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
                    <label className="col-md-3 control-label required">
                      Operation:
                    </label>
                    <div className="col-md-9 ">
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
              <div className="col-lg-12 pt-2">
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
        </div>
      </div>
    </>
  );
}

export default BulletinUploadVideoView;
