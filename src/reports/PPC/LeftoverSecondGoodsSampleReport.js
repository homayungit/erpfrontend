import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function LeftoverSecondGoodsSampleReport() {
  const history = useHistory();
  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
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
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [type, setType] = useState([
    {
      label: "Leftover",
      value: "Leftover",
    },
    {
      label: "V-2/Irregular",
      value: "V-2/Irregular",
    },
    {
      label: "Sample",
      value: "Sample",
    },
    {
      label: "Production Leftover",
      value: "Production Leftover",
    },
    {
      label: "Gate Up Leftover",
      value: "Gate Up Leftover",
    },
    {
      label: "Finishing Leftover",
      value: "Finishing Leftover",
    },
    // {
    //   label: "Leftover-Opening",
    //   value: "Leftover-Opening",
    // },
  ]);
  const [selectedType, setSelectedType] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });
  useEffect(() => { }, []);

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  useEffect(() => {
    loadCompany();
  }, []);
  const loadCompany = () => {
    instance
      .post(`stock_balance_declaration/Get_Leftover_Second_Goods_Company`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const loadBuyerOptions = (companyid) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Buyer/${encodeURIComponent(companyid)}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var companyid = selectedCompany.value;

    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Season/${encodeURIComponent(companyid)}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (sgn, styl) => {
    var companyid = selectedCompany.value;
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Style/${encodeURIComponent(companyid)}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(sgn)}/${encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadColorOptions = (styl, color) => {
    var companyid = selectedCompany.value;
    var byr = selectedBuyer.value;
    var sgn = selectedSeason.value;
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Color/${encodeURIComponent(companyid)}/${encodeURIComponent(byr)}/${encodeURIComponent(sgn)}/${encodeURIComponent(styl)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        var allcolor = res.data.res;
        allcolor.unshift({ value: 0, label: "All Color" });
        setColorOption(allcolor);
      });
  };
  const loadSizeOptions = (styl, color, size) => {
    var companyid = selectedCompany.value;
    var byr = selectedBuyer.value;
    var sgn = selectedSeason.value;
    // var styl = selectedStyle.value;
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Size/${encodeURIComponent(companyid)}/${encodeURIComponent(byr)}/${encodeURIComponent(sgn)}/${encodeURIComponent(styl)}/${encodeURIComponent(color)}/${encodeURIComponent(size)}`
      )
      .then((res) => {
        var allsize = res.data.res;
        allsize.unshift({ value: "0", label: "All Size" });
        setSizeOption(res.data.res);
      });
  };

  const resetForm = (e) => {
    e.preventDefault();
    setFromDate("");
    setToDate("");
    setCompanyOption(null);
    setBuyerOption(null);
    setSeason(null);
    setStyleOption(null);
    setColorOption(null);
    setSizeOption(null);
    setSelectedCompany({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedColor({ value: "", label: "" });
    setSelectedSize({ value: "", label: "" });
    setSelectedType({ value: "", label: "" });

    loadCompany();
  };

  const handleViews = () => {
    debugger;
    const fromdate = fromDate ? fromDate : "";
    const todate = toDate ? toDate : "";
    const companyId = selectedCompany.value;
    const buyerId = selectedBuyer.value;
    const seasonId = selectedSeason.value;
    const styleId = selectedStyle.value;
    const color = selectedColor.label;
    const size = selectedSize.label;
    const type = selectedType.label;

    if (companyId && fromDate && toDate) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "PPC/LeftoverSecondGoodsSample/LeftoverSecondGoodsSample.aspx?";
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
        "&buyerId=" +
        buyerId +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId +
        "&color=" +
        color +
        "&size=" +
        size +
        "&type=" +
        type;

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
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle1}
                      name="date"
                      id="date"
                      value={fromDate}
                      // value={date}
                      onChange={(e) => {
                        setFromDate(e.target.value);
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
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle1}
                      name="date"
                      id="date"
                      value={toDate}
                      // value={date}
                      onChange={(e) => {
                        setToDate(e.target.value);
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
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });

                            setBuyerOption([]);
                            setSelectedBuyer({ label: "", value: "" });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setColorOption([]);
                            setSizeOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSelectedSize({ label: "", value: "" });

                            // loadRequisitionNo(e.label);
                            loadBuyerOptions(e.value);
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
                          }}
                        // isDisabled={
                        //   findClickedCount
                        //     ? findClickedCount > 0
                        //       ? true
                        //       : false
                        //     : ""
                        // }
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
                            handleChangeBuyer(e.value);
                            // getGridList(e.value, 0, 0, selectedReq.value);
                            // setSizeOption(null);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setColorOption([]);
                            setSizeOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSelectedSize({ label: "", value: "" });
                            // setData([]);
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
                    <label className="col-md-4  control-label ">Season :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              // getGridList(
                              //   selectedBuyer.value,
                              //   e.value,
                              //   0,
                              //   selectedReq.value
                              // );
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyleOptions(e.value, 0);
                              // loadPoOptions(e.value, 0, 0);
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setColorOption([]);
                              setSizeOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSelectedSize({ label: "", value: "" });
                              // setData([]);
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
                    <label className="control-label ">Style:</label>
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
                              setSelectedColor({ label: "", value: "" }),
                              setSelectedSize({ label: "", value: "" }),

                              loadColorOptions(val.value, 0),
                              loadSizeOptions(val.value, 0, 0)
                              // setData([])
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadStyleOptions(selectedSeason.value, e);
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
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.value,
                              }),
                              setSelectedSize({ label: "", value: "" }),

                              val.label === "All Color"
                                ? loadSizeOptions(selectedStyle.value, 0, 0)
                                : loadSizeOptions(
                                  selectedStyle.value,
                                  val.label,
                                  0
                                )
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadColorOptions(selectedStyle.value, e);
                            }
                          }}
                          value={{
                            label: selectedColor.label,
                            value: selectedColor.value,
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
                    <label className="control-label">Size:</label>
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
                          options={sizeOption ? sizeOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              // getGridList(
                              //   selectedBuyer.value,
                              //   selectedSeason.value,
                              //   val.value,
                              //   selectedReq.value
                              // ),
                              setSelectedSize({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadSizeOptions(
                                selectedStyle.value,
                                selectedColor.label,
                                e
                              );
                            }
                          }}
                          value={{
                            label: selectedSize.label,
                            value: selectedSize.value,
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
                    <label className="col-md-4  control-label ">Type :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="type"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={type}
                            onChange={(e) => {
                              onChange(e.label);
                              // getGridList(
                              //   selectedBuyer.value,
                              //   e.value,
                              //   0,
                              //   selectedReq.value
                              // );
                              setSelectedType({
                                label: e.label,
                                value: e.value,
                              });

                              // setData([]);
                            }}
                            value={{
                              value: selectedType.value,
                              label: selectedType.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* </div>
            <div className="form-row"> */}
              <div className="form-group col-md-9">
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

export default LeftoverSecondGoodsSampleReport;
