import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";

function JobWiseCutNumberCheck() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const [jobOption, setJobOption] = useState();
  const [selectedJobs, setSelectedJobs] = useState({ label: "", value: "" });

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
    loadJobOptions("0");
  }, []);

  const loadJobOptions = async (jobtitle) => {
    // debugger;
    var jobs = (jobtitle = "" ? "0" : jobtitle ? jobtitle : "0");
    return await instance
      .post(`Common/GetDropDownJob/${
        encodeURIComponent(jobs)}`)
      .then((res) => setJobOption(res.data.res))
      .catch((err) => {
        debugger;
        console.log(err);
      });
  };

  const resetForm = (e) => {
    setJobOption([]);
    setSelectedJobs({ label: "", value: "" });
    loadJobOptions("0");
  };
  const handleViews = () => {
    const jobid = selectedJobs.value;

    debugger;
    if (jobid) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Cutting/JobWiseCutNumberCheck/JobWiseCutNumberCheck.aspx?";
      src = src + "tkcnfrce=" + Token + "&jobid=" + jobid;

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
                    <label className="control-label required">Jobs:</label>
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
                          options={jobOption ? jobOption : []}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedJobs({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          onInputChange={(e, value) => {
                            // debugger;
                            if (value !== "") {
                              loadJobOptions(e);
                              // loadJobOptions(e == "" ? "0" : e);
                            }
                          }}
                          value={{
                            value: selectedJobs.value,
                            label: selectedJobs.label,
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

export default JobWiseCutNumberCheck;
