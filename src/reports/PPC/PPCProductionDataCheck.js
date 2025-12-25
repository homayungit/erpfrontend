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

function PPCProductionDataCheck() {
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

  const [hourOption, setHourOption] = useState(null);
  const [selectedHourOption, setSelectedHourOption] = useState({
    label: "",
    value: "",
  });

  const [year, setYear] = useState([]);
  const [month, setMonth] = useState([]);
  const [week, setWeek] = useState([]);
  const [selectedWeek, setSelectedWeek] = useState({ value: "", label: "" });

  const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
  const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });
  const [buyer, setBuyer] = useState([]);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  var Year = "";
  var Month = "";
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyer(res.data.res));
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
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
              .post(`Common/getWeek/${
                encodeURIComponent(Year)}/${
                  encodeURIComponent(Month)}`)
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
        .post(`Common/getWeek/${
          encodeURIComponent(selectedYear.label)}/${
            encodeURIComponent(month.label)}`)
        .then((res) => setWeek(res.data.res));
    }
  };

  const resetForm = (e) => {
    e.preventDefault();

    setSelecteCompany({ label: "", value: "" });
    setSelecteFloor({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedHourOption({ label: "", value: "" });
    setFromDate(null);
    reset({ buyer: null, fromdate: null, todate: null });
  };

  const loadHour = () => {
    return instance
      .post(`Common/get_production_hour`)
      .then((res) => setHourOption(res.data.res));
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
    loadHour();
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
      .post(`Common/getFloorByCompany/${
        encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handelDateChange = (e) => {
    setFromDate(e.target.value);
  };

  const handelCloseDateChange = (e) => {
    // setToDate(e.target.value);
  };

  // const { register, control, handleSubmit, errors, reset, getValues } = useForm(
  //     {
  //         mode: "onTouched",
  //     }
  // );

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
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const viewReport = () => {
    debugger;
    var companyId = selectedCompany.value ? selectedCompany.value : "";
    var floorId = selectedFloor.label === undefined ? 0 : selectedFloor.label;
    var date = fromdate ? fromdate : "";
    var hour = selectedHourOption.value ? selectedHourOption.value : 0;

    if (companyId && floorId && date && hour) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "PPC/ProductionDataCheck/ProductionDataCheck.aspx?";

      src =
        src +
        "tkcnfrce=" +
        Token +
        "&companyId=" +
        companyId +
        "&floorId=" +
        floorId +
        "&date=" +
        date +
        "&hour=" +
        hour;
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
                    <label className="col-md-4  control-label required">
                      Factory :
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
                                setSelecteCompany({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadFloor(val.label)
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Floor :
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
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">Date: </label>
                  </div>
                  <div className="col-lg-5">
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Hour:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={hourOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedHourOption({
                              label: e.label,
                              value: e.value,
                            });
                            // setData([]);
                          }}
                          value={{
                            value: selectedHourOption.value,
                            label: selectedHourOption.label,
                          }}
                        />
                      )}
                      name="line"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="pull-right">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={viewReport}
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
                        // type="reset"
                        // className="btn btn-danger"
                        // onClick={resetForm}
                        // data-toggle="tooltip"
                        // data-placement="Reset"
                        // title="Reset"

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
    </>
  );
}

export default PPCProductionDataCheck;
