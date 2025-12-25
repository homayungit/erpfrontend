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
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { element } from "prop-types";

// require("./styles2.css");

function LaywiseCuttingEdit() {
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

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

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
  const [patternNumber, setPatternNumber] = useState("");
  const [total, setTotal] = useState(0);

  const [masterId, setMasterId] = useState(null);
  const [layQty, setLayQty] = useState(null);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [layMarker, setLayMarker] = useState([]);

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

  const [poOption, setpoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  // const [data, setData] = useState([]);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [cutno, setCutNo] = useState(null);
  // const [cutdate, setdate] = useState(null);
  const [cutDate, setCutDate] = useState(null);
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
  const [markerName, setMarkerName] = useState(null);

  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  const [cuttingNo, setcuttingNo] = useState(null);
  const [fabricItemOption, fabricItemValue] = useState(null);
  const [selectedfabricItem, setSelectefabricItem] = useState({
    label: "",
    value: "",
  });
  const [fabricColorOption, fabricColorValue] = useState(null);
  const [selectedfabricColor, setSelectefabricColor] = useState([]);
  const [selectedfabricColorList, setSelectedfabricColorList] = useState(null);
  const [selectedfabricColorNameList, setSelectedfabricColorNameList] =
    useState(null);

  const [numberOfParts, setNumberOfParts] = useState(null);
  //const [tableNo, setCutBy] = useState(null);

  const [shadeColorOption, setShadeColorOption] = useState(null);
  const [selectedShadeColor, setSelectedShadeColor] = useState({
    label: "",
    value: "",
  });

  const [rollQROption, setRollQROption] = useState(null);
  const [selectedRollQR, setSelectedRollQR] = useState({
    label: "",
    value: "",
  });
  const [rollDetails, setRollDetails] = useState([]);

  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [isFinal, setIsFinal] = useState(0);

  //Details Fileds
  const [rollNo, setRollNo] = useState(null);
  const [shadeNo, setShadeNo] = useState(null);
  const [consignment, setConsignment] = useState(null);

  const [shinkage, setShinkage] = useState(null);
  const [rollQty, setRollQty] = useState(null);
  const [layer, setLayer] = useState(null);
  const [totalLay, setTotalLay] = useState(0);
  const [totalUsedQty, setTotalUsedQty] = useState(null);
  const [cutPc, setCutPc] = useState(0);
  const [short, setShort] = useState(0);
  const [remarks, setRemarks] = useState(null);

  const [cuttingTypeOption] = useState([
    {
      label: "Manual Cutting",
      value: "Manual Cutting",
    },
    {
      label: "Automatic Cutting",
      value: "Automatic Cutting",
    },
  ]);
  const [selectedCuttingType, setSelectedCuttingType] = useState({
    label: "",
    value: "",
  });

  const [spreadingOption] = useState([
    {
      label: "Manual Spreading",
      value: "Manual Spreading",
    },
    {
      label: "Automatic Spreading",
      value: "Automatic Spreading",
    },
  ]);
  const [selectedSpreadingType, setSelectedSpreadingType] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    // loadBuyerOptions();
    // loadCompany();
    // GetReqNo();
    // loadYear();
    GetMasterByID();
    loadFabricColor();
    loadRollQr();
    // getDate();
  }, [Id]);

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
        setpoOption(res.data.res);
      });
  };

  const loadFabricColor = () => {
    //debugger
    return instance
      .post(
        `CutBundleStickerIssue/get_lay_cut_fabric_color/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => setShadeColorOption(res.data.res));
  };

  const loadRollQr = () => {
    return instance
      .post(`Laycutting/Get_issue_roll_code/${encodeURIComponent(Id)}`)
      .then((res) => setRollQROption(res.data.res));
  };

  const loadRollDetails = (rollid) => {
    return instance
      .post(
        `Laycutting/Get_roll_details_by_rollid/${encodeURIComponent(rollid)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          var rollValue = 0;

          // if (data.length > 0) {
          //   rollValue = data
          //     .filter((item) => item.RollCode == rollid)
          //     .reduce(
          //       (total, item) => parseFloat(total) + parseFloat(item.QtyYds),
          //       0
          //     );
          // }

          setRollDetails(result);
          setRollNo(result[0].rollno);
          setShadeNo(result[0].shed);
          setConsignment(result[0].consignment);
          setShinkage(result[0].shrinkage);
          // setRollQty(result[0].rollqty - rollValue);
          setRollQty(result[0].rollqty);
          setSelectedShadeColor({
            label: result[0].rollcolor,
            value: result[0].rollid,
          });
        }
      });
  };

  const GetMasterByID = async () => {
    //debugger;
    instance
      .post(
        `Laycutting/get_cut_laywise_cutting_master_by_id/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        console.log(res.data);
        setMasterId(result[0].id);
        setCutNo(result[0].cutno);
        // setdate(result[0].cutdate);
        setCutDate(result[0].cutdate);
        settableNo(result[0].tableno);
        setIsFinal(result[0].isMainFabric);
        setStartTime((result[0].startTime = null ? null : result[0].startTime));

        setEndTime((result[0].endTime = null ? null : result[0].endTime));
        setCutBy(result[0].cutBy);
        setWidth(result[0].width);
        setLength(result[0].length);
        setLayQty(result[0].layqty);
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
        setSelectedOperation({
          label: result[0].operation,
          value: result[0].operation,
        });
        setSelectedCuttingType({
          label: result[0].cuttingType,
          value: result[0].cuttingType,
        });
        setSelectedSpreadingType({
          label: result[0].spreadingType,
          value: result[0].spreadingType,
        });
        setPatternNumber(result[0].patternNumber);
        setSelectedPo({ label: result[0].po, value: result[0].po });
        setSelectedColor({ label: result[0].color, value: result[0].color });
        //  setData(result[0].details);
        setDetailData(result[0].details);
        setSizeOption(result[0].ratio);
        setMarkerNo(result[0].ratio[0].markerno);
        setMarkerDate(result[0].ratio[0].markerDate);
        setmMrkerBy(result[0].ratio[0].by);
        setEfficiency(result[0].ratio[0].effeciency);
        setMarkerNote(result[0].ratio[0].note);
        setLayMarker(result[0].Markerratio[0]);
        setMarkerName(
          result[0].Markerratio[0] ? result[0].Markerratio[0].markername : ""
        );
        setNumberOfParts(
          result[0].Markerratio[0] ? result[0].Markerratio[0].numberofparts : ""
        );
        setSelectefabricItem({
          label: result[0].fabricItem,
          value: result[0].fabricItem,
        });
        setSelectefabricColor({
          label: result[0].fabricColor,
          value: result[0].fabricColor,
        });
        setcuttingNo(result[0].cuttingNo);

        console.log("Lay Marer" + layMarker);
        var tt = 0;
        result[0].ratio.map(function (e) {
          tt += parseInt(e.ratio);
        });
        setTotal(tt);

        var totalLayQty = 0;
        if (result[0].details.length > 0) {
          for (var i = 0; i < result[0].details.length; i++) {
            totalLayQty = totalLayQty + result[0].details[i].LayQty;
            result[0].details[i].TtlLay = totalLayQty;
          }

          setData(result[0].details);
        }
      });
  };

  const GetReqNo = () => {
    return instance.post("Laycutting/get_cutNo_date").then((res) => {
      setCutNo(res.data.res.cutno);
      // setdate(res.data.res.cutdate);
      setCutDate(res.data.res.cutDate);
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

  const checkDetailsData = () => {
    if (data.length > 0) {
      data.forEach((data) => {
        if (
          data.Color &&
          data.RollNo &&
          data.QtyYds &&
          data.LayQty &&
          data.TotalLay &&
          data.CutPcYds &&
          data.ShadeNo
        ) {
          setdetailsData(true);
        } else {
          setdetailsData(false);
        }
      });
    } else {
      setdetailsData(false);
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
    var DetailArray = [];

    detailData.forEach((data) => {
      DetailArray.push({
        id: data.id == undefined ? 0 : data.id,
        sl: data.tableData.id + 1,
        layprodmasterid: masterId,
        rollcode: data.RollCode ? data.RollCode : "0",
        color: data.Color,
        rollno: data.RollNo,
        consignment: data.Consignment,
        qtyyds: data.QtyYds,
        layqty: data.LayQty,
        totallay: data.TotalLay,
        cutpcyds: data.CutPcYds,
        shinkage: data.Shrink ? data.Shrink : 0,
        shadeno: data.ShadeNo,
        shortyds: data.ShortYds,
        remarks: data.Remarks,
        active: data.active == undefined || data.active == 0 ? 1 : data.active,
        isapproved: data.isapproved,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
    });

    let errorList = [];
    checkDetailsData();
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
    // masterData.cutdate = cutdate;
    masterData.cutDate = cutDate;
    masterData.tableNo = tableNo;
    masterData.startTime = startTime;
    masterData.endTime = endTime;
    masterData.cuttingType = selectedCuttingType.label;
    masterData.spreadingType = selectedSpreadingType.label;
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
    //debugger;
    if (
      masterData.tableNo === "" ||
      masterData.tableNo === "undefined" ||
      masterData.tableNo === undefined
    ) {
      errorList.push("Please Enter Table No");
    }
    if (
      masterData.cutDate === "" ||
      masterData.cutDate === "undefined" ||
      masterData.cutDate === undefined
    ) {
      errorList.push("Please Enter Cutting Date");
    }
    if (
      masterData.cuttingType === "" ||
      masterData.cuttingType === "undefined" ||
      masterData.cuttingType === undefined
    ) {
      errorList.push("Please Select Cutting Type");
    }
    if (
      masterData.spreadingType === "" ||
      masterData.spreadingType === "undefined" ||
      masterData.spreadingType === undefined
    ) {
      errorList.push("Please Select Spreading Type");
    }

    if (errorList.length < 1) {
      instance
        .post(
          `Laycutting/lay_cut_tableno_update/${encodeURIComponent(
            masterData.id
          )}/${encodeURIComponent(masterData.tableNo)}/${encodeURIComponent(
            masterData.startTime
          )}/${encodeURIComponent(masterData.endTime)}/${encodeURIComponent(
            masterData.cutDate
          )}/${encodeURIComponent(masterData.cuttingType)}/${encodeURIComponent(
            masterData.spreadingType
          )}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);
          console.log(result);
        });
      console.log("DetailArray: ", JSON.stringify(DetailArray, null, 2));
      console.log("detailData: ", JSON.stringify(detailData, null, 2));
      debugger;
      if (parseInt(masterId) > 0) {
        if (detailData.length > 0) {
          instance
            .post(
              "Laycutting/Cut_Lay_Prod_Details",
              JSON.stringify(DetailArray)
            )
            .then((res) => {
              debugger;
              setTimeout(function () {
                SendDataToHo(masterId);
                backToList();
              }, 1000);
              // toast.success(`Successfully Saved Details!!!`)
            })
            .catch((error) => {
              debugger;
              console.log("Error: ", error?.message);
            });
        } else {
          debugger;
          toast.error(`Details data not found`);
        }
      }
    } else {
      debugger;
      // toast.error("Please Enter Table No");
      toast.error(...errorList);
    }
  };

  const postAllDataOld = () => {
    //debugger;
    let errorList = [];
    checkDetailsData();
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
    // masterData.cutdate = cutdate;
    masterData.cutDate = cutDate;
    masterData.tableNo = tableNo;
    masterData.startTime = startTime;
    masterData.endTime = endTime;
    masterData.cuttingType = selectedCuttingType.label;
    masterData.spreadingType = selectedSpreadingType.label;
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
    //debugger;
    if (
      masterData.tableNo === "" ||
      masterData.tableNo === "undefined" ||
      masterData.tableNo === undefined
    ) {
      errorList.push("Please Enter Table No");
    }
    if (
      masterData.cutDate === "" ||
      masterData.cutDate === "undefined" ||
      masterData.cutDate === undefined
    ) {
      errorList.push("Please Enter Cutting Date");
    }
    if (
      masterData.cuttingType === "" ||
      masterData.cuttingType === "undefined" ||
      masterData.cuttingType === undefined
    ) {
      errorList.push("Please Select Cutting Type");
    }
    if (
      masterData.spreadingType === "" ||
      masterData.spreadingType === "undefined" ||
      masterData.spreadingType === undefined
    ) {
      errorList.push("Please Select Spreading Type");
    }

    if (errorList.length < 1) {
      instance
        .post(
          `Laycutting/lay_cut_tableno_update/${encodeURIComponent(
            masterData.id
          )}/${encodeURIComponent(masterData.tableNo)}/${encodeURIComponent(
            masterData.startTime
          )}/${encodeURIComponent(masterData.endTime)}/${encodeURIComponent(
            masterData.cutDate
          )}/${encodeURIComponent(masterData.cuttingType)}/${encodeURIComponent(
            masterData.spreadingType
          )}`
        )
        .then((res) => {
          //debugger;
          var result = JSON.parse(res.data.res);
          console.log(result);
        });
      console.log(detailData);
      if (parseInt(masterId) > 0) {
        if (detailData.length > 0) {
          detailData.forEach((data) => {
            if (
              data.Color &&
              data.RollNo &&
              data.QtyYds &&
              data.LayQty &&
              data.TotalLay &&
              //data.CutPcYds &&
              data.ShadeNo
            ) {
              instance
                .post(
                  "Laycutting/Cut_Lay_Prod_Details",
                  JSON.stringify({
                    id: data.id == undefined ? 0 : data.id,
                    sl: data.tableData.id + 1,
                    layprodmasterid: masterId,
                    rollcode: data.RollCode ? data.RollCode : "0",
                    color: data.Color,
                    rollno: data.RollNo,
                    consignment: data.Consignment,
                    qtyyds: data.QtyYds,
                    layqty: data.LayQty,
                    totallay: data.TotalLay,
                    cutpcyds: data.CutPcYds,
                    shinkage: data.Shrink ? data.Shrink : 0,
                    shadeno: data.ShadeNo,
                    shortyds: data.ShortYds,
                    remarks: data.Remarks,
                    active:
                      data.active == undefined || data.active == 0
                        ? 1
                        : data.active,
                    isapproved: data.isapproved,
                    userid: globalValue.userid,
                    adloginid: globalValue.adloginid,
                  })
                )
                .then((res) => {
                  // toast.success(`Successfully Saved Details!!!`)
                });
            }
          });

          setTimeout(function () {
            SendDataToHo(masterId);
            backToList();
          }, 1000);
        } else {
          toast.error(`Details data not found`);
        }
      }
    } else {
      // toast.error("Please Enter Table No");
      toast.error(...errorList);
    }
  };

  const SendDataToHo = (masterId) => {
    debugger;
    if (masterId) {
      return instance.post(`Laycutting/get_consumption_Stock_data/${masterId}`);
    }
  };

  // const handleRowAdd = (newData, resolve) => {
  //   let errorList = [];
  //   if (
  //     newData.Color === "" ||
  //     newData.Color === "undefined" ||
  //     newData.Color === undefined
  //   ) {
  //     errorList.push("Please Enter Bal Qty");
  //   }
  //   if (
  //     newData.RollNo === "" ||
  //     newData.RollNo === "undefined" ||
  //     newData.RollNo === undefined
  //   ) {
  //     errorList.push("Please Enter Color");
  //   }
  //   if (
  //     newData.QtyYds === "" ||
  //     newData.QtyYds === "undefined" ||
  //     newData.QtyYds === undefined
  //   ) {
  //     errorList.push("Please Enter Comsumption");
  //   }

  //   if (
  //     newData.LayQty === "" ||
  //     newData.LayQty === "undefined" ||
  //     newData.LayQty === undefined
  //   ) {
  //     errorList.push("Please Enter Cutting Qty");
  //   }
  //   if (
  //     newData.TotalLay === "" ||
  //     newData.TotalLay === "undefined" ||
  //     newData.TotalLay === undefined
  //   ) {
  //     errorList.push("Please Enter Description");
  //   }
  //   if (
  //     newData.CutPcYds === "" ||
  //     newData.CutPcYds === "undefined" ||
  //     newData.CutPcYds === undefined
  //   ) {
  //     errorList.push("Please Enter Factory Issue Qty");
  //   }

  //   if (
  //     newData.ShadeNo === "" ||
  //     newData.ShadeNo === "undefined" ||
  //     newData.ShadeNo === undefined
  //   ) {
  //     errorList.push("Please Enter Factory UOM");
  //   }

  //   if (errorList.length < 1) {
  //     setData([...data, newData]);
  //     setDetailData([...data, newData]);
  //     resolve();
  //   } else {
  //     setErrorMessages(errorList);
  //     setIserror(true);
  //     resolve();
  //   }
  // };

  const handleRowUpdate = (newData, oldData, resolve) => {
    let errorList = [];
    if (
      newData.Color === "" ||
      newData.Color === "undefined" ||
      newData.Color === undefined
    ) {
      errorList.push("Please Enter Color");
    }
    if (
      newData.RollNo === "" ||
      newData.RollNo === "undefined" ||
      newData.RollNo === undefined
    ) {
      errorList.push("Please Enter RollNo");
    }
    if (
      newData.QtyYds === "" ||
      newData.QtyYds === "undefined" ||
      newData.QtyYds === undefined
    ) {
      errorList.push("Please Enter QtyYds");
    }

    if (
      newData.LayQty === "" ||
      newData.LayQty === "undefined" ||
      newData.LayQty === undefined
    ) {
      errorList.push("Please Enter Cutting Qty");
    }
    if (
      newData.TotalLay === "" ||
      newData.TotalLay === "undefined" ||
      newData.TotalLay === undefined
    ) {
      errorList.push("Please Enter TotalLay");
    }
    if (
      newData.CutPcYds === "" ||
      newData.CutPcYds === "undefined" ||
      newData.CutPcYds === undefined
    ) {
      errorList.push("Please Enter CutPcYds");
    }

    if (
      newData.ShadeNo === "" ||
      newData.ShadeNo === "undefined" ||
      newData.ShadeNo === undefined
    ) {
      errorList.push("Please Enter ShadeNo");
    }

    if (errorList.length < 1) {
      const dataUpdate = [...data];
      const index = oldData.tableData.id;
      dataUpdate[index] = newData;
      setData([...dataUpdate]);
      setDetailData([...dataUpdate]);
      resolve();
    } else {
      toast.error(...errorList);
      // setErrorMessages(errorList);
      // setIserror(true);
      // resolve();
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    debugger;
    const masterData = {};
    masterData.id = masterId;

    const master = { ...masterData, ...globalValue };
    const details = { ...deletedData, ...globalValue };

    console.log("deleted details: ", JSON.stringify(details, null, 2));
    debugger;

    if (details.id) {
      instance.post("Laycutting/DeleteDetails", details).then((res) => {
        const dataDelete = [...data];
        const index = deletedData.tableData.id;

        debugger;

        var TtlLayQntyUp = 0;
        for (var i = 0; i < data.length; i++) {
          if (index !== i) {
            TtlLayQntyUp = parseInt(data[i].LayQty) + parseInt(TtlLayQntyUp);

            data[i].TtlLay = parseInt(TtlLayQntyUp);
          }
        }

        var TtlLayQntyUp = 0;
        for (var i = 0; i < detailData.length; i++) {
          if (index !== i) {
            TtlLayQntyUp = parseInt(data[i].LayQty) + parseInt(TtlLayQntyUp);

            data[i].TtlLay = parseInt(TtlLayQntyUp);
          }
        }

        dataDelete.splice(index, 1);
        setData(dataDelete);
        setDetailData([...dataDelete]);

        toast.success("Successfully Deleted");
        resolve();
      });
    } else {
      const dataDelete = [...data];
      const index = deletedData.tableData.id;

      var TtlLayQntyUp = 0;
      for (var i = 0; i < data.length; i++) {
        if (index !== i) {
          TtlLayQntyUp = parseInt(data[i].LayQty) + parseInt(TtlLayQntyUp);

          data[i].TtlLay = parseInt(TtlLayQntyUp);
        }
      }

      var TtlLayQntyUp = 0;
      for (var i = 0; i < detailData.length; i++) {
        if (index !== i) {
          TtlLayQntyUp = parseInt(data[i].LayQty) + parseInt(TtlLayQntyUp);

          data[i].TtlLay = parseInt(TtlLayQntyUp);
        }
      }

      dataDelete.splice(index, 1);
      setData(dataDelete);
      setDetailData([...dataDelete]);

      toast.success("Successfully Deleted");
      resolve();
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
        element[name] = e.target.value;
      }
      setSizeOption(sizeOption);
    });
  };

  const findCumulativeSum = (arr) => {
    const creds = arr.reduce(
      (acc, val) => {
        let { sum, res } = acc;
        sum += val;
        res.push(sum);
        return { sum, res };
      },
      {
        sum: 0,
        res: [],
      }
    );
    return creds.sum;
  };

  const totalLayQtyCalculation = (value) => {
    var totalLayQty = value == null ? 0 : value;
    var vTotalUsedQty = 0;
    var vRollQty = rollQty == null ? 0 : rollQty;
    var vCutPc = cutPc == null ? 0 : cutPc;

    if (data.length > 0) {
      data.forEach((element) => {
        totalLayQty = parseInt(totalLayQty) + parseInt(element.LayQty);
      });
    }

    vTotalUsedQty = (parseInt(value) * layMarker.Length).toFixed(2);
    setTotalLay(parseInt(totalLayQty));
    setTotalUsedQty(vTotalUsedQty);
    setShort(
      (
        parseFloat(vCutPc) +
        parseFloat(vTotalUsedQty) -
        parseFloat(vRollQty)
      ).toFixed(2)
    );
  };

  const totalShortQtyCalculation = (value) => {
    // debugger
    var vRollQty = rollQty == null ? 0 : rollQty;
    var vCutPC = value == null ? 0 : value;
    var vtotalUsedQty = totalUsedQty == null ? 0 : totalUsedQty;

    setShort(
      (
        parseFloat(vtotalUsedQty) +
        parseFloat(vCutPC) -
        parseFloat(vRollQty)
      ).toFixed(2)
    );
  };

  const handleRowAdd = () => {
    //debugger
    let errorList = [];
    var tableRowData = {};

    if (
      selectedShadeColor.label === null ||
      selectedShadeColor.label === "" ||
      selectedShadeColor.label === "undefined" ||
      selectedShadeColor.label === undefined
    ) {
      errorList.push("Please Enter Color");
    }

    if (
      rollNo === null ||
      rollNo === "" ||
      rollNo === "undefined" ||
      rollNo === undefined
    ) {
      errorList.push("Error");
    }

    if (
      shadeNo === null ||
      shadeNo === "" ||
      shadeNo === "undefined" ||
      shadeNo === undefined
    ) {
      errorList.push("Error");
    }

    if (
      rollQty === null ||
      rollQty === "" ||
      rollQty === "undefined" ||
      rollQty === undefined ||
      parseInt(rollQty) < 1
    ) {
      errorList.push("Error");
    }

    if (
      layer === null ||
      layer === "" ||
      layer === "undefined" ||
      layer === undefined ||
      parseInt(layer) < 1
    ) {
      errorList.push("Error");
    }

    // if (cutPc === null || cutPc === "" || cutPc === "undefined" || cutPc === undefined || parseInt(cutPc) < 1) {
    //   errorList.push("Error");
    // }

    if (errorList.length < 1) {
      tableRowData.RollCode = selectedRollQR.value ? selectedRollQR.value : "0";
      tableRowData.Color = selectedShadeColor.label;
      tableRowData.RollNo = rollNo;
      tableRowData.Consignment = consignment;
      tableRowData.ShadeNo = shadeNo;
      tableRowData.Shrink = shinkage;
      tableRowData.QtyYds = rollQty;
      tableRowData.LayQty = layer;
      tableRowData.TtlLay = totalLay;
      tableRowData.TotalLay = totalUsedQty;

      tableRowData.CutPcYds = cutPcConvertedFunc(cutPc);
      tableRowData.ShortYds = short;
      tableRowData.Remarks = remarks;

      setData([...data, tableRowData]);
      setDetailData([...data, tableRowData]);

      selectedShadeColor.label = null;
      selectedShadeColor.value = null;
      selectedRollQR.label = null;
      selectedRollQR.value = null;

      setRollNo("");
      setConsignment("");
      setShadeNo("");
      setShinkage("");
      setRollQty("");
      setLayer("");
      setTotalLay(0);
      setTotalUsedQty("");
      setCutPc(0);
      setShort(0);
      setRemarks("");
    } else {
      toast.error("Please Enter Required Fields");
    }
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "ROLL QR",
      field: "RollCode",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.RollNo ? props.rowData.RollNo : props.RollNo
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },

    {
      title: "Color",
      field: "Color",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
      editComponent: (props) => {
        return (
          <Autocomplete
            id={"combo-box-demo"}
            freeSolo
            autoComplete
            includeInputInList
            //debugger
            defaultValue={{
              value: 0,
              label: props.rowData.Color ? props.rowData.Color : "",
            }}
            value={{
              value: 0,
              label: props.rowData.Color ? props.rowData.Color : "",
            }}
            options={shadeColorOption ? shadeColorOption : null}
            getOptionLabel={(option) => (option ? option.label : "")}
            onChange={(e, value) => {
              if (e) {
                e.preventDefault();
                props.onChange(
                  e.target.value === 0 ? e.target.innerText : e.target.value
                );
                var Sdata = { ...props.rowData };
                var Color =
                  e.target.value === 0 ? e.target.innerText : e.target.value;
                Sdata.Color = Color === undefined ? null : Color;
                props.onRowDataChange(Sdata);
              }
              console.clear();
            }}
            onInputChange={(e, value) => {
              var Sdata = { ...props.rowData };
              var oper = value;
              props.rowData.Color = oper;
              // console.log(value);
            }}
            style={{ width: 150 }}
            renderInput={(params) => (
              <TextField {...params} variant="standard" size="small" />
            )}
          />
        );
      },
    },

    {
      title: "ROLL NO",
      field: "RollNo",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.RollNo ? props.rowData.RollNo : props.RollNo
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Consignment",
      field: "Consignment",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.Consignment
                ? props.rowData.Consignment
                : props.Consignment
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "SHADE NO",
      field: "ShadeNo",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.ShadeNo ? props.rowData.ShadeNo : props.ShadeNo
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "SHINKAGE (%)",
      field: "Shrink",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
      editComponent: (props) => {
        return (
          <input
            type="number"
            min="0"
            step="1"
            style={inputStyle}
            defaultValue={
              props.rowData.Shrink ? props.rowData.Shrink : props.Shrink
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "ROLL QTY (Yds)",
      field: "QtyYds",
      editComponent: (props) => {
        return (
          <input
            type="number"
            min="0"
            step="1"
            style={inputStyle}
            defaultValue={
              props.rowData.QtyYds ? props.rowData.QtyYds : props.QtyYds
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Layer",
      field: "LayQty",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={
              props.rowData.LayQty ? props.rowData.LayQty : props.LayQty
            }
            onChange={(e) => {
              //debugger

              props.onChange(e.target.value);
              var Sdata = { ...props.rowData };
              Sdata.LayQty = parseInt(
                e.target.value || e.target.value !== "" ? e.target.value : 0
              );
              Sdata.TotalLay = Sdata
                ? (Sdata.LayQty * layMarker.Length).toFixed(2)
                : "";

              Sdata.ShortYds = (
                parseFloat(Sdata.TotalLay) +
                parseFloat(Sdata.CutPcYds) -
                parseFloat(Sdata.QtyYds)
              ).toFixed(2);

              if (data.length > 0) {
                if (
                  props.rowData.tableData === "" ||
                  props.rowData.tableData === "undefined" ||
                  props.rowData.tableData === undefined
                ) {
                  var TtlLayQnty = 0;
                  if (data.length > 0) {
                    data.forEach((element) => {
                      TtlLayQnty = TtlLayQnty + element.LayQty;
                    });
                  } else {
                    TtlLayQnty = 0;
                  }

                  Sdata.TtlLay = Sdata ? Sdata.LayQty + TtlLayQnty : 0;
                } else {
                  //Row updated with row balance calculation
                  var tableRowId = props.rowData.tableData.id;

                  //Up row balance calculation
                  var TtlLayQntyDown = 0;
                  for (var i = 0; i < tableRowId; i++) {
                    TtlLayQntyDown = TtlLayQntyDown + data[i].LayQty;
                  }

                  TtlLayQntyDown = Sdata ? Sdata.LayQty + TtlLayQntyDown : 0;

                  Sdata.TtlLay = TtlLayQntyDown;

                  //Down row balance calculation
                  var TtlLayQntyUp = TtlLayQntyDown;
                  for (var j = tableRowId + 1; j < data.length; j++) {
                    TtlLayQntyUp = data[j].LayQty + TtlLayQntyUp;

                    data[j].TtlLay = TtlLayQntyUp;
                  }
                }
              } else {
                var TtlLayQnty = 0;
                if (data.length > 0) {
                  data.forEach((element) => {
                    TtlLayQnty = TtlLayQnty + element.LayQty;
                  });
                } else {
                  TtlLayQnty = 0;
                }

                Sdata.TtlLay = Sdata ? Sdata.LayQty + TtlLayQnty : 0;
              }

              props.onRowDataChange(Sdata);
              console.clear();
            }}
          />
        );
      },
    },
    {
      title: "TTL LAY",
      field: "TtlLay",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.TtlLay ? props.rowData.TtlLay : props.TtlLay
            }
            readOnly
          />
        );
      },
    },
    {
      title: "TOTAL USED QTY (Yds)",
      field: "TotalLay",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.TotalLay ? props.rowData.TotalLay : props.TotalLay
            }
            readOnly
          />
        );
      },
      // editComponent: (props) => {
      //     return (
      //         <input
      //             type="number"
      //             min="0"
      //             step="1"
      //             style={inputStyle}
      //             defaultValue={
      //                 props.rowData.TotalLay ? props.rowData.TotalLay : props.TotalLay
      //             }
      //             onChange={(e) => props.onChange(e.target.value)}
      //         />
      //     );
      // },
    },
    {
      title: "CUT PC (Yds)",
      field: "CutPcYds",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={
              props.rowData.CutPcYds ? props.rowData.CutPcYds : props.CutPcYds
            }
            onChange={(e) => {
              //debugger
              props.onChange(e.target.value);
              var Sdata = { ...props.rowData };
              Sdata.CutPcYds = parseFloat(
                e.target.value || e.target.value !== "" ? e.target.value : 0
              );
              Sdata.ShortYds = (
                parseFloat(Sdata.TotalLay) +
                parseFloat(Sdata.CutPcYds) -
                parseFloat(Sdata.QtyYds)
              ).toFixed(2);
              props.onRowDataChange(Sdata);
              console.clear();
            }}
          />
        );
      },
    },

    {
      title: "SHORT (Yds)",
      field: "ShortYds",
      editComponent: (props) => {
        return (
          <input
            type="number"
            min="0"
            step="1"
            style={inputStyle}
            value={
              props.rowData.ShortYds ? props.rowData.ShortYds : props.ShortYds
            }
            readOnly
          />
        );
      },
    },
    {
      title: "REMARKS",
      field: "Remarks",

      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.Remarks ? props.rowData.Remarks : props.Remarks
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
  ];

  const resetAddCutting = (e) => {
    selectedRollQR.label = null;
    selectedRollQR.value = null;
    selectedShadeColor.label = null;
    selectedShadeColor.value = null;
    setRollNo("");
    setShadeNo("");
    setShinkage("");
    setRollQty("");
    setLayer("");
    setTotalLay("");
    setTotalUsedQty("");
    setCutPc("");
    setShort("");
    setRemarks("");
    setConsignment("");
  };
  const resetForm = (e) => {
    // e.preventDefault();
    setColorOption(null);
    setMasterId(null);
    setSelectedColor({ label: "", value: "" });
    setpoOption(null);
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
    setCutDate(null);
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
    setDetailData([]);

    selectedShadeColor.label = null;
    selectedShadeColor.value = null;
    setRollNo("");
    setShadeNo("");
    setShinkage("");
    setRollQty("");
    setLayer("");
    setTotalLay("");
    setTotalUsedQty("");
    setCutPc("");
    setShort("");
    setRemarks("");
  };

  // Time Change
  var inputEleStart = document.getElementById("startTimeInput");

  function onStartTimeChange() {
    var timeSplit = inputEleStart.value.split(":"),
      hours,
      minutes,
      meridian;
    hours = timeSplit[0];
    minutes = timeSplit[1];
    if (hours > 12) {
      meridian = "PM";
      hours -= 12;
    } else if (hours < 12) {
      meridian = "AM";
      if (hours == 0) {
        hours = 12;
      }
    } else {
      meridian = "PM";
    }
    // setStartTime(inputEleStart.value);
    setStartTime(`${hours}:${minutes} ${meridian}`);
  }
  var inputEleEnd = document.getElementById("endTimeInput");
  function onEndTimeChange() {
    var timeSplit = inputEleEnd.value.split(":"),
      hours,
      minutes,
      meridian;
    hours = timeSplit[0];
    minutes = timeSplit[1];
    if (hours > 12) {
      meridian = "PM";
      hours -= 12;
    } else if (hours < 12) {
      meridian = "AM";
      if (hours == 0) {
        hours = 12;
      }
    } else {
      meridian = "PM";
    }
    // setEndTime(inputEleEnd.value);
    setEndTime(`${hours}:${minutes} ${meridian}`);
  }
  console.log(startTime);
  console.log(endTime);
  console.log(columns);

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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Cut No:</label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="cutno"
                        disabled
                        defaultValue={cutno}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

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
            </div>

            <div className="form-row">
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
                              setSelectedPo({ label: "", value: "" }),
                              setpoOption([]),

                              loadPoOptions(val.value)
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
            </div>

            <div className="form-row">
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
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Width (Inch):
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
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
                    <label className="col-md-4 control-label">Lay QTY:</label>
                    <div className="col-md-7">
                      <input
                        readOnly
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
                            }}
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={fabricColorOption ? fabricColorOption : []}
                            value={selectedfabricColor}
                            components={animatedComponents}
                            //styles={{ clearIndicator: ClearIndicatorStyles }}
                            onChange={(e) => {
                              if (e) {
                                //debugger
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Table No:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="tableNo"
                        min="0"
                        step="0.01"
                        value={tableNo}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          settableNo(e.target.value);
                        }}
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
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className=" col-md-3">
                <div className="form-horizontal">
                  <div className="row ">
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
              <div className="row  col-md-3">
                <div className=" col-md-7">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Cutting Date:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="cutDate"
                        id="cutDate"
                        value={cutDate ? cutDate : ""}
                        onChange={(e) => {
                          setCutDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className=" col-md-4">
                  <div className=" form-horizontal">
                    <div className="row pull right">
                      <label className="col-md-8  control-label ">
                        Is Main Fabric:
                      </label>
                      <div className="col-lg-3 text-center">
                        <input
                          style={{
                            height: "20px",
                            width: "20px",
                            marginTop: "10px",
                          }}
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
              {/* <div className="form-group  col-md-1">
                <div className=" form-horizontal">
                  <div className="row form-group pull right">
                    <label className="col-md-9  control-label ">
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
              </div> */}
              <div className="row col-md-6 ">
                <div className=" col-md-6 ">
                  <div className="row bg-warning p-2">
                    <div className="col-lg-5 text-right mt-3">
                      <label className="control-label required">
                        Cutting Type:
                      </label>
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
                            options={cuttingTypeOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCuttingType({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedCuttingType.value,
                              label: selectedCuttingType.label,
                            }}
                          />
                        )}
                        name="cutting"
                        control={control}
                      />
                    </div>
                  </div>
                </div>{" "}
                <div className="col-md-6 ">
                  <div className="row bg-warning p-2">
                    <div className="col-lg-5 text-right mt-3">
                      <label className="control-label required">
                        Spreading Type:
                      </label>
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
                            options={spreadingOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSpreadingType({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedSpreadingType.value,
                              label: selectedSpreadingType.label,
                            }}
                          />
                        )}
                        name="spreading"
                        control={control}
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
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="markerNo"
                        defaultValue={numberOfParts}
                        onChange={(e) => {
                          setNumberOfParts(e.target.value);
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
                    <label className="col-md-5 control-label">Date:</label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="date"
                        style={inputStyle}
                        name="markerDate"
                        id="markerDate"
                        defaultValue={layMarker.MarkerDate}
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
                      Efficiency (%):
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="efficiency"
                        defaultValue={layMarker.Efficiency}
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
                      Length (Yds):
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="efficiency"
                        defaultValue={layMarker.Length}
                        disabled
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
                      Start Time:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="time"
                        style={inputStyle}
                        name="efficiency"
                        defaultValue={layMarker.Length}
                        disabled
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
            <div className="form-row">
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">
                      Shrinkage Warp:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="markerNo"
                        defaultValue={layMarker.ShrinkageWarp}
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
                      Shrinkage Weft:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="markerDate"
                        id="markerDate"
                        defaultValue={layMarker.ShrinkageWeft}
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
                    <label className="col-md-5 control-label">Note:</label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="markerNote"
                        multiple
                        defaultValue={layMarker.MarkerNote}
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
                    <label className="col-md-5 control-label">By:</label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="MarkerBy"
                        defaultValue={layMarker.MarkerBy}
                        disabled
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="row col-md-12"
            style={{ width: "100%", height: "100%", overflow: "auto" }}
          >
            <div className="col-md-10">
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
                              readOnly
                              style={inputStyle}
                              name="serial"
                              type="number"
                              defaultValue={element.serial}
                              onChange={(e) =>
                                onInputChange("serial", element, e)
                              }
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
                              readOnly
                              style={inputStyle}
                              name="ratio"
                              type="number"
                              defaultValue={element.ratio}
                              onChange={(e) =>
                                onInputChange("ratio", element, e)
                              }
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
            <div className="form group col-md-2 bg-info rounded text-white">
              <div className="row">
                <div className="form-group col-md-12 pt-4">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-5 control-label">
                        Start Time:
                      </label>
                      <div className="col-md-7">
                        <input
                          // readOnly
                          type="time"
                          style={inputStyle}
                          // value={startTime}
                          name="startTime"
                          onChange={(e) => {
                            onStartTimeChange();
                          }}
                          id="startTimeInput"
                          defaultValue={startTime}
                          // ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="form-group col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-5 control-label">
                        End Time:
                      </label>
                      <div className="col-md-7">
                        <input
                          // readOnly
                          // value={endTime}
                          type="time"
                          style={inputStyle}
                          name="endTime"
                          onBlur={(e) => {
                            onEndTimeChange();
                          }}
                          id="endTimeInput"
                          defaultValue={endTime}
                          // ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <br></br>
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required"> Roll QR: </label>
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
                          options={rollQROption ? rollQROption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              loadRollDetails(val.value),
                              setRollNo(null),
                              setShadeNo(null),
                              setConsignment(null),
                              setShinkage(null),
                              setRollQty(null),
                              setSelectedShadeColor({
                                label: "",
                                value: "",
                              }),
                              setSelectedRollQR({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedRollQR.label,
                            value: selectedRollQR.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required"> Color: </label>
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
                          options={shadeColorOption ? shadeColorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedShadeColor({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedShadeColor.label,
                            value: selectedShadeColor.value,
                          }}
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
                    <label className="col-md-4 control-label required">
                      Roll No:
                    </label>
                    <div className="col-md-8">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="rollNo"
                        value={rollNo}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setRollNo(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-6 control-label required">
                      Shade No:
                    </label>
                    <div className="col-md-6">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="shadeNo"
                        value={shadeNo}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setShadeNo(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-6 control-label">
                      Consignment:
                    </label>
                    <div className="col-md-6">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="consignment"
                        value={consignment}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setConsignment(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-6 control-label">
                      Shinkage (%):
                    </label>
                    <div className="col-md-6">
                      <input
                        type="number"
                        style={inputStyle}
                        name="shinkage"
                        min="0"
                        step="1"
                        value={shinkage}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setShinkage(e.target.value);
                        }}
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
                    <label className="col-md-4 control-label required">
                      Roll YDS:
                    </label>
                    <div className="col-md-8">
                      <input
                        // readOnly={
                        //   selectedRollQR.label && rollQty == 0 ? true : false
                        // }
                        readOnly={selectedRollQR.label ? true : false}
                        type="number"
                        style={inputStyle}
                        name="rollQty"
                        min="0"
                        step="1"
                        value={rollQty}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setRollQty(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Layer:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="number"
                        style={inputStyle}
                        name="layer"
                        min="0"
                        step="1"
                        value={layer}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setLayer(e.target.value);
                          totalLayQtyCalculation(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Total Lay:</label>
                    <div className="col-md-8">
                      <input
                        type="number"
                        style={inputStyle}
                        name="totalLay"
                        min="0"
                        step="1"
                        value={totalLay}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setTotalLay(e.target.value);
                        }}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-6 control-label">
                      Total Used YDS
                    </label>
                    <div className="col-md-6">
                      <input
                        type="number"
                        style={inputStyle}
                        name="totalUsedQty"
                        min="0"
                        step="1"
                        value={totalUsedQty}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setTotalUsedQty(e.target.value);
                        }}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-6 control-label">
                      Cut PC (Yard.Inch"):
                    </label>
                    <div className="col-md-6">
                      <input
                        type="number"
                        style={inputStyle}
                        name="cutPc"
                        min="0"
                        step="0.01"
                        value={cutPc}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          let value = e.target.value;

                          if (value === "") {
                            setCutPc("0");
                            totalShortQtyCalculation("0");
                            return;
                          }

                          if (
                            value.startsWith("0") &&
                            !value.startsWith("0.") &&
                            value.length > 1
                          ) {
                            value = String(parseFloat(value) || 0);
                          }

                          const parts = value.split(".");

                          if (parts.length === 2 && parts[1].length > 2) {
                            value = parts[0] + "." + parts[1].slice(0, 2);
                          }

                          if (parts.length === 2) {
                            let decimalPart = parts[1].slice(0, 2);
                            const decimalValue = parseInt(decimalPart);
                            if (!isNaN(decimalValue) && decimalValue > 36) {
                              value = parts[0] + ".36";
                            }
                          }

                          setCutPc(value);
                          totalShortQtyCalculation(value);
                        }}
                        onBlur={() => {
                          const currentValue = cutPc?.toString() || "0";
                          const parts = currentValue.split(".");

                          let formattedValue = currentValue;

                          if (parts.length === 1) {
                            formattedValue = parts[0] + ".00";
                          } else if (parts.length === 2) {
                            let decimalPart = parts[1];

                            if (decimalPart.length === 0) {
                              decimalPart = "00";
                            } else if (decimalPart.length === 1) {
                              decimalPart = decimalPart + "0";
                            }

                            const decimalValue = parseInt(decimalPart);
                            if (!isNaN(decimalValue) && decimalValue > 36) {
                              decimalPart = "36";
                            }

                            formattedValue = parts[0] + "." + decimalPart;
                          }

                          setCutPc(formattedValue);
                          totalShortQtyCalculation(formattedValue);
                        }}
                      />
                      {/* <input
                        type="number"
                        style={inputStyle}
                        name="cutPc"
                        min="0"
                        //step="1"
                        value={cutPc}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setCutPc(e.target.value);
                          totalShortQtyCalculation(e.target.value);
                        }}
                      /> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-6 control-label">
                      Short (YDS):
                    </label>
                    <div className="col-md-6">
                      <input
                        type="number"
                        style={inputStyle}
                        name="short"
                        //min="0"
                        step="1"
                        value={short}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setShort(e.target.value);
                        }}
                        readOnly //1401 fabirc color
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-2 control-label">Remarks:</label>
                    <div className="col-md-10">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="remarks"
                        value={remarks}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setRemarks(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <div className="col-md-12">
                      <button
                        id="btnAddNew"
                        className="btn bg-primary text-white"
                        type="button"
                        onClick={handleRowAdd}
                        style={{
                          height: "30px",
                          border: "1px solid #ced4da",
                          borderRadius: "0.25rem",
                          color: "black",
                          backgroundColor: "white",
                          float: "left",
                          marginTop: "2px",
                          paddingTop: "5px",
                        }}
                      >
                        <i className="fa fa-plus-circle"></i> Add Cutting
                      </button>
                      <button
                        className="btn btn-danger"
                        style={{
                          height: "30px",
                          // border: "1px solid #ced4da",
                          // borderRadius: "0.25rem",
                          // color: "black",
                          // backgroundColor: "white",
                          float: "left",
                          marginTop: "2px",
                          paddingTop: "5px",
                        }}
                        onClick={resetAddCutting}
                      >
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 
              <div className="form-group col-md-3 ">
              <div className="col-md-12 d-md-flex justify-content-start">
                <button
                  id="btnAddNew"
                  className="btn bg-primary text-white"
                  // style={{ padding: "8px", marginRight: "153px" }}
                  type="button"
                  onClick={handleRowAdd}
                >
                  <i className="fa fa-plus-circle"></i>
                </button>
              </div>
          </div> */}
            </div>
          </div>
        </div>
      </div>

      {/* {data.length>0 && ( */}
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            columns={columns}
            title="Laywise Cut Details"
            icons={tableIcons}
            data={data}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
              overflow: "hidden",
            }}
            localization={{
              toolbar: {
                exportCSVName: "Export Excel",
                exportPDFName: "Export PDF",
              },
            }}
            options={{
              exportButton: true,
              exportAllData: true,
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                fontSize: "11px",
                textTransform: "uppercase",
              },
              rowStyle: {
                transition: "all 300000ms ease 0s",
                backgroundColor: "white",
                color: "black",
                opacity: "6.2 !important",
              },
              // row: {
              //   transition: "all 300ms ease 0s",
              //  backgroundColor: "white",
              //  color: "black",
              //  opacity: "6.2 !important",
              // },

              maxBodyHeight: 400,
              actionsColumnIndex: -0,
              addRowPosition: "last",
            }}
            editable={{
              // onRowAdd: (newData) =>
              //   new Promise((resolve, reject) => {
              //     setTimeout(() => {
              //       handleRowAdd(newData, resolve);
              //     }, 10);
              //   }),
              onRowUpdate: (newData, oldData) =>
                new Promise((resolve, reject) => {
                  setTimeout(() => {
                    handleRowUpdate(newData, oldData, resolve);
                    resolve();
                  }, 10);
                }),
              onRowDelete: (deleteData) =>
                new Promise((resolve, reject) => {
                  // setTimeout(() => {
                  //   //debugger;
                  //   const dataDelete = [...data];
                  //   const index = oldData.tableData.id;
                  //   dataDelete[index].active = 2;
                  //   setDetailData([...dataDelete]);
                  //   // dataDelete.splice(index,1,  dataDelete[index].active = 2);
                  //   dataDelete.splice(index, 1);
                  //   setData([...dataDelete]);

                  //   resolve();
                  // }, 1000);
                  setTimeout(() => {
                    handleRowDelete(deleteData, resolve);
                    resolve();
                  }, 10);
                }),
            }}
          />
        </Grid>
      </Grid>

      <div>
        <div className="form-row">
          <div className="form-group col-md-12">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              <button
                className="btn btn-primary"
                onClick={postAllData}
                // disabled={masterId}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Submit
              </button>
              <button className="btn btn-danger" onClick={resetForm}>
                <i className="fa fa-repeat"> </i> Reset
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
    </>
  );
}
export default LaywiseCuttingEdit;

const cutPcConvertedFunc = (value) => {
  try {
    if (value === null || value === undefined || isNaN(value)) {
      return "0.00";
    }

    const numValue = typeof value === "string" ? parseFloat(value) : value;

    if (isNaN(numValue)) {
      return "0.00";
    }

    const valueStr = numValue.toFixed(2);
    const [integerPart, decimalPart] = valueStr.split(".");

    const a = parseInt(integerPart);
    const bc = parseInt(decimalPart);

    if (bc > 36) {
      return numValue.toFixed(2);
    }

    const result = a + bc / 36;

    return result?.toFixed(2);
  } catch (error) {
    return "0.00";
  }
};
