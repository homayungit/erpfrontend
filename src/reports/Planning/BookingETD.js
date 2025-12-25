import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";
require("../../views/Store/GrnIssue/issue.css");

function BookingETD() {
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");
  const [supplierNameOption, setSupplierNameOption] = useState();
  const [selectedSupplierName, setSelectedSupplierName] = useState({
    label: "",
    value: 0,
  });
  const [yearOption, setYearOption] = useState([]);
  const [selectedYear, setSelectedYear] = useState({
    label: "",
    value: "",
  });
  const [packingType, setPackingType] = useState("WithoutETDETA");

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px WithoutETDETA #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const loadBuyerOptions = () => {
    instance
      .post("BomProcess/get_bom_buyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const loadYear = () => {
    setSelectedReq({ label: "", value: 0 });
    instance
      .post(`BomProcess/get_bom_year`)
      .then((res) => setYearOption(res.data.res));
  };

  const handleChangeBuyer = (buyer, year) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(
        `BomProcess/get_bom_season/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(year)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (seasonid) => {
    instance
      .post(
        `BomProcess/get_bom_style/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedYear.label)}/${encodeURIComponent(
          seasonid
        )}/${encodeURIComponent("0")}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSupplierNameOption([]);
    setSelectedSupplierName({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle([]);
    setBulkStyle("0");
    setFromDate("");
    setToDate("");
  };

    const handlePackingTypeChange = (e) => {
    setPackingType(e.target.value);
  };

  const handleViews = () => {
    if (fromdate && todate && packingType) {
      var fdate = fromdate || 0;
      var tdate = todate || 0;
      var buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
      var seasonid = selectedSeason.value ? selectedSeason.value : 0;
      var styleid = selectedStyle.value ? selectedStyle.value : 0;
      var supplierid = selectedSupplierName.value
        ? selectedSupplierName.value
        : 0;

      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Planning/BookingETD/BookingETD.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fdate +
        "&todate=" +
        tdate +
        "&buyerid=" +
        buyerid +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        styleid +
        "&supplierid=" +
        supplierid +
        "&packingType=" +
        packingType  ;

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
            <div className="form-row pt-2">
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      From Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todate}
                      onChange={(e) => {
                        setToDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Buyer:</label>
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
                            handleChangeBuyer(e.value, "0");
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedSeason({ label: "", value: 0 });
                            setSelectedStyle({ label: "", value: 0 });
                            loadYear("0", e.value);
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
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Year:</label>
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
                          options={yearOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });

                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle([]);
                            handleChangeBuyer(selectedBuyer.value, e.label);
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              handleChangeSeason(e.value);
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-8">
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
                          options={styleOption}
                          onChange={(val) => {
                            setSelectedStyle({
                              label: val.label,
                              value: val.value,
                            });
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

<div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label required">
                      Category:
                    </label>
                  </div>
                  <div className="col-lg-9">
                    <input
                      type="radio"
                      value="WithoutETDETA"
                      checked={packingType === "WithoutETDETA"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "#ED06ED", fontWeight: "bold" }}>
                      Without ETD ETA
                    </span>
                    <input
                      style={{ marginLeft: "8px", color: "blue" }}
                      type="radio"
                      value="WithETDETA"
                      checked={packingType === "WithETDETA"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "blue", fontWeight: "bold" }}>
                      With ETD ETA
                    </span>
                    <input
                      style={{ marginLeft: "8px", color: "blue" }}
                      type="radio"
                      value="WithoutBooking"
                      checked={packingType === "WithoutBooking"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "red", fontWeight: "bold" }}>
                      Without Booking
                    </span>
                    <input
                      style={{ marginLeft: "8px", color: "blue" }}
                      type="radio"
                      value="Stock"
                      checked={packingType === "Stock"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "green", fontWeight: "bold" }}>
                      Stock
                    </span>
                  </div>
                </div>
              </div>


              <div className="form-group col-md-6">


                
                <div className="pull-right" style={{ marginRight: "2.5em" }}>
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

export default BookingETD;
