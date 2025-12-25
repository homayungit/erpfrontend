import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function SAMPLEONTIME() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);

  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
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
  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });
  const [reqOption, setReqOption] = useState([]);
  const [reqOptionMain, setReqOptionMain] = useState([]);
  const [optionValueFilterQty, setOptionValueFilterQty] = useState(50);
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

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
    loadCompanyOptions();
    loadBuyerOptions();
    loadSampleTypeOptions();
    loadReqOptions();
  }, []);

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    var date = date || "0";
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(date)}`)
      .then((res) => {
        var vResult = res.data.res;
        setReqOptionMain(vResult);
        setReqOption(vResult.slice(0, optionValueFilterQty));
      });
  };

  const handleInputChange = (inputValue) => {
    if (!inputValue) {
      setReqOption(reqOptionMain.slice(0, optionValueFilterQty));
      return;
    }

    const filtered = reqOptionMain.filter((item) =>
      item.label.toLowerCase().includes(inputValue.toLowerCase())
    );
    setReqOption(filtered.slice(0, optionValueFilterQty));
  };

  const loadCompanyOptions = () => {
    return instance
      .post("PolyPackCommon/get_ppc_company_poly_rpt")
      .then((res) => setCompany(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };

  const handleChangeBuyer = (buyer) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);
    var year = "0";
    instance
      .post(
        `sample/get_all_seasonbybuyer_season/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(year)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, year, seasonId, style) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = 0;
    var param3 = seasonId ? seasonId : 0;
    var param4 = 0;

    instance
      .post(
        `sample/get_all_style_by_buyer_year_season_from_sample/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadSampleTypeOptions = () => {
    return instance
      .post("MerchantSample/get_gatepass_type")
      .then((res) => setSampleTypeOption(res.data.res));
  };

  const resetForm = (e) => {
    setSeasonOption([]);
    setStyleOption([]);

    setFromDates("");
    setToDates("");
    setSelectedReq({ value: "", label: "" });
    setSelectedCompany({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedSampleType({ value: "", label: "" });
  };

  const handleViews = () => {
    const fromDate = fromdates;
    const toDate = todates;
    const requisition = selectedReq?.value || "0";
    const companyId = selectedCompany?.value || "0";
    const buyerId = selectedBuyer?.value || "0";
    const seasonId = selectedSeason?.value || "0";
    const styleId = selectedStyle?.value || "0";
    const sampletype = selectedSampleType?.value || "0";
    

    //if (selectedReq.value ? selectedReq.value && fromDates : fromDates) {
    if (fromDate && toDate) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Sample/SampleOnTime/SampleOnTime.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromDate=" +
        fromDate +
        "&toDate=" +
        toDate +
        "&buyerId=" +
        buyerId +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId ;//+
        //"&sampletype=" +
        //sampletype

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
            style={{ backgroundColor: "#a4dfa4ff", paddingTop: "10px" }}
          >
          <div className="row">
            

  
  <div className="form-group col-md-2">
    <div className="row">
      <div className="col-lg-5 text-right">
        <label className="control-label required">From Date :</label>
      </div>
      <div className="col-md-7">
        <input
          type="date"
          style={inputStyle}
          name="fromdate"
          id="fromdate"
          value={fromdates}
          onChange={(e) => setFromDates(e.target.value)}
          ref={register}
          className="form-control"
        />
      </div>
    </div>
  </div>

 
  <div className="form-group col-md-2">
    <div className="row">
      <div className="col-lg-5 text-right">
        <label className="control-label required">To Date :</label>
      </div>
      <div className="col-md-7">
        <input
          type="date"
          style={inputStyle}
          name="todates"
          id="todates"
          value={todates}
          onChange={(e) => setToDates(e.target.value)}
          ref={register}
          className="form-control"
        />
      </div>
    </div>
  </div>


  <div className="form-group col-md-2">
    <div className="row">
      <div className="col-lg-4 text-right">
        <label className="control-label">Buyer :</label>
      </div>
      <div className="col-md-7">
        <Controller
          name="buyer"
          control={control}
          render={({ onChange }) => (
            <Select
              isDisabled={selectedReq.value}
              options={buyerOption}
              styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
              onChange={(e) => {
                onChange(e.label);
                setSeasonOption([]);
                setSelectedSeason({ label: "", value: "" });
                setSelectedYear({ label: "", value: "" });
                handleChangeBuyer(e.value, "0");
                setSelectedBuyer({ label: e.label, value: e.value });
              }}
              value={selectedBuyer}
            />
          )}
        />
      </div>
    </div>
  </div>

  {/* Season */}
  <div className="form-group col-md-2">
    <div className="row">
      <div className="col-lg-4 text-right">
        <label className="control-label">Season :</label>
      </div>
      <div className="col-md-7">
        <Controller
          name="season"
          control={control}
          render={({ onChange }) => (
            <Select
              isDisabled={selectedReq.value}
              options={seasonOption}
              onChange={(e) => {
                onChange(e.label);
                loadStyle(selectedBuyer.value, selectedYear.label, e.value, "0");
                setSelectedSeason({ label: e.label, value: e.value });
                setSelectedStyle({ label: "", value: "" });
              }}
              value={selectedSeason}
            />
          )}
        />
      </div>
    </div>
  </div>

  {/* Style */}
  <div className="form-group col-md-2">
    <div className="row">
      <div className="col-lg-5 text-right">
        <label className="control-label">Style/Article :</label>
      </div>
      <div className="col-md-7">
        <Controller
          name="styleId"
          control={control}
          render={({ onChange }) => (
            <Select
              isDisabled={selectedReq.value}
              cacheOptions
              defaultOptions
              styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
              options={styleOption || []}
              onChange={(val) => {
                onChange(val.value);
                setSelectedStyle({ label: val.label, value: val.value });
              }}
              onInputChange={(e, value) => {
                if (value !== "") {
                  loadStyle(selectedBuyer.value, selectedYear.label, e.value, e);
                }
              }}
              value={selectedStyle}
            />
          )}
          rules={{ required: "Please Select" }}
        />
      </div>
    </div>
  </div>


                           

              
                <div className="form-group col-md-2">
              <div>
                <button
                  className="btn btn-primary mr-2"
                  onClick={() => handleViews()}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-search"></i> View
                </button>
                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-repeat"></i> Reset
                </button>
              </div>
            </div>
                </div>
              </div></div></div>
            
      
    </>
  );
}

export default SAMPLEONTIME;
