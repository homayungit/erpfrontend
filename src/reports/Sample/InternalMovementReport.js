import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import { set } from "lodash";

function InternalMovementReport() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);

  const [reqOption, setReqOption] = useState([]);
  const [selectedReq, setSelectedReq] = useState({ 
    label: "", 
    value: 0 
  });

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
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
    loadReqOptions();
    loadBuyerOptions();
  }, []);

    const loadReqOptions = () => {
      debugger;
      //setSelectedReq({ label: "", value: 0 });
      //var d = date == undefined || date == "" ? 0 : date;
      instance
        .post(`InternalMovements/get_int_movement_ReqNo_List`)
        .then((res) => {
          debugger;
          setReqOption(res.data.res);
        });
    };
  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };

  const handleChangeBuyer = (buyer, year) => {
    //debugger;;
    // setSelectedSeason({ label: "", value: 0 });
    // setSelectedStyle([]);
    // setStyleOption([]);

    // var buyer = buyer;
    // var year = year;
    // instance
    //   .post(
    //     `sample/get_all_season_by_buyer_year_from_sample/${encodeURIComponent(
    //       buyer
    //     )}/${encodeURIComponent(year)}`
    //   )
    //   .then((res) => {}
        
  };

  const resetForm = (e) => {
    setFromDates("");
    setToDates("");
    setSelectedBuyer({ value: "", label: "" });
    setSelectedReq({ value: "", label: "" });
  };

  const handleViews = () => {
    debugger;
    const fromDates = fromdates ? fromdates : '0';
    const toDates = todates ? todates : '0';
    const buyerId = selectedBuyer.value ? selectedBuyer.value : '0';
    const reqId = selectedReq.value ? selectedReq.value : '0';

    debugger;
    // if (fromDates && toDates) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "Sample/InternalMovement/MovementReport.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromDates=" +
        fromDates +
        "&toDates=" +
        toDates +
        "&buyerId=" +
        buyerId +
        "&reqId=" +
        reqId
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    // } else {
    //   toast.error("Please Select All The Required Fields...!!!");
    // }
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
            <div className="form-row col-md-6  bg-white mt-2 p-3">
              <div className="form-group col-md-6 pt-1">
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
              <div className="form-group col-md-6  pt-1">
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
            </div>

            <div className="form-row pt-2">
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Req No:</label>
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
                          options={reqOption}
                          onChange={(e) => {
                            setSelectedReq({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedBuyer({ label: "", value: 0 });
                          }}
                          value={{
                            value: selectedReq.value,
                            label: selectedReq.label,
                          }}
                        />
                      )}
                      name="reqNo"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">Buyer:</label>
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
                            // setSeasonOption([]);
                            // setSelectedSeason({ label: "", value: "" });
                            // setSelectedYear({ label: "", value: "" });

                            handleChangeBuyer(e.value, "0");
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

            <div className="form-row pt-2">
              <div className="form-group col-md-12">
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

export default InternalMovementReport;
