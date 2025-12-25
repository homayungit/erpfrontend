import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { blue, green } from "@material-ui/core/colors";

function SmpLinewiseStyleAllocation() {
  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    todate: Yup.string().required("Please Select"),
    // todate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();
  const [isShow, setIsShow] = useState(false);

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });

  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);

  const [year, setYear] = useState([]);
  const [month, setMonth] = useState([]);
  const [week, setWeek] = useState([]);
  const [selectedWeek, setSelectedWeek] = useState({ value: "", label: "" });

  const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
  const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });
  const [buyer, setBuyer] = useState([]);
  var Year = "";
  var Month = "";
  const [sampleLineOption, setSampleLineOption] = useState([]);
  const [selectedSampleLine, setSelectedSampleLine] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [type, setType] = useState("Detailed");

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyer(res.data.res));
  };

  const loadSampleLineName = (companyid) => {
    instance
      .post(
        `SamplePlanning/get_listlist_by_company/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => {
        setSampleLineOption(res.data.res);
      });
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const handleTypeChange = (e) => {
    setType(e.target.value);
  };

  const getYear = () => {
    instance.post("Common/GetYear").then((res) => {
      setYear(res.data.res);
      var data = res.data.res;
      var date = new Date().toLocaleString("en-us", {
        month: "long",
        year: "numeric",
        day: "numeric",
      });

      data.forEach((element) => {
        if (element.label === date.split(" ")[2]) {
          debugger;
          handlemonth(element.label);
          setSelectedYear({ value: element.value, label: element.label });
        }
      });
    });
  };

  const handlemonth = (Year) => {
    instance.post("Common/GetMonth").then((res) => {
      setMonth(res.data.res);
      var data = res.data.res;
      var date = new Date().toLocaleString("en-us", {
        month: "long",
        year: "numeric",
        day: "numeric",
      });

      data.forEach((element, idx) => {
        if (element.label === date.split(" ")[0]) {
          Month = element.label;
          setSelectedMonth({ value: element.value, label: element.label });
          if (Year && Month) {
            instance
              .post(
                `Common/getWeek/${encodeURIComponent(
                  Year
                )}/${encodeURIComponent(Month)}`
              )
              .then((res) => setWeek(res.data.res));
          }
        }
      });
    });
  };

  const handleWeek = (month) => {
    if (selectedYear.label && selectedMonth.label) {
      debugger;
      instance
        .post(
          `Common/getWeek/${encodeURIComponent(
            selectedYear.label
          )}/${encodeURIComponent(month.label)}`
        )
        .then((res) => setWeek(res.data.res));
    }
  };

  const resetForm = (e) => {
    e.preventDefault();
    setSelectedSampleLine({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelecteCompany({ label: "", value: "" });
    setSelecteFloor({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setFromDate(null);
    setToDate(null);
    reset({ buyer: null, fromdate: null, todate: null });
  };

  const inputStyle2 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  useEffect(() => {
    loadCompany();
    loadBuyerOptions();
    getYear();
  }, []);

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", floor: "" });

    return instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (seasonId) => {
    var buyerId = selectedBuyer.value || 0;
    instance
      .post(
        `Common/GetIeStyleBuyerSeason/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handelDateChange = (e) => {
    setFromDate(e.target.value);
  };

  const handelCloseDateChange = (e) => {
    setToDate(e.target.value);
  };

  // const { register, control, handleSubmit, errors, reset, getValues } = useForm(
  //     {
  //         mode: "onTouched",
  //     }
  // );

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const viewReport = () => {
    var companyid = selectedCompany.value || "0";
    var buyerid = selectedBuyer.value || "0";
    var sampleLineId = selectedSampleLine.value || "0";
    var seasonid = selectedSeason.value || "0";
    var styleid = selectedStyle.value || "0";
    var vType = type;

    var endPoint =
      vType === "Detailed"
        ? "Sample/LineWiseStyleAllocationDetails/LineWiseStyleAllocationDetails.aspx?"
        : "Sample/LineWiseStyleAccocation/LineWiseStyleAccocation.aspx?";
    if (fromdate && todate) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + endPoint;
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&frommonth=" +
        fromdate +
        "&tomonth=" +
        todate +
        "&buyerId=" +
        buyerid +
        "&companyId=" +
        companyid +
        "&sampleLineId=" +
        sampleLineId +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        styleid +
        "&type=" +
        vType;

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

  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div className="card-body">
            <div className="form-row">
              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Company :</label>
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
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={company ? company : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedSampleLine({
                                  label: "",
                                  value: "",
                                }),
                                setSelecteCompany({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadSampleLineName(val.value)
                              )
                            }
                            value={{
                              label: selectedCompany.label,
                              value: selectedCompany.value,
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Sample Line : </label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="unitnameid"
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
                          options={sampleLineOption ? sampleLineOption : []}
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              setSelectedSampleLine({
                                label: val.label,
                                value: val.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedSampleLine.label,
                            value: selectedSampleLine.value,
                          }}
                          defaultValue={{
                            label: selectedSampleLine.label,
                            value: selectedSampleLine.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Buyer :</label>
                    <div className="col-md-8 ">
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
                            options={buyer ? buyer : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedBuyer({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedStyle({ label: "", value: "" }),
                                handleChangeBuyer(val.value),
                                setSelectedSeason({ label: "", value: "" })
                              )
                            }
                            value={{
                              label: selectedBuyer.label,
                              value: selectedBuyer.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="buyerId"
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
                            options={seasonOption ? seasonOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedSeason({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setStyleOption([]),
                                setSelectedStyle({ label: "", value: "" }),
                                loadStyle(val.value)
                              )
                            }
                            value={{
                              label: selectedSeason.label,
                              value: selectedSeason.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Style :</label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="buyerId"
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
                            options={styleOption ? styleOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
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
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">From Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      //defaultValue={fromdate}
                      value={fromdate}
                      onChange={handelDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">To Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todate}
                      onChange={handelCloseDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3 p-0 m-0">
                <div className="row p-0 m-0">
                  <div className="col-lg-4 text-right">View Type :</div>
                  <div className="col-lg-8 p-0 pt-1 m-0">
                    <input
                      type="radio"
                      value="Detailed"
                      checked={type === "Detailed"}
                      onChange={handleTypeChange}
                    />{" "}
                    <span
                      style={{
                        color: "green",
                        fontWeight: "bold",
                        fontSize: "12px",
                      }}
                    >
                      Detailed
                    </span>
                    <input
                      style={{ marginLeft: "10px" }}
                      type="radio"
                      value="Portrait"
                      checked={type === "Portrait"}
                      onChange={handleTypeChange}
                    />{" "}
                    <span
                      style={{
                        color: "blue",
                        fontWeight: "bold",
                        fontSize: "12px",
                      }}
                    >
                      Portrait
                    </span>
                    <input
                      style={{ marginLeft: "10px" }}
                      type="radio"
                      value="Landscape"
                      checked={type === "Landscape"}
                      onChange={handleTypeChange}
                    />{" "}
                    <span
                      style={{
                        color: "gray",
                        fontWeight: "bold",
                        fontSize: "12px",
                      }}
                    >
                      Landscape
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="pull-right">
                  <ul className="list-inline">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={viewReport}
                        className="btn btn-primary"
                        style={{ borderRadius: "4px" }}
                      >
                        <i className="fa fa-search"></i>View
                      </button>
                    </li>
                    <li className="list-inline-item">
                      <button
                        type="reset"
                        onClick={resetForm}
                        className="btn btn-danger"
                        style={{ borderRadius: "4px" }}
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
    </>
  );
}

export default SmpLinewiseStyleAllocation;
