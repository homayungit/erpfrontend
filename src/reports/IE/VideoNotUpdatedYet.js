import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";
import ToastLoad from "src/reusable/ToastLoad";

function VideoNotUpdatedYet() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState(null);

  const [styleValue, setStyleValue] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [partOption, setPartOption] = useState(null);
  const [selectedPart, setSelectedPart] = useState({
    label: "",
    value: "",
  });

  const inputStyle = {
    width: "100%",
    height: "36px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  debugger;
  useEffect(() => {
    loadBuyerOptions();
  }, []);
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyerStyleVideo")
      .then((res) => setBuyerOption(res.data.res));
  };

  const { register, control, errors, reset, getValues, setValue } = useForm({
    mode: "onTouched",
  });

  const handleChangeBuyer = (value) => {
    // console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);

    setSelectedPart({ label: "", value: "" });
    setPartOption(null);

    var id = value;
    instance
      .post(`Common/GetDropDownStylebyBuyerIdStyleVideo/${id}`)
      .then((res) => {
        setStyleValue(res.data.res);
      });
    //console.log(styleValue);
  };
  const handleChangeStyle = (value) => {
    setSelectedPart({ label: "", value: "" });
    setPartOption(null);
    var styleid = value;
    instance
      .post(
        `ProcessBulletIn/GetStylePartStyleVideo/${
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(styleid)}`
  )
      .then((res) => {
        setPartOption(res.data.res);
      });
  };
  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });

    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);

    setSelectedPart({ label: "", value: "" });
    setPartOption(null);
  };

  debugger;
  const handleViews = () => {
    const buyerid = selectedBuyer.value;
    const styleid = selectedStyle.value;
    const partName = selectedPart.label ? selectedPart.label : "0";

    if (buyerid && styleid) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "IE/VideoNotUpdatedYet/VideoNotUpdatedYet.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerid=" +
        buyerid +
        "&styleid=" +
        styleid +
        "&partName=" +
        partName;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  return (
    <>
      <ToastLoad />

      <div id="accordion">
        <div className="card">
          <div>
            <div className="card-body">
              <div className="form-row">
                <div className="col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-5  control-label required">
                        Buyer :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="buyerId"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              classNamePrefix="select"
                              cacheOptions
                              defaultOptions
                              styles={{
                                // Fixes the overlapping problem of the component
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={buyerOption ? buyerOption : ""}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  handleChangeBuyer(val.value),
                                  setSelectedBuyer({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedBuyer.label,
                                value: selectedBuyer.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-5 control-label required">
                        Style:
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="styleId"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              classNamePrefix="select"
                              cacheOptions
                              defaultOptions
                              styles={{
                                // Fixes the overlapping problem of the component
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={styleValue ? styleValue : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  handleChangeStyle(val.value),
                                  setSelectedStyle({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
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
                </div>{" "}
                <div className="col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label ">
                        Part Name:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="styleId"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              classNamePrefix="select"
                              cacheOptions
                              defaultOptions
                              styles={{
                                // Fixes the overlapping problem of the component
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={partOption ? partOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedPart({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedPart.label,
                                value: selectedPart.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className=" col-lg-12 pull-left">
                    <ul className="list-inline mb-1 pull-left">
                      <li className="list-inline-item">
                        <button
                          disabled=""
                          type="submit"
                          onClick={() => handleViews()}
                          className="btn btn-primary"
                          data-placement="top"
                          title="View"
                          data-toggle="collapse"
                          data-target="#collapseOne"
                          aria-expanded="true"
                          aria-controls="collapseOne"
                        >
                          <i className="fa fa-search"></i>View
                        </button>
                      </li>

                      <li className="list-inline-item">
                        <button
                          type="reset"
                          className="btn btn-danger"
                          onClick={resetForm}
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
    </>
  );
}

export default VideoNotUpdatedYet;
