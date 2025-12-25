import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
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

function QuiltingReqIssue() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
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

  const { Id } = useParams();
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
  const [wastagePercentage, setWastagePercentage] = useState(0);
  const [wastagePercentValue, setWastagePercentValue] = useState(0);
  const [previousQuiltingQty, setPreviousQuiltingQty] = useState(0);
  const [availableQuiltingQty, setAvailableQuiltingQty] = useState(0);
  const [takeQuiltingQty, setTakeQuiltingQty] = useState(0);
  const [takeConsumption, setTakeConsumption] = useState(0);
  const [balanceQuiltingQty, setBalanceQuiltingQty] = useState(0);
  const [quiltingQty, setQuiltingQty] = useState(0);
  const inputRef = useRef(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [currentDate, setCurrentDate] = useState(null);
  const [cuttingReqdate, setCuttingReqDate] = useState(null);
  const [issueQty, setIssueQty] = useState(null);
  const [issueDate, setIssueDate] = useState(null);
  const [isChecked, setIsChecked] = useState(0);
  const [data, setData] = useState([]);

  useEffect(() => {
    // loadBuyerOptions();
    // loadFloorId();
    getDate();
    GetMasterByID();
  }, []);

  const GetMasterByID = async () => {
    debugger;
    instance
      .post(`quilting/issue_cut_quilting_requisition/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result) {
          setData(result);
        }
      });
  };

  const getDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setCuttingReqDate(today);
    setIssueDate(today);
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
      selectedOperation.label &&
      selectedBuyDate.label &&
      bulkPO &&
      bulkModel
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
          )}/${encodeURIComponent(bulkPO ? bulkPO : "0")}/${encodeURIComponent(
            bulkModel ? bulkModel : "0"
          )}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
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
    if (
      parseInt(issueQty) <= 0 ||
      parseInt(issueQty) > parseInt(data[0]?.IssueBalanceQty)
    ) {
      toast.error("Required quantity cannot be more than available quantity");
      setIsSubmitDisabled(false);
    } else {
      var DetailArray = [];
      const masterData = {};

      masterData.id = 0;
      masterData.reqmasterid = data[0]?.ReqMasterId;
      masterData.reqdetailsid = data[0]?.ReqDetailsId;
      masterData.issuedate = issueDate;
      masterData.issueqty = issueQty;
      masterData.comments = null;
      masterData.active = 1;
      masterData.dmlstatus = "Single";
      masterData.iscomplete = isChecked;
      masterData.detailData = DetailArray;

      const master = { ...masterData, ...globalValue };

      if (issueQty && issueDate) {
        instance
          .post("quilting/AddUpdateCutReqIssue", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);
              setIsSubmitDisabled(true);

              setTimeout(function () {
                backToList();
              }, 1000);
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
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="buyerid"
                    id="buyerid"
                    defaultValue={data[0]?.Buyer}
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
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="season"
                      id="season"
                      defaultValue={data[0]?.Season}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Buy Date:
                  </label>
                  <div className="col-md-8">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="buydate"
                      id="buydate"
                      defaultValue={data[0]?.Buydate}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="style"
                      id="style"
                      defaultValue={data[0]?.Style}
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
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="operation"
                    id="operation"
                    defaultValue={data[0]?.Operation}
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
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="po"
                    id="po"
                    defaultValue={data[0]?.Po}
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
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="color"
                    id="color"
                    defaultValue={data[0]?.Color}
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
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="floor"
                      id="floor"
                      defaultValue={data[0]?.FloorName}
                    />
                  </div>
                </div>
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
                    name="requisitionnumber"
                    id="requisitionnumber"
                    defaultValue={data[0]?.Cut_Quilting_Req_No}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Req Date:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="date"
                    style={inputStyle}
                    name="reqdate"
                    id="reqdate"
                    defaultValue={data[0]?.ReqDate}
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
                    defaultValue={data[0]?.OrderQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label">Previous Issue Qty:</label>
                </div>
                <div className="col-md-6">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle1}
                    name="previousQuiltingQty"
                    min="0"
                    step="1"
                    value={data[0]?.PreviousIssueQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-7 text-right">
                  <label className="control-label">Available Qty:</label>
                </div>
                <div className="col-md-5 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle1}
                    name="availableQuiltingQty"
                    min="0"
                    step="1"
                    value={data[0]?.IssueBalanceQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Take Qty:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    type="number"
                    style={inputStyle}
                    name="takeQuiltingQty"
                    min="0"
                    step="1"
                    value={data[0]?.TakeQuiltingReqQty}
                    ref={inputRef}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Consumption:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    type="number"
                    style={inputStyle}
                    name="takeQuiltingQty"
                    min="0"
                    step="1"
                    value={data[0]?.Consumption}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label">Take Wastage %:</label>
                </div>
                <div className="col-md-6 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    min="0"
                    step="1"
                    defaultValue={data[0]?.Wastage}
                    ref={register}
                    readOnly
                  />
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
                    value={data[0]?.QuiltingReqQty}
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
                  <label className="control-label">Issue Quantity:</label>
                </div>
                <div className="col-md-5">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle1}
                    name="balanceQuiltingQty"
                    min="0"
                    step="1"
                    value={issueQty}
                    onChange={(e) => {
                      const value = e.target.value;
                      setIssueQty(parseInt(value));
                      if (
                        parseInt(data[0]?.IssueBalanceQty) === parseInt(value)
                      ) {
                        setIsChecked(1);
                      } else {
                        setIsChecked(0);
                      }
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Issue Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autocomplete="off"
                    type="date"
                    style={inputStyle}
                    name="balanceQuiltingQty"
                    min="0"
                    step="1"
                    value={issueDate}
                    onChange={(e) => {
                      setIssueDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Is Complete:</label>
                </div>
                <div
                  className="col-md-8"
                  style={{
                    paddingLeft: "30px",
                  }}
                >
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="issueDateCheck"
                    style={{
                      width: "25px",
                      height: "25px",
                      accentColor: "green",
                    }}
                    checked={isChecked === 1}
                    onChange={(e) => {
                      debugger;
                      const newValue = e.target.checked ? 1 : 0;
                      setIsChecked(newValue);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-6">
              <div className="pull-right">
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
    </>
  );
}
export default QuiltingReqIssue;
