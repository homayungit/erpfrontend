import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import { clone } from "../../../../CommonFunction";
import TextBox from "../components/TextBox";
import CheckBox from "../components/CheckBox";
import DateTime from "../components/DateTime";
import makeAnimated from "react-select/animated";
import $ from "jquery";
// require("./styles2.css");

function BulkPatternCheckAddEdit({ Id, Version }) {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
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

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };
  const workFlow = {
    name: `Pattern Check`,
    id: 3,
  };
  const checkList = {
    name: `Pattern Check`,
    id: 1,
  };
  const tableStyle = {
    fontSize: "14px",
  };
  const listClasses = "list-inline-item p-2 text-white rounded";

  const [checkRatioData, setCheckRatioData] = useState(false);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [total, setTotal] = useState(0);

  const [masterId, setMasterId] = useState(null);
  const [layQty, setLayQty] = useState(null);
  const [isApproved, setIsApproved] = useState(null);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [fabricItemOption, fabricItemValue] = useState(null);
  const [selectedfabricItem, setSelectefabricItem] = useState({
    label: "",
    value: "",
  });
  const [fabricColorOption, fabricColorValue] = useState(null);
  const [selectedfabricColor, setSelectefabricColor] = useState([]);
  const [selectedfabricColorList, setSelectedfabricColorList] = useState(null);
  const [markerStatusOption, markerStatusVaule] = useState(null);
  const [selectedMarkerStatus, setSelectedMarkerStatus] = useState([]);

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [cutno, setCutNo] = useState(null);
  const [cutdate, setdate] = useState(null);
  const [tableNo, settableNo] = useState(null);
  const [cutBy, setCutBy] = useState(null);
  const [width, setWidth] = useState(null);
  const [length, setLength] = useState(null);
  const [sizeOption, setSizeOption] = useState(null);

  const [cuttingNo, setcuttingNo] = useState(null);

  const [patternNumber, setPatternNumber] = useState("");

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [yearValue, setYearValue] = useState(null);
  const [selectedYear, setSelecteYear] = useState({
    label: "",
    value: "",
  });

  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [data, setData] = useState([]);
  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });

  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [passFail, setPassFail] = useState(1);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    GetAllCheckList();
    GetMasterByID();
  }, []);


  const GetAllCheckList = async () => {
    try {
      // debugger;
      setLoading(true);
      return instance
        .post(`sample/get_bulk_production_pattern_checklist/${encodeURIComponent(parseInt(Id))}/${encodeURIComponent(1)}/${encodeURIComponent(Version)}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          result.forEach((master) => {
            // debugger;
            master.userid = globalValue.userid;
            master.adloginid = globalValue.adloginid;
            master.groupsoptions.forEach((details) => {
              details.options = JSON.parse(details.options);
            });
          });
          setData(clone(result));
          setPassFail(result[0].passfail == null ? 1 : result[0].passfail);
          setLoading(false);
        });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const GetMasterByID = async () => {
    instance
      .post(`Laycutting/get_Cut_Lay_Prod_Size_Ratio/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setMasterId(result[0].id);
        setCutNo(result[0].cutno);
        setdate(result[0].cutdate);
        settableNo(result[0].tableno);
        setCutBy(result[0].cutBy);
        setWidth(result[0].width);
        setLength(result[0].length);
        setLayQty(result[0].layqty);
        setIsApproved(result[0].isapproved);

        setSelecteCompany({
          label: result[0].companyName,
          value: result[0].companyid,
        });
        setSelecteFloor({
          label: result[0].floorName,
          value: result[0].floorid,
        });
        setSelecteYear({ label: result[0].yearname, value: result[0].year });
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedSeason({
          label: result[0].seasonName,
          value: result[0].seasonid,
        });
        setSelectedStyle({
          label: result[0].styleName,
          value: result[0].styleid,
        });
        setSelectedPo({ label: result[0].po, value: result[0].po });
        setSelectedColor({ label: result[0].color, value: result[0].color });

        setSelectefabricItem({
          label: result[0].fabricItem,
          value: result[0].fabricItem,
        });
        setSelectefabricColor({
          label: result[0].fabricColor,
          value: result[0].fabricColor,
        });

        setSelectedMarkerStatus({
          label: result[0].markerStatusName,
          value: result[0].markerStatusName,
        });
        setcuttingNo(result[0].cuttingNo);

        setSelectedOperation({
          label: result[0].operation,
          value: result[0].operation,
        });

        //setData(result[0].details);
        setSizeOption(result[0].ratio);
        var tt = 0;
        result[0].ratio.map(function (e) {
          tt += parseInt(e.ratio);
        });
        setTotal(tt);

        setPatternNumber(result[0].patternNumber);
      });
  };


  const postAllData = async () => {
    if (data.length > 0) {
      var masterData = [];

      data.map((checklist) => {
        checklist.groupsoptions.map((groups, grpIdx) => {
          groups.options.map((option, optnIdx) => {
            var newData = {};
            if (
              (option.optiontype === "TextBox" && option.text) ||
              (option.optiontype === "TextBox" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              newData.reqid = Id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.check = null;
              newData.datetime = null;
              newData.text = option.text ? option.text : null;
              newData.version = Version;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              masterData.push(Object.assign(newData));
            }

            if (
              (option.optiontype === "CheckBox" && option.checked) ||
              (option.optiontype === "CheckBox" && option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.datetime = null;
              newData.text = null;
              newData.version = Version;
              newData.check = option.checked;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              masterData.push(Object.assign(newData));
            }

            if (
              (option.optiontype === "DateTime" && option.datetime) ||
              (option.optiontype === "DateTime" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.check = null;
              newData.text = null;
              newData.version = Version;
              newData.datetime = option.datetime
                ? option.datetime
                : null;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              masterData.push(Object.assign(newData));
            }
          });
        });
      });

      if (masterData.length > 0) {
        await instance
          .post("sample/AddUpdateBulkProdPatternCheck", JSON.stringify(masterData))
          .then((res) => {
            var response = res.data.res;
            if (parseInt(response) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                setIsSubmitDisabled(false);
                setData([]);
                GetMasterByID();
                GetAllCheckList();
              }, 2200);

            } else {
              setIsSubmitDisabled(false);
              toast.error(`Data not saved!!!`);
            }
          });
      } else {
        setIsSubmitDisabled(false);
        toast.error("Please enter required data first!");
      }
    } else {
      setIsSubmitDisabled(false);
      toast.error("No data found!");
    }
  };


  const onInputChange = (name, data, e) => {
    sizeOption.forEach((element) => {
      if (element.size == data.size) {
        setTotal(
          parseInt(total) -
          parseInt(
            data.ratio == undefined || data.ratio == "" ? 0 : data.ratio
          ) +
          parseInt(e.target.value == "" ? 0 : e.target.value)
        );
        element[name] = e.target.value;
      }
      setSizeOption(sizeOption);
    });
  };

  // Handle Checkbox
  const handelChangeIsFinalCheckBox = (e) => {
    // debugger;
    if (e.target.id == "flexRadioFail") {
      setPassFail(0);
      document.getElementById("flexRadioPass").checked = false;
    } else if (e.target.id == "flexRadioPass") {
      setPassFail(1);
      document.getElementById("flexRadioFail").checked = false;
    } else {
      setPassFail(null);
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
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Company: </label>
                  </div>
                  <div className="col-lg-7">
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
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={company ? company : []}

                          value={{
                            label: selectedCompany.label,
                            value: selectedCompany.value,
                          }}
                          isDisabled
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
                    <label className="control-label"> Floor: </label>
                  </div>
                  <div className="col-lg-7">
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
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={floor ? floor : []}

                          value={{
                            label: selectedFloor.label,
                            value: selectedFloor.value,
                          }}
                          isDisabled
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

                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                          isDisabled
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

                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            isDisabled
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

                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                          isDisabled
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
                    <label className="control-label">Operation:</label>
                  </div>
                  <div className="col-lg-7">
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

                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                          isDisabled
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
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={colorOption ? colorOption : []}

                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.value : "",
                          }}
                          isDisabled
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
                    <label className="control-label">PO No:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={poOption ? poOption : []}

                          value={{
                            label: selectedPo ? selectedPo.label : "",
                            value: selectedPo ? selectedPo.label : "",
                          }}
                          isDisabled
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Width (Inch):
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={width}

                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Lay QTY:</label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="layQty"
                        min="0"
                        step="0.01"
                        value={layQty}
                        ref={register({ required: true })}

                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Cutting No:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="cuttingNo"
                        min="0"
                        step="0.01"
                        value={cuttingNo}
                        ref={register({ required: true })}

                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">By:</label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="cutBy"
                        min="0"
                        step="0.01"
                        value={cutBy}
                        ref={register({ required: true })}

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
                    <label className="control-label"> Fabric Item: </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="fabricItem"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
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
                          options={fabricItemOption ? fabricItemOption : []}

                          value={{
                            label: selectedfabricItem.label,
                            value: selectedfabricItem.value,
                          }}
                          isDisabled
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
                    <label className="col-md-4  control-label">
                      Fabric Color:
                    </label>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="fabricColorCode"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isMulti
                            isClearable
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                              clearIndicator: ClearIndicatorStyles,
                            }}
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={fabricColorOption ? fabricColorOption : []}
                            value={selectedfabricColor}
                            components={animatedComponents}
                            isDisabled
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
                    <label className="control-label"> Marker Status : </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="fabricItem"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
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
                          options={markerStatusOption ? markerStatusOption : []}
                          value={{
                            label: selectedMarkerStatus.label,
                            value: selectedMarkerStatus.value,
                          }}
                          isDisabled
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <label className="col-lg-4 text-right">Pattern Number:</label>
                  <div className="col-md-7">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="patternNumber"
                      id="patternNumber"
                      min="0"
                      step="1"
                      value={patternNumber}
                      ref={register({ required: true })}
                      disabled
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {sizeOption && (
        <div
          className="card-body"
          style={{
            backgroundColor: "rgb(149 148 142 / 45%)",
            paddingTop: "10px",
          }}
        >
          <div style={{ width: "80%", height: "100%", overflow: "auto" }}>
            <table className="table table-bordered table-hover">
              <thead>
                <tr style={{ textAlign: "center" }}>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Size:
                  </td>

                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <th
                        key={idx + 1}
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          backgroundColor: "rgb(85 118 218 / 86%)",
                          color: "white",
                        }}
                      >
                        <h5>
                          {" "}
                          <b>{element.size}</b>
                        </h5>
                      </th>
                    ))}
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Total
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr style={{ textAlign: "center" }}>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    SL:
                  </td>

                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <>
                        <td
                          key={idx + 9}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          <input
                            style={inputStyle}
                            name="serial"
                            type="number"
                            defaultValue={element.serial}
                            value={element.serial}
                            onChange={(e) =>
                              onInputChange("serial", element, e)
                            }
                            disabled
                          />
                        </td>
                      </>
                    ))}
                  <span
                    style={{
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    {""}
                  </span>
                </tr>
                <tr style={{ textAlign: "center" }}>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Ratio:
                  </td>

                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <>
                        <td
                          key={idx + 9}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          <input
                            style={inputStyle}
                            name="ratio"
                            type="number"
                            defaultValue={element.ratio}
                            onChange={(e) => onInputChange("ratio", element, e)}
                            disabled
                          />
                        </td>
                      </>
                    ))}
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {total}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
      <br />
      {
        //////////////////////////     check List     ////////////////////////
      }
      <>
        <h5 className="mt-2 mb-2">Pattern Checklist</h5>
        <div className="col-md-12">
          <ul className="list-inline m-0 float-right">
            <li
              className={`${listClasses} ${data[0]?.passfail === 1
                ? "bg-success"
                : data[0]?.passfail === 0
                  ? "bg-danger"
                  : "bg-warning"
                } bg-danger`}
            >
              <label className="font-weight-bold">Status :</label>
              <label className="font-weight-bold  pl-2">
                {data[0]?.passfail === 1
                  ? "Pass"
                  : data[0]?.passfail === 0
                    ? "Fail"
                    : "None"}
              </label>
            </li>
            <li className="list-inline-item ">
              <button
                type="button"
                className="btn btn-info"
                onClick={(e) => {
                  backToList();
                }}
                data-toggle="tooltip"
                data-placement="Back"
                title="Back"
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-arrow-left"> </i>
              </button>
            </li>
          </ul>
        </div>
        <br />
        <>
          <div className="table-responsive">
            <table
              className="table table-striped "
              style={{
                display: "block",
                height: "70vh",
                width: "100%",
                overflowY: "auto",
                overflowX: "auto",
                borderBottom: "2px solid gray",
              }}
            >
              <thead
                className="table-primary"
                style={{
                  position: "sticky",
                  top: 0,
                  color: "black",
                }}
              >
                <tr>
                  <th style={tableStyle} scope="col">
                    SL
                  </th>
                  <th className="w-auto" style={tableStyle} scope="col">
                    Checklist Name
                  </th>
                  <th className="w-auto" style={tableStyle} scope="col">
                    Type
                  </th>
                  <th className="w-50" style={tableStyle} scope="col">
                    Groups/NON Group
                  </th>
                </tr>
              </thead>
              {data.length > 0 ? (
                <tbody>
                  {data?.map((elem, idx) => {
                    return (
                      <tr>
                        <th style={tableStyle} scope="row">
                          {idx + 1}
                        </th>
                        <td style={tableStyle}>{elem.checklistname}</td>
                        <td style={{ fontSize: "14px" }}>
                          {elem.checklisttype}
                        </td>
                        <td>
                          {elem.groupsoptions.length > 0 &&
                            elem.groupsoptions.map((elm, idx2) => {
                              // debugger;
                              if (
                                elm.groupserial === 0 ||
                                elm.groupname === ""
                              ) {
                                return (
                                  <div>
                                    <div className="table-responsive">
                                      <table className="table table-striped table-light">
                                        <tbody>
                                          <tr>
                                            <td className="d-flex align-items-center">
                                              {elm.options.length > 0 &&
                                                elm.options.map(
                                                  (el, idx3) => {
                                                    return (
                                                      <ul className="list-inline m-0 float-right pt-3 d-flex align-items-center">
                                                        <li className="list-inline-item pr-1 pl-2">
                                                          <label
                                                            style={
                                                              tableStyle
                                                            }
                                                          >
                                                            {el.optionname ===
                                                              "Default"
                                                              ? ""
                                                              : el.optionname}
                                                          </label>
                                                        </li>
                                                        <li className="list-inline-item pl-1">
                                                          <label
                                                            style={
                                                              tableStyle
                                                            }
                                                          >
                                                            {el.optiontype ===
                                                              "TextBox" ? (
                                                              <TextBox
                                                                key={
                                                                  idx
                                                                }
                                                                setData={
                                                                  setData
                                                                }
                                                                data={
                                                                  data
                                                                }
                                                                idx={
                                                                  idx
                                                                }
                                                                idx2={
                                                                  idx2
                                                                }
                                                                idx3={
                                                                  idx3
                                                                }
                                                              />
                                                            ) : el.optiontype ===
                                                              "CheckBox" ? (
                                                              <CheckBox
                                                                key={
                                                                  idx
                                                                }
                                                                setData={
                                                                  setData
                                                                }
                                                                data={
                                                                  data
                                                                }
                                                                idx={
                                                                  idx
                                                                }
                                                                idx2={
                                                                  idx2
                                                                }
                                                                idx3={
                                                                  idx3
                                                                }
                                                              />
                                                            ) : (
                                                              <DateTime
                                                                key={
                                                                  idx
                                                                }
                                                                setData={
                                                                  setData
                                                                }
                                                                data={
                                                                  data
                                                                }
                                                                idx={
                                                                  idx
                                                                }
                                                                idx2={
                                                                  idx2
                                                                }
                                                                idx3={
                                                                  idx3
                                                                }
                                                              />
                                                            )}
                                                          </label>
                                                        </li>
                                                      </ul>
                                                    );
                                                  }
                                                )}
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                );
                              } else {
                                return (
                                  <div className="table-responsive">
                                    <table className="table table-striped table-secondary">
                                      <tbody>
                                        <tr>
                                          <td
                                            style={tableStyle}
                                            className="w-25"
                                          >
                                            {elm.groupname}
                                          </td>
                                          <td className="w-75">
                                            <div className="table-responsive">
                                              <table className="table table-striped table-light">
                                                <tbody>
                                                  <tr className="d-flex align-items-center">
                                                    {elm.options
                                                      .length > 0 &&
                                                      elm.options.map(
                                                        (el, idx3) => {
                                                          return (
                                                            <ul className="list-inline m-0 float-right pt-3  d-flex align-items-center">
                                                              <li className="list-inline-item  pr-1 pl-2">
                                                                <label
                                                                  style={
                                                                    tableStyle
                                                                  }
                                                                >
                                                                  {el.optionname ===
                                                                    "Default"
                                                                    ? ""
                                                                    : el.optionname}
                                                                </label>
                                                              </li>
                                                              <li className="list-inline-item pl-1 pr-2">
                                                                <label
                                                                  style={
                                                                    tableStyle
                                                                  }
                                                                >
                                                                  {el.optiontype ===
                                                                    "TextBox" ? (
                                                                    <TextBox
                                                                      key={
                                                                        idx
                                                                      }
                                                                      setData={
                                                                        setData
                                                                      }
                                                                      data={
                                                                        data
                                                                      }
                                                                      idx={
                                                                        idx
                                                                      }
                                                                      idx2={
                                                                        idx2
                                                                      }
                                                                      idx3={
                                                                        idx3
                                                                      }
                                                                    />
                                                                  ) : el.optiontype ===
                                                                    "CheckBox" ? (
                                                                    <CheckBox
                                                                      key={
                                                                        idx
                                                                      }
                                                                      setData={
                                                                        setData
                                                                      }
                                                                      data={
                                                                        data
                                                                      }
                                                                      idx={
                                                                        idx
                                                                      }
                                                                      idx2={
                                                                        idx2
                                                                      }
                                                                      idx3={
                                                                        idx3
                                                                      }
                                                                    />
                                                                  ) : (
                                                                    <DateTime
                                                                      key={
                                                                        idx
                                                                      }
                                                                      setData={
                                                                        setData
                                                                      }
                                                                      data={
                                                                        data
                                                                      }
                                                                      idx={
                                                                        idx
                                                                      }
                                                                      idx2={
                                                                        idx2
                                                                      }
                                                                      idx3={
                                                                        idx3
                                                                      }
                                                                    />
                                                                  )}
                                                                </label>
                                                              </li>
                                                            </ul>
                                                          );
                                                        }
                                                      )}
                                                  </tr>
                                                </tbody>
                                              </table>
                                            </div>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                );
                              }
                            })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              ) : (
                <h2>No Checklist Found For Pattern Check!</h2>
              )}
            </table>
          </div>

          <div className="col-md-12  ">
            <ul className="list-inline m-0 float-right">
              <li className="list-inline-item mr-5">
                <div className="d-flex align-items-center">
                  <div className="form-check pr-3  d-flex align-items-center">
                    <input
                      className="form-check-input pr-3"
                      style={{
                        transform: "scale(1.5)",
                        accentColor: "green",
                      }}
                      type="radio"
                      name="flexRadioPass"
                      id="flexRadioPass"
                      onChange={(e) => {
                        handelChangeIsFinalCheckBox(e);
                      }}
                      checked={passFail === 1 ? true : false}
                    />
                    <label
                      className="form-check-label pl-3"
                      style={{
                        fontSize: "20px",
                      }}
                      for="flexRadioPass"
                    >
                      Pass
                    </label>
                  </div>
                  <div className="form-check d-flex align-items-center">
                    <input
                      className="form-check-input pr-3"
                      style={{
                        transform: "scale(1.5)",
                        accentColor: "red",
                      }}
                      type="radio"
                      name="flexRadioFail"
                      id="flexRadioFail"
                      onChange={(e) => {
                        handelChangeIsFinalCheckBox(e);
                      }}
                      checked={passFail === 0 ? true : false}
                    />
                    <label
                      className="form-check-label  pl-3 "
                      style={{
                        fontSize: "20px",
                      }}
                      for="flexRadioFail"
                    >
                      Fail
                    </label>
                  </div>
                </div>
              </li>
              <li className="list-inline-item ">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                  data-toggle="tooltip"
                  data-placement="Submit"
                  title="Submit"
                >
                  <i className="fa fa-save pr-2"> </i>
                  Submit
                </button>
              </li>
            </ul>
          </div>
        </>
      </>
    </>
  );
}
export default BulkPatternCheckAddEdit;
