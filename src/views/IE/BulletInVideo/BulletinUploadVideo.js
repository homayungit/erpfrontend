import React, { useState, useEffect, useContext, useRef } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import GlobalValue from "src/GlobalValue";
require("./Bulletinvideo.css");

function BulletinUploadVideo() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);

  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState(null);

  const [seasonOption, setSeasonOption] = useState();
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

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

  const [styleOperationOption, setStyleOperaOption] = useState(null);
  const [selectedStyleOpera, setSelectedStyleOpera] = useState({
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
    preViousFileName: "",
    videoFile: null,
  };
  const [datas, SetDatas] = useState(initValue);

  const uploadVideo = (e) => {
    if (
      selectedBuyer.value &&
      selectedStyle.value &&
      selectedPart.value &&
      selectedOperation.value
    ) {
      if (e.target.files && e.target.files[0]) {
        let videoFile = e.target.files[0];
        if (videoFile.size > 209715200) {
          toast.error("Please upload a file smaller than 200 MB");
          return false;
        }
        const reader = new FileReader();
        reader.onload = (x) => {
          SetDatas({
            ...datas,
            videoFile,
            videoSrc: x.target.result,
          });
        };
        reader.readAsDataURL(videoFile);
      }
    } else {
      toast.error("Please Select All Required Fields...!!!");
    }
  };

  const resetForm = () => {
    document.getElementById("video_file").value = "";
    setSelectedBuyer({ label: "", value: "" });

    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedSeason({ label: "", value: "" });
    setSeasonOption(null);
    setSelectedStyleOpera({ label: "", value: "" });
    setStyleOperaOption(null);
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
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeasonOptions = (buyerId) => {
    return instance
      .post(`Common/get_season_by_buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const { register, control, errors, reset, getValues, setValue } = useForm({
    mode: "onTouched",
  });

  const handleChangeBuyer = (value, season) => {
    // console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);

    setSelectedPart({ label: "", value: "" });
    setPartOption(null);

    setSelectedOperation({ label: "", value: "" });
    setOperationOption(null);

    var id = value;
    instance
      .post(`PaperLayout/GetIeDropDownStyle/${encodeURIComponent(id)}/${encodeURIComponent(season)}`)
      .then((res) => setStyleValue(res.data.res));
    //console.log(styleValue);
  };

  const handleChangeStyle = (buyer, season, style, operation) => {
    setSelectedPart({ label: "", value: "" });
    setPartOption(null);

    setSelectedOperation({ label: "", value: "" });
    setOperationOption(null);

    instance
      .post(`ProcessBulletIn/GetStylePartsName/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(operation)}`)
      .then((res) => {
        setPartOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const loadstyleOperation = (buyer, season, style) => {
    setSelectedStyleOpera({ label: "", value: "" });
    setStyleOperaOption([]);
    instance
      .post(
        `ProcessBulletIn/get_style_operation/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
      )
      .then((res) => {
        setStyleOperaOption(res.data.res);
      });
  };


  const handleChangePartname = (buyer, season, style, operation, value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationOption(null);
    var partname = value;
    instance
      .post(
        // `ProcessBulletIn/GetStylePartOperation/${selectedBuyer.value}/${selectedStyle.value}/${partname}`
        `ProcessBulletIn/get_bulletin_process_part/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(operation)}/${encodeURIComponent(partname)}`
      )
      .then((res) => {
        setOperationOption(res.data.res);
      });
  };

  const handleChangePartnameOperaion = (value) => {
    debugger;

    var operationid = value;
    instance
      .post(
        `ProcessBulletIn/GetStylePartOperationVideo/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedStyle.label)}/${encodeURIComponent(selectedPart.label)}/${encodeURIComponent(operationid)}`
        // `ProcessBulletIn/GetStylePartOperationVideo/${selectedBuyer.value}/${selectedStyle.value}/${selectedPart.label}/${operationid}`
      )
      .then((res) => {
        var arr = JSON.parse(res.data.res);

        if (res.data.res) {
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
            // videoSrc: VideoBaseUrl+arr[0].URL,
            preViousFileName: arr[0].preViousFileName,
          });
          console.log(arr[0]);

          // SetDatas(...datas, frontImageSrc: ImageBaseURL + res.data.res[0].frontImageSrc,)
          setshow(true);
          // instance
          //   .post(`ProcessBulletIn/DownloadFromFtpServer/${arr[0].URL}`)
          //   .then((res) => {
          //     // SetDatas({
          //     //   ...datas,
          //     //   videoSrc: res.data,
          //     // });
          //     console.log(res.data);
          //   });
        }
      });
  };

  const handleSubmit = () => {
    if (
      selectedBuyer.value &&
      selectedStyle.value &&
      selectedPart.label &&
      selectedOperation.value &&
      datas.videoFile
    ) {
      const formData = new FormData();
      var userid = globalValue.userid;
      var adloginid = globalValue.adloginid;
      formData.append("id", datas.Id ? datas.Id : 0);

      formData.append("buyerId", selectedBuyer.value);
      formData.append("buyerName", selectedBuyer.label);
      formData.append("seasonId", selectedSeason.value);
      formData.append("seasonName", selectedSeason.label);

      formData.append("styleId", selectedStyle.value);
      formData.append("styleName", selectedStyle.label);
      formData.append("styleOperationId", selectedStyleOpera.value);
      formData.append("styleOperationName", selectedStyleOpera.label);

      formData.append("partName", selectedPart.label);

      formData.append("operationId", selectedOperation.value);
      formData.append("operationName", selectedOperation.label);

      // formData.append("videoName", datas.videoName);
      // formData.append("videoSrc", datas.videoSrc);
      formData.append("videoFile", datas.videoFile);
      formData.append(
        "preViousFileName",
        datas.preViousFileName ? datas.preViousFileName : ""
      );

      formData.append("userid", userid);
      formData.append("adloginid", adloginid);

      instance
        .post("ProcessBulletIn/CreateUpdateVideoFtpServer", formData)
        .then((res) => {
          debugger;
          var Id = res.data.res;
          if (Id) {
            toast.success("Uploaded Successfully...!!!");
          }
          SetDatas({
            ...datas,
            Id: 0,
          });
          document.getElementById("video_file").value = "";
          setSelectedOperation({ label: "", value: "" });
        })
        .catch((err) => {
          //setmenus({});
        });
    } else {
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
                                loadSeasonOptions(val.value),
                                setSelectedSeason({ label: '', value: 0, }),
                                setSeasonOption([]),
                                //  handleChangeBuyer(val.value),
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
                  <div className="col-lg-5 text-right">
                    <label className="control-label required">Season:</label>
                  </div>
                  <div className="col-lg-7">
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
                    <label className="col-md-5 control-label required">
                      Operation:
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
                    <label className="col-md-5 control-label required">
                      Part Name:
                    </label>
                    <div className="col-md-7">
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
                                // handleChangePartname(val.label),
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
                    <label className="col-md-5 control-label required">
                      Process :
                    </label>
                    <div className="col-md-7">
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
              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Upload Video:
                    </label>
                    <div className="col-md-8 ">
                      <div className="upload-btn-wrapper">
                        <button className="btn-video">Upload Video</button>
                        <input
                          type="file"
                          name="video_file"
                          onChange={uploadVideo}
                          id="video_file"
                          accept="video/*"
                          disabled={
                            !selectedBuyer.value ||
                            !selectedStyle.value ||
                            !selectedPart.value ||
                            !selectedOperation.value
                          }
                        />
                      </div>
                      {/* <button className="btn">Upload a file</button>
                      <input
                        id="video_file"
                        name="video_file"
                        type="file"
                        accept=" video/*"
                      /> */}
                    </div>
                  </div>
                </div>
              </div>


              <div className="col-lg-3 pt-2">
                <ul className="list-inline m-0 pull-right">
                  <li className="list-inline-item">
                    <button
                      disabled={
                        !selectedBuyer.value ||
                        !selectedStyle.value ||
                        !selectedPart.value ||
                        !selectedOperation.value ||
                        !datas.videoSrc
                      }
                      onClick={handleSubmit}
                      className="btn btn-primary"
                      id="submit"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Save"
                    >
                      <i className="fa fa-floppy-o"></i> Submit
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
          {/* {datas && datas.videoSrc ? ( */}
          {/* <div className="row parent">
              <div className="player-wrapper container">
              <iframe 
               width="540" height="350"
              
              src={datas.videoSrc}></iframe>
              </div>
            </div> */}
          {/* ) : null} */}
          {/* <hr /> */}
        </div>
      </div>
    </>
  );
}

export default BulletinUploadVideo;
