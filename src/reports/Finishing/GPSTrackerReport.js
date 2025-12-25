import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function GPSTrackerReport() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [po, setPo] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  const [GPSTruckerTypeOption, setGPSTruckerTypeOption] = useState([
    { label: "ALL", value: 1 },
    { label: "Only GPS Tracker", value: 2 },
    { label: "Without GPS Tracker", value: 3 },
  ]);
  const [selectedGPSTruckerType, setSelectedGPSTruckerType] = useState({
    label: "ALL",
    value: 1,
  });

  const [challanTypeOption, setChallanTypeOption] = useState([
    { label: "ALL", value: 1 },
    { label: "Normal Challan", value: 2 },
    { label: "Manual Challan", value: 3 },
  ]);
  const [selectedChallanType, setSelectedChallanType] = useState({
    label: "ALL",
    value: 1,
  });

  const history = useHistory();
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
    loadBuyerOptions();
    // loadFloorId(0);
    // loadCompanyOptions();
  }, []);

  const loadCompanyOptions = () => {
    return instance
      .post("PolyPackCommon/get_ppc_company_poly_rpt")
      .then((res) => setCompany(res.data.res));
  };

  const loadFloorId = (value) => {
    debugger;
    const companyId = value ? value : 0;
    return instance
      .post(`PolyPackCommon/get_ppc_floor_poly_rpt/${encodeURIComponent(companyId)}`)
      .then((res) => setFloorItemOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    return instance
      .post("PolyPackCommon/get_ppc_buyer_poly_rpt")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`PolyPackCommon/get_ppc_season_poly_rpt/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (value) => {
    var buyer = selectedBuyer.value;
    instance
      .post(`PolyPackCommon/get_ppc_style_poly_rpt/${
        encodeURIComponent(buyer)}/${
        encodeURIComponent(value)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    instance
      .post(`PolyPackCommon/get_cutting_po/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(value)}`)
      .then((res) => setPo(res.data.res));
  };

  // const handleConvertTypeChange = (e) => {
  //   setConvertType(e.target.value);
  // };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    // setSeason(null);
    // setStyleOption(null);

    setFromDates("");
    setToDates("");
    setSelectedBuyer({ value: "", label: "  " });
    // setSelectedSeason({ value: "", label: "  " });
    // setSelectedStyle({ value: "", label: "  " });
    // setSelectedFloorId({ value: "", label: "  " });
    // setSelectedCompany({ value: "", label: "  " });
    setSelectedGPSTruckerType({
      label: "ALL",
      value: 1,
    });
  };

  const handleViews = () => {
    const fromDate = fromdates;
    const toDate = todates;
    // const companyId = selectedCompany.value ? selectedCompany.value : 0;
    // const floorName = selectedFloorId.label ? selectedFloorId.label : 0;
    const buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    // const seasonId = selectedSeason.value ? selectedSeason.value : 0;
    // const styleId = selectedStyle.value ? selectedStyle.value : 0;
    const GPSTruckerType = selectedGPSTruckerType.label;
    const challanType = selectedChallanType.label;

    if (fromDate && toDate && GPSTruckerType) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Finishing/GPSTracker/GPSTracker.aspx?";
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
        "&GPSType=" +
        GPSTruckerType +
        "&ChallanType=" +
        challanType;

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
                    <label className="control-label">GPS Tracker Type:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={GPSTruckerTypeOption}
                          // defaultValue={GPSTruckerTypeOption[0].value}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedGPSTruckerType({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedGPSTruckerType.value,
                            label: selectedGPSTruckerType.label,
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
                    <label className="control-label required">
                      From Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdates}
                      // value={fromdate}
                      onChange={(e) => {
                        setFromDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todates}
                      // value={fromdate}
                      onChange={(e) => {
                        setToDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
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
                            // setSeason(null);
                            // setSelectedSeason({ value: "", label: "  " });
                            // setStyleOption(null);
                            // setSelectedStyle({ value: "", label: "  " });

                            // handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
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
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Challan Type:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={challanTypeOption}
                          // defaultValue={GPSTruckerTypeOption[0].value}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedChallanType({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedChallanType.value,
                            label: selectedChallanType.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-9">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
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
    </>
  );
}

export default GPSTrackerReport;
