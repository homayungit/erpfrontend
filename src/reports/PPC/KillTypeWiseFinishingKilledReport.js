import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";
import ToastLoad from "src/reusable/ToastLoad";

function KillTypeWiseFinishingKilledReport() {
  const globalValue = useContext(GlobalValue);
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [lineOption, setLineOption] = useState();
  const [selectedLineId, setSelectedLineId] = useState({
    label: "",
    value: "",
  });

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

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "36px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  const [zoneOption, setZoneOption] = useState([
    {
      label: "---Select Type---",
      value: "0",
    },
    {
      label: "Sewing Kill",
      value: "Sewing Kill",
    },
    {
      label: "Gate Up Kill",
      value: "Gate Up Kill",
    },
    {
      label: "Finishing Kill",
      value: "Finishing Kill",
    },
  ]);

  const [selectedZone, setSelectedZone] = useState({
    label: "---Select Type---",
    value: "0",
  });

  useEffect(() => {
    loadCompany();
    loadBuyerOptions();
  }, []);

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompany(res.data.res);
    });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("ppc_linewise_output/get_all_buyer_for_kill_ddl")
      .then((res) => {
        setBuyerOption(res.data.res);
      });
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    var brand = "0";

    instance
      .post(
        `ppc_linewise_output/get_all_season_by_buyerid_for_kill_ddl/${encodeURIComponent(
          buyer
        )}`
      )
      .then((res) => {
        setSeason(res.data.res);
      });
  };

  const handleChangePO = (byr, sgn, style, po) => {
    instance
      .post(
        `ppc_linewise_output/get_all_color_by_buyer_season_styleid_po_for_kill_ddl/${encodeURIComponent(
          byr
        )}/${encodeURIComponent(sgn)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const handleChangeSeason = (byr, value) => {
    instance
      .post(
        `ppc_linewise_output/get_all_style_by_buyerid_seasonId_for_kill_ddl/${encodeURIComponent(
          byr
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const handleChangeStyle = (byr, sgn, value) => {
    instance
      .post(
        `ppc_linewise_output/get_all_po_by_buyer_season_styleid_for_kill_ddl/${encodeURIComponent(
          byr
        )}/${encodeURIComponent(sgn)}/${encodeURIComponent(value)}`
      )
      .then((res) => {
        setPo(res.data.res);
      });
  };

  const locadLine = (companyId, floorId) => {
    instance
      .post(
        `ppc_linewise_output/get_line_by_company_floor_vw/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorId)}`
      )
      .then((res) => {
        setLineOption(res.data.res);
      });
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };
  const resetForm = (e) => {
    setSeason(null);
    setStyleOption(null);
    setPo(null);
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });
    setSelectedColor({ value: "", label: "" });
    setSelectedFloorId({ value: "", label: "" });
    setSelectedLineId({ value: "", label: "" });
    setSelectedCompany({ value: "", label: "" });
    setSelectedZone({ value: "", label: "" });
    setFromDates("");
    setToDates("");
  };

  const loadFloorId = (companyId) => {
    instance
      .post(
        `ppc_linewise_output/get_floor_by_company_vw/${encodeURIComponent(
          companyId
        )}`
      )
      .then((res) => {
        setFloorItemOption(res.data.res);
      });
  };

  const handleViews = () => {
    debugger;
    const fromdate = fromdates;
    const todate = todates;
    const companyId = selectedCompany.value;
    const killTypeId = selectedZone.value ? selectedZone.value : "0";
    const floorId = selectedFloorId.value ? selectedFloorId.value : "0";
    const lineId = selectedLineId.value ? selectedLineId.value : "0";
    const buyerId = selectedBuyer.value ? selectedBuyer.value : "0";
    const seasonId = selectedSeason.value ? selectedSeason.value : "0";
    const styleId = selectedStyle.value ? selectedStyle.value : "0";
    const poNo = selectedPo.label ? selectedPo.label : "0";
    const color = selectedColor.label ? selectedColor.label : "0";

    if (!fromdate || !todate || !companyId) {
      toast.error(
        "Please select required fields first: From Date, To Date and Company."
      );
      return;
    }

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "Finishing/FinKillTypeWiseKilledReport/FinKillTypeWiseKilledReport.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&fromDates=" +
      fromdate +
      "&toDates=" +
      todate +
      "&companyId=" +
      companyId +
      "&killTypeId=" +
      killTypeId +
      "&floorId=" +
      floorId +
      "&lineId=" +
      lineId +
      "&buyerId=" +
      buyerId +
      "&styleId=" +
      styleId +
      "&seasonId=" +
      seasonId +
      "&poNo=" +
      poNo +
      "&color=" +
      color;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div className="card-header" id="headingOne">
            <h5 className="mb-0">
              <button
                className="btn btn-link"
                data-toggle="collapse"
                data-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
                style={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  fontFamily: "Roboto",
                  color: "rgb(60, 141, 188)",
                }}
              ></button>
            </h5>
          </div>
          <div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        From Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdates"
                        id="fromdates"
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
                      <label className="control-label required">
                        To Date:{" "}
                      </label>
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
                      <label className="control-label">Kill Type:</label>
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
                            options={zoneOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedZone({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedZone.value,
                              label: selectedZone.label,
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
                      <label className="control-label required">
                        {" "}
                        Kill Company:
                      </label>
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
                            options={company}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
                              loadFloorId(e.value);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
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
                      <label className="control-label">Kill Floor:</label>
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
                              setSelectedFloorId({
                                label: e.label,
                                value: e.value,
                              });
                              locadLine(selectedCompany.value, e.value);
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
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Kill Line:</label>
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
                            options={lineOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedLineId({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedLineId.value,
                              label: selectedLineId.label,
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
                      <label className="control-label">Buyer:</label>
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
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSeason([]);
                              setSelectedSeason({ value: "", label: "" });
                              setStyleOption([]);
                              setSelectedStyle({ value: "", label: "" });
                              setPo([]);
                              setSelectedPo({ value: "", label: "" });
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
                      <label className="col-md-4  control-label">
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

                                setStyleOption([]);
                                setSelectedStyle({ value: "", label: "" });
                                setPo([]);
                                setSelectedPo({ value: "", label: "" });
                                handleChangeSeason(
                                  selectedBuyer.value,
                                  e.value
                                );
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

                                setPo([]);
                                setSelectedPo({ value: "", label: "" });
                                handleChangeStyle(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  e.value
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
                <div className="form-group col-md-3">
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

                                handleChangePO(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  e.value
                                );
                                setSelectedPo({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedColor({ value: "", label: "" });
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
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Color :</label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="color"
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
                              options={colorOption ? colorOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedColor({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedColor.label,
                                value: selectedColor.value,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-12 d-flex justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      style={{ borderRadius: "4px" }}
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
      </div>
    </>
  );
}

export default KillTypeWiseFinishingKilledReport;
