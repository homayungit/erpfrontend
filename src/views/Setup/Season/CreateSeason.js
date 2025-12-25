import React, { useContext, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { Controller } from "react-hook-form";
import Select from "react-select";

function CreateSeason() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const schema = Yup.object().shape({
    id: Yup.string(),
    mainseasonname: Yup.string().required("Season Name is required"),
    seasonname: Yup.string().required("Factory Season is required"),
    // year: Yup.string().required("Year is required"),
    remarks: Yup.string(),
  });
  function resetForm(e) {
    //e.preventDefault();
    setYearOption([]);
    setSelectedYear({ label: "", value: "" });
    loadYearOptions();
    reset();
  }
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: "" });
  const [year, setYear] = useState();
  const [fromdate, setFromDate] = useState();
  const [todate, setToDate] = useState();

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const onSubmit = async (data) => {
    data.year = selectedYear?.label;
    if (data.year == null) {
      toast.error("Please select Year...");
      return;
    }
    var fdata = {
      seasonname: data.seasonname,
      mainseasonname: data.mainseasonname,
      remarks: data.remarks,
      year: data.year,
      ...globalValue,
    };

    await instance
      .post("Season/CreateUpdate", JSON.stringify(fdata))
      .then(
        (res) =>
          res.data.res == "Duplicate found"
            ? toast.success(res.data.res)
            : toast.success("Saved"),
        resetForm()
      )
      .catch((error) => console.log(error));
  };

  const loadYearOptions = () => {
    return instance
      .post("Common/GetYear")
      .then((res) => setYearOption(res.data.res));
  };

  useEffect(() => {
    getDate();
    loadYearOptions();
  }, []);

  const getDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());
    setYear(year);
  };

  useEffect(() => {
    yearOption?.map((yr) => {
      if (yr.label == year) {
        setSelectedYear({ label: yr.label, value: yr.value });
      }
    });
  }, [year, yearOption]);

  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-5">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Year :
                </label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="year"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        options={yearOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedYear({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedYear.value,
                          label: selectedYear.label,
                        }}
                        ref={register}
                      />
                    )}
                  />
                  {errors.year && (
                    <span style={{ color: "hotpink" }}>
                      {errors.year.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Season Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="mainseasonname"
                    placeholder="Enter Season Name"
                    ref={register}
                  />
                  {errors.mainseasonname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.mainseasonname.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Factory Season:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="seasonname"
                    placeholder="Enter Factory Season"
                    ref={register}
                  />
                  {errors.seasonname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.seasonname.message}
                    </span>
                  )}
                </div>
              </div>
              {/* 
              <div className="row form-group">
                <label className="col-md-3 control-label required">
                  Range:
                </label>
                <div className="col-md-8 d-flex align-items-center gap-2">
                  <input
                    type="month"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    value={fromdate || ""}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      setToDate("");
                    }}
                    ref={register}
                  />
                  <span>To</span>
                  <input
                    type="month"
                    style={inputStyle}
                    name="todate"
                    id="todate"
                    value={todate || ""}
                    onChange={(e) => {
                      setToDate();
                      if (e.target.value >= fromdate) setToDate(e.target.value);
                      else toast.error("Enter Correct Date !");
                    }}
                    ref={register}
                  />
                </div>
              </div> */}

              <div className="row form-group">
                <label className="col-md-3  control-label">Remarks:</label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    placeholder="Enter Remarks"
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row form-group">
          <div className="col-lg-5 ">
            <ul className="list-inline m-0 pull-right">
              <li className="list-inline-item">
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                >
                  <i className="fa fa-floppy-o"></i> Save
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CreateSeason;
