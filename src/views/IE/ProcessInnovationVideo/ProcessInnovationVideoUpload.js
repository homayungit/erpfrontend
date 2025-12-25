import React, { useState, useEffect, useContext, useRef } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import GlobalValue from "src/GlobalValue";
require("./ProcessInnovationVideo.css");

function ProcessInnovationVideoUpload() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);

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

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  const [buyerOption, setBuyerOption] = useState(null);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });

  const [seasonOption, setSeasonOption] = useState();
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });


  const [operationOption, setOperationOption] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [partsName, setPartsName] = useState('');
  const [processName, setProcessName] = useState('');
  const [remarks, setRemarks] = useState('');
  const [datas, SetDatas] = useState(initValue);

const [uploadProgress, SetUploadProgress] = useState(null);
  const { register, control, errors, reset, getValues, setValue } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/get_style_management_buyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeasonOptions = (buyerId) => {
    return instance
      .post(`Common/get_style_management_season_by_buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyleOptions = (buyerId, seasonId) => {
    instance
      .post(`Common/get_style_management_style_by_buyer_season/${encodeURIComponent(buyerId)}/${encodeURIComponent(seasonId)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const loadOperationOptions = (buyer, season, style) => {
    instance
      .post(
        `ProcessBulletIn/get_style_operation/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
      )
      .then((res) => {
        setOperationOption(res.data.res);
      });
  };


const uploadVideo = (e) => {
  if (
    selectedBuyer.value &&
    selectedStyle.value &&
    selectedOperation.value &&
    partsName !== "" &&
    processName !== ""
  ) {
    if (e.target.files && e.target.files[0]) {
      let videoFile = e.target.files[0];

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


const handleSubmit = async () => {
  if (
    selectedBuyer.value &&
    selectedStyle.value &&
    selectedOperation.value &&
    partsName !== "" &&
    processName !== "" &&
    datas.videoFile
  ) {
    const file = datas.videoFile;
    const maxSize = 10 * 1024 * 1024; // 200MB

    if (file.size > maxSize) {
      await uploadInChunks(file);
      return;
    }

    const formData = new FormData();
    formData.append("id", datas.Id ?? 0);
    formData.append("buyerId", selectedBuyer.value);
    formData.append("buyerName", selectedBuyer.label);
    formData.append("seasonId", selectedSeason.value);
    formData.append("seasonName", selectedSeason.label);
    formData.append("styleId", selectedStyle.value);
    formData.append("styleName", selectedStyle.label);
    formData.append("operationId", selectedOperation.value);
    formData.append("operationName", selectedOperation.label);
    formData.append("partName", partsName);
    formData.append("processName", processName);
    formData.append("remarks", remarks);
    formData.append("videoFile", file);
    formData.append("preViousFileName", datas.preViousFileName ?? "");
    formData.append("userid", globalValue.userid);
    formData.append("adloginid", globalValue.adloginid);

    SetUploadProgress(0);

    instance
      .post("ProcessBulletIn/CreateUpdateProcessInnovationVideoFtpServer", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (e) => {
          const percent = Math.round((e.loaded * 100) / e.total);
          SetUploadProgress(percent);
        },
      })
      .then((res) => {
        if (parseInt(res.data.res) > 0) {
          toast.success("Uploaded Successfully...!!!");
          resetForm();
        } else {
          toast.error("Failed to Upload...!!!");
        }
        SetUploadProgress(null);
      })
      .catch(() => {
        toast.error("Failed to Upload...!!!");
        SetUploadProgress(null);
      });
  } else {
    toast.error("Please Select All The Required Fields...!!!");
  }
};
const uploadInChunks = async (file) => {
  const CHUNK_SIZE = 10 * 1024 * 1024; // 10MB
  const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
  const fileName = file.name;

  for (let i = 0; i < totalChunks; i++) {
    const chunk = file.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
    const formData = new FormData();
    formData.append("chunk", chunk);
    formData.append("chunkIndex", i);
    formData.append("totalChunks", totalChunks);
    formData.append("fileName", fileName);

    await instance.post("ProcessBulletIn/UploadChunk", formData, {
      onUploadProgress: (e) => {
        const percent = Math.round(((i + e.loaded / e.total) / totalChunks) * 100);
        SetUploadProgress(percent);
      },
    });
  }

      const formDataFinal = new FormData();
    formDataFinal.append("id", datas.Id ?? 0);
    formDataFinal.append("buyerId", selectedBuyer.value);
    formDataFinal.append("buyerName", selectedBuyer.label);
    formDataFinal.append("seasonId", selectedSeason.value);
    formDataFinal.append("seasonName", selectedSeason.label);
    formDataFinal.append("styleId", selectedStyle.value);
    formDataFinal.append("styleName", selectedStyle.label);
    formDataFinal.append("operationId", selectedOperation.value);
    formDataFinal.append("operationName", selectedOperation.label);
    formDataFinal.append("partName", partsName);
    formDataFinal.append("processName", processName);
    formDataFinal.append("remarks", remarks);
    formDataFinal.append("fileName", fileName);
    formDataFinal.append("preViousFileName", datas.preViousFileName ?? "");
    formDataFinal.append("userid", globalValue.userid);
    formDataFinal.append("adloginid", globalValue.adloginid);

  await instance.post("ProcessBulletIn/FinalizeUpload", formDataFinal)
    .then((res) => {
        if (parseInt(res.data.res) > 0) {
          toast.success("Uploaded Successfully...!!!");
          resetForm();
        } else {
          toast.error("Failed to Upload...!!!");
        }
        SetUploadProgress(null);
      })
      .catch(() => {
        toast.error("Failed to Upload...!!!");
        SetUploadProgress(null);
      });

  SetUploadProgress(null);
};
  const resetForm = () => {
    document.getElementById("video_file").value = "";
    setSelectedBuyer({ label: '', value: 0, });
    setSeasonOption([]);
    setSelectedSeason({ label: '', value: 0, });
    setStyleOption([]);
    setSelectedStyle({ label: '', value: 0, });
    setSelectedOperation({ label: '', value: 0, });
    setOperationOption([]);
    setPartsName('');
    setProcessName('');
    setRemarks('')
    SetDatas(initValue);
  };

  const backToList = () => {
    history.goBack();
    reset();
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
                    <label className="col-md-4  control-label required">
                      Buyer :
                    </label>
                    <div className="col-md-8 ">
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
                                setSelectedBuyer({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedSeason({ label: '', value: 0, }),
                                setSelectedStyle({ label: '', value: 0, }),
                                setStyleOption([]),
                                setSelectedOperation({ label: '', value: 0, }),
                                setOperationOption([]),
                                loadSeasonOptions(val.value),
                                loadStyleOptions(val.value, '0'),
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
                    <label className="control-label">Season:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={seasonOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            loadStyleOptions(selectedBuyer.value, e.value);
                            setSelectedStyle({ label: '', value: 0, });
                            setOperationOption([]);
                            setSelectedOperation({ label: '', value: 0, });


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
                                setSelectedOperation({ label: '', value: 0, }),
                                loadOperationOptions(selectedBuyer.value, selectedSeason.value, val.value),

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
                            options={operationOption ? operationOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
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
                      <input
                        type="text"
                        style={inputStyle}
                        name="partname"
                        ref={register}
                        value={partsName}
                        onChange={(evt) => {
                          setPartsName(evt.target.value);
                        }}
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
                      Process :
                    </label>
                    <div className="col-md-8">
                      <input
                        type="text"
                        style={inputStyle}
                        name="Process"
                        ref={register}
                        value={processName}
                        onChange={(evt) => {
                          setProcessName(evt.target.value);
                        }}
                      />
                      <span style={{ color: "hotpink" }}>
                        <ErrorMessage errors={errors} name="operaionId" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-md-2 text-right">
                    <label className="control-label">Remarks:</label>
                  </div>
                  <div className="col-md-10">
                    <textarea
                      rows="4"
                      type="text"
                      style={inputStyle}
                      name="remarks"
                      value={remarks}
                      onChange={(e) => { setRemarks(e.target.value) }}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Upload Video:
                    </label>
                    <div className="col-md-8">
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
                            !selectedOperation.value ||
                            !partsName != "" ||
                            !processName != ""

                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {uploadProgress !== null && (
                <div style={{ marginTop: 10 }}>
                  <div style={{ width: "100%", backgroundColor: "#eee", height: "10px" }}>
                    <div
                      style={{
                        width: `${uploadProgress}%`,
                        backgroundColor: "#4caf50",
                        height: "100%",
                      }}
                    ></div>
                  </div>
                  <p>{uploadProgress}%</p>
                </div>
              )}

              <div className="col-lg-9 pt-2">
                <ul className="list-inline m-0 pull-right">
                  <li className="list-inline-item">
                    <button
                      disabled={
                        !selectedBuyer.value ||
                        !selectedStyle.value ||
                        !selectedOperation.value ||
                        !partsName != "" ||
                        !processName != "" ||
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

export default ProcessInnovationVideoUpload;
