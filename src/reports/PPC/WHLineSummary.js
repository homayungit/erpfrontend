import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function WHLineSummary() {
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [lineOption, setLineOption] = useState([]);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
    code: "",
    quantity: "",
    usedquantity: "",
    availablequantity: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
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
  const [warehouseLine, setWarehouseLine] = useState([]);
  const [selectedWarehouseLine, setSelectedWarehouseLine] = useState({
    label: "",
    value: "",
  });

  const [itemNumberOption, setitemNumberOption] = useState([]);
  const [selectedItemNumber, setSelectedItemNumber] = useState({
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
    // loadCompanyOptions();
    // loadLine();

    loadCompany();
    loadBuyerOptions();
    loadItemNumber("0");
    // loadWarehouseLine();
  }, []);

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

  const getLineCapacity = (companyId) => {
    setLineOption([]);
    setSelectedLine({
      label: "",
      value: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
    instance
      .post(
        `WarehouseStockReceived/get_wh_line_capacity/${encodeURIComponent(
          companyId
        )}`
      )
      .then((res) => {
        setLineOption(res.data.res);
      });
  };

  // const loadCompanyOptions = () => {
  //   return instance
  //     .post("PolyPackCommon/get_ppc_company_poly_rpt")
  //     .then((res) => setCompany(res.data.res));
  // };

  // const loadLine = () => {
  //   debugger;
  //   return instance
  //     .post("Common/get_daily_issue_linewise_line")
  //     .then((res) => setLineValue(res.data.res));
  // };
  const loadStyle = (buyerId, seasonId, styleName) => {
    debugger;
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `Challan/GetFinWarehouseStyle/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const loadPo = (buyerId, seasonId, styleId, poNo) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = poNo ? poNo : 0;

    instance
      .post(
        `Challan/GetFinWarehousePo/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const loadCompany = () => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse/${encodeURIComponent("0")}`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };
  const loadWarehouseLine = (companyId) => {
    return instance
      .post(
        `WarehouseStockReceived/get_warehouse_line/${encodeURIComponent(
          companyId
        )}`
      )
      .then((res) => setWarehouseLine(res.data.res));
  };

  const loadColorSize = (PoNo) => {
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });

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

  const loadItemNumber = (value) => {
    var itemNo = value ? value : "0";

    instance
      .post(
        `WarehouseStockReceived/get_received_item_number/${encodeURIComponent(
          itemNo
        )}`
      )
      .then((res) => {
        setitemNumberOption(res.data.res);
      });
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setSelectedCompany({ value: "", label: "  " });
    setSelectedWarehouseLine({ value: "", label: "  " });
    setWarehouseLine([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ value: "", label: "" });
    setPoOption([]);
    setSelectedPo({ value: "", label: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedItemNumber({ label: "", value: "" });
    setLineOption([]);
    setSelectedLine({
      label: "",
      value: "",
      code: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
  };

  const handleViews = () => {
    if (selectedCompany.value) {
      const companyId = selectedCompany.value;
      const lineId = selectedLine.value ? selectedLine.value : 0;
      const buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
      const seasonId = selectedSeason.value ? selectedSeason.value : 0;
      const style = selectedStyle.label ? selectedStyle.label : 0;
      const po = selectedPo.label ? selectedPo.label : 0;
      const color = selectedColor.label ? selectedColor.label : 0;
      const itemNo = selectedItemNumber.label ? selectedItemNumber.label : 0;

      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "PPC/WHLineSummary/WHLineSummary.aspx?";

      src =
        src +
        "tkcnfrce=" +
        Token +
        "&companyId=" +
        companyId +
        "&lineId=" +
        lineId +
        "&buyerId=" +
        buyerId +
        "&seasonId=" +
        seasonId +
        "&style=" +
        style +
        "&po=" +
        po +
        "&color=" +
        color +
        "&itemNo=" +
        itemNo;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please select all the required fields...!");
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
                    <label className="control-label required">Warehouse:</label>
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
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            setWarehouseLine([]);
                            setSelectedWarehouseLine({ label: "", value: "" });
                            setSelectedBuyer({ label: "", value: "" });
                            setSelectedSeason({ label: "", value: "" });
                            // setData([]);
                            // setChallanData([]);
                            // setIsSubmitDisabled(false);
                            loadWarehouseLine(e.value);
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label ">W.H Line:</label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                backgroundColor: "white",
                                color: "black",
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={warehouseLine ? warehouseLine : []}
                            onChange={(val) => {
                              debugger;
                              onChange(
                                (val.value, val.label),
                                setSelectedWarehouseLine({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedBuyer({ label: "", value: "" }),
                                setSelectedSeason({ label: "", value: "" })
                                // getLineCapacity(
                                //   selectedFindCompany.value,
                                //   val.value
                                // )
                              );
                            }}
                            value={{
                              label: selectedWarehouseLine.label,
                              value: selectedWarehouseLine.value,
                            }}
                            //isDisabled
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div> */}
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Warehouse:</label>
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
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            getLineCapacity(e.value);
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
                              code: e.code,
                              quantity: e.quantity,
                              usedquantity: e.usedquantity,
                              availablequantity: e.availablequantity,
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Buyer :</label>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="buyer"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({ label: "", value: "" });
                              handleChangeBuyer(e.value);
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedSeason({
                                label: "",
                                value: "",
                              });
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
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
                              setSelectedPo({ label: "", value: "" }),
                              setPoOption([]),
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
                      render={({ onChange, value, name }) => (
                        <Select
                          // cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.label,
                              }),
                              loadColorSize(val.label)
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
                            value: selectedPo.label,
                          }}
                        />
                      )}
                      name="pojhggnbNo"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-md-7 ">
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
                    <label className="control-label">Item Number:</label>
                  </div>
                  <div className="col-md-7 ">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={itemNumberOption}
                          onChange={(e) => {
                            setSelectedItemNumber({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadItemNumber(e);
                            }
                          }}
                          value={{
                            value: selectedItemNumber.value,
                            label: selectedItemNumber.label,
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
              <div className="form-group col-md-12">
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

export default WHLineSummary;
