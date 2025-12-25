import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import { LineOutlined } from "@ant-design/icons";
function PPMeetingReport() {
    const ClearIndicatorStyles = (base, state) => ({
      ...base,
      cursor: "pointer",
      color: state.isFocused ? "blue" : "black",
    });
  
    const inputStyle = {
      width: "100%",
      height: "30px",
      border: "1px solid #ced4da",
      borderRadius: "0.25rem",
      color: "black",
      backgroundColor: "white",
    };
    const { register, control, handleSubmit, errors, reset, getValues } = useForm(
        {
          mode: "onTouched",
        }
      );
    const globalValue = useContext(GlobalValue);
  
    const history = useHistory();
    const backToList = () => {
      history.goBack();
      reset();
    };

    const [isdeletePermit, setIsdeletePermit] = useState(null);
    const [buyerOption, setBuyerOption] = useState();
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  
    const [reqOption, setReqOption] = useState();
    const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  
    const [seasonOption, setSeasonOption] = useState([]);
    const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  
    const [styleOption, setStyleOption] = useState([]);
    const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
    
    const [fromdate, setFromDate] = useState(null);
  
    const [toDate, setToDate] = useState(null);
  
 

    useEffect(() => {
        loadBuyerOptions();
      }, []);
  const resetForm = (e) => {
    // e.preventDefault();
    setFromDate("");
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    loadBuyerOptions();
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

    const handleChangeBuyer = (val) => {
        setSelectedSeason({ label: "", value: 0 });
        setSelectedStyle({ label: "", value: 0 });
        setStyleOption([]);
        instance
          .post(`Common/buyerwiseseason/${
            encodeURIComponent(val)}`)
          .then((res) => setSeasonOption(res.data.res));
      };
      
  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleViews = () => {
    debugger;
    var buyerid = selectedBuyer.value === undefined ? "0" : selectedBuyer.value;
    var seasonid =
      selectedSeason.value === undefined ? "0" : selectedSeason.value;
    var styleid = selectedStyle.value === undefined ? "0" : selectedStyle.value;

    if (fromdate  && toDate) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Merchandising/Production/PP_Meeting/PP_Meeting.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromDate=" +
        fromdate +
        "&toDate=" +
        toDate +
        "&buyerid=" +
        buyerid +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        styleid;
      //Create a dynamic iframe here and append this to div tag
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
     <div>
     <ToastLoad />
     <div id="accordion">
      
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
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        // defaultValue={fromdate}
                        value={fromdate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                          //   loadReqOptions(e.target.value);
                          //   loadReqOptions(e.target.value);
                          //   setSelectedReq({ label: "", value: 0 });
                          //   setSelectedBuyer({ label: "", value: 0 });
                          //   setSelectedSeason({ label: "", value: 0 });
                          //   setSelectedStyle({ label: "", value: 0 });
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        To Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="toDate"
                        id="toDate"
                        // defaultValue={fromdate}
                        value={toDate}
                        onChange={(e) => {
                          setToDate(e.target.value);
                          //   loadReqOptions(e.target.value);
                          //   loadReqOptions(e.target.value);
                          //   setSelectedReq({ label: "", value: 0 });
                          //   setSelectedBuyer({ label: "", value: 0 });
                          //   setSelectedSeason({ label: "", value: 0 });
                          //   setSelectedStyle({ label: "", value: 0 });
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label ">Buyer:</label>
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
                              handleChangeBuyer(e.value);
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });

                              setSeasonOption([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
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
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label ">
                        Season:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                handleChangeSeason(e.value);

                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label ">
                        Style :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={styleOption}
                              onChange={(e) => {
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });

                               // handleChangeStyle(e.value);
                               
                              }}
                              value={{
                                value: selectedStyle.value,
                                label: selectedStyle.label,
                              }}
                            />
                          )}
                          ref={register}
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
                          //disabled={btnDisable}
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
     </div>
    </>
   
  )
}

export default PPMeetingReport


