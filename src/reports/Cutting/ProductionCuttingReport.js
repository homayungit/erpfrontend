import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function ProductionCuttingReport() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();
  const [isShow, setIsShow] = useState(false);
  const [fromdate, setFromDate] = useState(null);
  const [closedate, setToDate] = useState(null);
  const [isFinal, setIsFinal] = useState(0);
  const [year, setYear] = useState([]);
  const [month, setMonth] = useState([]);
  const [week, setWeek] = useState([]);
  const [showStatus, setShowStatus] = useState(false);
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [selectedWeek, setSelectedWeek] = useState({ value: "", label: "" });

  const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
  const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });
  const [buyer, setBuyer] = useState([]);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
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

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyer(res.data.res));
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
    getYear();
    setSelectedBuyer({ label: "", value: "" });
    setSelectedWeek({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setFromDate("");
    setToDate("");
    setSelectedJobs({ label: "", value: "" });
    setSelectedLine({ label: "", value: "" });
    setShowStatus(false);
  };
  const handelDateChange = (e) => {
    setFromDate(e.target.value);
  };

  const handelCloseDateChange = (e) => {
    handleChangeWeek(e.target.value);
    setToDate(e.target.value);
  };

  useEffect(() => {
    // loadBuyerOptions();
    getYear();
  }, []);

  const handleChangeWeek = (value) => {
    instance
      .post(
        `ppc_linewise_output/get_planned_buyer_by_year_month_week/${fromdate}/${value}`
      )
      .then((res) => setBuyer(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(
        `ppc_linewise_output/get_planned_season_by_year_month_week/${fromdate}/${closedate}/${value}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const handelChangeJobCuttingStatus = (e) => {
    if (e.target.checked == true) {
      setIsFinal(1);
    } else {
      setIsFinal(0);
    }
  };

  const handelJobCuttingStatus = () => {
    debugger;
    if (selectedJobs.value) {
      const masterData = {};
      masterData.id = 0;
      masterData.jobid = selectedJobs.value;
      masterData.isreadyforcutting = isFinal;

      const master = { ...masterData, ...globalValue };
      console.log(master);

      instance
        .post("CuttingRoomMagt/CreateJobChangeHistory", JSON.stringify(master))
        .then((response) => {
          var resl = response.data.res;
          if (parseInt(resl)) {
            SendDataToHo(selectedJobs.value);
            if (isFinal == 1) {
              toast.success("This job is ready for Cutting");
            } else {
              toast.warn("This job is cutting status has changed.");
            }
          } else {
            toast.error("Please select a job First.");
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select a job First.");
    }
  };
  const SendDataToHo = (Jobid) => {
    debugger;
    if (Jobid) {
      return instance
        .post(`PlanningDashboard/get_planned_po_list_by_planid_for_ho/${Jobid}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
        });
    }
  };
  const handleChangeBuyerGetjobs = (value) => {
    var season = value;
    instance
      .post(
        `ppc_linewise_output/get_planned_jobs/${fromdate}/${closedate}/${selectedBuyer.value}/${season}`
      )
      .then((res) => setJobs(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    instance
      .post(
        `Laycutting/Get_cutting_Brand_By_Buyer/${encodeURIComponent(buyerId)}`
      )
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBrand = (brandId) => {
    // setSelectedStyle({ label: "", value: "" });
    // setStyleOption(null);
    var buyer = selectedBuyer.value;
    instance
      .post(
        `Laycutting/GetCuttingBuyerWiseSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (value) => {
    var season = value;
    instance
      .post(
        `ppc_linewise_output/get_line_planned_by/${fromdate}/${closedate}/${selectedBuyer.value}/${season}`
      )
      .then((res) => setLine(res.data.res));
  };

  const viewReport = () => {
    debugger;
    if (fromdate && closedate && selectedBuyer.value && selectedSeason.value) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Cutting/LinewiseCutting/LinewiseCutting.aspx?";
      debugger;
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&todate=" +
        closedate +
        "&buyerId=" +
        selectedBuyer.value +
        "&season=" +
        selectedSeason.value +
        "&floor=" +
        selectedLine.label +
        "&jobsid=" +
        selectedJobs.value +
        "&brandid=" +
        selectedBrand.value;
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">To Date: </label>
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
              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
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
                            options={buyer ? buyer : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedBuyer({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadBrand(val.value),
                                // handleChangeBuyer(val.value),

                                setSeason(null),
                                setSelectedSeason({ label: "", value: "" }),
                                setLine(null),
                                setSelectedLine({ label: "", value: "" }),
                                setJobs(null),
                                setSelectedJobs({ label: "", value: "" })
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Brand:</label>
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
                          options={brandOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });

                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });

                            handleChangeBrand(e.value);
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Season:</label>
                  </div>
                  <div className="col-lg-7    ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={season}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeSeason(e.value);
                            handleChangeBuyerGetjobs(e.value);
                            setJobs(null);
                            setSelectedJobs({ label: "", value: "" });
                            setLine(null);
                            setSelectedLine({ label: "", value: "" });
                          }}
                          value={{
                            //how to access label here?
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          // defaultValue={{
                          //     //how to access label here?
                          //     value: selectedSeason.value,
                          //     label: selectedSeason.label,
                          // }}
                        />
                      )}
                      name="season"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Floor:</label>
                  </div>
                  <div className="col-lg-7    ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={line}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedLine({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            //how to access label here?
                            value: selectedLine.value,
                            label: selectedLine.label,
                          }}
                          // defaultValue={{
                          //     //how to access label here?
                          //     value: selectedSeason.value,
                          //     label: selectedSeason.label,
                          // }}
                        />
                      )}
                      name="season"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Jobs:</label>
                  </div>
                  <div className="col-lg-7    ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={jobs}
                          onChange={(e) => {
                            onChange(e.label);
                            setShowStatus(true);
                            setSelectedJobs({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            //how to access label here?
                            value: selectedJobs.value,
                            label: selectedJobs.label,
                          }}

                          // defaultValue={{
                          //     //how to access label here?
                          //     value: selectedSeason.value,
                          //     label: selectedSeason.label,
                          // }}
                        />
                      )}
                      name="season"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <br></br> <br></br> <br></br>
              <div className="col-md-3">
                {showStatus ? (
                  <div className="pull-right">
                    <ul
                      className="list-inline m-0"
                      style={{
                        background: "palevioletred",
                        paddingLeft: "20px",
                      }}
                    >
                      <li className="list-inline-item">
                        <div className="row form-group">
                          <label className="col-md-8  control-label p-0">
                            <b>Update Status:</b>
                          </label>
                          <div className="col-lg-4">
                            <input
                              style={{ height: "20px", width: "20px" }}
                              type="checkbox"
                              id="isFinal"
                              checked={isFinal === 1 ? "checked" : ""}
                              onChange={handelChangeJobCuttingStatus}
                            />
                          </div>
                        </div>
                      </li>
                      <li className="list-inline-item">
                        <button
                          type="reset"
                          onClick={handelJobCuttingStatus}
                          className="btn btn-success"
                          data-toggle="tooltip"
                          data-placement="Ready For Cutting"
                          title="Reset"
                        >
                          <i className="fa fa-check-double"></i>Ready For
                          Cutting
                        </button>
                      </li>
                    </ul>
                  </div>
                ) : null}
              </div>
              <div className="col-md-8">
                <div className="pull-right">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        style={{ borderRadius: "4px" }}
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
                        style={{ borderRadius: "4px" }}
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

export default ProductionCuttingReport;
