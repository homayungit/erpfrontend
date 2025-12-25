import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function SampleStockBalance() {
  const [companyOption, setCompanyOption] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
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
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });

  const [modelOption, setModelOption] = useState([]);
  const [selectedModel, setSelectedModel] = useState({
    label: "",
    value: "",
  });

  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: 0 });

  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadCompany();
  }, []);

  const loadCompany = () => {
    return instance
      .post("Common/get_smp_stock_balance_company")
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadBuyer = (company) => {
    instance
      .post(`Common/get_smp_stock_balance_buyer/${encodeURIComponent(company)}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadBrand = (buyer) => {
    var company = selectedCompany.label ? selectedCompany.label : 0;
    instance
      .post(
        `Common/get_smp_stock_balance_brand/${encodeURIComponent(
          company
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setBrandOption(res.data.res));
  };

  const loadSeason = (brand) => {
    var company = selectedCompany.label ? selectedCompany.label : 0;
    var buyer = selectedBuyer.label ? selectedBuyer.label : 0;
    instance
      .post(
        `Common/get_smp_stock_balance_season/${encodeURIComponent(
          company
        )}/${encodeURIComponent(buyer)}/${encodeURIComponent(brand)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (season) => {
    var company = selectedCompany.label ? selectedCompany.label : 0;
    var buyer = selectedBuyer.label ? selectedBuyer.label : 0;
    var brand = selectedBrand.label ? selectedBrand.label : 0;

    instance
      .post(
        `Common/get_smp_stock_balance_style/${encodeURIComponent(
          company
        )}/${encodeURIComponent(buyer)}/${encodeURIComponent(
          brand
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadColor = (style) => {
    var company = selectedCompany.label ? selectedCompany.label : 0;
    var buyer = selectedBuyer.label ? selectedBuyer.label : 0;
    var brand = selectedBrand.label ? selectedBrand.label : 0;
    var season = selectedSeason.label ? selectedSeason.label : 0;

    instance
      .post(
        `Common/get_smp_stock_balance_color/${encodeURIComponent(
          company
        )}/${encodeURIComponent(buyer)}/${encodeURIComponent(
          brand
        )}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const loadModer = (color) => {
    var company = selectedCompany.label ? selectedCompany.label : 0;
    var buyer = selectedBuyer.label ? selectedBuyer.label : 0;
    var brand = selectedBrand.label ? selectedBrand.label : 0;
    var season = selectedSeason.label ? selectedSeason.label : 0;
    var style = selectedStyle.label ? selectedStyle.label : 0;

    instance
      .post(
        `Common/get_smp_stock_balance_model/${encodeURIComponent(
          company
        )}/${encodeURIComponent(buyer)}/${encodeURIComponent(
          brand
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(color)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const resetForm = (e) => {
    setBuyerOption([]);
    setBrandOption([]);
    setSeasonOption([]);
    setStyleOption([]);
    setColorOption([]);
    setModelOption([]);
    setSelectedCompany({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedBrand({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedColor({ value: "", label: "" });
    setSelectedModel({ value: "", label: "" });
  };

  const handleViews = () => {
    const Company = selectedCompany.value ? selectedCompany.value : 0;
    const Buyer = selectedBuyer.value ? selectedBuyer.value : 0;
    const Brand = selectedBrand.label ? selectedBrand.label : 0;
    const Season = selectedSeason.value ? selectedSeason.value : 0;
    const Style = selectedStyle.value ? selectedStyle.value : 0;
    const Color = selectedColor.value ? selectedColor.value : 0;
    const Model = selectedModel.value ? selectedModel.value : 0;

    if (Company !== 0 || Buyer !== 0) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Sample/StockBalance/StockBalance.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&Company=" +
        Company +
        "&Buyer=" +
        Buyer +
        "&Brand=" +
        Brand +
        "&Season=" +
        Season +
        "&Style=" +
        Style +
        "&Color=" +
        Color +
        "&Model=" +
        Model;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Company :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={companyOption ? companyOption : 0}
                            onChange={(e) => {
                              onChange(e.label);
                              setBuyerOption([]);
                              setBuyerOption([]);
                              setBrandOption([]);
                              setSeasonOption([]);
                              setStyleOption([]);
                              setColorOption([]);
                              setModelOption([]);
                              setSelectedBuyer({ value: "", label: "" });
                              setSelectedBrand({ value: "", label: "" });
                              setSelectedSeason({ value: "", label: "" });
                              setSelectedStyle({ value: "", label: "" });
                              setSelectedColor({ value: "", label: "" });
                              setSelectedModel({ value: "", label: "" });

                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
                              loadBuyer(e.value);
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
                    <label className="control-label ">Buyer:</label>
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
                            setBrandOption([]);
                            setSeasonOption([]);
                            setStyleOption([]);
                            setColorOption([]);
                            setModelOption([]);
                            setSelectedBrand({ value: "", label: "" });
                            setSelectedSeason({ value: "", label: "" });
                            setSelectedStyle({ value: "", label: "" });
                            setSelectedColor({ value: "", label: "" });
                            setSelectedModel({ value: "", label: "" });

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            loadBrand(e.value);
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
                    <label className="col-md-4 control-label ">Brand:</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={brandOption}
                            onChange={(e) => {
                              setSeasonOption([]);
                              setStyleOption([]);
                              setColorOption([]);
                              setModelOption([]);
                              setSelectedSeason({ value: "", label: "" });
                              setSelectedStyle({ value: "", label: "" });
                              setSelectedColor({ value: "", label: "" });
                              setSelectedModel({ value: "", label: "" });

                              setSelectedBrand({
                                label: e.label,
                                value: e.value,
                              });
                              loadSeason(e.value);
                            }}
                            value={{
                              value: selectedBrand.value,
                              label: selectedBrand.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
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
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setStyleOption([]);
                              setColorOption([]);
                              setModelOption([]);
                              setSelectedStyle({ value: "", label: "" });
                              setSelectedColor({ value: "", label: "" });
                              setSelectedModel({ value: "", label: "" });

                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyle(e.value);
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
                          onChange={(e) => {
                            onChange(e.value, e.label);
                            setColorOption([]);
                            setModelOption([]);
                            setSelectedColor({ value: "", label: "" });
                            setSelectedModel({ value: "", label: "" });

                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            loadColor(e.value);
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
                    <label className="control-label">Color:</label>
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
                          onChange={(e) => {
                            onChange(e.value, e.label);

                            setModelOption([]);
                            setSelectedModel({ value: "", label: "" });

                            setSelectedColor({
                              label: e.label,
                              value: e.value,
                            });
                            loadModer(e.value);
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
                    <label className="control-label">Model:</label>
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
                          onChange={(e) => {
                            onChange(e.value, e.label);
                            setSelectedModel({
                              label: e.label,
                              value: e.value,
                            });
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
                  <div className="form-group col-md-12 justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "2.5em" }}
                    >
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
        </div>
      </div>
    </>
  );
}

export default SampleStockBalance;
