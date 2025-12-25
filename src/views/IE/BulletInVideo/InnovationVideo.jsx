import React, { useState, useEffect, useContext, useRef } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { useHistory } from "react-router";
import { VideoBaseUrl } from "src/axios/VideoUrl";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import GlobalValue from "src/GlobalValue";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
require("./Bulletinvideo.css");

function InnovationVideo() {

  const history = useHistory();
  const globalValue = useContext(GlobalValue);

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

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
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });


  const [operationOption, setOperationOption] = useState([]);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [partsOption, setPartsOption] = useState([]);
  const [selectedPartsName, setSelectedPartsName] = useState({
    label: "",
    value: "",
  });
  const [processOption, setProcessOption] = useState([]);
  const [selectedProcessName, setSelectedProcessName] = useState({
    label: "",
    value: "",
  });
  const [remarks, setRemarks] = useState('');
  const [datas, SetDatas] = useState("");

  const { register, control, errors, reset, getValues, setValue } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("ProcessBulletIn/process_innovation_video_buyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeasonOptions = (buyerId) => {
    return instance
      .post(`ProcessBulletIn/process_innovation_video_season_by_buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyleOptions = (buyerId, seasonId) => {
    instance
      .post(`ProcessBulletIn/process_innovation_video_style_by_buyer_season/${encodeURIComponent(buyerId)}/${encodeURIComponent(seasonId)}`)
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

  const loadPartOptions = (buyer, season, style, operation) => {
    instance
      .post(
        `ProcessBulletIn/get_part_names/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(operation)}`
      ).then((res) => {
        setPartsOption(res.data.res);
      });
  };
  const loadProcessOptions = (buyer, season, style, operation, partsName) => {
    instance
      .post(
        `ProcessBulletIn/get_process_names/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(operation)}/${encodeURIComponent(partsName)}`
      ).then((res) => {
        setProcessOption(res.data.res);
      });
  };


  var videoList = [
    {
      title: "Video",
      field: "videoSrc",
      render: (row) =>
        <div className="row parent">
          <div className="player-wrapper container">
            <video
              width="100%"
              height="350"
              controls
              controlsList="nodownload"
            ><source src={row.videoSrc} type="video/mp4" />
            </video>
          </div>
        </div>
    }, {
      title: "Comment",
      field: "commentList",
      render: (row) =>
        <MaterialTable
          icons={tableIcons}
          title="Comments"
          // nodeRef={nodeRef}
          columns={commentColumn}
          data={row.commentList}
          options={{
            filtering: false,
            selection: false,
            search: true,
            toolbar: true,
            paging: false,
            headerStyle: {
              position: "sticky",
              top: "0",
              backgroundColor: "#3c8dbc",
              color: "#fff",
              height: "15px",
              fontSize: "12px",
              textAlign: "left",
              textTransform: "uppercase",
              paddingTop: "9px",
              paddingBottom: "9px",
            },
            cellStyle: {
              position: "sticky",
              color: "#000000",
              fontSize: "13px",
              height: "15px",
              paddingTop: "2px",
              paddingBottom: "2px",
              paddingLeft: "5px",
              textAlign: "firs",
            },
            rowStyle: {
              height: 15,
              padding: 0,
            },

            width: "100%",
            maxBodyHeight: "350px",
            overflowY: "inherit",
            overflowX: "inherit",
            actionsColumnIndex: -1,
            addRowPosition: "first",
          }}
        />
    }];

  var commentColumn = [
    {
      title: "Comments",
      field: "Comments",
    },
    {
      title: "Sample Type",
      field: "SampleType",
    },
    // {
    //   title: "Operation",
    //   field: "OperationName",
    // },
    {
      title: "Comment By",
      field: "CommentBy",
    },
    {
      title: "Comment On",
      field: "CommentOn",
      width: 160,
    },
  ];



  const FindInnovationData = () => {
    if (!(selectedBuyer.value && selectedStyle.value && selectedOperation.value &&
      selectedPartsName.value && selectedProcessName.value)) {
      toast.error("Enter all Required Fields !");
      return;
    }
    var buyerId = selectedBuyer.value ? selectedBuyer.value : "0";
    var seasonId = selectedSeason.value ? selectedSeason.value : "0";
    var styleId = selectedStyle.value ? selectedStyle.value : "0";
    var operaionId = selectedOperation.value ? selectedOperation.value : "0";
    var partName = selectedPartsName.value ? selectedPartsName.value : "0";
    var processId = selectedProcessName.label ? selectedProcessName.label : "0";

    instance
      .post(`ProcessBulletIn/get_innovation_by_Buyer_season_style_Video_view/${encodeURIComponent(
        buyerId)}/${encodeURIComponent(
          seasonId)}/${encodeURIComponent(
            styleId)}/${encodeURIComponent(
              operaionId)}/${encodeURIComponent(
                partName)}/${encodeURIComponent(
                  processId)}`
      )
      .then((res) => {
        SetDatas("");
        var result = JSON.parse(res.data.res);
        var arr = [];
        if (result) {
          result.map((val) => {
            arr.push({
              commentList: val.Comments,
              videoSrc: VideoBaseUrl + val.URL
            });
            instance.post(`ProcessBulletIn/DownloadInnovationVideoFromFtpServer/${encodeURIComponent(val.URL)}`);
          });
          SetDatas(arr);
        } else {
          toast.error("No data Found !");
        }
      });


  };

  const resetForm = () => {
    setSelectedBuyer({ label: '', value: 0, });
    setSeasonOption([]);
    setSelectedSeason({ label: '', value: 0, });
    setStyleOption([]);
    setSelectedStyle({ label: '', value: 0, });
    setSelectedOperation({ label: '', value: 0, });
    setOperationOption([]);
    setPartsOption([]);
    setSelectedPartsName({ label: '', value: 0, });
    setProcessOption([]);
    setSelectedProcessName({ label: '', value: 0, });
    SetDatas("");
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <>
      <ToastLoad />

      <div
        className="card-body"
        style={{ backgroundColor: "#b6e2b6" }}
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
                            loadSeasonOptions(val.value),
                            loadStyleOptions(val.value, '0'),
                            setSelectedSeason({ label: '', value: 0, }),
                            setSelectedStyle({ label: '', value: 0, }),
                            setStyleOption([]),
                            setSelectedOperation({ label: '', value: 0, }),
                            setOperationOption([]),
                            setPartsOption([]),
                            setSelectedPartsName({ label: '', value: 0, }),
                            setProcessOption([]),
                            setSelectedProcessName({ label: '', value: 0, }),
                            SetDatas("")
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
                        setPartsOption([]);
                        setSelectedPartsName({ label: '', value: 0, });
                        setProcessOption([]);
                        setSelectedProcessName({ label: '', value: 0, });
                        SetDatas("");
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
                            loadOperationOptions(selectedBuyer.value, selectedSeason.value, val.value),
                            setSelectedOperation({ label: '', value: 0, }),
                            setPartsOption([]),
                            setSelectedPartsName({ label: '', value: 0, }),
                            setProcessOption([]),
                            setSelectedProcessName({ label: '', value: 0, }),
                            SetDatas("")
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
                    name="operation"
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
                        onChange={(val) => {
                          onChange(val.label);
                          setSelectedOperation({
                            label: val.label,
                            value: val.value,
                          });
                          loadPartOptions(selectedBuyer.value, selectedSeason.value, selectedStyle.value, val.value);
                          setSelectedPartsName({ label: '', value: 0, });
                          setProcessOption([]);
                          setSelectedProcessName({ label: '', value: 0, });
                          SetDatas("");
                        }}
                        value={{
                          label: selectedOperation.label,
                          value: selectedOperation.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="operation" />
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
                    name="partName"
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
                        options={partsOption ? partsOption : []}
                        onChange={(val) => {
                          onChange(val.label);
                          setSelectedPartsName({
                            label: val.label,
                            value: val.value,
                          });
                          loadProcessOptions(selectedBuyer.value, selectedSeason.value, selectedStyle.value, selectedOperation.value, val.value);
                          setSelectedProcessName({ label: '', value: 0, });
                          SetDatas("");
                        }}
                        value={{
                          label: selectedPartsName.label,
                          value: selectedPartsName.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="partName" />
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
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="Process"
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
                        options={processOption ? processOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedProcessName({
                              label: val.label,
                              value: val.value,
                            }),
                            SetDatas("")
                          )
                        }
                        value={{
                          label: selectedProcessName.label,
                          value: selectedProcessName.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="Process" />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <ul className="list-inline m-0 pull-right">
              <li className="list-inline-item">
                <button
                  onClick={FindInnovationData}
                  className="btn btn-primary"
                  id="Find"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Find"
                >
                  <i className="fa fa-search"></i> Find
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
      <br />
      <div className="col-lg-12">
        {datas.length > 0 &&
          <MaterialTable
            icons={tableIcons}
            title="Comments"
            columns={videoList}
            data={datas}
            options={{
              filtering: false,
              selection: false,
              toolbar: false,
              paging: false,
              headerStyle: {
                display: 'none',
              },
              cellStyle: {
                padding: "1px",
                textAlign: "left",
                verticalAlign: "top",
              },
              rowStyle: {
                height: 15,
                padding: 0,
              },

              width: "600px",
              maxBodyHeight: "600px",
              overflowY: "inherit",
              overflowX: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first"
            }}
          />}
      </div>
    </>
  );
}
export default InnovationVideo;
