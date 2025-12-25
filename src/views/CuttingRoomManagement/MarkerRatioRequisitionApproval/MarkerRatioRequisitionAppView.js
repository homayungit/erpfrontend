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
import $ from "jquery";
// require("./styles2.css");

function MarkerRatioRequisitionAppView() {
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

  const [iserror, setIserror] = useState(false);
  const [detailsData, setdetailsData] = useState(false);
  const [checkRatioData, setCheckRatioData] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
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
  const [selectedFabricType, setSelectedFabricType] = useState({
    label: "",
    value: "",
  });
  const [selectedfabricColor, setSelectefabricColor] = useState([]);
  const [selectedfabricColorList, setSelectedfabricColorList] = useState(null);
  const [selectedfabricColorNameList, setSelectedfabricColorNameList] =
    useState(null);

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
  const [markerNo, setMarkerNo] = useState(null);
  const [markerDate, setMarkerDate] = useState(null);
  const [markerBy, setmMrkerBy] = useState(null);
  const [efficiency, setEfficiency] = useState(null);
  const [markerNote, setMarkerNote] = useState(null);
  const [rowNumber, setRowNumber] = useState(0);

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
  // const [data, setData] = useState([]);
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

  const getColor = (val) => {
    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(`Laycutting/get_color_by_po/${encodeURIComponent(val)}`)
      .then((res) => {
        setColorOption(res.data.res);
      });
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

  useEffect(() => {
    // loadBuyerOptions();
    // loadCompany();
    // GetReqNo();
    // loadYear();
    GetMasterByID();
  }, [Id]);

  const GetMasterByID = async () => {
    debugger;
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
        setSelectedFabricType({
          label: result[0].fabricTypeName,
          value: result[0].fabricTypeId,
        });
        setData(result[0].details);
        setSizeOption(result[0].ratio);
        var tt = 0;
        result[0].ratio.map(function (e) {
          tt += parseInt(e.ratio);
        });
        setTotal(tt);

        setPatternNumber(result[0].patternNumber);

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
          data.serial &&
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
    validRatioData();
    const masterData = {};
    masterData.id = masterId;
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
    masterData.length = length;
    masterData.width = width;
    masterData.cutdate = cutdate;
    masterData.tableNo = tableNo;
    masterData.active = 1;
    masterData.isapproved = 0;

    console.log("Master Data" + masterData);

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
    if (checkMasterData()) {
      instance
        .post("Laycutting/CreateUpdateMaster", JSON.stringify(master))
        .then((res) => {
          setMasterId(parseInt(res.data.res));

          if (res.data.res > 0) {
            if (sizeOption.length > 0) {
              sizeOption.forEach((data) => {
                instance
                  .post(
                    "Laycutting/Cut_Lay_Prod_Marker_Ratio",
                    JSON.stringify({
                      id: data.id == undefined ? 0 : data.id,
                      layprodmasterid: masterId,
                      // markerno: markerNo,
                      // markerDate: markerDate,
                      // by:  markerBy,
                      // effeciency:  efficiency,
                      // note: markerNote,
                      size: data.size,
                      ratio: data.ratio,
                      ratio: data.serial,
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
          toast.success(`Successfully Saved`);
          backToList();
        });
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

  const onSubmit = async () => {
    const editdata = {};
    editdata.id = Id;
    editdata.comments = $("#comments").val();

    var finaldata = { ...editdata, ...globalValue };
    finaldata.ischeck = 1;

    instance
      .post("Laycutting/Cut_Lay_Prod_Master_Approval", finaldata)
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
                        name="layQty"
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
                        onChange={(e) => {
                          setCutBy(e.target.value);
                        }}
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
                      onChange={(e) => {
                        // setcuttingNo(e.target.value);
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
      {isApproved === 0 ? (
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
export default MarkerRatioRequisitionAppView;
