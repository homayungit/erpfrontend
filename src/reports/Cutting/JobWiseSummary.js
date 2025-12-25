import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function JobWiseSummary() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [po, setPo] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  const [jobs, setJobs] = useState(null);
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
    loadBuyerOptions();
    loadFloorId(0);
    loadCompanyOptions();
    // loadJobs();
  }, []);

  const loadCompanyOptions = () => {
    return instance
      .post("Common/get_ppc_company_poly_rpt")
      .then((res) => setCompany(res.data.res));
  };

  const loadFloorId = (value) => {
    debugger;
    const companyId = value ? value : 0;
    return instance
      .post(`Common/get_ppc_floor_poly_rpt/${
        encodeURIComponent(companyId)}`)
      .then((res) => setFloorItemOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/get_jobs_buyer_rpt")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/get_jobs_season_by_buyer_rpt/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (value) => {
    debugger;
    var buyer = selectedBuyer.value;
    instance
      .post(`Common/get_jobs_style_by_buyer_season_rpt/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(value)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (buyer, season, style, jobTitle) => {
    debugger;

    instance
      .post(
        `Common/get_jobs_cutting_job_wise_rpt/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(jobTitle)}`
      )
      .then((res) => setJobs(res.data.res));
    // instance
    //   .post(`Common/get_cutting_po/${buyer}/${season}/${value}`)
    //   .then((res) => setPo(res.data.res));
  };

  const loadJobs = (value) => {
    var jobTitle = value ? value : 0;
    instance
      .post(`Common/get_jobs_cutting_job_wise_rpt/${encodeURIComponent(jobTitle)}`)
      .then((res) => setJobs(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setSeason(null);
    setStyleOption(null);

    setSelectedBuyer({ value: "", label: "  " });
    setSelectedSeason({ value: "", label: "  " });
    setSelectedStyle({ value: "", label: "  " });
    setSelectedFloorId({ value: "", label: "  " });
    setSelectedCompany({ value: "", label: "  " });
    setSelectedJobs({ value: "", label: "" });
  };

  const handleViews = () => {
    debugger;
    const fromdate = fromdates;
    const todate = todates;
    const companyId = selectedCompany.value;
    const floorName = selectedFloorId.label;
    const buyerId = selectedBuyer.value ? selectedBuyer.value : "";
    const seasonId = selectedSeason.value ? selectedSeason.value : "";
    const styleId = selectedStyle.value;
    const jobId = selectedJobs.value ? selectedJobs.value : 0;

    if (buyerId && seasonId) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Cutting/JobSummary/Jobsummary.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&todate=" +
        todate +
        "&companyId=" +
        companyId +
        "&floorName=" +
        floorName +
        "&buyerId=" +
        buyerId +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId +
        "&jobId=" +
        jobId;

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
              {/* <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">From Date: </label>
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
                    <label className="control-label ">To Date: </label>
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Company :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={company}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });

                              setFloorItemOption([]);
                              setSelectedFloorId({
                                label: "",
                                value: "",
                              });
                              loadFloorId(e.value);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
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
                    <label className="control-label">Floor:</label>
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
                          options={floorItemOption}
                          onChange={(e) => {
                            onChange(e.label);
                            // handleChangeBuyer(e.value);
                            // getGridList(0, 0, 0, 0, e.value);
                            // setSizeOption(null);
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                            // setBuyerOption();
                            // setSelectedBuyer({ label: "", value: "" });
                            // setSeason([]);
                            // setSelectedSeason({ label: "", value: "" });
                            // setStyleOption([]);
                            // setSelectedStyle({ label: "", value: "" });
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
              </div> */}
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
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
                            setSeason(null);
                            setSelectedSeason({ value: "", label: "  " });
                            setStyleOption(null);
                            setSelectedStyle({ value: "", label: "  " });

                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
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
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Season :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setStyleOption(null);
                              setSelectedStyle({ value: "", label: "  " });
                              handleChangeSeason(e.value);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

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
                              setSelectedPo({ value: "", label: "" });
                              setJobs([]);
                              setSelectedJobs({ value: "", label: "" });
                              handleChangeStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e.value,
                                0
                              );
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
              <div className="col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">Jobs:</label>
                  </div>
                  <div className="col-lg-7    ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={jobs}
                          onChange={(e) => {
                            onChange(e.label);
                            // setShowStatus(true);
                            setSelectedJobs({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              handleChangeStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedStyle.value,
                                e
                              );
                            }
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
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "2.5em" }}>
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
              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Po :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="po"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={po}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedPo({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedPo.value,
                              label: selectedPo.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default JobWiseSummary;
