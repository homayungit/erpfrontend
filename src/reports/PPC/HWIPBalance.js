import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function HWIPBalance() {
  const [fromDate, setFromDate] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });

  const [floorOption, setFloorOption] = useState();
  const [selectedFloor, setSelectedFloor] = useState({
    label: "",
    value: "",
  });

  const [lineOption, setLineOption] = useState([]);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: ""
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
    // loadFloor();
    loadCompanyOptions();
  }, []);
  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompany(res.data.res));
  };
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeSeason = (val) => {
    return instance
      .post(`Common/getStyleBuyerSeason/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(val)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const loadFloor = (companyId) => {
    setFloorOption([]);
    setSelectedFloor({ value: "", label: "" });
    setLineOption([]);
    setSelectedLine({ label: "", value: "" });

    return instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyId)}`)
      .then((res) => {
        setFloorOption(res.data.res);
      });
  };


  const loadLine = (companyId, FloorId) => {
    setLineOption([]);
    setSelectedLine({
      label: "",
      value: ""
    });
    instance
      .post(`Common/get_line_by_company_floor/${encodeURIComponent(companyId)}/${encodeURIComponent(FloorId)}`)
      .then((res) => {
        setLineOption(res.data.res);
      });
  };

  // const loadFloor = () => {
  //   return instance.post("Common/GetDropDownFloorName").then((res) => {
  //     setFloorOption(res.data.res);
  //   });
  // };

  // const handleChangeBuyer = (value) => {
  //   var buyer = value;
  //   instance
  //     .post(`Common/buyerwiseseason/${buyer}`)
  //     .then((res) => setSeason(res.data.res));
  // };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    var brand = "0";
    debugger;

    instance
      .post(`CommonBrand/get_brand_by_buyer/${encodeURIComponent(buyer)}`)
      .then((res) => setBrandOption(res.data.res));
  };
  const handleChangeBrand = (byr, value) => {
    debugger;
    var buyer = byr;
    var brand = value;
    instance
      .post(`CommonBrand/get_season_by_buyer_brand/${encodeURIComponent(buyer)}/${encodeURIComponent(brand)}`)
      .then((res) => setSeason(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setBuyerOption([]);
    setSelectedBuyer({ value: "", label: "" });
    setBrandOption([]);
    setSelectedBrand({ value: "", label: "  " });
    setSeason([]);
    setSelectedSeason({ value: "", label: "" });
    setFromDate("");
    setFloorOption([]);
    setSelectedFloor({ value: "", label: "" });
    setStyleOption([]);
    setSelectedStyle({ value: "", label: "" });
    setSelectedCompany({ value: "", label: "" });
    setLineOption([]);
    setSelectedLine({ value: "", label: "" });
    loadBuyerOptions();
    // loadFloor();
  };

  const handleViews = () => {
    debugger;
    const fromdate = fromDate ? fromDate : "0";
    const floorId = selectedFloor.value ? selectedFloor.value : "0";
    const lineId = selectedLine.value ? selectedLine.value : "0";
    const buyerId = selectedBuyer.value ? selectedBuyer.value : "0";
    const brandId = selectedBrand.value ? selectedBrand.value : "0";
    const seasonId = selectedSeason.value ? selectedSeason.value : "0";
    const styleId = selectedStyle.value ? selectedStyle.value : "0";
    const company =
      selectedCompany.value === undefined || selectedCompany.value === ""
        ? "0"
        : selectedCompany.value;

    // if ((fromdate !== ""||fromdate!=="undefined" || fromdate!==0) && (floorId!=="" ||floorId!=="undefined"||floorId!==0)) {
    if (fromdate && selectedCompany.value) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "PPC/HWIPBalance/HWIPBalance.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&floorId=" +
        floorId +
        "&lineId=" +
        lineId +
        "&buyerId=" +
        buyerId +
        "&brandId=" +
        brandId +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId +
        "&company=" +
        company;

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
                    <label className="control-label required">Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromDate"
                      id="fromDate"
                      // defaultValue={fromDate}
                      value={fromDate}
                      onChange={(e) => {
                        debugger;
                        setFromDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Company :
                    </label>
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
                              loadFloor(e.label);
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
                    <label className="control-label ">Floor:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={floorOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedFloor({
                              label: e.label,
                              value: e.value,
                            });

                            loadLine(selectedCompany.value, e.value);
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
                            setSelectedLine({
                              label: e.label,
                              value: e.value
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
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setBrandOption([]);
                            setSelectedBrand({ value: "", label: "  " });
                            setSeason([]);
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
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">Brand :</label>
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
                          options={brandOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });

                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption(null);
                            setSelectedStyle({ label: "", value: "" });
                            // setPo([]);
                            // setSelectedPo({ value: "", label: "  " });

                            handleChangeBrand(selectedBuyer.value, e.value);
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

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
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
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });

                              //   handleChangeStyle(e.value);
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
              <div className="form-group col-md-12 d-flex justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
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
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default HWIPBalance;
