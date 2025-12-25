import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import { size } from "lodash";

function SendFinishGoodsReport() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);

  const [challanOption, setChallanOption] = useState([]);
  const [selectedChallan, setSelectedChallan] = useState({
    label: "",
    value: "",
  });

  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [polyTypeOption, setPolyTypeOption] = useState([
    {
      label: "ALL",
      value: "ALL",
    },
    {
      label: "Full Poly",
      value: "Full Poly",
    },
    {
      label: "Without Accessories",
      value: "Without Accessories",
    },
  ]);
  const [selectedPolyType, setSelectedPolyType] = useState({
    label: "ALL",
    value: "ALL",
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
    loadChallan();
    loadCompanyOptions();
    loadFloorId(0);
    loadBuyer();
    loadStyle(0, 0, 0);
    loadPo(0, 0, 0, 0);
    getDate();
  }, []);

  const getDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDates(today);
    setToDates(today);
  };

  const loadChallan = () => {
    return instance
      .post(`SendFinishGoods/get_finishing_search_challan`)
      .then((res) => setChallanOption(res.data.res));
  };

  const loadCompanyOptions = () => {
    return instance
      .post("PolyPackCommon/get_ppc_company_poly_rpt")
      .then((res) => setCompany(res.data.res));
  };

  const loadFloorId = (value) => {
    debugger;
    const companyId = value ? value : 0;
    return instance
      .post(
        `PolyPackCommon/get_ppc_floor_poly_rpt/${encodeURIComponent(companyId)}`
      )
      .then((res) => setFloorItemOption(res.data.res));
  };

  const loadBuyer = () => {
    return instance
      .post(`SendFinishGoods/get_finishing_search_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(
        `SendFinishGoods/get_finishing_search_season/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    //debugger;

    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `SendFinishGoods/get_finishing_search_style/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `SendFinishGoods/get_finishing_search_po/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const loadColor = (PoNo) => {
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });

    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value ? selectedSeason.value : 0;
    var styleId = selectedStyle.value ? selectedStyle.value : 0;
    var color = "0";

    instance
      .post(
        `CustomInformation/get_color/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(PoNo)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const loadSize = (color) => {
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });

    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value ? selectedSeason.value : 0;
    var styleId = selectedStyle.value ? selectedStyle.value : 0;
    var PoNo = selectedPo.label;

    instance
      .post(
        `CustomInformation/get_size/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(PoNo)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setSizeOption(res.data.res);
      });
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setSeasonOption([]);
    setStyleOption([]);

    setSelectedChallan({ value: "", label: "" });
    setFromDates("");
    setToDates("");
    setSelectedCompany({ value: "", label: "" });
    setSelectedFloorId({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });
    loadStyle(0, 0, 0);
    loadPo(0, 0, 0, 0);
    getDate();
    setSelectedPolyType({
      label: "ALL",
      value: "ALL",
    });
  };

  const resetFormSelectChalan = (e) => {
    setFromDates("");
    setToDates("");
    setSelectedCompany({ value: "", label: "" });
    setSelectedFloorId({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });
  };

  const handleViews = () => {
    debugger;
    const challanNo = selectedChallan.value ? selectedChallan.value : 0;
    const fromDates = fromdates ? fromdates : 0;
    const toDates = todates ? todates : 0;
    const companyId = selectedCompany.value ? selectedCompany.value : 0;
    const floorName = selectedFloorId.label ? selectedFloorId.label : 0;
    // const buyerName = selectedBuyer.label ? selectedBuyer.label : 0;
    const buyerName = selectedBuyer.value ? selectedBuyer.value : 0;
    const seasonName = selectedSeason.label ? selectedSeason.label : 0;
    const styleName = selectedStyle.label ? selectedStyle.label : 0;
    const po = selectedPo.label ? selectedPo.label : 0;
    const polytype = selectedPolyType.label;
    const color = selectedColor.label ? selectedColor.label : 0;
    const size = selectedSize.label ? selectedSize.label : 0;

    debugger;
    if (parseInt(challanNo) > 0) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "Finishing/SendFinishGoods/SendFinishGoods.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&challanNo=" +
        challanNo +
        "&fromDates=" +
        fromDates +
        "&toDates=" +
        toDates +
        "&companyId=" +
        companyId +
        "&floorName=" +
        floorName +
        "&buyerName=" +
        buyerName +
        "&seasonName=" +
        seasonName +
        "&styleName=" +
        styleName +
        "&po=" +
        po +
        "&polytype=" +
        polytype +
        "&color=" +
        color +
        "&size=" +
        size;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      if (fromDates && toDates) {
        var Token = localStorage.getItem("token");
        var src =
          ReportBaseURL + "Finishing/SendFinishGoods/SendFinishGoods.aspx?";
        src =
          src +
          "tkcnfrce=" +
          Token +
          "&challanNo=" +
          challanNo +
          "&fromDates=" +
          fromDates +
          "&toDates=" +
          toDates +
          "&companyId=" +
          companyId +
          "&floorName=" +
          floorName +
          "&buyerName=" +
          buyerName +
          "&seasonName=" +
          seasonName +
          "&styleName=" +
          styleName +
          "&po=" +
          po +
          "&polytype=" +
          polytype +
          "&color=" +
          color +
          "&size=" +
          size;

        var iframe =
          '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
          src +
          '" allowfullscreen></iframe>';
        window.open(src, "_blank");
        window.focus();
      } else {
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
                    <label className="control-label">Challan No:</label>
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
                          options={challanOption}
                          onChange={(e) => {
                            onChange(e.label);

                            resetFormSelectChalan();

                            setSelectedChallan({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedChallan.value,
                            label: selectedChallan.label,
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
                    {parseInt(selectedChallan.value) > 0 ? (
                      <label className="control-label">From Date: </label>
                    ) : (
                      <label className="control-label required">
                        From Date:{" "}
                      </label>
                    )}
                  </div>
                  <div className="col-lg-7">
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
                    {parseInt(selectedChallan.value) > 0 ? (
                      <label className="control-label">To Date: </label>
                    ) : (
                      <label className="control-label required">
                        To Date:{" "}
                      </label>
                    )}
                  </div>
                  <div className="col-lg-7">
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
            </div>
            <div className="form-row">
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
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            handleChangeBuyer(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedPo({ label: "", value: "" });
                            setStyleOption([]);
                            setPoOption([]);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });
                            loadStyle(e.value, 0, 0);
                            loadPo(e.value, 0, 0, 0);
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
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-lg-7 ">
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
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setStyleOption([]);
                              setPoOption([]);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });
                              loadStyle(selectedBuyer.value, e.value, 0);
                              loadPo(selectedBuyer.value, e.value, 0, 0);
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
                  <div className="col-lg-7">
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
                              setSelectedPo({ label: "", value: "" }),
                              setPoOption([]),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setSizeOption([]),
                              setSelectedSize({ label: "", value: "" }),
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
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-7">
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
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),
                              setSelectedColor({ label: "", value: "" }),
                              setSizeOption([]),
                              setSelectedSize({ label: "", value: "" }),
                              loadColor(val.label)
                            );
                          }}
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
              </div>{" "}
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7 ">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={colorOption}
                          onChange={(e) => {
                            setSelectedColor({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedSize({ label: "", value: "" });
                            loadSize(e.label);
                            
                          }}
                          value={{
                            value: selectedColor.value,
                            label: selectedColor.label,
                          }}
                        />
                      )}
                      name="unitid"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Size:</label>
                  </div>
                  <div className="col-lg-7 ">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={sizeOption}
                          onChange={(e) => {
                            setSelectedSize({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSize.value,
                            label: selectedSize.label,
                          }}
                        />
                      )}
                      name="unitid"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Poly Type:</label>
                  </div>
                  <div className="col-lg-7">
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
                          options={polyTypeOption}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPolyType({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedPolyType.label,
                            value: selectedPolyType.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-12 justify-content-end">
                <div className="pull-right" style={{ marginRight: "2.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                    style={{ borderRadius: "4px" }}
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

export default SendFinishGoodsReport;
