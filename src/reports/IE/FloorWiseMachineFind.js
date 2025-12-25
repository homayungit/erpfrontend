import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
require("../../../src/views/Store/GrnIssue/issue.css");
require("../IE/styles.css");

function FloorWiseMachineFind() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const globalValue = useContext(GlobalValue);

  const [date, setDate] = useState(null);

  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });



  useEffect(() => {
    loadFloor(0);
  }, []);

  // const loadCompany = () => {
  //   return instance
  //     .post("Common/GetDropDownCompany")
  //     .then((res) => setCompanyValue(res.data.res));
  // };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });
    return instance
      .post(`Common/GetCompanyWiseFloow/${
        encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };

  const handleView = () => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "IE/FloorWiseMachineFind/FloorWiseMachineFind.aspx?";

    var floor = selectedFloor.label;
    if (date && floor) {
      src = src + "tkcnfrce=" + Token + "&date=" + date + "&floor=" + floor;
      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please select all required fields...");
    }
  };

  const resetForm = (e) => {
    e.preventDefault();
    setDate("");
    setSelecteFloor({ label: "", value: "" });

    setFloor(null);
  };

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div
          //  id="collapseOne" className="collapse show" aria-labelledby="headingOne" data-parent="#accordion"
          >
            <div className="card-body">
              <div
                style={{ background: "#b6e2b6", paddingTop: "5px" }}
                className="form-row"
              >
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Date: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={date}
                        // value={fromdate}
                        onChange={(e) => {
                          setDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required"> Floor: </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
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
                            options={floor ? floor : []}
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                setSelecteFloor({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFloor.label,
                              value: selectedFloor.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-12">
                      <ul className="list-inline mb-1 pull-right">
                        <li className="list-inline-item">
                          <button
                            className="btn btn-primary"
                            onClick={handleView}
                            data-placement="top"
                            data-toggle="collapse"
                            data-target="#collapseOne"
                            aria-expanded="true"
                            aria-controls="collapseOne"
                          >
                            <i className="fa fa-search"></i>
                            Find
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
                      </ul>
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
export default FloorWiseMachineFind;
