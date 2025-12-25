import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import InputField from "./components/InputField";
import Grid from "@material-ui/core/Grid";

// require("./Customstyles.css");

function TnaRoleEdit() {
  // const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [page, setPage] = useState(1);
  const { Id } = useParams();
  const [updated, setUpdated] = useState(false);

  const [data, setData] = useState([]);

  const [validInvalid, setValidInvalid] = useState();
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
    valueString: "",
  });

  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });

  const placeholder = {
    days: "Days",
    min: "Minutes",
  };

  const [flashMeetingDays, setFlashMeetingDays] = useState();
  const [flashMeetingMinutes, setFlashMeetingMinutes] = useState();

  const [patternMakeDays, setPatternMakeDays] = useState();
  const [patternMakeMinutes, setPatternMakeMinutes] = useState();

  const [patternCheckDays, setPatternCheckDays] = useState();
  const [patternCheckMinutes, setPatternCheckMinutes] = useState();

  const [patternRechekDays, setPatternRecheckDays] = useState();
  const [patternRechekMinutes, setPatternRecheckMinutes] = useState();

  //marker

  const [markerMakeDay, setMarkerMakeDay] = useState();
  const [markerMakeMinutes, setMarkerMakeMinutes] = useState();

  const [markerVerifyDay, setMarkerVerifyDay] = useState();
  const [markerVerifyMinutes, setMarkerVerifyMinutes] = useState();

  const [markerPrintDay, setMarkerPrintDay] = useState();
  const [markerPrintMinutes, setMarkerPrintMinutes] = useState();

  //cutting
  const [printedMarkerHardPatternDay, setPrintedMarkerHardPatternDay] =
    useState();
  const [printedMarkerHardPatternMinutes, setPrintedMarkerHardPatternMinutes] =
    useState();

  const [receivedMarkerByCuttingDay, setReceivedMarkerByCuttingDay] =
    useState();
  const [receivedMarkerByCuttingMinutes, setReceivedMarkerByCuttingMinutes] =
    useState();

  const [cuttingProcessStartDay, setCuttingProcessStartDay] = useState();
  const [cuttingProcessStartMinutes, setCuttingProcessStartMinutes] =
    useState();

  const [cuttingPartsCheckDay, setCuttingPartsCheckDay] = useState();
  const [cuttingPartsCheckMinutes, setCuttingPartsCheckMinutes] = useState();

  const [sampleLineInputDay, setSampleLineInputDay] = useState();
  const [sampleLineInputMinutes, setSampleLineInputMinutes] = useState();

  const [sammpleInlineQcDay, setSammpleInlineQcDay] = useState();
  const [sammpleInlineQcMinutes, setSammpleInlineQcMinutes] = useState();

  const [sampleProductionDay, setSampleProductionDay] = useState();
  const [sampleProductionMinutes, setSampleProductionMinutes] = useState();

  const [finalQcDay, setFinalQcDay] = useState();
  const [finalQcMinutes, setFinalQcMinutes] = useState();

  const [ruleName, setRuleName] = useState(null);
  const [fromSmv, setFromSmv] = useState(null);
  const [toSmv, setToSmv] = useState(null);
  const [allRuleName, setAllRuleName] = useState([]);

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    fontSize: "1.5rem",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  useEffect(() => {
    loadAllRuleName();
    loadBuyerOptions();
    loadSampleOptions();
    masterById(Id);
  }, []);

  const masterById = async (Id) => {
    const res = await instance.post(`Tna/get_sample_tna_rule_by_id/${
      encodeURIComponent(Id)}`);
    var result = JSON.parse(res.data.res);
    debugger;
    setSelectedBuyer({
      label: result[0].buyername,
      value: result[0].buyerid,
      valueString: result[0].buyershortname,
    });
    setRuleName(result[0].rulename.split("-R-")[1]);
    setSelectedSampleType({
      label: result[0].sampletypename,
      value: result[0].sampletypeid,
    });
    setFromSmv(result[0].fromsmv);
    setToSmv(result[0].tosmv);

    setFlashMeetingDays(result[0].flashMeetingDays);
    setFlashMeetingMinutes(result[0].flashMeetingMinutes);
    setPatternMakeDays(result[0].patternMakeDays);
    setPatternMakeMinutes(result[0].patternMakeMinutes);
    setPatternCheckDays(result[0].patternCheckDays);
    setPatternCheckMinutes(result[0].patternCheckMinutes);
    setPatternRecheckDays(result[0].patternRechekDays);
    setPatternRecheckMinutes(result[0].patternRechekMinutes);
    setMarkerMakeDay(result[0].markerMakeDay);
    setMarkerMakeMinutes(result[0].markerMakeMinutes);
    setMarkerVerifyDay(result[0].markerVerifyDay);
    setMarkerVerifyMinutes(result[0].markerVerifyMinutes);
    setMarkerPrintDay(result[0].markerPrintDay);
    setMarkerPrintMinutes(result[0].markerPrintMinutes);
    setPrintedMarkerHardPatternDay(result[0].printedMarkerHardPatternDay);
    setPrintedMarkerHardPatternMinutes(
      result[0].printedMarkerHardPatternMinutes
    );
    setReceivedMarkerByCuttingDay(result[0].receivedMarkerByCuttingDay);
    setReceivedMarkerByCuttingMinutes(result[0].receivedMarkerByCuttingMinutes);
    setCuttingProcessStartDay(result[0].cuttingProcessStartDay);
    setCuttingProcessStartMinutes(result[0].cuttingProcessStartMinutes);
    setCuttingPartsCheckDay(result[0].cuttingPartsCheckDay);
    setCuttingPartsCheckMinutes(result[0].cuttingPartsCheckMinutes);
    setSampleLineInputDay(result[0].sampleLineInputDay);
    setSampleLineInputMinutes(result[0].sampleLineInputMinutes);
    setSammpleInlineQcDay(result[0].sammpleInlineQcDay);
    setSammpleInlineQcMinutes(result[0].sammpleInlineQcMinutes);
    setSampleProductionDay(result[0].sampleProductionDay);
    setSampleProductionMinutes(result[0].sampleProductionMinutes);
    setFinalQcDay(result[0].finalQcDay);
    setFinalQcMinutes(result[0].finalQcMinutes);
  };

  //=========================================================
  const loadAllRuleName = () => {
    instance.post(`Tna/get_sample_tna_all_rule_name`).then((res) => {
      setAllRuleName(JSON.parse(res.data.res));
    });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSampleOptions = () => {
    return instance
      .post("MerchantSample/get_sample_type")
      .then((res) => setSampleTypeOption(res.data.res));
  };

  const resetForm = (e) => {
    setValidInvalid("");
    setRuleName("");
    setSelectedBuyer({ label: "", vlaue: "" });
    setSelectedSampleType({ label: "", value: "" });
    setFromSmv("");
    setToSmv("");
    setFlashMeetingDays(null);
    setFlashMeetingMinutes(null);
    setPatternCheckDays(null);
    setPatternCheckMinutes(null);
    setPatternMakeDays(null);
    setPatternMakeMinutes(null);
    setPatternRecheckDays(null);
    setPatternRecheckMinutes(null);
    setMarkerMakeDay(null);
    setMarkerMakeMinutes(null);
    setMarkerVerifyDay(null);
    setMarkerVerifyMinutes(null);
    setMarkerPrintDay(null);
    setMarkerPrintMinutes(null);
    setPrintedMarkerHardPatternDay(null);
    setPrintedMarkerHardPatternMinutes(null);
    setReceivedMarkerByCuttingDay(null);
    setReceivedMarkerByCuttingMinutes(null);
    setCuttingProcessStartDay(null);
    setCuttingProcessStartMinutes(null);
    setCuttingPartsCheckDay(null);
    setCuttingPartsCheckMinutes(null);
    setSampleLineInputDay(null);
    setSampleLineInputMinutes(null);
    setSammpleInlineQcDay(null);
    setSammpleInlineQcMinutes(null);
    setSampleProductionDay(null);
    setSampleProductionMinutes(null);
    setFinalQcDay(null);
    setFinalQcMinutes(null);
  };

  // const postAllData = (row) => {
  //   var savedCount = 0;

  //   if (data.length > 0) {
  //     data.map((elem) => {
  //       const newData = {};
  //       newData.id = Id;
  //       newData.active = 1;
  //       newData.ssogno = 0;
  //       const master = { ...elem, ...newData, ...globalValue };
  //       instance
  //         .post("Tna/AddUpdateTnaRule", JSON.stringify(master))
  //         .then((res) => {
  //           if (res.data.res == "Duplicate found") {
  //             toast.error(`Data not saved. Duplicate Found!`);
  //           }
  //           var vMasterId = parseInt(res.data.res);
  //           if (parseInt(vMasterId) > 0) {
  //             savedCount += 1;

  //             // setTimeout(function () {
  //             //   resetForm();
  //             // }, 1000);
  //           } else {
  //             toast.error(`Data not saved`);
  //           }
  //         });
  //     });
  //   }

  //   toast.success(`Successfully Saved`);
  //   setData([]);
  //   resetForm();
  //   savedCount = 0;
  // };

  function filterItems(arr, query) {
    return arr.filter(function (el) {
      return el.RuleName.toLowerCase().indexOf(query.toLowerCase()) !== -1;
    });
  }

  const postAllData = () => {
    if (validInvalid == "is-invalid") {
      toast.error("Rule name already exists");
    } else {
      let arr = [];
      let obj = {};
      obj.rulename = ruleName
        ? selectedBuyer.valueString + "-R-" + ruleName
        : "";
      obj.buyername = selectedBuyer.label ? selectedBuyer.label : "";
      obj.buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
      obj.sampletypename = selectedSampleType.label
        ? selectedSampleType.label
        : "";
      obj.sampletypeid = selectedSampleType.value
        ? selectedSampleType.value
        : 0;
      obj.fromsmv = fromSmv ? parseFloat(fromSmv).toFixed(2) : 0.0;
      obj.tosmv = toSmv ? parseFloat(toSmv).toFixed(2) : 0.0;
      obj.flashMeetingDays = flashMeetingDays ? parseInt(flashMeetingDays) : 0;
      obj.flashMeetingMinutes = flashMeetingMinutes
        ? parseInt(flashMeetingMinutes)
        : 0;
      obj.patternMakeDays = patternMakeDays ? parseInt(patternMakeDays) : 0;
      obj.patternMakeMinutes = patternMakeMinutes
        ? parseInt(patternMakeMinutes)
        : 0;
      obj.patternCheckDays = patternCheckDays ? parseInt(patternCheckDays) : 0;
      obj.patternCheckMinutes = patternCheckMinutes
        ? parseInt(patternCheckMinutes)
        : 0;
      obj.patternRechekDays = patternRechekDays
        ? parseInt(patternRechekDays)
        : 0;
      obj.patternRechekMinutes = patternRechekMinutes
        ? parseInt(patternRechekMinutes)
        : 0;

      obj.markerMakeDay = markerMakeDay ? parseInt(markerMakeDay) : 0;
      obj.markerMakeMinutes = markerMakeMinutes
        ? parseInt(markerMakeMinutes)
        : 0;
      obj.markerVerifyDay = markerVerifyDay ? parseInt(markerVerifyDay) : 0;
      obj.markerVerifyMinutes = markerVerifyMinutes
        ? parseInt(markerVerifyMinutes)
        : 0;
      obj.markerPrintDay = markerPrintDay ? parseInt(markerPrintDay) : 0;
      obj.markerPrintMinutes = markerPrintMinutes
        ? parseInt(markerPrintMinutes)
        : 0;
      obj.printedMarkerHardPatternDay = printedMarkerHardPatternDay
        ? parseInt(printedMarkerHardPatternDay)
        : 0;
      obj.printedMarkerHardPatternMinutes = printedMarkerHardPatternMinutes
        ? parseInt(printedMarkerHardPatternMinutes)
        : 0;

      obj.receivedMarkerByCuttingDay = receivedMarkerByCuttingDay
        ? parseInt(receivedMarkerByCuttingDay)
        : 0;
      obj.receivedMarkerByCuttingMinutes = receivedMarkerByCuttingMinutes
        ? parseInt(receivedMarkerByCuttingMinutes)
        : 0;
      obj.cuttingProcessStartDay = cuttingProcessStartDay
        ? parseInt(cuttingProcessStartDay)
        : 0;
      obj.cuttingProcessStartMinutes = cuttingProcessStartMinutes
        ? parseInt(cuttingProcessStartMinutes)
        : 0;
      obj.cuttingPartsCheckDay = cuttingPartsCheckDay
        ? parseInt(cuttingPartsCheckDay)
        : 0;
      obj.cuttingPartsCheckMinutes = cuttingPartsCheckMinutes
        ? parseInt(cuttingPartsCheckMinutes)
        : 0;
      obj.sampleLineInputDay = sampleLineInputDay
        ? parseInt(sampleLineInputDay)
        : 0;
      obj.sampleLineInputMinutes = sampleLineInputMinutes
        ? parseInt(sampleLineInputMinutes)
        : 0;

      obj.sammpleInlineQcDay = sammpleInlineQcDay
        ? parseInt(sammpleInlineQcDay)
        : 0;
      obj.sammpleInlineQcMinutes = sammpleInlineQcMinutes
        ? parseInt(sammpleInlineQcMinutes)
        : 0;
      obj.sampleProductionDay = sampleProductionDay
        ? parseInt(sampleProductionDay)
        : 0;
      obj.sampleProductionMinutes = sampleProductionMinutes
        ? parseInt(sampleProductionMinutes)
        : 0;
      obj.finalQcDay = finalQcDay ? parseInt(finalQcDay) : 0;
      obj.finalQcMinutes = finalQcMinutes ? parseInt(finalQcMinutes) : 0;

      obj.id = Id;
      obj.active = 1;
      obj.ssogno = 0;
      const master = { ...obj, ...globalValue };

      instance
        .post("Tna/AddUpdateTnaRule", JSON.stringify(master))
        .then((res) => {
          if (res.data.res == "Duplicate found") {
            toast.error(`Data not saved. Duplicate Found!`);
          }
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Updated!`);

            setTimeout(function () {
              window.location.reload(true);
            }, 1500);
          } else {
            toast.error(`Data not saved`);
          }
        });
    }
  };

  var Columns = [
    {
      title: "Rule Name",
      field: "rulename",
      width: 150,
    },
    {
      title: "Buyer",
      field: "buyername",
      width: 150,
    },
    {
      title: "Sample Type",
      field: "sampletypename",
      width: 150,
    },
    {
      title: "From SMV",
      field: "fromsmv",
      width: 150,
    },
    {
      title: "To SMV",
      field: "tosmv",
      width: 150,
    },
  ];

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div
            className="card-body"
            style={{
              backgroundColor: "#AAC8A7",
              paddingTop: "5px",
            }}
          >
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-1 text-right">
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-lg-5">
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

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                              valueString: e.valueString,
                            });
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
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-1 text-right">
                    <label className="control-label ">Rule Name: </label>
                  </div>
                  <div className="col-lg-5">
                    <div className="input-group">
                      {selectedBuyer.label ? (
                        <div className="input-group-prepend">
                          <span
                            style={{ fontSize: "1.2rem" }}
                            className="input-group-text bg-white text-dark"
                            id="inputGroupPrepend3"
                          >
                            {selectedBuyer.valueString + "-R-"}
                          </span>
                        </div>
                      ) : (
                        ""
                      )}
                      <input
                        className={`form-control ${
                          validInvalid ? validInvalid : ""
                        }`}
                        id="ruleName"
                        placeholder="Role Name"
                        type="text"
                        style={inputStyle1}
                        name="ruleName"
                        value={ruleName ? ruleName : ""}
                        // value={date}
                        onChange={(e) => {
                          if (e.target.value) {
                            if (allRuleName) {
                              let matchedItem = filterItems(
                                allRuleName,
                                e.target.value
                              );
                              console.log(matchedItem);
                              if (matchedItem.length > 0) {
                                setValidInvalid("is-invalid");
                              } else if (matchedItem.length === 0) {
                                setValidInvalid("is-valid");
                              }
                            } else {
                              setValidInvalid("is-valid");
                              // let matchedItem = filterItems([], e.target.value);
                              // console.log(matchedItem);
                              // if (matchedItem.length > 0) {
                              //   setValidInvalid("is-invalid");
                              // } else if (matchedItem.length === 0) {
                              //   setValidInvalid("is-valid");
                              // }
                            }
                          } else {
                            setValidInvalid("");
                          }
                          setRuleName(e.target.value);
                        }}
                      />
                      {validInvalid === "is-valid" ? (
                        <div
                          className="valid-feedback "
                          style={{ fontSize: "1.5rem", color: "green" }}
                        >
                          Looks good!
                        </div>
                      ) : (
                        ""
                      )}
                      {validInvalid === "is-invalid" ? (
                        <div
                          className="invalid-feedback "
                          style={{ fontSize: "1.5rem" }}
                        >
                          Role name already exists.
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-1 text-right">
                    <label className="control-label">Sample Type:</label>
                  </div>
                  <div className="col-lg-5">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={sampleTypeOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedSampleType({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSampleType.value,
                            label: selectedSampleType.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-1 text-right">
                    <label className="control-label ">From SMV: </label>
                  </div>
                  <div className="col-lg-5">
                    <input
                      className={`form-control`}
                      id="fromsmv"
                      placeholder="smv"
                      type="number"
                      style={inputStyle1}
                      name="fromsmv"
                      value={fromSmv ? fromSmv : ""}
                      // value={date}
                      onChange={(e) => {
                        setFromSmv(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-1 text-right">
                    <label className="control-label ">To SMV: </label>
                  </div>
                  <div className="col-lg-5">
                    <input
                      className={`form-control`}
                      id="tosmv"
                      placeholder="smv"
                      type="number"
                      style={inputStyle1}
                      name="tosmv"
                      value={toSmv ? toSmv : ""}
                      // value={date}
                      onChange={(e) => {
                        setToSmv(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card ">
          <div
            className="card-body"
            style={{
              backgroundColor: "#AAC8A7",
              paddingTop: "5px",
            }}
          >
            <br />
            <hr className="style-four"></hr>
            <br />
            <div
              style={{
                position: "relative",
                height: "400px",
                overflow: "auto",
                display: "block",
              }}
            >
              <table className="table  table-hover">
                <thead className="thead-dark ">
                  <tr>
                    <th className="h3" scope="col">
                      Name
                    </th>
                    <th className="h3" scope="col">
                      Topic
                    </th>
                    <th className="h3" scope="col">
                      Before Days of Plan
                    </th>
                    <th className="h3" scope="col">
                      Taken Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row"></th>
                    <td style={{ fontSize: "1.5rem" }}>Flash meeting</td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setFlashMeetingDays}
                        state={flashMeetingDays}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setFlashMeetingMinutes}
                        state={flashMeetingMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th style={{ fontSize: "1.8rem" }} scope="row" rowSpan={3}>
                      Pattern
                    </th>
                    <td style={{ fontSize: "1.5rem" }}>Pattern Make </td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setPatternMakeDays}
                        state={patternMakeDays}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setPatternMakeMinutes}
                        state={patternMakeMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>Pattern Check </td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setPatternCheckDays}
                        state={patternCheckDays}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setPatternCheckMinutes}
                        state={patternCheckMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>
                      Pattern Recheck & Approval{" "}
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setPatternRecheckDays}
                        state={patternRechekDays}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setPatternRecheckMinutes}
                        state={patternRechekMinutes}
                      />
                    </td>
                  </tr>
                  {/* marker */}
                  <tr style={{ alignItems: "center" }}>
                    <th
                      style={{ fontSize: "1.8rem", alignItems: "center" }}
                      scope="row"
                      rowSpan={3}
                    >
                      Marker
                    </th>
                    <td style={{ fontSize: "1.5rem" }}>Marker Make </td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setMarkerMakeDay}
                        state={markerMakeDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setMarkerMakeMinutes}
                        state={markerMakeMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>Marker Verify </td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setMarkerVerifyDay}
                        state={markerVerifyDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setMarkerVerifyMinutes}
                        state={markerVerifyMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>Marker Print </td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setMarkerPrintDay}
                        state={markerPrintDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setMarkerPrintMinutes}
                        state={markerPrintMinutes}
                      />
                    </td>
                  </tr>
                  {/* cutting */}
                  <tr>
                    <th style={{ fontSize: "1.8rem" }} scope="row" rowSpan={8}>
                      Cutting
                    </th>
                    <td style={{ fontSize: "1.5rem" }}>
                      Check & Verify Printed Marker & Hard Pattern{" "}
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setPrintedMarkerHardPatternDay}
                        state={printedMarkerHardPatternDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setPrintedMarkerHardPatternMinutes}
                        state={printedMarkerHardPatternMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>
                      Received Marker By Cutting{" "}
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setReceivedMarkerByCuttingDay}
                        state={receivedMarkerByCuttingDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setReceivedMarkerByCuttingMinutes}
                        state={receivedMarkerByCuttingMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>
                      Cutting Process Start
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setCuttingProcessStartDay}
                        state={cuttingProcessStartDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setCuttingProcessStartMinutes}
                        state={cuttingProcessStartMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>Cutting Parts Check</td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setCuttingPartsCheckDay}
                        state={cuttingPartsCheckDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setCuttingPartsCheckMinutes}
                        state={cuttingPartsCheckMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>Sample Line Input</td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setSampleLineInputDay}
                        state={sampleLineInputDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setSampleLineInputMinutes}
                        state={sampleLineInputMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>
                      Sample Inline QC Comments
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setSammpleInlineQcDay}
                        state={sammpleInlineQcDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setSammpleInlineQcMinutes}
                        state={sammpleInlineQcMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>Sample Production</td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setSampleProductionDay}
                        state={sampleProductionDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setSampleProductionMinutes}
                        state={sampleProductionMinutes}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.5rem" }}>Final QC</td>
                    <td>
                      <InputField
                        placeholder={placeholder.days}
                        setState={setFinalQcDay}
                        state={finalQcDay}
                      />
                    </td>
                    <td>
                      <InputField
                        placeholder={placeholder.min}
                        setState={setFinalQcMinutes}
                        state={finalQcMinutes}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group col-md-12">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              <div className="row">
                <div className="col-lg-12">
                  <button className="btn btn-info" onClick={postAllData}>
                    <i className="fa fa-save"> </i> Update
                  </button>
                  <button className="btn btn-primary" onClick={backToList}>
                    <i className="fa fa-arrow-left"> </i> Back To List
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <ToastLoad />
        <div className="form-row mt-3">
          {(data.length == 0 || data.length > 0) && (
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  icons={tableIcons}
                  // title="Size List"
                  // nodeRef={nodeRef}
                  columns={Columns}
                  data={data}
                  style={{
                    boxShadow: "none",
                    whiteSpace: "pre",
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  options={{
                    filtering: false,
                    selection: false,
                    search: false,
                    toolbar: false,
                    paging: false,
                    // columnResizable: true,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      height: 10,

                      fontSize: "11px",
                      textAlign: "left",
                      textTransform: "uppercase",

                      paddingTop: "9px",
                      paddingBottom: "9px",
                    },
                    cellStyle: {
                      position: "sticky",
                      color: "#000000",
                      height: 25,
                      fontSize: "12px",
                      textAlign: "left",
                      fontWeight: "boalder",
                    },
                    rowStyle: {
                      height: 25,
                      padding: 2,
                    },
                    width: "900px",
                    minBodyHeight: "50px",
                    maxBodyHeight: "400px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -0,
                    addRowPosition: "first",
                  }}
                  editable={{
                    onRowDelete: (deleteData) =>
                      new Promise((resolve, reject) => {
                        setTimeout(() => {
                          // handleRowDelete(deleteData, resolve);
                          resolve();
                        }, 700);
                      }),
                  }}
                />
              </Grid>
            </Grid>
          )}
        </div>

        <ToastLoad />
        <div className="form-row">
          <div className="form-group col-md-12">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              <div className="row">
                <div className="col-lg-12">
                  <button className="btn btn-info" onClick={postAllData}>
                    <i className="fa fa-save"> </i> Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </>
  );
}
export default TnaRoleEdit;
