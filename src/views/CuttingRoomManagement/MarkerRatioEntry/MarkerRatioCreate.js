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
import ImageBaseURL from "src/axios/ImageUrl";

// require("./styles2.css");

function MarkerRatioCreate() {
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
  const [approved, setApproved] = useState(null);

  const [total, setTotal] = useState(0);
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
  const [markerDate, setMarkerDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [markerBy, setmMrkerBy] = useState(null);
  const [efficiency, setEfficiency] = useState(null);
  const [markerNote, setMarkerNote] = useState(null);
  const [cutlength, setCutlength] = useState(null);
  const [ratioOption, setRatioOption] = useState(null);
  const [markerLength, setMarkerLength] = useState(null);
  const [shrinkageWeft, setShrinkageWeft] = useState(null);
  const [shrinkageWarp, setShrinkageWarp] = useState(null);

  const [cuttingNo, setcuttingNo] = useState(null);
  const [fabricItemOption, setfabricItemOption] = useState(null);
  const [selectedfabricItem, setSelectedfabricItem] = useState({
    label: "",
    value: "",
  });

  const [patternNumber, setPatternNumber] = useState("");

  const [fabricColorOption, setfabricColorOption] = useState(null);
  const [selectedfabricColor, setSelectedfabricColor] = useState({
    label: "",
    value: "",
  });

  const [markerStatusOption, markerStatusVaule] = useState(null);
  const [selectedMarkerStatus, setSelectedMarkerStatus] = useState([]);
  const [markerName, setMarkerName] = useState(null);

  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [selectedFabricType, setSelectedFabricType] = useState({
    label: "",
    value: "",
  });
  const [isFinal, setIsFinal] = useState(0);
  const [selectedDoc, setSelectedDoc] = useState("");
  const [selectedMdlFile, setSelectedMdlFile] = useState("");

  useEffect(() => {
    GetMasterByID();
  }, [Id]);

  const GetMasterByID = async () => {
    instance
      .post(
        `Laycutting/get_cut_laywise_cutting_marker_by_id/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        console.log(result);

        setMasterId(result[0].id);
        setCutNo(result[0].cutno);
        settableNo(result[0].tableno);
        setIsFinal(result[0].isMainFabric);
        setApproved(result[0].ratioIsApproved);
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
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedPo({ label: result[0].po, value: result[0].po });
        setSelectedColor({ label: result[0].color, value: result[0].color });

        setSelectedfabricItem({
          label: result[0].fabricItem,
          value: result[0].fabricItem,
        });
        setSelectedfabricColor({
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
        setSelectedFabricType({
          label: result[0].fabricTypeName,
          value: result[0].fabricTypeId,
        });
        setPatternNumber(result[0].patternNumber);

        setLength(result[0].length);
        setWidth(result[0].width);
        setSelecteYear({ label: result[0].yearname, value: result[0].year });
        setLayQty(result[0].layqty);
        // //setCutBy(result[0].cutBy);
        setdate(result[0].cutdate);

        setSizeOption(result[0].ratio);
        // setSizeOption(result[0].ratio[0].size);
        //setRatioOption(result[0].ratio[0].ratio);

        setMarkerId(result[0].marker[0] ? result[0].marker[0].id : 0);

        setMarkerNo(result[0].marker[0] ? result[0].marker[0].markerno : "");
        setNumberOfParts(
          result[0].marker[0] ? result[0].marker[0].numberofparts : ""
        );
        setMarkerDate(
          result[0].marker[0] ? result[0].marker[0].markerdate : markerDate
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
        setCutlength(result[0].marker[0] ? result[0].marker[0].cutlength : "");
        setMarkerName(
          result[0].marker[0] ? result[0].marker[0].markername : ""
        );

        var tt = 0;
        result[0].ratio.map(function (e) {
          tt += parseInt(e.ratio);
        });
        setTotal(tt);
        if (result[0].marker[0]) {
          var imgUrl = result[0].marker[0].docUrl;
          setSelectedDoc({ data: "", url: imgUrl || "" });
          instance.post(
            `Laycutting/DownloadImageFromFtpServer/${encodeURIComponent(
              Id
            )}/${encodeURIComponent(imgUrl)}`
          );
        }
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
    if (
      !parseInt(numberOfParts) ||
      !markerDate ||
      !parseInt(efficiency) ||
      parseFloat(markerLength) <= 0 ||
      parseFloat(cutlength) <= 0 ||
      !markerName ||
      (!selectedMdlFile.url && !selectedDoc.url)
    ) {
      toast.error(`Please Enter Required Fields`);
      return;
    } else {
      const formData = new FormData();
      formData.append("id", parseInt(markerId));
      formData.append("layprodmasterid", parseInt(Id));
      formData.append("markerno", markerNo);
      formData.append("markerdate", markerDate);
      formData.append("efficiency", parseFloat(efficiency));
      formData.append("length", parseFloat(markerLength));
      formData.append("shrinkagewarp", parseFloat(shrinkageWarp) || "");
      formData.append("shrinkageweft", parseFloat(shrinkageWeft) || "");
      formData.append("markernote", markerNote);
      formData.append("cutlength", parseFloat(cutlength));
      formData.append("layqty", parseFloat(layQty));
      formData.append("markername", markerName.trim());
      formData.append("numberofparts", parseInt(numberOfParts));
      formData.append(
        "qrCode",
        `CutNo:${Id}//LayQty:${layQty}//MarkerName:${markerName.trim()}//MarkerLength:${markerLength}//CutLength:${cutlength}`
      );

      formData.append("docFile", selectedDoc.data || "");
      formData.append("docUrl", selectedDoc.url || "");

      formData.append("mdlFile", selectedMdlFile.data || "");
      formData.append("mdlUrl", selectedMdlFile.url || "");

      formData.append("userid", globalValue.userid);
      formData.append("adloginid", globalValue.adloginid);

      instance
        .post("Laycutting/Cut_Lay_Prod_Marker_Insert", formData)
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
    }
  };

  const handleChangeUpload = (e) => {
    debugger;
    if (e.target.files.length > 0) {
      setSelectedDoc({
        data: e.target.files[0],
        url: URL.createObjectURL(e.target.files[0]),
      });
    } else {
      setSelectedDoc("");
    }
  };

  const handleChangeMdlUpload = (e) => {
    debugger;
    if (e.target.files.length > 0) {
      setSelectedMdlFile({
        data: e.target.files[0],
        url: URL.createObjectURL(e.target.files[0]),
      });

      var vdata = e.target.files[0];
      var vurl = URL.createObjectURL(e.target.files[0]);
      console.log(vdata);
      console.log(vurl);
    } else {
      setSelectedMdlFile("");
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
                    <input
                      type="text"
                      style={inputStyle}
                      ref={register({ required: true })}
                      name="width"
                      value={selectedStyle.label}
                      onChange={(e) => {
                        setWidth(e.target.value);
                      }}
                      disabled
                    />
                    {/* <Controller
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
                    /> */}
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

                              // loadColorOptions(val.label),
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
                    <label className="control-label">Fabric Item:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="fabricItem"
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
                          options={fabricItemOption ? fabricItemOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedfabricItem({
                                label: val.label,
                                value: val.label,
                              })
                            )
                          }
                          value={{
                            label: selectedfabricItem
                              ? selectedfabricItem.label
                              : "",
                            value: selectedfabricItem
                              ? selectedfabricItem.label
                              : "",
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
                    <label className="control-label">Fabric Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="fabricColor"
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
                          options={fabricColorOption ? fabricColorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedfabricColor({
                                label: val.label,
                                value: val.label,
                              })
                            )
                          }
                          value={{
                            label: selectedfabricColor
                              ? selectedfabricColor.label
                              : "",
                            value: selectedfabricColor
                              ? selectedfabricColor.label
                              : "",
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
                      Cutting No:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="cuttingNo"
                        min="0"
                        step="1"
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
                    <label className="control-label">Marker Status:</label>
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
                    <label className="col-md-4  control-label">
                      Fabric Type:
                    </label>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="fabricColorCode"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isDisabled
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            value={{
                              label: selectedFabricType.label,
                              value: selectedFabricType.value,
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

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label ">
                      Is Main Fabric:
                    </label>
                    <div className="col-lg-3 text-center">
                      <input
                        style={{ height: "20px", width: "20px" }}
                        type="checkbox"
                        id="isFinal"
                        checked={isFinal === 1 ? "checked" : ""}
                        // onChange={handelChangeProductionComplete}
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
                    <label className="col-md-5 control-label required">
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
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label required">
                      Number Of Parts:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="markerno"
                        defaultValue={numberOfParts}
                        onChange={(e) => {
                          setNumberOfParts(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="markerdate"
                        id="markerdate"
                        readOnly
                        value={markerDate}
                        // onChange={(e) => {
                        //   setMarkerDate(e.target.value);
                        // }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label required">
                      Efficiency (%):
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="efficiency"
                        min="0"
                        step="1"
                        defaultValue={efficiency}
                        onChange={(e) => {
                          setEfficiency(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label required">
                      Length (Yds):
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="length"
                        value={markerLength}
                        min="0"
                        step="1"
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setMarkerLength(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-2 text-right">
                    <label className="control-label">MDL File:</label>
                  </div>
                  <div className="col-lg-5">
                    <input
                      type="file"
                      id="flash-meeting-doc"
                      accept=".mdl,.mdf"
                      onChange={handleChangeMdlUpload}
                    />
                  </div>
                  <div className="form-group col-md-5 row">
                    {selectedMdlFile.url && !selectedMdlFile.data && (
                      <div className="d-flex justify-content-between align-items-start">
                        <a
                          href={
                            selectedMdlFile.url
                              ? ImageBaseURL +
                                "SampleImages/" +
                                selectedMdlFile.url
                              : selectedMdlFile.url
                          }
                          download="Example-PDF-document"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <img
                            src={
                              selectedMdlFile.url
                                ? ImageBaseURL +
                                  "SampleImages/" +
                                  selectedMdlFile?.url
                                : selectedMdlFile?.url
                            }
                            alt={
                              selectedMdlFile.url
                                ? selectedMdlFile?.url
                                : selectedMdlFile?.data?.name
                            }
                            width="50"
                            height="50"
                            style={{ border: "2px solid black" }}
                          />
                        </a>
                        <i
                          className="fa fa-close text-danger"
                          style={{ cursor: "pointer" }}
                          onClick={() => setSelectedMdlFile("")}
                        />
                      </div>
                    )}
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
                        min="0"
                        step="1"
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setShrinkageWarp(e.target.value);
                        }}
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
                        type="number"
                        style={inputStyle}
                        name="shrinkageweft"
                        value={shrinkageWeft}
                        min="0"
                        step="1"
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setShrinkageWeft(e.target.value);
                        }}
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
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">By:</label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="cutby"
                        min="0"
                        step="0.01"
                        value={markerBy ? markerBy : username}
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

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label required">
                      Cut Length (Yds):
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="cutlength"
                        step="1"
                        defaultValue={cutlength}
                        onChange={(e) => {
                          setCutlength(e.target.value);
                        }}
                        //ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-2 text-right">
                    <label className="control-label">Doc:</label>
                  </div>
                  <div className="col-lg-5">
                    <input
                      type="file"
                      id="flash-meeting-doc"
                      accept="image/*,application/pdf"
                      onChange={handleChangeUpload}
                    />
                  </div>
                  <div className="form-group col-md-5 row">
                    {selectedDoc.url && !selectedDoc.data && (
                      <div className="d-flex justify-content-between align-items-start">
                        <a
                          href={
                            selectedDoc.url
                              ? ImageBaseURL + "SampleImages/" + selectedDoc.url
                              : selectedDoc.url
                          }
                          download="Example-PDF-document"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <img
                            src={
                              selectedDoc.url
                                ? ImageBaseURL +
                                  "SampleImages/" +
                                  selectedDoc?.url
                                : selectedDoc?.url
                            }
                            alt={
                              selectedDoc.url
                                ? selectedDoc?.url
                                : selectedDoc?.data?.name
                            }
                            width="50"
                            height="50"
                            style={{ border: "2px solid black" }}
                          />
                        </a>
                        <i
                          className="fa fa-close text-danger"
                          style={{ cursor: "pointer" }}
                          onClick={() => setSelectedDoc("")}
                        />
                      </div>
                    )}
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

      <div>
        <div className="form-row">
          <div className="form-group col-md-12">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              <button
                className="btn btn-primary"
                onClick={postAllData}
                disabled={approved === 0 ? false : true}
                style={{ borderRadius: "4px" }}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Submit
              </button>
              <button
                type="button"
                className="btn btn-info"
                onClick={backToList}
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default MarkerRatioCreate;
