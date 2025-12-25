import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function CutPanelInspectionReport() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [company, setCompanyValue] = useState([]);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });
  const [floorIdOption, setFloorIdOption] = useState([]);
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [lineValue, setLineValue] = useState([]);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [cutNoOption, setCutNoOption] = useState([]);
  const [selectedCutNo, setSelectedCutNo] = useState({ label: "", value: "" });

  const [po, setPo] = useState([]);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [reportType, setReportType] = useState("CutPanel");
  const [remarks, setRemarks] = useState("");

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
    loadCompany();
    loadBuyerOptions();
  }, []);

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  const loadFloorId = (companyid) => {
    return instance
      .post(`Common/GetCompanyWiseFloow/${encodeURIComponent(companyid)}`)
      .then((res) => setFloorIdOption(res.data.res));
  };

  const loadLine = (companyId, floorID) => {
    return instance
      .post(
        `MasterLineInfo/get_line_by_floor_company_cascade/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorID)}`
      )
      .then((res) => setLineValue(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (value) => {
    debugger;
    var buyer = selectedBuyer.value;
    instance
      .post(
        `Common/get_cutting_style/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (style) => {
    debugger;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    instance
      .post(
        `Common/get_cutting_po/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
      )
      .then((res) => setPo(res.data.res));
  };

  const getColor = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = val;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    instance
      .post(
        `Laycutting/get_cut_panel_inspection_color/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const getCutNo = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;

    setSelectedCutNo({ label: "", value: "" });
    setCutNoOption(null);
    instance
      .post(
        `Laycutting/get_cut_panel_inspection_cutno/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setCutNoOption(res.data.res);
      });
  };

  const handleReportTypeChange = (e) => {
    setReportType(e.target.value);
  };

  const resetForm = (e) => {
    setSelecteCompany({ label: "", value: "" });
    setSelectedBuyer({ value: "", label: "" });
    setFromDates("");
    setToDates("");
    setSelectedFloorId({ value: "", label: "" });
    setFloorIdOption([]);
    setSelectedLine({ value: "", label: "" });
    setLineValue([]);

    setSelectedSeason({ value: "", label: "" });
    setSeason([]);
    setSelectedStyle({ value: "", label: "" });
    setStyleOption([]);
    setSelectedPo({ value: "", label: "" });
    setPo([]);
    setSelectedColor({ value: "", label: "" });
    setColorOption([]);
  };

  const handleViews = () => {
    const fromdate = fromdates || "0";
    const todate = todates || "0";
    const companyId = selectedCompany.value;
    const floor = selectedFloorId.value;
    const buyerId = selectedBuyer.value;
    const seasonId = selectedSeason.value;
    const styleId = selectedStyle.value;
    const color = selectedColor.label;
    const cutno = selectedCutNo.label;

    if (reportType === "CutPanel") {
      if (
        companyId &&
        floor &&
        buyerId &&
        seasonId &&
        styleId &&
        color &&
        cutno
      ) {
        var Token = localStorage.getItem("token");
        var src =
          ReportBaseURL +
          "StoreRoom/CutPanelInspectionReport/CutPanelInspectionReport.aspx?";
        src =
          src +
          "tkcnfrce=" +
          Token +
          "&fromdate=" +
          fromdate +
          "&todate=" +
          todate +
          "&CompanyId=" +
          companyId +
          "&Floor=" +
          floor +
          "&BuyerId=" +
          buyerId +
          "&SeasonId=" +
          seasonId +
          "&StyleId=" +
          styleId +
          "&color=" +
          color +
          "&CutNo=" +
          cutno;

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
    } else {
      if (
        companyId &&
        floor &&
        buyerId &&
        seasonId &&
        styleId &&
        color &&
        cutno
      ) {
        var Token = localStorage.getItem("token");
        var src =
          ReportBaseURL +
          "Cutting/ReCutPanelInspection/ReCutPanelInspection.aspx?";
        src =
          src +
          "tkcnfrce=" +
          Token +
          "&fromdate=" +
          fromdate +
          "&todate=" +
          todate +
          "&CompanyId=" +
          companyId +
          "&Floor=" +
          floor +
          "&BuyerId=" +
          buyerId +
          "&SeasonId=" +
          seasonId +
          "&StyleId=" +
          styleId +
          "&color=" +
          color +
          "&CutNo=" +
          cutno +
          "&Remarks=" +
          remarks;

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
                    <label className="control-label">From Date: </label>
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
                    <label className="control-label">To Date: </label>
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
                    <label className="control-label required">Company:</label>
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
                          options={company ? company : []}
                          onChange={(e) => {
                            onChange({
                              label: e.label,
                              value: e.value,
                            });
                            setSelecteCompany({
                              label: e.label,
                              value: e.value,
                            });

                            setSelectedFloorId({ label: "", value: "" });
                            setFloorIdOption(null);
                            setSelectedLine({ label: "", value: "" });
                            setLineValue(null);
                            loadFloorId(e.value);
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
                          }}
                        />
                      )}
                      name="Company"
                      control={control}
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
                            loadLine(selectedCompany.value, e.value);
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
                      name="Floor"
                      control={control}
                    />
                  </div>
                </div>
              </div>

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
                            setSelectedSeason({ value: "", label: "" });
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedSeason({ value: "", label: "" });
                            setSeason([]);
                            setSelectedStyle({ value: "", label: "" });
                            setStyleOption([]);
                            setSelectedPo({ value: "", label: "" });
                            setPo([]);
                            setSelectedColor({ value: "", label: "" });
                            setColorOption([]);

                            handleChangeBuyer(e.value);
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
                            classNamePrefix="select"
                            cacheOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setSelectedStyle({ value: "", label: "" });
                              setStyleOption([]);
                              setSelectedPo({ value: "", label: "" });
                              setPo([]);
                              setSelectedColor({ value: "", label: "" });
                              setColorOption([]);

                              handleChangeSeason(e.value);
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
                    <label className="col-md-4  control-label required">
                      Style :
                    </label>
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
                              setPo([]);
                              setSelectedColor({ value: "", label: "" });
                              setColorOption([]);

                              getColor(e.value);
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Fabric Color:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="Color"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.label}
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.label,
                              }),
                              getCutNo(val.label)
                            )
                          }
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.label : "",
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Cut No:
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="po"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={cutNoOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCutNo({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedCutNo.value,
                              label: selectedCutNo.label,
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
                    <label
                      className="control-label"
                      // style={{ color: "white", fontSize: "15px" }}
                    >
                      Remarks:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <textarea
                      // readOnly
                      id="remarks"
                      name="remarks"
                      rows="2"
                      style={{ width: "100%" }}
                      value={remarks}
                      onChange={(e) => {
                        setRemarks(e.target.value);
                      }}
                    ></textarea>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Type:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="radio"
                      value="CutPanel"
                      checked={reportType === "CutPanel"}
                      onChange={handleReportTypeChange}
                    />{" "}
                    <span style={{ color: "#ED06ED", fontWeight: "bold" }}>
                      Cut Panel
                    </span>
                    <input
                      style={{ marginLeft: "8px", color: "blue" }}
                      type="radio"
                      value="ReCutPanel"
                      checked={reportType === "ReCutPanel"}
                      onChange={handleReportTypeChange}
                    />{" "}
                    <span style={{ color: "blue", fontWeight: "bold" }}>
                      Re-Cut Panel
                    </span>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                    style={{ borderRadius: "4px" }}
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

export default CutPanelInspectionReport;
