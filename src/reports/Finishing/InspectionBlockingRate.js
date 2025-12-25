import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function InspectionBlockingRate() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [OfferType, setOfferType] = useState([
    { value: "ALL", label: "ALL" },
    { value: "1", label: "Prefinal" },
    { value: "2", label: "Final" },
  ]);
  const [selectedOfferType, setSelectedOfferType] = useState({
    label: "ALL",
    value: "ALL",
  });
  const [InspectionStatus, setInspectionStatus] = useState([
    { value: "0", label: "ALL" },
    { value: "1", label: "Pass" },
    { value: "2", label: "Fail" },
  ]);
  const [selectedInspectionStatus, setSelectedInspectionStatus] = useState({
    label: "ALL",
    value: "0",
  });
  const [InspOfferType, setInspOfferType] = useState([
    { value: "ALL", label: "ALL" },
    { value: "1", label: "Regular" },
    { value: "2", label: "Reaudit 1" },
    { value: "3", label: "Reaudit 2" },
    { value: "4", label: "Reaudit 3" },
  ]);
  const [selectedInspOfferType, setSelectedInspOfferType] = useState({
    label: "ALL",
    value: "ALL",
  });
  const [reportType, setReportType] = useState("BuyerWise");
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [lineOption, setLineOption] = useState([]);
  const [selectedLine, setSelectedLine] = useState([{ value: "", label: "" }]);
  const [defectZoneOption, setDefectZoneOption] = useState([
    { value: "ALL", label: "ALL" },
    { value: "Finishing", label: "Finishing" },
    { value: "Without Finishing", label: "Without Finishing" },
  ]);
  const [selectedByDefectZone, setSelectedByDefectZone] = useState({
    value: "ALL",
    label: "ALL",
  });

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
    loadCompanyOptions();
    loadFloor();
    loadLine();
  }, []);

  const loadCompanyOptions = () => {
    return instance
      .post("PolyPackCommon/get_ppc_company_poly_rpt")
      .then((res) => {
        res.data.res.unshift({ label: "---Select---", value: "0" });
        setCompany(res.data.res);
        setSelectedCompany({ label: "---Select---", value: "0" });
      });
  };

  const loadBuyerOptions = () => {
    return instance.post(`Inspection/get_inspection_list_buyer`).then((res) => {
      res.data.res.unshift({ label: "---Select---", value: "0" });
      setBuyerOption(res.data.res);
      setSelectedBuyer({ label: "---Select---", value: "0" });
    });
  };

  const handleChangeBuyer = (value) => {
    var buyerId = value;
    instance
      .post(
        `Inspection/get_inspection_list_season_by_buyer/${encodeURIComponent(
          buyerId
        )}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadFloor = () => {
    //debugger
    instance.post(`Common/GetDropDownFloorName`).then((res) => {
      res.data.res.unshift({ label: "---Select---", value: "0" });
      setFloorOption(res.data.res);
      setSelectedFloor({ label: "---Select---", value: "0" });
    });
  };

  const loadLine = () => {
    //debugger
    instance.post(`Common/GetDropDownLine`).then((res) => {
      res.data.res.unshift({ label: "---Select---", value: "0" });
      setLineOption(res.data.res);
      setSelectedLine({ label: "---Select---", value: "0" });
    });
  };

  //   const loadStyle = (buyerId, seasonId, styleName) => {
  //     var param1 = buyerId ? buyerId : 0;
  //     var param2 = seasonId ? seasonId : 0;
  //     var param3 = styleName ? styleName : 0;

  //     instance
  //       .post(
  //         `Inspection/get_inspection_list_style_by_season/${param1}/${param2}/${param3}`
  //       )
  //       .then((res) => {
  //         setStyleOption(res.data.res);
  //       });
  //   };

  //   const loadPo = (buyerId, seasonId, styleId, poNo) => {
  //     var param1 = buyerId ? buyerId : 0;
  //     var param2 = seasonId ? seasonId : 0;
  //     var param3 = styleId ? styleId : 0;
  //     var param4 = poNo ? poNo : 0;

  //     instance
  //       .post(
  //         `Inspection/get_inspection_list_po_by_buyer_season_style/${param1}/${param2}/${param3}/${param4}`
  //       )
  //       .then((res) => {
  //         setPoOption(res.data.res);
  //       });
  //   };

  const resetForm = (e) => {
    // setStyleOption(null);
    setFromDates("");
    setToDates("");
    setSelectedCompany({ label: "---Select---", value: "0" });
    setSelectedBuyer({ label: "---Select---", value: "0" });
    // setSelectedSeason({ value: "", label: "  " });
    // setSelectedStyle({ value: "", label: "  " });
    // setSelectedPo({ value: "", label: "  " });
    setSelectedOfferType({ label: "ALL", value: "ALL" });
    setSelectedInspectionStatus({ label: "ALL", value: "0" });
    setSelectedInspOfferType({ label: "ALL", value: "ALL" });
    setReportType("BuyerWise");
    setSelectedFloor({ label: "---Select---", value: "0" });
    setSelectedLine({ label: "---Select---", value: "0" });
  };

  const handleReportTypeChange = (e) => {
    setReportType(e.target.value);

    if (["BuyerWise", "FloorWise"].includes(e.target.value)) {
      setSelectedFloor({ label: "---Select---", value: "0" });
      setSelectedLine({ label: "---Select---", value: "0" });
    }
  };

  const handleViews = () => {
    const fromDates = fromdates;
    const toDates = todates;
    const companyId = selectedCompany.value ? selectedCompany.value : "0";
    const buyerId = selectedBuyer.value ? selectedBuyer.value : "0";
    const floorId = selectedFloor.value ? selectedFloor.value : "0";
    const lineId = selectedLine.value ? selectedLine.value : "0";
    const vReportType = reportType;
    const offerType = selectedOfferType.label;
    const inspectionStatus = selectedInspectionStatus.value;
    const inspOfferType = selectedInspOfferType.label;
    const DefectZone = selectedByDefectZone.label;

    if (fromDates && toDates) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Finishing/InspectionBlockingRate/InspectionBlockingRate.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromDates=" +
        fromDates +
        "&toDates=" +
        toDates +
        "&companyId=" +
        companyId +
        "&buyerId=" +
        buyerId +
        "&floorId=" +
        floorId +
        "&lineId=" +
        lineId +
        "&reportType=" +
        vReportType +
        "&offerType=" +
        offerType +
        "&inspectionStatus=" +
        inspectionStatus +
        "&inspOfferType=" +
        inspOfferType +
        "&DefectZone=" +
        DefectZone;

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
                      value={fromdates}
                      // value={fromdate}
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
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todates}
                      // value={fromdate}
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
                    <label className="col-md-4  control-label">Company:</label>
                    <div className="col-md-8 ">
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
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Offer Type:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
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
                          getOptionValue={(e) => e.value}
                          options={OfferType}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedOfferType({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedOfferType.label,
                            value: selectedOfferType.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Inspection Status:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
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
                          getOptionValue={(e) => e.value}
                          options={InspectionStatus}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedInspectionStatus({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedInspectionStatus.label,
                            value: selectedInspectionStatus.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Inspection Type:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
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
                          getOptionValue={(e) => e.value}
                          options={InspOfferType}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedInspOfferType({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedInspOfferType.label,
                            value: selectedInspOfferType.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyle(selectedBuyer.value, e.value, 0);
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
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
                          getOptionValue={(e) => e.value}
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),

                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              )
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e
                              );
                            }
                          }}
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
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
                          getOptionValue={(e) => e.value}
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedStyle.value,
                                e
                              );
                            }
                          }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div> */}
              <div
                className="form-group col-md-3"
                style={{ paddingLeft: "140px", paddingTop: "8px" }}
              >
                <div className="row">
                  {/* <div className="col-lg-4 text-right">
                    <label className="control-label"></label>
                  </div> */}
                  <div className="col-lg-12">
                    <input
                      type="radio"
                      value="BuyerWise"
                      checked={reportType === "BuyerWise"}
                      onChange={handleReportTypeChange}
                    />{" "}
                    <span style={{ color: "#ED06ED", fontWeight: "bold" }}>
                      Buyer Wise
                    </span>
                    <input
                      style={{ marginLeft: "8px", color: "blue" }}
                      type="radio"
                      value="FloorWise"
                      checked={reportType === "FloorWise"}
                      onChange={handleReportTypeChange}
                    />{" "}
                    <span style={{ color: "blue", fontWeight: "bold" }}>
                      Floor Wise
                    </span>
                    <input
                      style={{ marginLeft: "8px", color: "blue" }}
                      type="radio"
                      value="LineWise"
                      checked={reportType === "LineWise"}
                      onChange={handleReportTypeChange}
                    />{" "}
                    <span style={{ color: "green", fontWeight: "bold" }}>
                      Line Wise
                    </span>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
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
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });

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
              {reportType == "FloorWise" && (
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Floor:</label>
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
                            options={floorOption ? floorOption : ""}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedFloor({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedFloor.value,
                              label: selectedFloor.label,
                            }}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
              )}
              {reportType == "LineWise" && (
                <>
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Floor:</label>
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
                              options={floorOption ? floorOption : ""}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedFloor({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedFloor.value,
                                label: selectedFloor.label,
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
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Line:</label>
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
                              options={lineOption}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedLine({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedLine.value,
                                label: selectedLine.label,
                              }}
                            />
                          )}
                          name="buyer"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Defect Zone:
                    </label>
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
                            options={defectZoneOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedByDefectZone({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedByDefectZone.value,
                              label: selectedByDefectZone.label,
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
              <div className="form-group col-md-6">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{ borderRadius: "4px" }}
                  >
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

export default InspectionBlockingRate;
