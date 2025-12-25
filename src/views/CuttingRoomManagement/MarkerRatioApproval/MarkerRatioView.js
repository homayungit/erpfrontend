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
import tableIcons from "src/views/table_mui/TableMui";
import jwt_decode from "jwt-decode";
import $, { error } from "jquery";
import makeAnimated from "react-select/animated";

// require("./styles2.css");

function MarkerRatioView() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const history = useHistory();
  const { Id } = useParams();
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


  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;

  const [iserror, setIserror] = useState(false);
  const [detailsData, setdetailsData] = useState(false);
  const [checkRatioData, setCheckRatioData] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [patternNumber, setPatternNumber] = useState("");
  const [fabricItemOption, fabricItemValue] = useState(null);
  const [selectedfabricItem, setSelectefabricItem] = useState([]);
  const [fabricColorOption, fabricColorValue] = useState(null);
  const [selectedfabricColor, setSelectefabricColor] = useState([]);
  const [selectedfabricColorList, setSelectedfabricColorList] = useState(null);
  const [selectedfabricColorNameList, setSelectedfabricColorNameList] =
    useState(null);
  const [cuttingNo, setcuttingNo] = useState(null);

  const [markerStatusOption, markerStatusVaule] = useState(null);
  const [selectedMarkerStatus, setSelectedMarkerStatus] = useState([]);

  const [masterId, setMasterId] = useState(null);
  const [layQty, setLayQty] = useState(null);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [yearValue, setYearValue] = useState(null);
  const [selectedYear, setSelecteYear] = useState({ label: "", value: "" });

  const [poOption, setpoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  // const [data, setData] = useState([]);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({ label: "", value: "" });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [cutno, setCutNo] = useState(null);
  const [cutdate, setdate] = useState(null);
  const [tableNo, settableNo] = useState(null);
  const [cutBy, setCutBy] = useState(username);
  const [width, setWidth] = useState(null);
  const [length, setLength] = useState(null);
  const [sizeOption, setSizeOption] = useState(null);
  const [markerNo, setMarkerNo] = useState(null);
  const [numberOfParts, setNumberOfParts] = useState(null);
  const [markerId, setMarkerId] = useState(null);
  const [markerDate, setMarkerDate] = useState(null);
  const [markerBy, setmMrkerBy] = useState(null);
  const [efficiency, setEfficiency] = useState(null);
  const [markerNote, setMarkerNote] = useState(null);
  const [markersBy, setMarkersBy] = useState(null);
  const [ratioOption, setRatioOption] = useState(null);
  const [markerLength, setMarkerLength] = useState(null);
  const [shrinkageWeft, setShrinkageWeft] = useState(null);
  const [shrinkageWarp, setShrinkageWarp] = useState(null);
  const [markerIsApproved, setmarkerIsApproved] = useState(null);
  const [total, setTotal] = useState(0);
  const [markerName, setMarkerName] = useState(null);
  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    GetMasterByID();
  }, [Id]);

  const GetMasterByID = async () => {
    debugger;
    instance
      .post(`Laycutting/get_cut_laywise_cutting_marker_by_id/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        console.log(result);

        setMasterId(result[0].id);
        setCutNo(result[0].cutno);
        settableNo(result[0].tableno);
        setSelecteCompany({
          label: result[0].companyName,
          value: result[0].companyid,
        });
        setSelecteFloor({
          label: result[0].floorName,
          value: result[0].floorid,
        });
        setSelectedSeason({
          label: result[0].seasonName,
          value: result[0].seasonid,
        });
        setSelectedStyle({
          label: result[0].styleName,
          value: result[0].styleid,
        });

        setPatternNumber(result[0].patternNumber);
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedPo({ label: result[0].po, value: result[0].po });
        setSelectedColor({ label: result[0].color, value: result[0].color });
        setLength(result[0].length);
        setWidth(result[0].width);
        setSelecteYear({ label: result[0].yearname, value: result[0].year });
        setLayQty(result[0].layqty);
        setcuttingNo(result[0].cuttingNo);
        // //setCutBy(result[0].cutBy);
        setdate(result[0].cutdate);

        setSelectedOperation({
          label: result[0].operation,
          value: result[0].operation,
        });

        setSizeOption(result[0].ratio);
        // setSizeOption(result[0].ratio[0].size);
        //setRatioOption(result[0].ratio[0].ratio);

        setMarkerId(result[0].marker[0] ? result[0].marker[0].id : 0);

        setMarkerNo(result[0].marker[0] ? result[0].marker[0].markerno : "");
        setMarkerDate(
          result[0].marker[0] ? result[0].marker[0].markerdate : ""
        );
        setEfficiency(
          result[0].marker[0] ? result[0].marker[0].efficiency : ""
        );
        setMarkerLength(result[0].marker[0] ? result[0].marker[0].length : "");
        setShrinkageWarp(
          result[0].marker[0] ? result[0].marker[0].shrinkagewarp : ""
        );
        setShrinkageWeft(
          result[0].marker[0] ? result[0].marker[0].shrinkageweft : ""
        );
        setMarkerNote(
          result[0].marker[0] ? result[0].marker[0].markernote : ""
        );
        setmMrkerBy(result[0].marker[0] ? result[0].marker[0].markerby : "");
        setSelectefabricItem({
          label: result[0].fabricItem,
          value: result[0].fabricItem,
        });

        setSelectedMarkerStatus({
          label: result[0].markerStatusName,
          value: result[0].markerStatusName,
        });
        setSelectefabricColor({
          label: result[0].fabricColor,
          value: result[0].fabricColor,
        });
        setmarkerIsApproved(result[0].marker[0].isapproved);
        setMarkerName(
          result[0].marker[0] ? result[0].marker[0].markername : ""
        );
        setNumberOfParts(
          result[0].marker[0] ? result[0].marker[0].numberofparts : ""
        );
        setMarkersBy(
          result[0].marker[0] ? result[0].marker[0].markersname : ""
        );
        var tt = 0;
        result[0].ratio.map(function (e) {
          tt += parseInt(e.ratio);
        });
        setTotal(tt);
      });
  };

  const onInputChange = (name, data, e) => {
    sizeOption.forEach((element) => {
      if (element.size == data.size) {
        element[name] = e.target.value;
      }
      setSizeOption(sizeOption);
    });
  };

  const loadYear = () => {
    return instance.post("Common/GetYear").then((res) => {
      setYearValue(res.data.res);
      var currentYear = new Date().getFullYear();
      res.data.res.filter((element) => {
        if (element.label == currentYear) {
          setSelecteYear({ label: element.label, value: element.value });
        }
      });
    });
  };

  const postAllData = () => {
    debugger;
    const masterData = {};
    masterData.id = parseInt(markerId);
    masterData.layprodmasterid = parseInt(Id);
    masterData.markerno = markerNo;
    masterData.markerdate = markerDate;
    masterData.efficiency = parseInt(efficiency);
    masterData.length = parseInt(markerLength);
    masterData.shrinkagewarp = parseInt(shrinkageWarp);
    masterData.shrinkageweft = parseInt(shrinkageWeft);
    masterData.markernote = markerNote;
    masterData.layqty = parseInt(layQty);
    masterData.numberofparts = parseInt(numberOfParts);
    const master = { ...masterData, ...globalValue };

    instance
      .post("Laycutting/Cut_Lay_Prod_Marker_Insert", JSON.stringify(master))
      .then((response) => {
        var resl = response.data.res;
        if (parseInt(resl) > 0) {
          if (markerId === 0) {
            toast.success(`Successfully Saved!!!`);
          } else {
            toast.success(`Successfully Updated!!!`);
          }

          setTimeout(function () {
            backToList();
          }, 1000);
        } else {
          toast.error("Error Found!!!");
        }
      })
      .catch((error) => console.log(error));
  };

  const onSubmit = async () => {
    const editdata = {};
    editdata.id = Id;
    editdata.comments = $("#comments").val();

    var finaldata = { ...editdata, ...globalValue };
    finaldata.ischeck = 1;

    instance
      .post("Laycutting/MarkerApproval", finaldata)
      .catch((error) => console.log(error))
      .finally(toast.success("Approved"));
    setTimeout(function () {
      backToList();
    }, 1000);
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
                      name="company"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={company ? company : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              //loadFloor(val.value),
                              setSelecteCompany({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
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
                      name="floor"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={floor ? floor : []}
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              setSelecteFloor({
                                label: val.label,
                                value: val.value,
                              })
                            );
                          }}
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
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            //handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedPo({ label: "", value: "" });
                            setpoOption([]);
                          }}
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
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              //loadStyleOptions(e.value);
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                            }}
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
                      name="style"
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
                              setpoOption([])

                              //loadPoOptions(val.value),
                            )
                          }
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
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              //handleChangeOperation(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),

                              //loadColorOptions(val.label),
                              setSelectedPo([]),
                              //setPoOption(null),
                              setColorOption([]),
                              setSelectedColor([])
                            )
                          }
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
                      name="color"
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
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.label,
                              })
                            )
                          }
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.label : "",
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
                          getOptionValue={(e) => e.label}
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.label,
                              })

                              //getColor(val.label),
                              //getSizeList(val.label),
                            )
                          }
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
                        onChange={(e) => {
                          setWidth(e.target.value);
                        }}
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
                        name="layqty"
                        min="0"
                        step="0.01"
                        value={layQty}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setLayQty(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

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
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={fabricItemOption ? fabricItemOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              //loadFloor(val.value),
                              setSelectefabricItem({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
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
                            // styles={{}}
                            onChange={(e) => {
                              if (e) {
                                debugger;
                                setSelectefabricColor(e);
                                var fabricColor = e.map(function (item) {
                                  return item["label"];
                                });
                                var fabricColorGrp = fabricColor.toString();
                                setSelectedfabricColorList(fabricColorGrp);
                              } else {
                                setSelectefabricColor([]);
                              }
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
                        onChange={(e) => {
                          setcuttingNo(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Marker Status: </label>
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
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              //loadFloor(val.value),
                              setSelectedMarkerStatus({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Pattern Number:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="patternNumber"
                        min="0"
                        step="0.01"
                        value={patternNumber ? patternNumber : ""}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          // setPatternNumber(e.target.value);
                        }}
                        disabled
                      />
                    </div>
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
          <div
            style={{
              backgroundColor: "rgb(6, 103, 145)",
              color: "white",
              paddingTop: "10px",
              marginBottom: "10px",
            }}
          >
            <div className="form-row">
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
                      Marker Name:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="markerName"
                        defaultValue={markerName}
                        onChange={(e) => {
                          setMarkerName(e.target.value);
                        }}
                        disabled
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
                      Number Of Parts:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="markerno"
                        defaultValue={numberOfParts}
                        onChange={(e) => {
                          setNumberOfParts(e.target.value);
                        }}
                        ref={register({ required: true })}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Date:</label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="markerdate"
                        id="markerdate"
                        defaultValue={markerDate}
                        value={markerDate}
                        onChange={(e) => {
                          setMarkerDate(e.target.value);
                        }}
                        ref={register({ required: true })}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
                      Efficiency (%):
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="efficiency"
                        defaultValue={efficiency}
                        onChange={(e) => {
                          setEfficiency(e.target.value);
                        }}
                        ref={register({ required: true })}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
                      Length (Yds):
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="length"
                        value={markerLength}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setMarkerLength(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
                      Shrinkage Warp (%):
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="shrinkagewarp"
                        value={shrinkageWarp}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setShrinkageWarp(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
                      Shrinkage Weft:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="shrinkageweft"
                        value={shrinkageWeft}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setShrinkageWeft(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Note:</label>
                    <div className="col-md-8">
                      <input
                        type="text"
                        style={inputStyle}
                        name="markernote"
                        multiple
                        defaultValue={markerNote}
                        onChange={(e) => {
                          setMarkerNote(e.target.value);
                        }}
                        ref={register({ required: true })}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">Marker By:</label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="cutby"
                        min="0"
                        step="0.01"
                        defaultValue={markersBy}
                        ref={register({ required: true })}
                        // onChange={(e) => {
                        //     setCutBy(e.target.value)
                        // }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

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
                            onChange={(e) => onInputChange("ratio", element, e)}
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
      {markerIsApproved === 0 ? (
        <div className="form-row">
          <div className="form-group col-md-12">
            <ul className="list-inline mt-4 pull-right">
              <li className="list-inline-item">
                <label className="col-md-auto text-dark">Remarks: </label>
              </li>
              <li className="list-inline-item">
                <textarea
                  type="text"
                  id="comments"
                  name="comments"
                  placeholder="Enter Approval Remarks"
                  rows="3"
                  cols="40"
                  ref={register}
                />
              </li>
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={onSubmit}
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Approve"
                >
                  <i className="fa fa-floppy-o"></i> Approve
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="form-row">
          <div className="form-group col-md-12">
            <ul className="list-inline mt-4 pull-right">
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
export default MarkerRatioView;
