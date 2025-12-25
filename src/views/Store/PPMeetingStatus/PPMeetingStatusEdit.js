import React, { useState, useEffect, useContext } from "react";
import DataTable from "react-data-table-component";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import {  RoundValueFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";

function PPMeetingStatusEdit() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px", // override the row height
      },
    },
    headCells: {
      style: {
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "13px",
        //paddingLeft: '0 8px',
      },
    },
  };

  const { Id } = useParams();
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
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

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [lineOption, setLineOption] = useState([]);
  const [selectedLine, setSelectedLine] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState(null);

  const [status, setStatus] = useState([]);
  const [masterId, setMasterId] = useState();

  const [selectedStatus, setSelectedStatus] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    GetByID();
    loadBuyerOptions();
  }, [Id]);

  const GetByID = async () => {
    if (Id > 0) {
      instance
        .post(`Grn/get_pp_meeting_status_master_by_id/${
          encodeURIComponent(Id)}`)
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);
          setMasterId(result[0].Id);
          setFromDate(result[0].PPMeetingDate);
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
          setSelectedSeason({
            label: result[0].SeasonName,
            value: result[0].SeasonId,
          });
          setSelectedStyle({
            label: result[0].StyleName,
            value: result[0].StyleId,
          });
          setSelectedLine({
            label: result[0].LineName,
            value: result[0].LineName,
          });
          setSelectedStatus({
            label: result[0].Status,
            value: result[0].Status,
          });
          handleChangeBuyer(result[0].BuyerId);
          handleChangeSeason(result[0].BuyerId, result[0].SeasonId);
          handleChangeStyle(
            result[0].BuyerId,
            result[0].SeasonId,
            result[0].StyleId
          );
          setStatus([
            {
              label: "Done",
              value: "Done",
            },
            {
              label: "Not Done",
              value: "Not Done",
            },
          ]);
        });
    } else {
      backToList();
    }
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    // setSelectedSeason({ label: "", value: 0 });
    // setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (buyer, season) => {
    // debugger;
    // setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (buyer, season, style) => {
    debugger;
    // var season = selectedSeason.value ? selectedSeason.value : 0;

    instance
      .post(`Common/getLineFromDashboardAfterToday/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(style)}`)
      .then((res) => {
        // setSelectedLine({
        //   label: res.data.res[0].label,
        //   value: res.data.res[0].value,
        // });
        // setLineOption(res.data.res);

        if (res.data.res.length > 0) {
          setLineOption(res.data.res);
          setSelectedLine({
            label: res.data.res[0] ? res.data.res[0].label : "",
            value: res.data.res[0] ? res.data.res[0].value : "",
          });
        } else {
          toast.error("No line found.!!!");
        }
      });
  };

  const postAllData = () => {
    debugger;
    var masterData = {};

    const buyer = selectedBuyer.value;
    const season = selectedSeason.value;
    const style = selectedStyle.value;
    const line = selectedLine.label;
    const status = selectedStatus.label;

    if (fromdate && buyer && season && style && line && status) {
      masterData.id = masterId;
      masterData.buyerid = buyer;
      masterData.seasonid = season;
      masterData.styleid = style;
      masterData.lineid = line;
      masterData.status = status;
      masterData.date = fromdate ? fromdate : "";

      const master = { ...masterData, ...globalValue };

      instance
        .post("Grn/CreateUpdatePPMeetingStatus", JSON.stringify(master))
        .then((res) => {
          var masterId = res.data.res;
          if (masterId) {
            toast.success("Successfully saved");
            resetForm();
            backToList();
          }
        });
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const resetForm = (e) => {
    // e.preventDefault();
    setFromDate("");
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setLineOption([]);
    setSelectedLine({ label: "", value: "" });
    setStatus([]);
    setSelectedStatus({ label: "", value: "" });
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
                    <label className="control-label required">
                      PP Meeting Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      // defaultValue={fromdate}
                      value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
                        //   loadDataList(0, 0, 0, e.target.value, 0);
                        //   loadReqOptions(e.target.value);
                        //   loadReqOptions(e.target.value);
                        //   setSelectedReq({ label: "", value: 0 });
                        //   setSelectedBuyer({ label: "", value: 0 });
                        //   setSelectedSeason({ label: "", value: 0 });
                        //   setSelectedStyle({ label: "", value: 0 });
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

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
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            handleChangeBuyer(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setLineOption([]);
                            setSelectedLine({ label: "", value: "" });
                            setStatus([]);
                            setSelectedStatus({ label: "", value: "" });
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
                      // isDisabled={data.length>0}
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
                    <div className="col-md-8">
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
                              handleChangeSeason(selectedBuyer.value, e.value);

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setLineOption([]);
                              setSelectedLine({ label: "", value: "" });
                              setStatus([]);
                              setSelectedStatus({ label: "", value: "" });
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
                      Style :
                    </label>
                    <div className="col-md-8">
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
                            options={styleOption}
                            onChange={(e) => {
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });

                              setLineOption([]);
                              setSelectedLine({ label: "", value: "" });
                              setStatus([]);
                              setSelectedStatus({ label: "", value: "" });
                              handleChangeStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e.value
                              );
                              setStatus([]);
                              setSelectedStatus({ label: "", value: "" });
                              setStatus([
                                {
                                  label: "Done",
                                  value: "Done",
                                },
                                {
                                  label: "Not Done",
                                  value: "Not Done",
                                },
                              ]);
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
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Line :
                    </label>
                    <div className="col-md-8">
                      <textarea
                        readOnly
                        id="textarea"
                        name="w3review"
                        rows="4"
                        style={{ width: "100%" }}
                        value={lineOption[0]?.label}
                        // onChange={(e) => {
                        //   setSetCustomSample(e.target.value);
                        // }}
                        // defaultValue={
                        //   checkedValue
                        //     ? checkedValue.map((data) => {
                        //         return `${data}`;
                        //       })
                        //     : ""
                        // }
                      ></textarea>
                      {/* <Controller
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
                            options={lineOption}
                            onChange={(e) => {
                              setSelectedLine({
                                label: e.label,
                                value: e.value,
                              });

                              setStatus([]);
                              setSelectedStatus({ label: "", value: "" });
                              setStatus([
                                {
                                  label: "Done",
                                  value: "Done",
                                },
                                {
                                  label: "Not Done",
                                  value: "Not Done",
                                },
                              ]);
                            }}
                            value={{
                              value: selectedLine.value,
                              label: selectedLine.label,
                            }}
                          />
                        )}
                        ref={register}
                      /> */}
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Status:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={status}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedStatus({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedStatus.value,
                            label: selectedStatus.label,
                          }}
                        />
                      )}
                      name="status"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <button
                  id="btnAddNew"
                  className="btn btn-primary"
                  type="button"
                  onClick={postAllData}
                >
                  <i className="fa fa-save"></i> Update
                </button>
                <button
                  id="btnreset"
                  className="btn btn-danger"
                  type="button"
                  onClick={resetForm}
                >
                  <i className="fa fa-repeat"></i> Reset
                </button>
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back{" "}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default PPMeetingStatusEdit;
