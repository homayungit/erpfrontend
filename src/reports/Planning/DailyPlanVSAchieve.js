import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function DailyPlanVSAchieve() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);

  const [floorIdOption, setFloorIdOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [lineValue, setLineValue] = useState(null);
  const [lineValueNew, setLineValueNew] = useState(null);

  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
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
    loadFloorId();
    loadLine();
   
  }, []);

  const loadLine = () => {
    debugger;
    return instance
      .post("Common/get_daily_issue_linewise_line")
      .then((res) => {
        setLineValueNew(res.data.res);
        setLineValue(res.data.res);
      });
  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorIdOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };


  const resetForm = (e) => {
    setSelectedFloorId({ value: "", label: "" });
    setFromDates("");
    setToDates("");

    setSelectedLine({ value: "", label: "" });


  };

  const handleViews = () => {
    debugger;
    const fromdate = fromdates;
    const todate = todates;
    const floor = selectedFloorId.label;
    const lineId = selectedLine.value;

    debugger;
    if (fromdate && todate && floor ) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "Planning/DailyPlanVsAchieve/DailyPlanVsAchieve.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&todate=" +
        todate +
        "&floor=" +
        floor +
        "&lineId=" +
        lineId ;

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
                    <label className="control-label required">Floor:</label>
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
                          options={floorIdOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedLine({ label: "", value: "" });
                            setLineValue([]);
                            loadLine();
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFloorId.value,
                            label: selectedFloorId.label,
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
                    <label className="control-label">Line:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          // getOptionLabel={(e) => e.label}
                          // getOptionValue={(e) => e.value}
                          options={lineValue ? lineValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedLine({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedLine.label,
                            value: selectedLine.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-12">
             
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

export default DailyPlanVSAchieve;
