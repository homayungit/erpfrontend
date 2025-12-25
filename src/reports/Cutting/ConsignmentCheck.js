import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";

function ConsignmentCheck() {

    const animatedComponents = makeAnimated();
    const ClearIndicatorStyles = (base, state) => ({
      ...base,
      cursor: "pointer",
      color: state.isFocused ? "blue" : "black",
    });

    const [buyerOption, setBuyerOption] = useState();
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

    const [season, setSeason] = useState(null);

    const [selectedSeason, setSelectedSeason] = useState({
      label: "",
      value: "",
    });

    const [styleOption, setStyleOption] = useState([]);
    const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

    const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState([]);

  const [selectedColorList, setSelectedColorList] = useState(null);
  const [selectedColorNameList, setSelectedColorNameList] = useState(null);

  const [lineValue, setLineValue] = useState(null);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
  });

  const [cuttingNo, setcuttingNo] = useState(null);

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
        loadLine();
       
      }, []);
    
      const loadBuyerOptions = () => {
        return instance
          .post("Common/GetDropDownBuyer")
          .then((res) => setBuyerOption(res.data.res));
      };
      const handleChangeBuyer = (value) => {
        setSelectedStyle({ label: "", value: "" });
        setStyleOption(null);
        var buyer = value;
        instance
          .post(`Common/buyerwiseseason/${
            encodeURIComponent(buyer)}`)
          .then((res) => setSeason(res.data.res));
      };
      const loadStyleOptions = (val) => {
        return instance
          .post(`Common/getStyleBuyerSeason/${
            encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(val)}`)
          .then((res) => setStyleOption(res.data.res));
      };
      const handleChangeStyle = (value) => {
        setSelectedOperation({ label: "", value: "" });
        setOperationValue(null);
    
        var buyerid = selectedBuyer.value;
        var seasonid = selectedSeason.value;
        var styleid = value;
    
        instance
          .post(
            `Common/get_po_operation_by_buyer_season_style/${
              encodeURIComponent(buyerid)}/${
                encodeURIComponent(seasonid)}/${
                  encodeURIComponent(styleid)}`
          )
          .then((res) => setOperationValue(res.data.res));
      };
      const loadColorOptions = (val) => {
        var buyerid = selectedBuyer.value;
        var seasonid = selectedSeason.value;
        var styleid = selectedStyle.value;
        return instance
          .post(
            `Common/get_color_by_buyer_season_style/${
              encodeURIComponent(buyerid)}/${
                encodeURIComponent(seasonid)}/${
                  encodeURIComponent(styleid)}/${
                    encodeURIComponent(val)}`
          )
          .then((res) => {
            setColorOption(res.data.res);
          });
      };
      const loadLine = () => {
        debugger;
        return instance
          .post("Common/get_daily_issue_linewise_line")
          .then((res) => setLineValue(res.data.res));
      };
    
      const resetForm = (e) => {
       
        setStyleOption(null);
        setSelectedStyle({ label: "", value: "" });
        setSeason([]);
        setSelectedSeason({ label: "", value: "" });
        setSelectedBuyer({ label: "", value: "" });
        
        setOperationValue(null);
        setSelectedOperation({ label: "", value: "" });

        setSelectedLine({ label: "", value: "" });
        setColorOption(null);
        setSelectedColor([]);
        setcuttingNo('');
      };
      const handleViews = () => {
       
        const buyerId = selectedBuyer.value;
        const seasonId = selectedSeason.value;
        const Style = selectedStyle .label;
        const operation = selectedOperation.label;
        const Color = selectedColor.label;
        const lineId = selectedLine.value;
        const CuttingNo = cuttingNo;
        debugger;
        if (buyerId && seasonId && Style  && operation&& Color &&lineId && CuttingNo) {
          var Token = localStorage.getItem("token");
          var src =
            ReportBaseURL + "Cutting/ConsignmentCheck/ConsignmentCheck.aspx?";
          src =
            src +
            "tkcnfrce=" +
            Token +
            "&buyerId=" +
            buyerId +
            "&seasonId=" +
            seasonId +
            "&Style=" +
            Style +
            "&operation=" +
            operation +
            "&Color=" +
            Color +
            "&lineId=" +
            lineId +
            "&CuttingNo=" +
            CuttingNo ;
    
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
                    <label className="control-label required">Buyer:</label>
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
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });

                            setSelectedOperation([]);
                            setOperationValue(null);

                            setColorOption([]);
                            setSelectedColor([]);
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
                    <div className="col-md-8 ">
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
                              loadStyleOptions(e.value);
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedOperation([]);
                              setOperationValue(null);
                              setColorOption([]);
                              setSelectedColor([]);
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
                    <label className="control-label required">Style:</label>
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
                              handleChangeStyle(val.value),
                            
                              setColorOption([]),
                              setSelectedColor([]),
                              setSelectedOperation([]),
                              setOperationValue(null),
                            )
                          }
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
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="operation"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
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
                          options={operationValue ? operationValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              //handleChangeOperation(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),

                              loadColorOptions(val.label),
                          
                              setColorOption([]),
                              setSelectedColor([])
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
            <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Color:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="operation"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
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
                              (val.label, val.value),
                              //handleChangeOperation(val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.value,
                              }),

                            )
                          }
                          value={{
                            label: selectedColor.label,
                            value: selectedColor.value,
                          }}
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Line:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="Line"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          // getOptionLabel={(e) => e.label}
                          // getOptionValue={(e) => e.value}
                          options={lineValue ? lineValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedLine({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedLine.label,
                            value: selectedLine.value,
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
                    <label className="col-md-4 control-label required">
                      Cutting No:
                    </label>
                    <div className="col-md-8">
                      <input
                        autocomplete="off"
                        type="number"
                        style={inputStyle}
                        name="cuttingNo"
                        min="0"
                        step="0.01"
                        value={cuttingNo}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setcuttingNo(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                     onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    className="btn btn-danger"
                      onClick={resetForm}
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

export default ConsignmentCheck;
