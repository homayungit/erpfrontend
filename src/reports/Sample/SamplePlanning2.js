import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function SamplePlanning2() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [startWeekOption, setStartWeekOption] = useState([]);
  const [selectedStartWeek, setSelectedStartWeek] = useState({
    label: "",
    value: "",
  });
  const [endWeekOption, setEndWeekOption] = useState([]);
  const [selectedEndWeek, setSelectedEndWeek] = useState({
    label: "",
    value: "",
  });
  const history = useHistory();

  const radioValue = {
    RequisitionRadio: false,
    ProductionRadio: false,
    IssueRadio: false,
    ShipoutRadio: false,
  };
  const [radioButtonValue, setRadioButtonValue] = useState(radioValue);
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

  useEffect(() => {
    loadYearOptions();
    loadBuyerOptions();
    loadSampleTypeOptions();
    loadReqOptions();
  }, []);

  const loadYearOptions = () => {
    instance
      .post(`sample/get_year`)
      .then((res) => setYearOption(res.data.res));
  };
  const loadWeekOptions = (year) => {
    instance
      .post(`sample/get_week_by_year/${encodeURIComponent(year)}`)
      .then((res) => {
        setStartWeekOption(res.data.res);
        setEndWeekOption(res.data.res)
      });
  };

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    var date = date ? 0 : date;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(date)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };


  const loadStyle = (buyerId, searchValue) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = searchValue ? searchValue : 0;

    instance
      .post(
        `sample/get_all_style_by_buyer_year_season_from_sample/${encodeURIComponent(param1)}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}/${encodeURIComponent(param4)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadSampleTypeOptions = () => {
    return instance
      .post("MerchantSample/get_gatepass_type")
      .then((res) => setSampleTypeOption(res.data.res));
  };



  const resetForm = (e) => {
    setStyleOption([]);

    setFromDates("");
    setToDates("");
    setSelectedReq({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedSampleType({ value: "", label: "" });
  };

  const handleViews = () => {
    const year = selectedYear.label ? selectedYear.label : 0;
    const fromDate = selectedStartWeek.value ? selectedStartWeek.value : 0;
    const toDate = selectedEndWeek.value ? selectedEndWeek.value : 0;
    const requisitionId = selectedReq.value ? selectedReq.value : 0;
    const buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    const styleId = selectedStyle.value ? selectedStyle.value : 0;
    const sampletypeId = selectedSampleType.value ? selectedSampleType.value : 0;

    if (year !== 0 || fromDate !== 0 || toDate !== 0) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Sample/SamplePlanning2/SamplePlanning2.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromDate=" +
        fromDate +
        "&toDate=" +
        toDate +
        "&requisitionId=" +
        requisitionId +
        "&buyerId=" +
        buyerId +
        "&styleId=" +
        styleId +
        "&sampletypeId=" +
        sampletypeId +
        "&year=" +
        year;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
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
            <div className="row">

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Year :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="Year"
                        render={({ onChange, value, label, name, ref }) => (
                          <Controller
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={yearOption}
                                onChange={(e) => {
                                  setSelectedYear({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  setSelectedStartWeek({ label: "", value: 0 });
                                  setSelectedEndWeek({ label: "", value: 0 });
                                  setSelectedReq({ label: "", value: 0 });
                                  setSelectedBuyer({ label: "", value: 0 });
                                  setSelectedStyle({ label: "", value: 0 });
                                  setSelectedSampleType({ label: "", value: 0 });
                                  loadWeekOptions(e.label);
                                }}
                                value={{
                                  value: selectedYear.value,
                                  label: selectedYear.label,
                                }}
                              />
                            )}
                            name="buyerid"
                            control={control}
                            ref={register({ required: true })}
                          // isDisabled={data.length>0}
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
                      From Week :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="From Week"
                        render={({ onChange, value, label, name, ref }) => (
                          <Controller
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={startWeekOption}
                                onChange={(e) => {
                                  setSelectedStartWeek({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  setEndWeekOption(endWeekOption.filter(val => parseInt(val.label) > parseInt(e.label)))
                                  setSelectedEndWeek({ label: "", value: 0 });
                                  setSelectedReq({ label: "", value: 0 });
                                  setSelectedBuyer({ label: "", value: 0 });
                                  setSelectedStyle({ label: "", value: 0 });
                                  setSelectedSampleType({ label: "", value: 0 });
                                }}
                                value={{
                                  value: selectedStartWeek.value,
                                  label: selectedStartWeek.label,
                                }}
                              />
                            )}
                            name="buyerid"
                            control={control}
                            ref={register({ required: true })}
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
                      To Week :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="From Week"
                        render={({ onChange, value, label, name, ref }) => (
                          <Controller
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={endWeekOption}
                                onChange={(e) => {
                                  setSelectedEndWeek({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  setSelectedReq({ label: "", value: 0 });
                                  setSelectedBuyer({ label: "", value: 0 });
                                  setSelectedStyle({ label: "", value: 0 });
                                  setSelectedSampleType({ label: "", value: 0 });
                                }}
                                value={{
                                  value: selectedEndWeek.value,
                                  label: selectedEndWeek.label,
                                }}
                              />
                            )}
                            name="buyerid"
                            control={control}
                            ref={register({ required: true })}
                          // isDisabled={data.length>0}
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
                    <label className="col-md-4  control-label">
                      Req No :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Controller
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={reqOption}
                                onChange={(e) => {
                                  setSelectedReq({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  setSelectedBuyer({ label: "", value: 0 });
                                  setSelectedStyle({ label: "", value: 0 });
                                  setSelectedSampleType({ label: "", value: 0 });
                                }}
                                value={{
                                  value: selectedReq.value,
                                  label: selectedReq.label,
                                }}
                              />
                            )}
                            name="buyerid"
                            control={control}
                            ref={register({ required: true })}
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
                    <label className="control-label">Buyer :</label>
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
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle({ label: "", value: 0 });
                            setSelectedSampleType({ label: "", value: 0 });
                            loadStyle(e.value, 0);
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style/Article :</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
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
                          getOptionValue={(e) => e.value}
                          options={styleOption ? styleOption : []}
                          onChange={(e) => {
                            onChange(e.value, e.label);
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedSampleType({ label: "", value: 0 });
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadStyle(selectedBuyer.value, e);
                            }
                          }}
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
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
                    <label className="col-md-4 control-label ">Sample Type :</label>
                    <div className="col-md-7 ">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({ ...provided, zIndex: 9999 }),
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
                        name="sample type"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3 pull-right">
                <div className="row">
                  <div className="form-group col-md-12 justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "2.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={() => handleViews()}
                      >
                        <i className="fa fa-search"> </i> View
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
      </div>
    </>
  );
}

export default SamplePlanning2;
