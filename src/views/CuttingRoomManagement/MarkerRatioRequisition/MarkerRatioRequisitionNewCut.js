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
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";

// require("./styles2.css");

function MarkerRatioRequisitionNewCut() {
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
  const inputStyle1 = {
    fontSize: "15px",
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
  const [patternNumber, setPatternNumber] = useState("");
  const [iserror, setIserror] = useState(false);
  const [detailsData, setdetailsData] = useState(false);
  const [checkRatioData, setCheckRatioData] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [total, setTotal] = useState(0);
  const [totalOrder, setTotalOrder] = useState(0);
  const [totalPlanned, setTotalPlanned] = useState(0);
  const [totalCutting, setTotalCutting] = useState(0);
  const [totalBalance, setTotalBalance] = useState(0);

  const [masterId, setMasterId] = useState(null);
  const [layQty, setLayQty] = useState(null);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [previousCut, setPreviousCut] = useState([]);
  // const [previousCut1, setPreviousCut1] = useState([{ CuttingNo: "6"},{ CuttingNo: "99"}]);
  const [previousCut1, setPreviousCut1] = useState([]);
  const [totalPreviousCut, setTotalPreviousCut] = useState([]);

  const [cuttingNo, setcuttingNo] = useState(null);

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
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [cutno, setCutNo] = useState(null);
  const [cutdate, setdate] = useState(null);
  const [tableNo, settableNo] = useState(null);
  const [cutBy, setCutBy] = useState(null);
  const [width, setWidth] = useState(null);
  const [length, setLength] = useState(null);
  const [sizeOption, setSizeOption] = useState(null);
  const [markerNo, setMarkerNo] = useState(null);
  const [markerDate, setMarkerDate] = useState(null);
  const [markerBy, setmMrkerBy] = useState(null);
  const [efficiency, setEfficiency] = useState(null);
  const [markerNote, setMarkerNote] = useState(null);
  const [rowNumber, setRowNumber] = useState(0);

  const [fabricItemOption, fabricItemValue] = useState(null);
  const [selectedfabricItem, setSelectefabricItem] = useState({
    label: "",
    value: "",
  });
  const [fabricColorOption, fabricColorValue] = useState(null);
  const [fabricTypeOption, setFabricTypeOption] = useState([]);
  const [selectedFabricType, setSelectedFabricType] = useState({
    label: "",
    value: "",
  });
  const [selectedfabricColor, setSelectefabricColor] = useState([]);
  const [selectedfabricColorList, setSelectedfabricColorList] = useState(null);
  const [selectedfabricColorNameList, setSelectedfabricColorNameList] =
    useState(null);

  const [fromdate, setFromDate] = useState(null);
  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [markerStatusOption, markerStatusVaule] = useState(null);
  const [selectedMarkerStatus, setSelectedMarkerStatus] = useState([]);
  const [isFinal, setIsFinal] = useState(0);
  const [isCopy, setIsCopy] = useState(0);

  const loadFabricTypes = () => {
    instance
      .post(`Common/get_fabric_types`)
      .then((res) => setFabricTypeOption(res.data.res));
  };

  const getColor = (val) => {
    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(`Laycutting/get_color_by_po/${encodeURIComponent(val)}`)
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const handelChangeProductionComplete = (e) => {
    if (e.target.checked == true) {
      setIsFinal(1);
    } else {
      setIsFinal(0);
    }
  };

  const getSizeList = (val) => {
    // setSelectedColor({label:'',value:''})
    setSizeOption(null);
    return instance.post(`Laycutting/get_size_by_po/${val}`).then((res) => {
      setSizeOption(res.data.res);
    });
  };

  const loadPoOptions = (val) => {
    return instance
      .post(
        `Common/PObyBuyerSeasonStyle/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          val
        )}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  useEffect(() => {
    // loadBuyerOptions();
    // loadCompany();
    // GetReqNo();
    // loadYear();
    GetMasterByID();
  }, [Id]);

  const GetMasterByID = async () => {
    instance
      .post(
        `Laycutting/get_New_Cut_Lay_Prod_Size_Ratio_by_masterid/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        debugger;
        setMasterId(result[0].id);
        setCutNo(result[0].cutno);
        setdate(result[0].cutdate);
        settableNo(result[0].tableno);
        setCutBy(result[0].cutBy);
        setWidth(result[0].width);
        setLength(result[0].length);
        setLayQty(result[0].layqty);
        setcuttingNo(result[0].cuttingNo);
        setIsFinal(result[0].isFinal);
        setIsCopy(result[0].isCopy);
        setSelecteCompany({
          label: result[0].companyName,
          value: result[0].companyid,
        });
        setSelecteFloor({
          label: result[0].floorName,
          value: result[0].floorid,
        });

        setSelectedBrand({
          label: result[0].BrandName,
          value: result[0].BrandId,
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
        setPatternNumber(result[0].patternNumber);
        setSelectedOperation({
          label: result[0].operation,
          value: result[0].operation,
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
        setSelectedFabricType({
          label: result[0].fabricTypeName,
          value: result[0].fabricTypeId,
        });
        setData(result[0].details);
        setSizeOption(result[0].ratio);

        setPreviousCut(result[0].ratioPrevious);
        setPreviousCut1(result[0].cuttingList);
        setTotalPreviousCut(result[0].totalPrevious);
        //  console.log(b[0]);

        var ratioTotal = 0;
        var totalOrder = 0;
        var totalPlanned = 0;
        var totalCutting = 0;
        var totalBalance = 0;

        result[0].ratio.map(function (e) {
          ratioTotal += parseInt(e.Ratio);

          totalOrder += parseInt(e.orderQty);
          totalPlanned += parseInt(e.plannedQty);
          totalCutting += parseInt(e.cuttingQty);
          totalBalance += parseInt(e.balanceQty);
        });
        setTotal(ratioTotal);
        setTotalOrder(totalOrder);
        setTotalPlanned(totalPlanned);
        setTotalCutting(totalCutting);
        setTotalBalance(totalBalance);

        result[0].ratio.forEach((element) => {
          element.TotalcuttingQty = element.cuttingQty;
          element.TotalBalanceQty = element.balanceQty;
          element.ratio = null;
        });

        instance.post("Common/GetYear").then((res) => {
          setYearValue(res.data.res);
        });

        instance
          .post(`Common/GetDropDownBuyer`)
          .then((res) => setBuyerOption(res.data.res));

        instance
          .post(`Common/GetDropDownCompany`)
          .then((res) => setCompanyValue(res.data.res));

        instance
          .post(
            `Common/getFloorByCompany/${encodeURIComponent(
              result[0].companyid
            )}`
          )
          .then((res) => setFloor(res.data.res));

        instance
          .post(
            `Common/buyerwiseseason/${encodeURIComponent(result[0].buyerid)}`
          )
          .then((res) => setSeason(res.data.res));

        instance
          .post(
            `Common/getStyleBuyerSeason/${encodeURIComponent(
              result[0].buyerid
            )}/${encodeURIComponent(result[0].seasonid)}`
          )
          .then((res) => setStyleOption(res.data.res));

        instance
          .post(
            `Common/PObyBuyerSeasonStyle/${encodeURIComponent(
              result[0].buyerid
            )}/${encodeURIComponent(result[0].seasonid)}/${encodeURIComponent(
              result[0].styleid
            )}`
          )
          .then((res) => {
            setPoOption(res.data.res);
          });

        instance
          .post(
            `Laycutting/get_color_by_po/${encodeURIComponent(result[0].po)}`
          )
          .then((res) => {
            setColorOption(res.data.res);
          });
      });
  };

  const GetReqNo = () => {
    return instance.post("Laycutting/get_cutNo_date").then((res) => {
      setCutNo(res.data.res.cutno);
      setdate(res.data.res.cutdate);
    });
  };

  const loadColorOptions = (val) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    return instance
      .post(
        `Common/get_color_by_buyer_season_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  const loadYear = () => {
    return instance.post("Common/GetYear").then((res) => {
      setYearValue(res.data.res);
      var currentYear = new Date().getFullYear();
      //setSelecteYear({label :res.data.res.label === currentYear, value:21})
      // res.data.res.filter(word => word.length > 6)
      res.data.res.filter((element) => {
        if (element.label == currentYear) {
          setSelecteYear({ label: element.label, value: element.value });
        }
      });
    });
  };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });

    return instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const checkMasterData = () => {
    if (
      selectedCompany.value &&
      selectedFloor.value &&
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedPo.label &&
      selectedColor.label &&
      cutBy &&
      width &&
      layQty
    ) {
      return true;
    } else {
      return false;
    }
  };

  const validRatioData = () => {
    if (sizeOption != null) {
      sizeOption.forEach((data) => {
        if (
          data.ratio &&
          data.size &&
          markerNo &&
          markerDate &&
          markerBy &&
          efficiency
        ) {
          setCheckRatioData(true);
        } else {
          setCheckRatioData(false);
        }
      });
    } else {
      setCheckRatioData(false);
    }
  };

  const postAllData = () => {
    debugger;
    validRatioData();
    var sizeRatio = [];
    var sizeRatio1 = [];

    var sizeSerial = [];
    var sizeSerial1 = [];
    const masterData = {};
    // masterData.id = masterId;
    masterData.id = 0;
    masterData.cutno = cutno;
    masterData.companyid = selectedCompany.value;
    masterData.floorid = selectedFloor.value;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value;
    masterData.po = selectedPo.label;
    masterData.color = selectedColor.label;
    masterData.layqty = layQty;
    masterData.year = selectedYear.value;
    masterData.cutBy = cutBy;
    masterData.fabricTypeId = selectedFabricType.value || 0;
    masterData.length = length;
    masterData.width = width;
    masterData.cutdate = cutdate;
    masterData.tableNo = tableNo;
    masterData.isFinal = isFinal;
    masterData.isCopy = isCopy;
    masterData.active = 1;
    masterData.isapproved = 0;

    masterData.fabricItem = selectedfabricItem.label;
    masterData.fabricColor = selectedfabricColor.label;
    masterData.markerStatusName = selectedMarkerStatus.label;
    masterData.cuttingNo = cuttingNo;
    masterData.operation = selectedOperation.label;
    masterData.brandid = selectedBrand.value;

    const ratioData = {};
    ratioData.markerNo = markerNo;
    ratioData.markerDate = markerDate;
    ratioData.markerBy = markerBy;
    ratioData.efficiency = efficiency;
    ratioData.markerNote = markerNote;
    console.log("Ratio" + sizeOption);
    console.log("Details" + data);

    const master = { ...masterData, ...globalValue };
    const details = { ...data, ...globalValue };
    const ratio = { ...sizeOption, ...globalValue };

    sizeOption.forEach((element) => {
      if (
        element.Ratio <= 0 ||
        element.Ratio === "0" ||
        element.Ratio === null ||
        element.Ratio === "" ||
        element.Ratio === "" ||
        element.Ratio === "undefined" ||
        element.Ratio === undefined
      ) {
        sizeRatio1.push(element);
      } else {
        sizeRatio.push(element);
      }
    });
    console.log(sizeRatio);
    sizeOption.forEach((element) => {
      if (
        element.Serial <= 0 ||
        element.Serial === "0" ||
        element.Serial === null ||
        element.Serial === "" ||
        element.Serial === "undefined" ||
        element.Serial === undefined
      ) {
        sizeSerial1.push(element);
      } else {
        sizeSerial.push(element);
      }
    });

    if (checkMasterData()) {
      if (sizeRatio.length > 0) {
        instance
          .post("Laycutting/CreateUpdateMaster", JSON.stringify(master))
          .then((res) => {
            setMasterId(parseInt(res.data.res));

            if (res.data.res > 0) {
              if (sizeOption.length > 0) {
                sizeOption.forEach((data) => {
                  console.log(data);
                  instance
                    .post(
                      "Laycutting/Cut_Lay_Prod_Marker_Ratio",
                      JSON.stringify({
                        // id: data.Id == undefined ? 0 : data.Id,
                        id: 0,
                        layprodmasterid: parseInt(res.data.res),
                        size: data.label,
                        ratio: data.Ratio,
                        serial: data.Serial,
                        active: 1,
                        isapproved: 0,
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                    )
                    .then((res) => {
                      // toast.success(`Successfully Saved Ratio!!!`)
                    });
                });
              } else {
                toast.error(`Marker Ratio data not found`);
              }
            }
            toast.success(`Successfully Updateed`);

            setTimeout(function () {
              backToList();
            }, 1200);
          });
      } else {
        toast.error(`Marker Ratio data not found`);
      }
    } else {
      toast.error("Data not saved");
    }
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const onInputChange = (name, data, e) => {
    debugger;
    var ratiottl = 0;
    var cuttingttl = 0;
    var balancettl = 0;

    sizeOption.forEach((element) => {
      debugger;
      if (name === "ratio" && element.label == data.label) {
        element.Ratio = parseInt(e.target.value ? e.target.value : 0);
        element.cuttingQty =
          element.TotalcuttingQty +
          parseInt(e.target.value ? e.target.value : 0) * parseInt(layQty);
        element.balanceQty = element.plannedQty - element.cuttingQty;
      } else if (name === "serial" && element.label == data.label) {
        element.Serial = e.target.value ? e.target.value : "";
      } else {
        return null;
      }
    });

    sizeOption.forEach((element) => {
      ratiottl = ratiottl + (element.Ratio ? element.Ratio : 0);
      cuttingttl = cuttingttl + (element.cuttingQty ? element.cuttingQty : 0);
      balancettl = balancettl + (element.balanceQty ? element.balanceQty : 0);
    });
    setTotal(ratiottl);
    setTotalCutting(cuttingttl);
    setTotalBalance(balancettl);
    setSizeOption(sizeOption);
  };

  // const onInputChange = (name, data, e) => {
  //     sizeOption.forEach((element) => {
  //         if (element.size == data.size) {
  //             setTotal((parseInt(total) - parseInt(data.ratio == undefined || data.ratio == "" ? 0 : data.ratio)) + parseInt(e.target.value == "" ? 0 : e.target.value))
  //             element[name] = e.target.value;
  //         }
  //         setSizeOption(sizeOption);
  //     });
  // };

  const resetForm = (e) => {
    // e.preventDefault();
    setColorOption(null);
    setMasterId(null);
    setSelectedColor({ label: "", value: "" });
    setPoOption(null);
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setBuyerOption(null);
    setSelectedBuyer({ label: "", value: "" });
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });
    setCompanyValue(null);
    setSelecteCompany({ label: "", value: "" });
    setSelectefabricItem([]);
    setSelectefabricColor([]);
    //  setCutNo(null);
    //  setdate(null);
    settableNo("");
    setCutBy("");
    setWidth(0);
    setLength("");
    setSizeOption(null);
    setMarkerNo(null);
    setMarkerDate(null);
    setmMrkerBy(null);
    setEfficiency(null);
    setMarkerNote(null);
    setRowNumber(0);
    setLayQty(0);
    setSizeOption(null);
    setData([]);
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
                  <div className="col-lg-8">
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
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              //setSizeOption(null),

                              loadFloor(val.value),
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
                  <div className="col-lg-8">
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
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              //setSizeOption(null),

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
                            setSizeOption(null);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedPo([]);
                            setPoOption(null);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Brand:</label>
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
                          options={brandOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });

                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });

                            // handleChangeBrand(e.value);

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });

                            setSelectedOperation([]);
                            setOperationValue(null);

                            setSelectedPo([]);
                            setPoOption(null);
                            setColorOption([]);
                            setSelectedColor([]);
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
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
                    <div className="col-md-8">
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
                              setSelectedPo([]);
                              setPoOption(null);
                              setSizeOption(null);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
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
              {/* </div>

            <div className="form-row"> */}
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
                              setSelectedPo([]),
                              setPoOption(null),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              setSizeOption(null)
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
                              setSelectedPo([]),
                              setPoOption(null),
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
                  <div className="col-lg-8">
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
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.value,
                              }),
                              loadPoOptions(val.label),
                              setSelectedPo([]),
                              setPoOption(null),
                              setSizeOption(null)
                            )
                          }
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
                  <div className="col-lg-8">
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
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.label,
                              }),

                              getColor(val.label),
                              getSizeList(val.label)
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
              {/* </div>
            <div className="form-row"> */}
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Width (Inch):
                    </label>
                    <div className="col-md-8">
                      <input
                        type="number"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={width}
                        onChange={(e) => {
                          setWidth(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Lay QTY:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="number"
                        style={inputStyle}
                        name="layQty"
                        min="0"
                        step="0.01"
                        value={layQty}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setLayQty(e.target.value);
                        }}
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
                    <div className="col-md-8">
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

              {/* <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label">
                                            By:
                                        </label>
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
                                                onChange={(e) => {
                                                    setCutBy(e.target.value)
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div> */}
              <div className="form-group col-md-3">
                <div className="row">
                  <label className="col-lg-4 text-right">Pattern Number:</label>
                  <div className="col-md-8">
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
                      onChange={(e) => {
                        // setcuttingNo(e.target.value);
                      }}
                      disabled
                    />
                  </div>
                </div>
              </div>
              {/* </div>

            <div className="form-row"> */}
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Fabric Item: </label>
                  </div>
                  <div className="col-lg-8">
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
                    <div className="col-md-8">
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
                            // styles={{ clearIndicator: ClearIndicatorStyles }}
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Marker Status: </label>
                  </div>
                  <div className="col-lg-8">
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
                    <div className="col-md-8">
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
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={fabricTypeOption || []}
                            // onChange={(e) => {
                            //   onChange(e.value, e.label);
                            //   setSelectedFabricType({
                            //     label: e.label,
                            //     value: e.value,
                            //   });
                            // }}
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

              {/* <div className="form-group col-md-3">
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
                        onChange={handelChangeProductionComplete}
                      />
                    </div>
                  </div>
                </div>
              </div> */}

              <div className="col-md-3 p-0 mt-2">
                <div className="row col-md-12">
                  <div className="col-md-6 p-0">
                    <div className="row form-group">
                      <label className="col-md-8  control-label p-0">
                        Is Main Fabric:
                      </label>
                      <div className="col-lg-4">
                        <input
                          style={{ height: "20px", width: "20px" }}
                          type="checkbox"
                          id="isFinal"
                          checked={isFinal === 1 ? "checked" : ""}
                          onChange={handelChangeProductionComplete}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 pr-0 mr-0">
                    <div className="row form-group">
                      <label className="col-md-8  control-label p-0">
                        Is Copy:
                      </label>
                      <div className="col-lg-4">
                        <input
                          style={{ height: "20px", width: "20px" }}
                          type="checkbox"
                          id="isCopy"
                          checked={isCopy === 1 ? "checked" : ""}
                          onChange={() => setIsCopy(isCopy === 1 ? 0 : 1)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-md-4 control-label">By:</label>
                  <div className="col-md-8">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="cutBy"
                      value={cutBy}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setCutBy(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={postAllData}
                    disabled={!sizeOption}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>

                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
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
          <div style={{ width: "100%", height: "100%", overflow: "auto" }}>
            <table className="table table-bordered table-hover">
              <thead>
                <tr style={{ textAlign: "center", backgroundColor: "#58BBA2" }}>
                  <td
                    style={{
                      fontWeight: "500",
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
                        <h4>
                          {" "}
                          <b>{element.label}</b>
                        </h4>
                      </th>
                    ))}
                  <td
                    style={{
                      fontWeight: "500",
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
                <tr style={{ textAlign: "center", backgroundColor: "#92CEC2" }}>
                  <td
                    style={{
                      fontWeight: "500",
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
                        <>
                          <td
                            key={idx + 9}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                            }}
                          >
                            <input
                              style={inputStyle1}
                              name="serial"
                              type="number"
                              // defaultValue={element.Serial}
                              onChange={(e) =>
                                onInputChange("serial", element, e)
                              }
                            />
                          </td>
                        </>
                      </>
                    ))}
                  <span
                    style={{
                      fontWeight: "600",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    {""}
                  </span>
                </tr>

                <tr style={{ textAlign: "center", backgroundColor: "#B6E2B6" }}>
                  <td
                    style={{
                      fontWeight: "500",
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
                        <>
                          <td
                            key={idx + 9}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                            }}
                          >
                            <input
                              style={inputStyle1}
                              name="ratio"
                              type="number"
                              // defaultValue={element.Ratio}
                              onChange={(e) =>
                                onInputChange("ratio", element, e)
                              }
                            />
                          </td>
                        </>
                      </>
                    ))}
                  <td
                    style={{
                      fontWeight: "500",
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {total}
                  </td>
                </tr>

                <tr style={{ textAlign: "center", backgroundColor: "#92CEC2" }}>
                  <td
                    style={{
                      fontWeight: "500",
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Ordered:
                  </td>

                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <th
                        key={idx + 1}
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          // backgroundColor: "rgb(85 118 218 / 86%)",
                          color: "white",
                        }}
                      >
                        <h4>
                          {" "}
                          <b>{element.orderQty}</b>
                        </h4>
                      </th>
                    ))}
                  <td
                    style={{
                      fontWeight: "500",
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {totalOrder}
                  </td>
                </tr>

                <tr
                  style={{
                    textAlign: "center",
                    backgroundColor: "rgb(88, 187, 162)",
                  }}
                >
                  <td
                    style={{
                      fontWeight: "500",
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Planned:
                  </td>

                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <th
                        key={idx + 1}
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          // backgroundColor: "rgb(85 118 218 / 86%)",
                          color: "white",
                        }}
                      >
                        <h4>
                          {" "}
                          <b>{element.plannedQty}</b>
                        </h4>
                      </th>
                    ))}
                  <td
                    style={{
                      fontWeight: "500",
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {totalPlanned}
                  </td>
                </tr>

                <tr style={{ textAlign: "center", backgroundColor: "#92CEC2" }}>
                  <td
                    style={{
                      fontWeight: "500",
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Cutting:
                  </td>

                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <th
                        key={idx + 1}
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          // backgroundColor: "rgb(85 118 218 / 86%)",
                          color: "white",
                        }}
                      >
                        <h4>
                          {" "}
                          <b>{element.cuttingQty}</b>
                        </h4>
                      </th>
                    ))}
                  <td
                    style={{
                      fontWeight: "500",
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {totalCutting}
                  </td>
                </tr>

                <tr
                  style={{
                    textAlign: "center",
                    backgroundColor: "rgb(88, 187, 162)",
                  }}
                >
                  <td
                    style={{
                      fontWeight: "500",
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Balance:
                  </td>
                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <th
                        key={idx + 1}
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          // backgroundColor: "rgb(85 118 218 / 86%)",
                          color: "white",
                        }}
                      >
                        <h4>
                          {" "}
                          <b>{element.balanceQty}</b>
                        </h4>
                      </th>
                    ))}
                  <td
                    style={{
                      fontWeight: "500",
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {totalBalance}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {previousCut.length > 0 && (
        <div>
          {previousCut1.map(
            (previous) => (
              <div
                className="card-body"
                style={{
                  backgroundColor: "rgb(149 148 142 / 45%)",
                  paddingTop: "10px",
                }}
              >
                <p
                  style={{
                    paddingLeft: "5px",
                    backgroundColor: "red",
                    color: "white",
                    width: "250px",
                  }}
                >
                  Cutting No: {previous.CutNo}
                </p>
                <div
                  style={{ width: "100%", height: "100%", overflow: "auto" }}
                >
                  <table className="table table-bordered table-hover">
                    <thead>
                      <tr
                        style={{
                          textAlign: "center",
                          backgroundColor: "#58BBA2",
                        }}
                      >
                        <span
                          style={{
                            fontWeight: "600",
                            margin: "20px",
                            paddingTop: "5px",
                            verticalAlign: "middle",
                            textAlign: "center",
                            width: "200px",
                          }}
                        >
                          {" "}
                          Size:
                        </span>

                        {previousCut &&
                          previousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <th
                                key={idx + 1}
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  backgroundColor: "rgb(85 118 218 / 86%)",
                                  color: "white",
                                }}
                              >
                                <h4>
                                  {" "}
                                  <b>{element.label}</b>
                                </h4>
                              </th>
                            ))}
                        <span
                          style={{
                            fontWeight: "600",
                            margin: "20px",
                            paddingTop: "5px",
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          {" "}
                          Total:
                        </span>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ textAlign: "center" }}>
                        <span
                          style={{
                            fontWeight: "600",
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          {" "}
                          SL:
                        </span>

                        {previousCut &&
                          previousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <>
                                <>
                                  <td
                                    key={idx + 9}
                                    style={{
                                      verticalAlign: "middle",
                                      textAlign: "center",
                                    }}
                                  >
                                    <input
                                      readOnly
                                      style={inputStyle1}
                                      name="serial"
                                      type="number"
                                      defaultValue={element.Serial}
                                      onChange={(e) =>
                                        onInputChange("serial", element, e)
                                      }
                                    />
                                  </td>
                                </>
                              </>
                            ))}

                        {previousCut &&
                          totalPreviousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <span
                                style={{
                                  fontWeight: "600",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                }}
                              >
                                {" "}
                                {""}
                              </span>
                            ))}
                      </tr>
                      <tr style={{ textAlign: "center" }}>
                        <span
                          style={{
                            fontWeight: "600",
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          {" "}
                          Ratio:
                        </span>

                        {previousCut &&
                          previousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <>
                                <>
                                  <td
                                    key={idx + 9}
                                    style={{
                                      verticalAlign: "middle",
                                      textAlign: "center",
                                    }}
                                  >
                                    <input
                                      readOnly
                                      style={inputStyle1}
                                      name="ratio"
                                      type="number"
                                      defaultValue={element.Ratio}
                                      onChange={(e) =>
                                        onInputChange("ratio", element, e)
                                      }
                                    />
                                  </td>
                                </>
                              </>
                            ))}

                        {previousCut &&
                          totalPreviousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <span
                                style={{
                                  fontWeight: "600",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                }}
                              >
                                {" "}
                                {parseInt(element.totalRatio)}
                              </span>
                            ))}
                      </tr>

                      <tr style={{ textAlign: "center" }}>
                        <span
                          style={{
                            fontWeight: "600",
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          {" "}
                          Ordered:
                        </span>

                        {previousCut &&
                          previousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <th
                                key={idx + 1}
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",

                                  color: "white",
                                }}
                              >
                                <h4>
                                  {" "}
                                  <b>{element.orderQty}</b>
                                </h4>
                              </th>
                            ))}

                        {previousCut &&
                          totalPreviousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <span
                                style={{
                                  fontWeight: "600",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                }}
                              >
                                {" "}
                                {parseInt(element.totalOrder)}
                              </span>
                            ))}
                      </tr>

                      <tr style={{ textAlign: "center" }}>
                        <span
                          style={{
                            fontWeight: "600",
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          {" "}
                          Planned:
                        </span>

                        {previousCut &&
                          previousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <th
                                key={idx + 1}
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  color: "white",
                                }}
                              >
                                <h4>
                                  {" "}
                                  <b>{element.plannedQty}</b>
                                </h4>
                              </th>
                            ))}

                        {previousCut &&
                          totalPreviousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <span
                                style={{
                                  fontWeight: "600",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                }}
                              >
                                {" "}
                                {parseInt(element.totalPlan)}
                              </span>
                            ))}
                      </tr>

                      <tr style={{ textAlign: "center" }}>
                        <span
                          style={{
                            fontWeight: "600",
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          {" "}
                          Cutting:
                        </span>

                        {previousCut &&
                          previousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <th
                                key={idx + 1}
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  color: "white",
                                }}
                              >
                                <h4>
                                  {" "}
                                  <b>{element.cuttingQty}</b>
                                </h4>
                              </th>
                            ))}

                        {previousCut &&
                          totalPreviousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <span
                                style={{
                                  fontWeight: "600",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                }}
                              >
                                {" "}
                                {parseInt(element.cuttingQty)}
                              </span>
                            ))}
                      </tr>

                      <tr style={{ textAlign: "center" }}>
                        <span
                          style={{
                            fontWeight: "600",
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          {" "}
                          Balance:
                        </span>

                        {previousCut &&
                          previousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <th
                                key={idx + 1}
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  color: "white",
                                }}
                              >
                                <h4>
                                  {" "}
                                  <b>{element.balanceQty}</b>
                                </h4>
                              </th>
                            ))}

                        {previousCut &&
                          totalPreviousCut
                            .filter(
                              (element) =>
                                element.CuttingNo == previous.CuttingNo &&
                                element.LayProdMasterId == previous.MasterId
                            )
                            .map((element, idx) => (
                              <span
                                style={{
                                  fontWeight: "600",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                }}
                              >
                                {" "}
                                {parseInt(element.totalBalance)}
                              </span>
                            ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )
            // ))
          )}
        </div>
      )}
    </>
  );
}
export default MarkerRatioRequisitionNewCut;
