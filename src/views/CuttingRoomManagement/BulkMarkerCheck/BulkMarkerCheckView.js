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
import { white } from "@cimpress/react-components/lib/colors";

// require("./styles2.css");

function BulkMarkerCheckView() {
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
  const cellStyle = {
    padding: "2px",
    border: "0.5px solid #ddd",
    textAlign: "center",
    verticalAlign: "middle",
    fontSize: "14px",
    fontWeight: "bold",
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
    window.close();
    reset();
  };

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;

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

  const [markerPartsNames, setMarkerPartsNames] = useState([]);
  const [selectedMarkerPartsNames, setSelectedMarkerPartsNames] = useState([]);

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
  const [sizeData, setSizeData] = useState("");
  const [oldSizeData, setOldSizeData] = useState("");
  const [passFail, setPassFail] = useState(0);
  const [grainLine, setGrainLine] = useState(0);
  const [gmntQty, setGmntQty] = useState("");
  const [notch, setNotch] = useState(0);
  const [mark, setMark] = useState(0);
  const [remarks, setRemarks] = useState("");
  const [isMainFabric, setIsMainFabric] = useState(null);
  const [isSubmitDisable, setIsSubmitDisable] = useState(true);
  const [version, setVersion] = useState(1);

  // {
  //   items: ['Front', 'Back', 'Sleeve'],
  //   sizeList: [
  //     {
  //       cutNo: 1,
  //       size: '3A',
  //       checks: {
  //         Front: { L: 1, R: 1 },
  //       }
  //     }
  //   ]
  // }     Structure of Data

  useEffect(() => {
    GetMasterByID();
    LoadMarkerPartNames();
    LoadMarkerCheck();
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
        setGmntQty(tt * result[0].layqty);
        setIsMainFabric(result[0].isMainFabric);
      });
  };

  const LoadMarkerPartNames = () => {
    return instance
      .post(`CutBundleStickerIssue/get_cut_bundle_part`)
      .then((res) => {
        debugger;
        setMarkerPartsNames(res.data.res);
      });
    // instance.post("Laycutting/GetMarkerPartNames").then((res) => {
    //   setMarkerPartsNames(res.data.res);
    // });
  };

  const LoadMarkerCheck = () => {
    setSelectedMarkerPartsNames([]);
    setSizeData("");
    setRemarks("");
    setGrainLine(0);
    setNotch(0);
    setMark(0);
    setPassFail(0);
    setIsSubmitDisable(true);
    instance
      .post(`Laycutting/get_marker_check/${encodeURIComponent(Id)}`)
      .then((res) => {
        if (res.data.res) {
          var val = JSON.parse(res.data.res);
          const sizeList = [];
          val.forEach((item) => {
            const sizeListMap = {};
            item.sizeList.forEach(({ sl, cutNo, size, checks, L, R }) => {
              const key = `${cutNo}_${size}`;
              const entry = (sizeListMap[key] ||= {
                sl,
                cutNo,
                size,
                checks: {},
              });
              entry.checks[checks] = { L, R };
            });
            sizeList.push({
              ...item,
              sizeList: Object.values(sizeListMap).sort((a, b) => a.sl - b.sl),
            });
          });

          const maxVersionItem = sizeList.reduce((max, item) =>
            item.version > max.version ? item : max
          );
          setGrainLine(maxVersionItem.grainLine);
          setGmntQty(maxVersionItem.gmntQty);
          setNotch(maxVersionItem.notch);
          setMark(maxVersionItem.mark);
          setRemarks(maxVersionItem.remarks);
          setVersion(
            parseInt(maxVersionItem.passFail) !== 2
              ? maxVersionItem.version + 1
              : maxVersionItem.version
          );
          if (maxVersionItem.passFail === 2) {
            setPassFail(maxVersionItem.passFail);
            setRemarks(maxVersionItem.remarks);
            setSelectedMarkerPartsNames(maxVersionItem.items);
            setSizeData({
              id: maxVersionItem.id,
              items: maxVersionItem.items.map((itm) => itm.label),
              version: maxVersionItem.version,
              sizeList: maxVersionItem.sizeList,
            });
            if (maxVersionItem.items.length > 0) {
              instance
                .post("CutBundleStickerIssue/get_cut_bundle_part")
                .then((res) =>
                  setMarkerPartsNames(
                    res.data.res.filter(
                      (b) =>
                        !maxVersionItem.items.some(
                          (a) => a.value === parseInt(b.value)
                        )
                    )
                  )
                );
            }
          }

          setOldSizeData(
            sizeList
              .filter(
                (val) =>
                  val.version !== maxVersionItem.version ||
                  maxVersionItem.passFail !== 2
              )
              .sort((a, b) => b.version - a.version)
              .map((val) => ({
                ...val,
                items: val.items.map((itm) => itm.label),
              }))
          );
          setIsSubmitDisable(false);
        }
      });
  };

  const createCheckList = () => {
    const sizeList = sizeOption
      .flatMap((val) =>
        Array.from({ length: val.ratio }, (_, i) => {
          const cutNo = i + 1;
          const existing = sizeData.sizeList?.find(
            (item) => item.size === val.size && item.cutNo === cutNo
          );
          return {
            sl: null, // temporary, we'll add serials after
            cutNo,
            size: val.size,
            checks: Object.fromEntries(
              selectedMarkerPartsNames.map((part) => [
                part.label,
                existing?.checks?.[part.label] || { L: 1, R: 1 },
              ])
            ),
          };
        })
      )
      .map((item, index) => ({ ...item, sl: index + 1 }));

    setSizeData({
      id: sizeData ? sizeData.id : 0,
      version: version,
      items: selectedMarkerPartsNames.map((item) => item.label),
      sizeList: sizeList,
    });
    if (
      sizeList.some((val) =>
        selectedMarkerPartsNames
          .map((item) => item.label)
          .some((item) =>
            ["L", "R"].some((side) => val.checks[item][side] === 0)
          )
      )
    )
      setPassFail(1);
    else setPassFail(2);
    setIsSubmitDisable(false);
  };

  const handleCheckboxChange = (rowIndex, item, side) => {
    const updatedList = [...sizeData.sizeList];
    updatedList[rowIndex].checks[item][side] =
      updatedList[rowIndex].checks[item][side] === 1 ? 0 : 1;
    setSizeData((prev) => ({ ...prev, sizeList: updatedList }));
    if (
      updatedList.some((val) =>
        sizeData.items.some((item) =>
          ["L", "R"].some((side) => val.checks[item][side] === 0)
        )
      )
    )
      setPassFail(1);
    else setPassFail(2);
  };

  const onInputChange = (name, data, e) => {
    sizeOption.forEach((element) => {
      if (element.size == data.size) {
        element[name] = e.target.value;
      }
      setSizeOption(sizeOption);
    });
  };

  const Submit = async () => {
    setIsSubmitDisable(true);
    var detailsData = [];
    if (sizeData.sizeList) {
      sizeData.sizeList
        .sort((a, b) => a.sl - b.sl)
        .forEach((item) => {
          for (let checks in item.checks) {
            detailsData.push({
              sl: item.sl,
              cutNo: item.cutNo,
              size: item.size,
              checks: checks,
              L: item.checks[checks].L,
              R: item.checks[checks].R,
            });
          }
        });
    }

    var master = {
      id: sizeData.id || 0,
      cutId: parseInt(Id),
      isShell: isMainFabric,
      totalRatio: total,
      grainLine: grainLine,
      gmntQty: parseInt(gmntQty || 0),
      notch: notch,
      mark: mark,
      remarks: remarks,
      markerManId: 0,
      passFail: passFail,
      version: version || 1,
      items: selectedMarkerPartsNames.map((item) => item.value).join(",") || "",
      sizeList: detailsData,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    };

    // if (
    //   ((detailsData.length > 0 && isMainFabric === 1) || isMainFabric !== 1) &&
    //   passFail >= 1
    // )
    if (detailsData.length > 0 && passFail >= 1) {
      instance
        .post("Laycutting/MarkerCheck", JSON.stringify(master))
        .then((res) => {
          var v = res.data.res;
          if (parseInt(v) > 0) toast.success("Successfully Submitted !");
          else toast.error("Failed to Submit !");
          window.close();
          setIsSubmitDisable(false);
        })
        .catch((error) => {
          toast.error("Failed to Submit !");
          setIsSubmitDisable(false);
        });
    } else {
      setIsSubmitDisable(false);
      toast.error("Create CheckList First !");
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
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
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
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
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
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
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
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5  control-label">Season :</label>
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

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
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
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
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

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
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

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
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
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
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
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">Lay QTY:</label>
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

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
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

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5  control-label">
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
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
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

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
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

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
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
                    <label className="col-md-5 control-label">Date:</label>
                    <div className="col-md-7">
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
                    <label className="col-md-5 control-label">Note:</label>
                    <div className="col-md-7">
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

          <div style={{ width: "100%", height: "100%", overflow: "auto" }}>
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
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Grain Line
                  </td>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Gmt Qty
                  </td>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Check Point
                  </td>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Status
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
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  ></td>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  ></td>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  ></td>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    Notch/Cut
                  </td>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    <input
                      style={{ height: "17px", width: "17px" }}
                      type="checkbox"
                      checked={notch === 1}
                      //disabled={isMainFabric !== 1}
                      onClick={() => {
                        setNotch(notch === 1 ? 0 : 1);
                      }}
                    />
                  </td>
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
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    <input
                      style={{ height: "17px", width: "17px" }}
                      type="checkbox"
                      checked={grainLine === 1}
                      //disabled={isMainFabric !== 1}
                      onClick={() => {
                        setGrainLine(grainLine === 1 ? 0 : 1);
                      }}
                    />
                  </td>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    <input
                      style={{ ...inputStyle, width: "80px" }}
                      type="number"
                      value={gmntQty}
                      //defaultValue={element.serial}
                      //onChange={(e) => onInputChange("ratio", element, e)}
                    />
                  </td>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Mark
                  </td>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    <input
                      style={{ height: "17px", width: "17px" }}
                      type="checkbox"
                      checked={mark === 1}
                      //disabled={isMainFabric !== 1}
                      onClick={() => {
                        setMark(mark === 1 ? 0 : 1);
                      }}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
      <div className="m-4" />
      {
        //isMainFabric === 1 &&
        <div className="form-row ">
          <div className="col-md-2">
            <div className="row">
              <div className="col-lg-5 text-right">
                <label className="control-label">Marker Parts :</label>
              </div>
              <div className="col-lg-7">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={markerPartsNames.sort(
                        (a, b) => a.value - b.value
                      )}
                      onChange={(e) => {
                        onChange(e.label);
                        if (
                          selectedMarkerPartsNames.some(
                            (item) => item.value === e.value
                          )
                        ) {
                          toast.error("Part Already added !");
                        } else {
                          setIsSubmitDisable(true);
                          setSelectedMarkerPartsNames([
                            ...selectedMarkerPartsNames,
                            { label: e.label, value: e.value },
                          ]);
                          setMarkerPartsNames(
                            markerPartsNames.filter(
                              (item) => item.value !== e.value
                            )
                          );
                        }
                      }}
                      // value={{
                      //   label: "",
                      //   value: "",
                      // }}
                    />
                  )}
                  name="buyer"
                  control={control}
                />
              </div>
            </div>
          </div>
          <div className="col-md-8 row ml-2 mr-2 ">
            {selectedMarkerPartsNames
              .sort((a, b) => a.value - b.value)
              .map((e) => (
                <div
                  style={{
                    backgroundColor: "#D3D3D3",
                    height: "20px",
                    borderRadius: "50px",
                    padding: "2px 10px",
                    margin: "2px 2px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontFamily: "Arial, sans-serif",
                  }}
                >
                  <span>{e.label}</span>
                  <span
                    style={{
                      cursor: "pointer",
                      fontWeight: "bold",
                      marginLeft: "10px",
                    }}
                    onClick={() => {
                      if (
                        markerPartsNames.some((item) => item.value === e.value)
                      ) {
                        toast.error("Part Already Removed !");
                      } else {
                        setMarkerPartsNames([
                          ...markerPartsNames,
                          { label: e.label, value: e.value },
                        ]);
                        setSelectedMarkerPartsNames(
                          selectedMarkerPartsNames.filter(
                            (item) => item.value !== e.value
                          )
                        );
                        setIsSubmitDisable(true);
                      }
                    }}
                  >
                    &times;
                  </span>
                </div>
              ))}
          </div>
          <div className="ml-5">
            {selectedMarkerPartsNames.length > 0 && (
              <div className="row">
                <button
                  className="btn btn-primary rounded-2"
                  onClick={() => createCheckList()}
                >
                  CheckList
                </button>
                <button
                  className="btn btn-danger rounded-2"
                  onClick={() => {
                    debugger;
                    if (sizeData.id > 0) {
                      LoadMarkerCheck();
                    } else {
                      LoadMarkerPartNames();
                      setSelectedMarkerPartsNames([]);
                      setSizeData("");
                      setRemarks("");
                      setGrainLine(0);
                      setNotch(0);
                      setMark(0);
                      setPassFail(0);
                      setIsSubmitDisable(true);
                    }
                  }}
                >
                  <i className="fa fa-repeat" />
                </button>
              </div>
            )}
          </div>
        </div>
      }

      {sizeData && ( //isMainFabric === 1 &&
        <div style={{ overflowX: "auto", marginTop: "5px" }}>
          <div
            style={{
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: "bold",
              background: "rgb(6, 103, 145)",
              color: "white",
            }}
          >
            <span style={{ marginLeft: "50px", marginRight: "30px" }}>
              Version : {sizeData.version}
            </span>
          </div>
          <table style={{ borderCollapse: "collapse", width: "100%" }}>
            <thead>
              <tr style={{ backgroundColor: "#3c8dbc", color: "#fff" }}>
                <th rowSpan="2" style={cellStyle}>
                  SL
                </th>
                <th rowSpan="2" style={cellStyle}>
                  Cut No.
                </th>
                <th rowSpan="2" style={cellStyle}>
                  Gmts. Size
                </th>
                {sizeData.items.map((item) => (
                  <th key={item} colSpan="2" style={cellStyle}>
                    {item}
                  </th>
                ))}
              </tr>
              <tr style={{ backgroundColor: "#3c8dbc", color: "#fff" }}>
                {sizeData.items.map((item) => (
                  <>
                    <th key={`${item}-L`} style={cellStyle}>
                      L
                    </th>
                    <th key={`${item}-R`} style={cellStyle}>
                      R
                    </th>
                  </>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizeData.sizeList.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  <td style={{ ...cellStyle, width: "50px" }}>{row.sl}</td>
                  <td style={{ ...cellStyle, width: "50px" }}>{row.cutNo}</td>
                  <td style={{ ...cellStyle, width: "200px" }}>{row.size}</td>
                  {sizeData.items.map((item) =>
                    ["L", "R"].map((side) => (
                      <td key={`${rowIndex}-${item}-${side}`} style={cellStyle}>
                        <input
                          type="checkbox"
                          checked={row.checks[item][side] === 1}
                          onChange={() =>
                            handleCheckboxChange(rowIndex, item, side)
                          }
                        />
                      </td>
                    ))
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {oldSizeData &&
        oldSizeData.map((val) => (
          <div style={{ overflowX: "auto", marginTop: "5px" }}>
            <div
              style={{
                cursor: "pointer",
                fontSize: "15px",
                fontWeight: "bold",
                background: "rgb(6, 103, 145)",
                color: "white",
              }}
            >
              <span style={{ marginLeft: "50px", marginRight: "30px" }}>
                Version : {val.version}
              </span>
              Status :{" "}
              <span
                className={`${
                  val.passFail === 2 ? "text-success" : "text-danger"
                }`}
              >
                {" "}
                {val.passFail === 2 ? "Pass" : "Fail"}
              </span>
            </div>
            {
              //isMainFabric === 1 &&
              <table style={{ borderCollapse: "collapse", width: "100%" }}>
                <thead>
                  <tr style={{ backgroundColor: "#3c8dbc", color: "#fff" }}>
                    <th rowSpan="2" style={cellStyle}>
                      SL
                    </th>
                    <th rowSpan="2" style={cellStyle}>
                      Cut No.
                    </th>
                    <th rowSpan="2" style={cellStyle}>
                      Gmts. Size
                    </th>
                    {val.items.map((item) => (
                      <th key={item} colSpan="2" style={cellStyle}>
                        {item}
                      </th>
                    ))}
                  </tr>
                  <tr style={{ backgroundColor: "#3c8dbc", color: "#fff" }}>
                    {val.items.map((item) => (
                      <>
                        <th key={`${item}-L`} style={cellStyle}>
                          L
                        </th>
                        <th key={`${item}-R`} style={cellStyle}>
                          R
                        </th>
                      </>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {val.sizeList.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      <td style={{ ...cellStyle, width: "50px" }}>{row.sl}</td>
                      <td style={{ ...cellStyle, width: "50px" }}>
                        {row.cutNo}
                      </td>
                      <td style={{ ...cellStyle, width: "200px" }}>
                        {row.size}
                      </td>
                      {val.items.map((item) =>
                        ["L", "R"].map((side) => (
                          <td
                            key={`${rowIndex}-${item}-${side}`}
                            style={cellStyle}
                          >
                            <input
                              type="checkbox"
                              checked={row.checks[item][side] === 1}
                            />
                          </td>
                        ))
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            }
          </div>
        ))}
      <div className="form-group mt-4 col-md-12 row d-flex justify-content-end align-items-center">
        <div className="col-md-3 mr-5">
          <div className="row">
            <div className="col-lg-3 text-right">
              <label className="control-label">Remark :</label>
            </div>
            <div className="col-lg-9">
              <textarea
                //readOnly={isMainFabric === 1}
                rows="1"
                style={{
                  width: "100%",
                  borderRadius: "4px",
                  color: "black",
                }}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="row mr-5">
          <div className="form-check pr-3  d-flex align-items-center">
            <input
              className="form-check-input pr-3"
              style={{
                transform: "scale(1.5)",
                accentColor: "red",
              }}
              type="radio"
              name="flexRadioFail"
              id="flexRadioFail"
              checked={passFail === 1 ? true : false}
              // onChange={(e) => {
              //   if (isMainFabric !== 1)
              //     {
              //     setPassFail(1);
              //     setIsSubmitDisable(false);
              //   }
              // }}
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
          <div className="form-check d-flex align-items-center">
            <input
              className="form-check-input pr-3"
              style={{ transform: "scale(1.5)", accentColor: "green" }}
              type="radio"
              name="flexRadioPass"
              id="flexRadioPass"
              checked={passFail === 2 ? true : false}
              // onChange={(e) => {
              //   if (isMainFabric !== 1) {
              //     setPassFail(2);
              //     setIsSubmitDisable(false);
              //   }
              // }}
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
        </div>

        <div>
          <ul>
            <li className="list-inline-item">
              <button
                className="btn btn-success rounded-2"
                disabled={isSubmitDisable}
                onClick={() => Submit()}
              >
                <i className="fa fa-save" /> Submit
              </button>
              <button
                type="button"
                onClick={backToList}
                className="btn btn-info"
                data-toggle="tooltip"
                data-placement="Back"
                title="Close"
              >
                <i className="fa fa-arrow-left" /> Back
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
export default BulkMarkerCheckView;
