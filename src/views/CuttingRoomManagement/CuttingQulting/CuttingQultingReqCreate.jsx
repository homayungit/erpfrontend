import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  RoundValueFn,
  BulkDataToStringFnCustom,
} from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import makeAnimated from "react-select/animated";

function CuttingQultingReqCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "1px",
    color: "black",
    backgroundColor: "#EBFFD8",
    fontWeight: "bold",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState();
  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");
  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("");
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);
  const [orderQty, setOrderQty] = useState(0);
  const [data, setData] = useState([]);
  const [wastagePercentage, setWastagePercentage] = useState(0);
  const [wastagePercentValue, setWastagePercentValue] = useState(0);
  const [previousQuiltingQty, setPreviousQuiltingQty] = useState(0);
  const [availableQuiltingQty, setAvailableQuiltingQty] = useState(0);
  const [takeQuiltingQty, setTakeQuiltingQty] = useState(0);
  const [takeConsumption, setTakeConsumption] = useState(0);
  const [balanceQuiltingQty, setBalanceQuiltingQty] = useState(0);
  const [quiltingQty, setQuiltingQty] = useState(0);
  const inputRef = useRef(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [currentDate, setCurrentDate] = useState(null);
  const [cuttingReqdate, setCuttingReqDate] = useState(null);

  useEffect(() => {
    loadBuyerOptions();
    loadFloorId();
    getDate();
  }, []);

  const getDate = () => {
    // let d = new Date();
    // let month = String(d.getMonth() + 1);
    // let day = String(d.getDate());
    // const year = String(d.getFullYear());

    // if (month.length < 2) month = "0" + month;
    // if (day.length < 2) day = "0" + day;

    // const today = `${year}-${month}-${day}`;
    // setCuttingReqDate(today);
    // setCurrentDate(today);

    let d = new Date();

    let year = d.getFullYear();
    let month = String(d.getMonth() + 1).padStart(2, '0');
    let day = String(d.getDate()).padStart(2, '0');
    let hours = String(d.getHours()).padStart(2, '0');
    let minutes = String(d.getMinutes()).padStart(2, '0');
    let seconds = String(d.getSeconds()).padStart(2, '0');

    const fullDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

    setCuttingReqDate(fullDateTime);
    setCurrentDate(fullDateTime);

  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  const getBuyDate = (season, style) => {
    setBuyDateOption([]);
    setSelectedBuyDate([]);

    instance
      .post(
        `Grn/get_buydate/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
      )
      .then((res) => setBuyDateOption(res.data.res));
  };

  const handleChangeOrderPo = (poVal) => {
    setSelectedModel([]);
    setBulkModel("0");
    instance
      .post(
        `AccessoriesIssue/get_color_by_buyer_season_buydate_style/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          selectedBuyDate.label ? selectedBuyDate.label : "0"
        )}/${selectedStyle.value}/${selectedOperation.label}/${
          poVal == "" ? encodeURIComponent("0") : encodeURIComponent(poVal)
        }`
      )
      .then((res) => setModelOption(res.data.res));
  };

  const getCuttingRequisition = () => {
    debugger;
    setOrderQty(0);
    setWastagePercentage(0);
    setPreviousQuiltingQty(0);
    setAvailableQuiltingQty(0);
    setTakeQuiltingQty(0);
    setBalanceQuiltingQty(0);
    // setSelectedFloorId({
    //   label: "",
    //   value: "",
    // });
    setTakeQuiltingQty(0);
    setQuiltingQty(0);
    setTakeConsumption(0);
    inputRef.current?.focus();

    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedFloorId.value &&
      selectedOperation.label &&
      // selectedBuyDate.label &&
      bulkPO &&
      bulkModel &&
    (([1, 64].includes(selectedBuyer.value) ? selectedBuyDate.label : true))
    ) {
      instance
        .post(
          `quilting/get_cutting_requisition/${encodeURIComponent(
            selectedBuyer.value
          )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
            selectedStyle.value
          )}/${encodeURIComponent(
            selectedOperation.label
          )}/${encodeURIComponent(
            selectedBuyDate.label ? selectedBuyDate.label : "0"
          )}/${encodeURIComponent(bulkPO ? bulkPO : "0")}/${encodeURIComponent(bulkModel ? bulkModel : "0")}/${encodeURIComponent(selectedFloorId.value ? selectedFloorId.value : "0")}`
            
          
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setData(result);
            setOrderQty(result[0].OrderQty);
            setPreviousQuiltingQty(result[0].PreviousCuttingQty);
            setAvailableQuiltingQty(result[0].ProductionQty);
          } else {
            toast.error(`Data not found`);
            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Please enter all required filed`);
      setIsSubmitDisabled(false);
    }
  };

  const fnCalculationRequiredQty = (
    pTakeQuiltingQty,
    pTakeConsumption,
    pTakeWastage
  ) => {
    debugger;

    var vTotalQuilting, vPercent, vResult;

    vTotalQuilting =
      parseFloat(pTakeQuiltingQty) * parseFloat(pTakeConsumption);
    vPercent = (parseFloat(vTotalQuilting) * parseFloat(pTakeWastage)) / 100;

    vResult = parseFloat(vTotalQuilting) + parseFloat(vPercent);

    setBalanceQuiltingQty(
      parseFloat(
        parseFloat(availableQuiltingQty) - parseFloat(vResult)
      ).toFixed(3)
    );

    setQuiltingQty(parseFloat(vResult).toFixed(3));
    setWastagePercentValue(parseFloat(vPercent));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setOrderQty(0);
    setSelectedOperation({ label: "", value: 0 });
  };

  const handleChangeSeason = (season, buydate) => {
    setSelectedStyle([]);
    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setOrderQty(null);
    setOrderQty(0);
    setSelectedOperation({ label: "", value: 0 });

    var buyer = selectedBuyer.value;
    var season = season;
    var buydate = buydate;
    instance
      .post(
        `AccessoriesIssue/get_buydate_by_buyer_season/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(buydate)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedPO([]);
    setSelectedModel([]);
    setModelOption(null);
    setOrderQty(null);
    setOrderQty(0);
    setSelectedOperation({ label: "", value: 0 });
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => setOperationValue(res.data.res));
  };

  const handleChangeOrderGroup = (operation) => {
    instance
      .post(
        `AccessoriesIssue/get_po_by_buyer_season_buydate_style/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          selectedBuyDate.label ? selectedBuyDate.label : "0"
        )}/${encodeURIComponent(selectedStyle.value)}/${encodeURIComponent(
          operation
        )}`
      )
      .then((res) => {
        var po = res.data.res;
        po.unshift({ value: 0, label: "-- All Po--" });

        setPOOption(po);
      });
  };

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption(null);
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setSelectedStyle([]);
    setPOOption([]);
    setSelectedPO(null);
    setModelOption([]);
    setBulkModel("0");
    setSelectedModel([]);
    setBuyDateOption([]);
    setBulkBuyDate("0");
    setSelectedBuyDate([]);
    setSelectedFloorId({ label: "", value: 0 });
    setOrderQty(0);
    setWastagePercentage(0);
    setOrderQty(0);
    setWastagePercentage(0);
    setPreviousQuiltingQty(0);
    setAvailableQuiltingQty(0);
    setTakeQuiltingQty(0);
    setBalanceQuiltingQty(0);
    setSelectedFloorId({ label: "", value: "" });
    setTakeQuiltingQty(0);
    setQuiltingQty(0);
    setTakeConsumption(0);
    setSelectedOperation({ label: "", value: "" });
  };

  const postSaveFn = () => {
    debugger;
    if (parseFloat(quiltingQty) > parseFloat(availableQuiltingQty)) {
      toast.error("Required quantity cannot be more than available quantity");
      setIsSubmitDisabled(false);
    } else {
      const masterData = {};

      masterData.id = 0;
      masterData.buyerid = parseInt(selectedBuyer.value);
      masterData.seasonid = parseInt(selectedSeason.value);
      masterData.styleid = parseInt(selectedStyle.value);
      masterData.operation = selectedOperation.label;
      masterData.po = bulkPO.toString();
      masterData.color = bulkModel.toString();
      masterData.buydate = bulkBuyDateLabel.toString();
      masterData.floorid = parseInt(selectedFloorId.value);
      masterData.wastage = parseFloat(wastagePercentage).toFixed(3);
      masterData.quiltingreqqty = parseFloat(quiltingQty).toFixed(3);
      masterData.takequiltingreqqty = parseFloat(takeQuiltingQty).toFixed(3);
      masterData.consumption = parseFloat(takeConsumption).toFixed(3);
      masterData.reqdate = cuttingReqdate;
      masterData.active = 1;
      masterData.ssogno = 0;

      const master = { ...masterData, ...globalValue };

      var vTest = JSON.stringify(master);

      // Check master data
      if (
        selectedBuyer.value &&
        selectedSeason.value &&
        selectedStyle.value &&
        selectedOperation.label &&
        // selectedBuyDate.label &&
          (
        (['1', '64'].includes(selectedBuyer.value) && selectedBuyDate.label) || 
        !['1', '64'].includes(selectedBuyer.value)
      ) &&
        bulkPO &&
        bulkModel &&
        takeQuiltingQty &&
        selectedFloorId.value &&
        cuttingReqdate
      ) {
        instance
          .post("quilting/CuttingQuilingReqAddUpdate", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              setIsSubmitDisabled(true);
              setOrderQty(0);
              setPreviousQuiltingQty(0);
              setAvailableQuiltingQty(0);
              setTakeQuiltingQty(0);
              setTakeConsumption(0);
              setBalanceQuiltingQty(0);
              setQuiltingQty(0);
              setSelectedFloorId({ label: "", value: "" });
              setBulkModel();
              setSelectedModel([]);
                var delayInMilliseconds = 1000;
                    toast.success("Successfully Requisition Created");
                      setTimeout(function () {
                        backToList();
                      }, delayInMilliseconds);

            } else {
              toast.error(`Data not saved`);
              setIsSubmitDisabled(false);
              
            }
          });
      } else {
        setIsSubmitDisabled(false);
        toast.error(`Please Enter All Required Fields!!!`);
      }
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Season:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeSeason(e.value, "0");
                            getBuyDate(e.value, "0");
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            {['1', '64'].includes(selectedBuyer?.value) && (
  <div className="form-group col-md-3">
    <div className="form-horizontal">
      <div className="row form-group">
        <label className="col-md-4 control-label required">
          Buy Date:
        </label>
        <div className="col-md-8">
          <Controller
            control={control}
            name="styleId"
            render={() => (
              <Select
                isClearable
                className="basic-multi-select"
                classNamePrefix="select"
                options={buydateOption || []}
                value={selectedBuyDate}
                components={animatedComponents}
                styles={{
                  clearIndicator: ClearIndicatorStyles,
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 99999,
                  }),
                }}
                onChange={(e) => {
                  if (e) {
                    setSelectedBuyDate(e);
                    const buydateGrp = e.label;
                    const buydateLbl = e.label;
                    handleChangeSeason(selectedSeason.value, e.label);
                    setBulkBuyDate(buydateGrp);
                    setBulkBuyDateLabel(buydateLbl);
                  } else {
                    setBulkBuyDate("0");
                    setBulkBuyDateLabel("0");
                    setSelectedBuyDate([]);
                  }
                }}
              />
            )}
            ref={register}
          />
        </div>
      </div>
    </div>
  </div>
)}



            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeStyle(e.value);
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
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
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Operation:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="itemId"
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
                        options={operationValue ? operationValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            handleChangeOrderGroup(val.label),
                            setSelectedOperation({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedOperation.label,
                          value: selectedOperation.value,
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
                <div className="col-md-4 text-right">
                  <label className="control-label required">PO:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={pOOption ? pOOption : []}
                        value={selectedPO}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            setSelectedPO(e);
                            var poVal = BulkDataToStringFn(e, "value");
                            setBulkPO(poVal);
                            handleChangeOrderPo(poVal);
                          } else {
                            handleChangeOrderPo(poVal);
                            setSelectedPO([]);
                            setBulkPO("0");
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Model/Color:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={modelOption ? modelOption : []}
                        value={selectedModel}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            setSelectedModel(e);
                            var modelVal = e.label;
                            setBulkModel(modelVal);
                            setIsSubmitDisabled(false);
                          } else {
                            setSelectedModel([]);
                            setBulkModel();
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Floor:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            clearIndicator: ClearIndicatorStyles,
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 99999,
                            }),
                          }}
                          options={floorItemOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                            setIsSubmitDisabled(false);
                          }}
                          value={{
                            value: selectedFloorId.value,
                            label: selectedFloorId.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div  className={['1', '64'].includes(selectedBuyer?.value)? "form-group col-md-12":"form-group col-md-3"}>
              <div className={['1', '64'].includes(selectedBuyer?.value)? "pull-right":"pull-left"}>
                <button
                  className="btn btn-primary"
                  style={{
                    // height: "30px",
                    // paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                  onClick={getCuttingRequisition}
                >
                  <i className="fa fa-search"> </i> Find
                </button>
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{
                    // height: "30px",
                    // paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                >
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>
                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{
                    // height: "30px",
                    // paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* {parseInt(availableQuiltingQty) > 0 && ( */}
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#EBF4FA", paddingTop: "10px" }}
        >
          <div className="form-row">

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Cut Req Number:
                  </label>
                </div>
                <div className="col-lg-8">
                  <input
                   readOnly
                    type="text"
                    style={inputStyle}
                    name="cuttingReqdate"
                    id="cuttingReqdate"
                    defaultValue={data[0]?.requisitionnumber}
                    
                  />
                </div>
              </div>
            </div>


             <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Req Date:
                  </label>
                </div>
                <div className="col-lg-8">
                  <input
                   readOnly
                    type="datetime-local"
                    style={inputStyle}
                    name="cuttingReqdate"
                    id="cuttingReqdate"
                    defaultValue={cuttingReqdate}
                    
                  />
                </div>
              </div>
            </div>

              

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label">Order Quantity:</label>
                </div>
                <div className="col-md-6 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="orderqty"
                    min="0"
                    step="1"
                    value={orderQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label">
                    Previous Qty:
                  </label>
                </div>
                <div className="col-md-6">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="previousQuiltingQty"
                    min="0"
                    step="1"
                    value={previousQuiltingQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-7 text-right">
                  <label className="control-label">Quilting Balance:</label>
                </div>
                <div className="col-md-5 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="availableQuiltingQty"
                    min="0"
                    step="1"
                    value={availableQuiltingQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Take  Qty:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <input
                    type="number"
                    style={inputStyle1}
                    name="takeQuiltingQty"
                    min="0"
                    step="1"
                    value={takeQuiltingQty ? takeQuiltingQty : ""}
                    onChange={(e) => {
                      setTakeQuiltingQty(e.target.value);

                      fnCalculationRequiredQty(
                        parseFloat(e.target.value).toFixed(3),
                        parseFloat(takeConsumption || 0).toFixed(3),
                        parseFloat(wastagePercentage || 0).toFixed(3)
                      );
                    }}
                    ref={inputRef}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                  Consumption:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <input
                    type="number"
                    style={inputStyle1}
                    name="takeQuiltingQty"
                    min="0"
                    step="1"
                    value={takeConsumption ? takeConsumption : ""}
                    onChange={(e) => {
                      debugger;
                      setTakeConsumption(e.target.value);
                      fnCalculationRequiredQty(
                        parseFloat(takeQuiltingQty || 0).toFixed(3),
                        parseFloat(e.target.value).toFixed(3),
                        parseFloat(wastagePercentage || 0).toFixed(3)
                      );
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2 no-gap">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label">Take Wastage %:</label>
                </div>
                <div className="col-md-6">
                  <div className="form-row">
                    <div className="form-group col-md-6 mb-0">
                    <input
                      autoComplete="off"
                      type="number"
                      style={inputStyle1}
                      name="wastagePercentage"
                      min="0"
                      step="1"
                      value={wastagePercentage ? wastagePercentage : ""}
                      onChange={(e) => {
                        setWastagePercentage(e.target.value);
                        fnCalculationRequiredQty(
                          parseFloat(takeQuiltingQty || 0).toFixed(3),
                          parseFloat(takeConsumption || 0).toFixed(3),
                          parseFloat(e.target.value).toFixed(3)
                        );
                      }}
                      ref={register}
                    />
                  </div>
                  <div className="form-group col-md-6 mb-0">
                    <input
                      autoComplete="off"
                      type="number"
                      style={inputStyle}
                      value={wastagePercentValue ? wastagePercentValue : ""}
                      ref={register}
                      readOnly
                    />
                  </div>

                  </div>
                </div>
              </div>
            </div>

             <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label">Required Qty (YDS):</label>
                </div>
                <div className="col-md-6 ">
                  <input
                    type="number"
                    style={inputStyle1}
                    name="takeQuiltingQty"
                    min="0"
                    step="1"
                    value={quiltingQty ? quiltingQty : ""}
                    onChange={(e) => {
                      setQuiltingQty(e.target.value);
                    }}
                    readOnly
                  />
                </div>
              </div>

          </div>
         
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-7 text-right">
                  <label className="control-label">Current Balance:</label>
                </div>
                <div className="col-md-5">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="balanceQuiltingQty"
                    min="0"
                    step="1"
                    value={balanceQuiltingQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            
           
            <div className="form-group col-md-12">
              <div
                className="pull-right"
                // style={{
                //   marginRight: "2px",
                //   borderRadius: "4px",
                //   paddingLeft: "5px",
                // }}
              >
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setIsSubmitDisabled(true);
                    postSaveFn();
                  }}
                  disabled={isSubmitDisabled}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-floppy-o "></i> Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* )} */}
  
  <style>
  {`
    .no-gap .form-group {
      margin-bottom: 0;
      padding-right: 0;
      padding-left: 0;
    }
  `}
</style>
  
    </>
  
);
}

export default CuttingQultingReqCreate;
