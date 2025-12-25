import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function StyleWiseSeasonFind() {
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  console.log(styleOption);
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();
  const [isShow, setIsShow] = useState(false);
  const [fromdate, setFromDate] = useState(null);
  const [closedate, setToDate] = useState(null);
  const [seasonOption, setSeasonOption] = useState();
  const [selectedSeason, setSelectedSeason] = useState({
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
  // const [season, setSeason] = useState(null);
  // const [selectedSeason, setSelectedSeason] = useState({
  //   label: "",
  //   value: "",
  // });
  const [line, setLine] = useState(null);
  const [selectedLine, setSelectedLine] = useState({ label: "", value: "" });
  var Year = "";
  var Month = "";

  const [jobs, setJobs] = useState(null);
  const [selectedJobs, setSelectedJobs] = useState({ label: "", value: "" });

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

  // const handleChangeSeason = (value) => {
  //   debugger;
  //   var buyer = selectedBuyer.value;
  //   instance
  //     .post(`Common/get_cutting_style/${buyer}/${value}`)
  //     .then((res) => setStyleOption(res.data.res));
  // };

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
    getYear();

    // setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });

    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });

    // setSeason([]);
    // setSelectedSeason({ lable: "", value: "" });

    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });

    setFromDate("");
    setToDate("");
  };
  const handelDateChange = (e) => {
    setFromDate(e.target.value);
  };

  const handelCloseDateChange = (e) => {
    debugger;
    if (
      e.target.value === null ||
      (e.target.value === "" && fromdate === null) ||
      (fromdate === "" && fromdate > e.target.value)
    ) {
      toast.warn("From Date cannot be grater then To Date");
      return;
    } else {
      //loadStyleOptions(fromdate, e.target.value);
      loadBuyerOptions();
      handleChangeWeek(e.target.value);
      setToDate(e.target.value);
    }
  };

  const inputStyle2 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  useEffect(() => {
    loadBuyerOptions();
    getYear();
    // loadStyleOptions();
  }, []);

  const loadSeasonOptions = (buyerId) => {
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });

    return instance
      .post(`Common/get_season_by_buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeWeek = (value) => {
    debugger;
    if (
      value === null ||
      (value === "" && fromdate === null) ||
      (fromdate === "" && fromdate > value)
    ) {
      toast.warn("From Date cannot be grater then To Date");
      return;
    } else {
      instance
        .post(`Common/get_style_by_ship_date/${
          encodeURIComponent(fromdate)}/${
            encodeURIComponent(value)}`)
        .then((res) => setStyleOption(res.data.res));
    }
  };

  const loadBuyerOptions = () => {
    debugger;
    return instance
      .post("Common/get_buyer_for_buyer_wise_style_found")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value, style) => {
    debugger;
    var buyerId = value;
    // var buyerId = selectedBuyer.value;
    var style = style;
    // var seasonId = value;
    instance
      .post(
        // `Common/get_ie_style_by_buyer_for_buyer_wise_style_found/${buyerId}/${style}/${seasonId}`
        `Common/get_style_by_buyer_for_buyer_wise_style_found/${
          encodeURIComponent(buyerId)}/${
            encodeURIComponent(style)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  // const loadStyleOptions = (fromdate, closedate) => {
  //   debugger;

  //   return instance
  //     .post(`Common/get_style_by_ship_date/${fromdate}/${closedate}/`)
  //     .then((res) => {
  //       var data = res.data.res;
  //       // data.unshift({ value: 0, label: " All " });
  //       setStyleOption(res.data.res);
  //     });
  // };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const viewReport = () => {
    var buyerId = selectedBuyer.value ? selectedBuyer.value : "0";

    var style = selectedStyle.value === undefined ? "0" : selectedStyle.value;
    // debugger;
    if (fromdate && closedate) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "IE/StyleWiseSeasonFind/StyleWiseseason.aspx?";
      // debugger;
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&todate=" +
        closedate +
        "&buyerId=" +
        buyerId +
        "&style=" +
        style;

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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">From Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdate}
                      onChange={handelDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="closedate"
                      id="closedate"
                      value={closedate}
                      onChange={handelCloseDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeBuyer(e.value, 0);
                            // loadSeasonOptions(e.value);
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
              {/* <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Season:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });

                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeBuyer(e.value, 0);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                        />
                      )}
                      name="season"
                      control={control}
                    />
                  </div>
                </div>
              </div> */}
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Style :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="style"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              //handleChangeStyle(e.value);
                            }}
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                handleChangeBuyer(selectedSeason.value, e);
                              }
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="col-md-12">
                <div className="pull-right">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        style={{ borderRadius: "5px" }}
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
                        style={{ borderRadius: "5px" }}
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

export default StyleWiseSeasonFind;
