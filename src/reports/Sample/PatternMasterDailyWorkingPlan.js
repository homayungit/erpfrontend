import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import { format } from 'date-fns';

function PatternMasterDailyWorkingPlan() {

  const { register, control } = useForm({
    mode: "onTouched",
  });
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    zIndex: 9999,
  };

  const [fromdates, setFromDates] = useState('');
  const [todates, setToDates] = useState('');
  const [patternMasterOptions, setPatternMasterOptions] = useState([]);
  const [selectedPatternMaster, setSelectedPatternMaster] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    setFromDates(format(new Date(), 'yyyy-MM-dd'));
    setToDates(format(new Date(), 'yyyy-MM-dd'));
    patternMaster();
  }, []);

  const patternMaster = () => {
    instance
      .post(`sample/get_all_pattern_master`)
      .then((res) => {
        debugger
        setPatternMasterOptions(res.data.res);
      });
  };

  const handleViews = () => {
    var Token = localStorage.getItem("token");
    var fdt = fromdates ? fromdates : "0";
    var tdt = todates ? todates : "0";
    var patternMasterId = selectedPatternMaster.value ? selectedPatternMaster.value : "0";

    var src = ReportBaseURL + "Sample/PatternMasterDailyWorkingPlan/PatternMasterDailyWorkingPlan.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&fromDate=" +
      fdt +
      "&toDate=" +
      tdt +
      "&patternMasterId=" +
      patternMasterId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();

  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">

            <div className="form-group col-md-3">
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
                    value={fromdates}
                    onChange={(e) => {
                      if (todates && e.target.value > todates) {
                        toast.error("From Date Must Be Equal or Smaller Then To Date !");
                        setFromDates(todates);
                        return;
                      }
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
                <div className="col-lg-8">
                  <input
                    type="date"
                    style={inputStyle}
                    name="todate"
                    id="todate"
                    value={todates}
                    onChange={(e) => {
                      if (fromdates && e.target.value < fromdates) {
                        toast.error("To Date Must Be Equal or Bigger Then From Date !");
                        setToDates(fromdates);
                        return;
                      }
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
                  <label className="control-label ">Pattern Master:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        style={inputStyle}
                        options={patternMasterOptions}
                        onChange={(e) => {
                          setSelectedPatternMaster({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedPatternMaster.value,
                          label: selectedPatternMaster.label,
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
              <div className="form-group justify-content-end">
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
                  <button className="btn btn-danger" onClick={() => {
                    setFromDates(format(new Date(), 'yyyy-MM-dd'));
                    setToDates(format(new Date(), 'yyyy-MM-dd'));
                    setSelectedPatternMaster({ label: "", value: "" });
                  }}>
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

export default PatternMasterDailyWorkingPlan;
