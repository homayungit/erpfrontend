import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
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

function MarkerRatioRequisitionCreate() {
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
    fontSize: "15px",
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

    fabricItem: Yup.string().required("Fabric Item Name is required"),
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
  //console.log(decoded);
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

  const [fromdate, setFromDate] = useState(null);
  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [pooption, setpoOption] = useState(null);
  const [selectedPoOption, setSelectedPoOption] = useState({
    label: "",
    value: "",
  });

  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState([]);
  const [selectedPoList, setSelectedPoList] = useState(null);
  const [selectedPoNameList, setSelectedPoNameList] = useState(null);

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

  const [data, setData] = useState([]);
  const [floor, setFloor] = useState(null);
  const [itemAndColor, setItemAndColor] = useState([]);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState([]);
  const [selectedColorList, setSelectedColorList] = useState(null);
  const [selectedColorNameList, setSelectedColorNameList] = useState(null);
  const [patternNumber, setPatternNumber] = useState("");

  const [cutno, setCutNo] = useState(null);
  const [cutdate, setdate] = useState(null);
  const [tableNo, settableNo] = useState(null);
  const [cutBy, setCutBy] = useState(username);
  const [width, setWidth] = useState(null);
  const [length, setLength] = useState(null);
  const [sizeOption, setSizeOption] = useState(null);
  const [markerNo, setMarkerNo] = useState(null);
  const [markerDate, setMarkerDate] = useState(null);
  const [markerBy, setmMrkerBy] = useState(null);
  const [efficiency, setEfficiency] = useState(null);
  const [markerNote, setMarkerNote] = useState(null);
  const [rowNumber, setRowNumber] = useState(0);

  const [fabricColor, setFabricColor] = useState(null);
  const [fabricColorCode, setFabricColorCode] = useState(null);
  const [lineResponsiblePersoNShowColor, setlineResponsiblePersoNShowColor] =
    useState(false);

  const [markerStatus, setMarkerStatus] = useState(null);
  const [markerStatusShow, setMarkerStatusShow] = useState(false);
  const [selectedMarkerStatus, setSelectedMarkerStatus] = useState({
    label: "",
    value: "",
  });
  const [markerStatusOption, markerStatusValue] = useState(null);

  const [handleOptionChangeColor, SethandleOptionChangeColor] = useState("OP");

  const handleCloseColor = () => setShowColor(false);
  const handleCloseMarkerStatus = () => setShowMarkerStatus(false);

  const handleCloseOperatorColor = () => {
    setShowOperatorColor(false);
  };
  //const [ModalData, setModalData] = useState([]);

  const [showOperatorColor, setShowOperatorColor] = useState(false);

  const [showColor, setShowColor] = useState(false);
  const [showMarkerStatus, setShowMarkerStatus] = useState(false);
  const [isFinal, setIsFinal] = useState(0);
  const [isSizeSet, setIsSizeSet] = useState(0);
  const [isCopy, setIsCopy] = useState(0);

  const getColor = (val) => {
    // setSelectedColor({label:'',value:''})
    // setColorOption(null)
    // return instance
    //     .post(`Laycutting/get_color_by_po/${val}`)
    //     .then((res) => {
    //         setColorOption(res.data.res)
    //     });
  };

  useEffect(() => {
    loadBuyerOptions();
    loadCompany();
    GetReqNo();
    loadYear();
    // loadFabricItem();
    loadMarkerStatus();
    loadFabricTypes();
  }, []);
  const loadFabricTypes = () => {
    instance
      .post(`Common/get_fabric_types`)
      .then((res) => setFabricTypeOption(res.data.res));
  };
  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    instance
      .post(
        `Laycutting/Get_cutting_Brand_By_Buyer/${encodeURIComponent(buyerId)}`
      )
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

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

  const handelChangeProductionComplete = (e) => {
    if (e.target.checked == true) {
      setIsFinal(1);
    } else {
      setIsFinal(0);
    }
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

  const loadPoOptions = (val) => {
    debugger;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = selectedOperation.label;

    return instance
      .post(
        `Common/get_po_by_buyer_season_style_color/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const getSizeList = (value) => {
    let errorList = [];

    setSizeOption(null);

    var company = selectedCompany.value;
    var floor = selectedFloor.value;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = selectedOperation.label;
    var colorid = selectedColorList;
    var po = selectedPoList;
    var fabricitem = value;

    if (
      !company ||
      !floor ||
      !buyerid ||
      !seasonid ||
      !styleid ||
      !operation ||
      !colorid ||
      !po ||
      !fabricitem ||
      width <= 0 ||
      layQty <= 0
    ) {
      errorList.push(`Please Enter Required Fields`);
    }

    if (errorList.length < 1) {
      var data = {
        buyerid: buyerid.toString(),
        seasonid: seasonid.toString(),
        styleid: styleid.toString(),
        operation: operation,
        colorid: colorid.toString(),
        po: po,
        fabricitem: fabricitem,
      };
      debugger;
      instance
        // .post(
        //   // `Laycutting/get_size_by_po/${buyerid}/${seasonid}/${styleid}/${operation}/${colorid}/${po}/${fabricitem}`
        //   `Laycutting/get_size_by_po`data
        // )
        .post("Laycutting/get_size_by_po", data)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            var totalOrder = 0;
            var totalPlanned = 0;
            var totalCutting = 0;
            var totalBalance = 0;
            for (var i = 0; i < result.length; i++) {
              totalOrder = totalOrder + result[i].orderQty;
              totalPlanned = totalPlanned + result[i].plannedQty;
              totalCutting = totalCutting + result[i].cuttingQty;
              totalBalance = totalBalance + result[i].balanceQty;
            }

            setTotalOrder(totalOrder);
            setTotalPlanned(totalPlanned);
            setTotalCutting(totalCutting);
            setTotalBalance(totalBalance);

            result.forEach((element) => {
              element.TotalcuttingQty = element.cuttingQty;
              element.TotalBalanceQty = element.balanceQty;
              element.ratio = null;
              element.serial = null;
            });

            console.log(result);
            setSizeOption(result);
          }
        });
    } else {
      toast.error(`Please Enter Required Fields`);
    }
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
    debugger;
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
      res.data?.res?.filter((element) => {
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

  const loadItemNumberAndColor = (gmtcolor) => {
    return instance
      .post(
        `Laycutting/Get_itemname_itemcolor/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          selectedStyle.value
        )}/${encodeURIComponent(selectedOperation.label)}/${encodeURIComponent(
          gmtcolor
        )}/${encodeURIComponent(selectedFloor.value)}/${encodeURIComponent(
          "0"
        )}`
      )

      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setItemAndColor(result);
          const distinctItemNames = [
            ...new Set(result.map((item) => item.itemname)),
          ];
          const item = distinctItemNames.map((itemname, index) => ({
            value: index + 1, // Incremental value starting from 1
            label: itemname,
          }));
          fabricItemValue(item);
        }
      });
  };

  function getDistinctItemColors(itemname) {
    const filteredData = itemAndColor.filter(
      (item) => item.itemname === itemname
    );

    const distinctItemColors = [
      ...new Set(filteredData.map((item) => item.itemcolor)),
    ];
    const itemcolor = distinctItemColors.map((itemcolor, index) => ({
      value: index + 1, // Incremental value starting from 1
      label: itemcolor,
    }));
    fabricColorValue(itemcolor);
  }

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Laycutting/getCuttingStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedBrand.value)}/${encodeURIComponent(
          val
        )}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  // const loadStyleOptions = (val) => {
  //   return instance
  //     .post(`Common/getStyleBuyerSeason/${selectedBuyer.value}/${val}`)
  //     .then((res) => setStyleOption(res.data.res));
  // };

  const checkMasterData = () => {
    var company = selectedCompany.value;
    var floor = selectedFloor.value;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = selectedOperation.label;
    var colorid = selectedColorList;
    var po = selectedPoList;
    var fabricColor = selectedfabricColorList;
    var fabricitem = selectedfabricItem.label;
    var markerStatusName = selectedMarkerStatus.label;
    var fabricType = selectedFabricType.label;

    if (
      !company ||
      !floor ||
      !buyerid ||
      !seasonid ||
      !styleid ||
      !operation ||
      !colorid ||
      !po ||
      !fabricitem ||
      !fabricColor ||
      !fabricType ||
      width <= 0 ||
      layQty <= 0
    ) {
      return false;
    } else {
      return true;
    }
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

      // if (data[0].Color && data[0].RollNo && data[0].QtyYds && data[0].LayQty && data[0].TotalLay && data[0].CutPcYds && data[0].ShadeNo) {
      //     return true;
      // } else {
      //     return false;
      // }
    } else {
      setdetailsData(false);
    }
  };
  const validRatioData = () => {
    if (sizeOption != null) {
      sizeOption.forEach((data) => {
        if (
          data.serial &&
          data.ratio &&
          data.label &&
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
    //debugger;
    checkDetailsData();
    validRatioData();
    var sizeRatio = [];
    var sizeRatio1 = [];

    var sizeSerial = [];
    var sizeSerial1 = [];

    const masterData = {};
    masterData.id = 0;
    masterData.cutno = cutno;
    masterData.companyid = selectedCompany.value;
    masterData.floorid = selectedFloor.value;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value;
    masterData.po = selectedPoList;
    masterData.color = selectedColorList;
    //masterData.color= selectedColor.label;
    masterData.layqty = parseInt(layQty);
    masterData.year = selectedYear.value;
    masterData.cutBy = cutBy;
    masterData.fabricTypeId = selectedFabricType.value || 0;
    masterData.length = length == "" ? null : length;
    masterData.width = width;
    masterData.cutdate = cutdate;
    masterData.tableNo = tableNo == "" ? null : tableNo;
    masterData.isFinal = isFinal;
    masterData.isSizeSet = isSizeSet;
    masterData.isCopy = isCopy;
    masterData.active = 1;
    masterData.isapproved = 0;
    masterData.cuttingNo = parseInt(cuttingNo);

    masterData.fabricItem = selectedfabricItem.label;
    masterData.fabricColor = selectedfabricColorList;
    masterData.operation = selectedOperation.label;
    masterData.markerStatusName = selectedMarkerStatus.label;
    masterData.patternNumber = patternNumber;
    masterData.brandid = selectedBrand.value;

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

    sizeOption.forEach((element) => {
      if (
        element.ratio <= 0 ||
        element.ratio === "0" ||
        element.ratio === null ||
        element.ratio === "" ||
        element.ratio === "undefined" ||
        element.ratio === undefined
      ) {
        sizeRatio1.push(element);
      } else {
        sizeRatio.push(element);
      }
    });

    sizeOption.forEach((element) => {
      debugger;
      if (
        element.serial <= 0 ||
        element.serial === "0" ||
        element.serial === null ||
        element.serial === "" ||
        element.serial === "undefined" ||
        element.serial === undefined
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
            if (res.data.res === "Duplicate found") {
              toast.error("Duplicate Found");
            } else {
              setMasterId(parseInt(res.data.res));
              toast.success(`Successfully Saved`);
            }

            if (res.data.res > 0) {
              if (sizeOption.length > 0) {
                sizeOption.forEach((data) => {
                  debugger;
                  if (data.label) {
                    instance
                      .post(
                        "Laycutting/Cut_Lay_Prod_Marker_Ratio",
                        JSON.stringify({
                          id: 0,
                          layprodmasterid: parseInt(res.data.res),
                          // markerno: markerNo,
                          // markerDate: markerDate,
                          // by:  markerBy,
                          // effeciency:  efficiency,
                          // note: markerNote,
                          size: data.label,
                          ratio: data.ratio,
                          serial: data.serial,
                          active: 1,
                          isapproved: 0,
                          userid: globalValue.userid,
                          adloginid: globalValue.adloginid,
                        })
                      )
                      .then((res) => {
                        resetForm();
                      });
                  }
                });
              } else {
                toast.error(`Marker Ratio data not found`);
              }
            }
          });
      } else {
        toast.error(`Marker Ratio data not found`);
      }
    } else {
      toast.error("Please Enter Required Fields");
    }
  };

  // const handleChangeBuyer = (value) => {
  //   setSelectedStyle({ label: "", value: "" });
  //   setStyleOption(null);
  //   var buyer = value;
  //   instance
  //     .post(`Common/buyerwiseseason/${buyer}`)
  //     .then((res) => setSeason(res.data.res));
  // };

  const handleChangeBrand = (brandId) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = selectedBuyer.value;
    instance
      .post(
        `Laycutting/GetCuttingBuyerWiseSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  // var ttl = 0;
  const onInputChange = (name, data, e) => {
    debugger;
    var ratiottl = 0;
    var cuttingttl = 0;
    var balancettl = 0;
    sizeOption.forEach((element) => {
      debugger;
      if (name === "ratio" && element.label == data.label) {
        element.ratio = parseInt(e.target.value ? e.target.value : 0);
        element.cuttingQty =
          element.TotalcuttingQty +
          parseInt(e.target.value ? e.target.value : 0) * parseInt(layQty);
        element.balanceQty = element.plannedQty - element.cuttingQty;
      } else if (name === "serial" && element.label == data.label) {
        element.serial = e.target.value ? e.target.value : "";
      } else {
        return null;
      }
    });

    sizeOption.forEach((element) => {
      ratiottl = ratiottl + (element.ratio ? element.ratio : 0);
      cuttingttl = cuttingttl + (element.cuttingQty ? element.cuttingQty : 0);
      balancettl = balancettl + (element.balanceQty ? element.balanceQty : 0);
    });
    setTotal(ratiottl);
    setTotalCutting(cuttingttl);
    setTotalBalance(balancettl);
    setSizeOption(sizeOption);
  };

  const resetForm = (e) => {
    // e.preventDefault();
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setMasterId(null);
    setPoOption(null);
    setSelectedPo([]);
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    //  setBuyerOption(null)
    setSelectedBuyer({ label: "", value: "" });
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });
    setSelecteCompany({ label: "", value: "" });
    setOperationValue(null);
    setSelectedOperation({ label: "", value: "" });
    setSelectedFabricType({ label: "", value: "" });
    //  setCompanyValue(null)
    //  setCutNo(null);
    //  setdate(null);
    settableNo("");
    //  setCutBy("");
    setWidth(0);
    setPatternNumber("");
    setLength("");
    setSizeOption(null);
    setMarkerNo(null);
    setMarkerDate(null);
    setmMrkerBy(null);
    setEfficiency(null);
    setMarkerNote(null);
    setRowNumber(0);
    setLayQty(0);
    setcuttingNo(0);
    setSizeOption(null);
    setColorOption(null);
    setSelectedColor([]);
    setData([]);
    setFabricItem(null);
    fabricItemValue(null);
    setSelectefabricItem([]);
    setSelectedMarkerStatus({ label: "", value: "" });
    // loadFabricItem();
    loadMarkerStatus();
    setFabricColor(null);
    setFabricColorCode(null);
    setSelectefabricColor([]);
    fabricItemValue([]);
    // loadFabricColor();
    setIsFinal(0);
    setIsSizeSet(0);
    setIsCopy(0);
    setSelectedfabricColorList(null);
  };

  // ------ Modal Fabric Item -------
  const [fabricItem, setFabricItem] = useState(null);
  const [lineResponsiblePersoNShow, setlineResponsiblePersoNShow] =
    useState(false);

  const [handleOptionChange, SethandleOptionChange] = useState("OP");

  const handleClose = () => setShow(false);

  const handleCloseOperator = () => {
    setShowOperator(false);
  };
  //const [ModalData, setModalData] = useState([]);

  const [showOperator, setShowOperator] = useState(false);

  const [show, setShow] = useState(false);

  const postFabricItem = () => {
    const masterData = {};
    masterData.id = 0;
    masterData.fabricItem = fabricItem;
    const master = { ...masterData, ...globalValue };
    console.log(master);
    instance
      .post("Laycutting/Fabric_Item_Insert", JSON.stringify(master))
      .then((response) => {
        var resl = response.data.res;

        if (resl) {
          if (parseInt(resl)) {
            setFabricItem(null);
            fabricItemValue(null);
            // loadFabricItem();
            var data_array = resl.split(",");
            selectedfabricItem.label = data_array[1];
            selectedfabricItem.value = parseInt(data_array[0]);
            resetFabricItemForm();

            toast.success(`Successfully Saved!!!`);
            setTimeout(function () {
              setlineResponsiblePersoNShow(false);
            }, 1000);
          } else {
            toast.error(resl);
          }
        } else {
          toast.error("Error Found!!!");
        }
      })
      .catch((error) => console.log(error));
  };

  const [fabricItemOption, fabricItemValue] = useState(null);
  const [selectedfabricItem, setSelectefabricItem] = useState({
    label: "",
    value: "",
  });

  // const loadFabricItem = () => {
  //   return instance
  //     .post("Common/GetDropDownLayCutFabricItem")
  //     .then((res) => fabricItemValue(res.data.res));
  // };

  const resetFabricItemForm = () => {
    $("#fabricItem").val("");
  };

  // ------ Modal Fabric Color -------

  const postFabricColor = () => {
    debugger;
    const masterData = {};
    masterData.id = 0;
    masterData.fabricColor = fabricColor;
    masterData.fabricColorCode = fabricColorCode;

    const master = { ...masterData, ...globalValue };
    console.log(master);

    if (!masterData.fabricColor) {
      toast.error("Please Enter Fabric Color");
    } else {
      instance
        .post("Laycutting/Fabric_Color_Insert", JSON.stringify(master))
        .then((response) => {
          var resl = response.data.res;
          if (resl) {
            if (parseInt(resl)) {
              //  loadFabricColor();

              var fabricColorWithCode;

              if (!masterData.fabricColorCode) {
                fabricColorWithCode = masterData.fabricColor;
              } else {
                fabricColorWithCode =
                  masterData.fabricColor + "-" + masterData.fabricColorCode;
              }

              var resp = {
                active: null,
                address: null,
                adloginid: null,
                companycode: null,
                companyname: null,
                id: null,
                issnowtexcompany: null,
                label: fabricColorWithCode,
                shortname: null,
                tabletypeid: null,
                userid: 0,
                value: parseInt(resl),
              };
              selectedfabricColor.push(resp);

              setSelectefabricColor(selectedfabricColor);

              var fabricColor = selectedfabricColor.map(function (item) {
                return item["label"];
              });
              var fabricColorGrp = fabricColor.toString();
              setSelectedfabricColorList(fabricColorGrp);

              setFabricColor(null);
              setFabricColorCode(null);

              resetFabricColorForm();
              toast.success(`Successfully Saved!!!`);

              setTimeout(function () {
                setlineResponsiblePersoNShowColor(false);
              }, 1000);
            } else {
              toast.error(resl);
            }
          } else {
            toast.error("Error Found!!!");
          }
        })
        .catch((error) => console.log(error));
    }
  };

  const resetFabricColorForm = () => {
    setFabricColor(null);
    setFabricColorCode(null);
    $("#fabricColor").val("");
    $("#fabricColorCode").val("");
  };

  // const loadFabricColor = () => {
  //   return instance
  //     .post("Common/GetDropDownLayCutFabricColor")
  //     .then((res) => fabricColorValue(res.data.res));
  // };

  // marker status functions
  const postMarkerStatus = () => {
    const masterData = {};
    masterData.id = 0;
    masterData.markerStatus = markerStatus;
    const master = { ...masterData, ...globalValue };
    console.log(master);
    instance
      .post("Laycutting/Marker_Status_Insert", JSON.stringify(master))
      .then((response) => {
        console.log(response);
        var resl = response.data.res;
        debugger;
        if (resl) {
          if (parseInt(resl)) {
            setMarkerStatus(null);
            loadMarkerStatus();
            var data_array = resl.split(",");
            selectedMarkerStatus.label = data_array[1];
            selectedMarkerStatus.value = parseInt(data_array[0]);
            resetMarkerStatusForm();

            toast.success(`Successfully Saved!!!`);
            setTimeout(function () {
              setMarkerStatusShow(false);
            }, 1000);
          } else {
            toast.error(resl);
          }
        } else {
          toast.error("Error Found!!!");
        }
      })
      .catch((error) => console.log(error));
  };

  const loadMarkerStatus = () => {
    // debugger
    return instance
      .post("Common/GetDropDownLayCutMarkerStatus")
      .then((res) => markerStatusValue(res.data.res));
  };

  const resetMarkerStatusForm = () => {
    setMarkerStatus(null);
    $("#markerStatus").val("");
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
                    <label className="control-label required">
                      {" "}
                      Company :{" "}
                    </label>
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

                              loadFloor(val.label),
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
                    <label className="control-label required"> Floor: </label>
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
                            // handleChangeBuyer(e.value);
                            setSizeOption(null);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            loadBrand(e.value);
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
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

                            handleChangeBrand(e.value);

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
                              setSelectedPo([]);
                              setPoOption(null);
                              setSizeOption(null);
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
                              setSelectedPo([]),
                              setPoOption(null),
                              setColorOption([]),
                              setSelectedColor([]),
                              setSelectedOperation([]),
                              setOperationValue(null),
                              setSizeOption(null)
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
                    <label className="control-label required">Color:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="color"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isMulti
                          isClearable
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                            clearIndicator: ClearIndicatorStyles,
                          }}
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={colorOption ? colorOption : []}
                          value={selectedColor}
                          components={animatedComponents}
                          // styles={{}}
                          onChange={(e) => {
                            if (e) {
                              setpoOption([]);
                              setSizeOption(null);
                              setSelectedPo([]);
                              setSelectedColor(e);
                              var color = e.map(function (item) {
                                return item["label"];
                              });
                              var abc = color.join("--");
                              var colorGrp = color.toString();
                              setSelectedColorList(abc);

                              loadPoOptions(abc);
                              loadItemNumberAndColor(abc);
                            } else {
                              setSelectedPoList((f) => []);
                              setPoOption((f) => []);
                              setSelectedColor([]);
                              setSelectedPo((f) => []);
                            }
                          }}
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
                    <label className="col-md-4  control-label required">
                      PO No:
                    </label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="size"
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
                            options={poOption ? poOption : []}
                            value={selectedPo}
                            components={animatedComponents}
                            // styles={{ clearIndicator: ClearIndicatorStyles }}
                            onChange={(e) => {
                              if (e) {
                                // setSelectedStyleList(null)
                                setSelectedPo(e);
                                var po = e.map(function (item) {
                                  return item["label"];
                                });
                                var poGrp = po.toString();
                                setSelectedPoList(poGrp);
                                //  handleChangeStyle(styleGrp);
                                // getSizeList(poGrp);
                              } else {
                                setSelectedPo([]);
                                setSizeOption(null);
                              }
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
                    <label className="col-md-4 control-label required">
                      Width (Inch):
                    </label>
                    <div className="col-md-8">
                      <input
                        autocomplete="off"
                        type="number"
                        style={inputStyle}
                        min="0"
                        // step="1"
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
                        autocomplete="off"
                        type="number"
                        style={inputStyle}
                        name="layQty"
                        min="0"
                        step="1"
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

              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      By:
                    </label>
                    <div className="col-md-8">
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
              </div> */}
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Pattern Number:
                    </label>
                    <div className="col-md-8">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="patternNumber"
                        id="patternNumber"
                        min="0"
                        step="1"
                        value={patternNumber}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setPatternNumber(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Fabric Item:
                    </label>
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
                              }),
                              getDistinctItemColors(val.label),
                              setSelectefabricColor([]),
                              setSelectedfabricColorList(null),
                              setSelectedfabricColorNameList(null),
                              getSizeList(val.label)
                            )
                          }
                          value={{
                            label: selectedfabricItem.label,
                            value: selectedfabricItem.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>

                  {/*   <div className="col-lg-1 text-center">
                    <button
                      style={{ borderRadius: "6px" }}
                      className="btn btn-info"
                      onClick={(e) => {
                        setlineResponsiblePersoNShow(true);
                      }}

                    >
                      {" "}
                      <i className="fa fa-plus"></i>
                    </button>
                  </div>*/}
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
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
                            onChange={(e) => {
                              if (e) {
                                setSelectefabricColor(e);
                                var fabricColor = e.map(function (item) {
                                  return item["label"];
                                });
                                var fabricColorGrp = fabricColor.toString();
                                setSelectedfabricColorList(fabricColorGrp);
                              } else {
                                setSelectefabricColor([]);
                                setSelectedfabricColorList(null);
                                setSelectedfabricColorNameList(null);
                              }
                            }}
                          />
                        )}
                      />
                    </div>
                    {/*
                    <div className="col-lg-1 text-center">
                      <button
                        style={{ borderRadius: "6px" }}
                        className="btn btn-info"
                        onClick={(e) => {
                          setlineResponsiblePersoNShowColor(true);
                        }}
                      >
                        {" "}
                        <i className="fa fa-plus"></i>
                      </button>
                    </div>
                   */}
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label ">
                      Marker Status:
                    </label>
                    <div className="col-md-5">
                      <Controller
                        control={control}
                        name="fabricColorCode"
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
                            options={
                              markerStatusOption ? markerStatusOption : []
                            }
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                //loadFloor(val.value),
                                setSelectedMarkerStatus({
                                  label: val.label,
                                  value: val.value,
                                })
                                // getSizeList(val.label)
                              )
                            }
                            value={{
                              label: selectedMarkerStatus.label,
                              value: selectedMarkerStatus.value,
                            }}
                          />
                        )}
                      />
                    </div>

                    <div className="col-lg-1 text-center">
                      <button
                        style={{ borderRadius: "6px" }}
                        className="btn btn-info"
                        onClick={(e) => {
                          setMarkerStatusShow(true);
                        }}
                      >
                        {" "}
                        <i className="fa fa-plus"></i>
                      </button>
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
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Fabric Type:
                    </label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="fabricColorCode"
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
                            options={fabricTypeOption || []}
                            onChange={(e) => {
                              onChange(e.value, e.label);
                              setSelectedFabricType({
                                label: e.label,
                                value: e.value,
                              });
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
              <div className="form-group col-md-3 row p-0 pl-3 mt-2">
                <div className="col-md-4 pr-0 mr-0">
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
                <div className="col-md-4 pr-0 mr-0">
                  <div className="row form-group">
                    <label className="col-md-8  control-label p-0">
                      Size Set:
                    </label>
                    <div className="col-lg-4">
                      <input
                        style={{ height: "20px", width: "20px" }}
                        type="checkbox"
                        id="isSizeSet"
                        checked={isSizeSet === 1 ? "checked" : ""}
                        onChange={() => setIsSizeSet(isSizeSet === 1 ? 0 : 1)}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-4 pr-0 mr-0">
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

              <div className="form-group col-md-3 ml-5">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label ">By:</label>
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
              </div>

              <div className="form-group col-md-3 ">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={postAllData}
                    disabled={!sizeOption}
                    style={{ borderRadius: "4px" }}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-repeat "> </i> Reset
                  </button>
                  <button
                    style={{ borderRadius: "4px" }}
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
          style={{ backgroundColor: "#B6E2B6", paddingTop: "10px" }}
        >
          <div style={{ width: "100%", height: "100%", overflow: "auto" }}>
            <table className="table table-bordered table-hover">
              <thead>
                <tr style={{ textAlign: "center", backgroundColor: "#58BBA2" }}>
                  {/* <span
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
                  </span> */}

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
                <tr
                  style={{
                    verticalAlign: "middle",
                    textAlign: "center",
                    backgroundColor: "#92CEC2",
                    alignItems: "center",
                  }}
                >
                  {/* <span
                    style={{
                      fontWeight: "600",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    SL:
                  </span> */}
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
                              // defaultValue={element.label}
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
                  {/* <span
                    style={{
                      fontWeight: "600",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    Ratio:
                  </span> */}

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
                              // defaultValue={element.label}
                              onChange={(e) =>
                                onInputChange("ratio", element, e)
                              }
                            />
                          </td>
                        </>
                      </>
                    ))}
                  {/* <span
                    style={{
                      fontWeight: "600",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    {total}
                  </span> */}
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
                  {/* <span
                    style={{
                      fontWeight: "600",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    Ordered:
                  </span> */}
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
                  {/* <span
                    style={{
                      fontWeight: "600",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    Planned:
                  </span> */}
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
                  {/* <span
                    style={{
                      fontWeight: "600",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    Cutting:
                  </span> */}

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
                  {/* <span
                    style={{
                      fontWeight: "600",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    Balance:
                  </span> */}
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

      {/* -------   LINE RESPONSIBLE FABRIC ITEM   ------------   */}

      <React.Fragment>
        <Modal
          show={lineResponsiblePersoNShow}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setlineResponsiblePersoNShow(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Fabric Item Create</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {/* <div className="modal-dialog modal-dialog-scrollable"> */}

            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Fabric Item:
                      </label>
                      <div className="col-md-8 ">
                        <input
                          type="text"
                          style={inputStyle}
                          id="fabricItem"
                          name="fabricItem"
                          placeholder="Enter Fabric Item"
                          value={fabricItem}
                          //ref={register}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setFabricItem(e.target.value);
                          }}
                        />
                        {errors.fabricItem && (
                          <span style={{ color: "hotpink" }}>
                            {errors.fabricItem.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={postFabricItem}>
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setlineResponsiblePersoNShow(false)}
            >
              Close
            </Button>

            <Button variant="danger" onClick={resetFabricItemForm}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      {/* -------   LINE RESPONSIBLE  FABRIC COLOR   ------------   */}

      <React.Fragment>
        <Modal
          show={lineResponsiblePersoNShowColor}
          onHide={handleCloseColor}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setlineResponsiblePersoNShowColor(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Fabric Color Create</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {/* <div className="modal-dialog modal-dialog-scrollable"> */}

            <div className="col-md-12">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Fabric Color Code:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      id="fabricColorCode"
                      name="fabricColorCode"
                      placeholder="Enter Fabric Color Code"
                      value={fabricColorCode}
                      //ref={register}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setFabricColorCode(e.target.value);
                      }}
                    />
                    {/* {errors.fabricColor && <span style={{ color: "hotpink" }}>{errors.fabricColor.message}</span>} */}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Fabric Color:
                      </label>
                      <div className="col-md-8 ">
                        <input
                          type="text"
                          id="fabricColor"
                          style={inputStyle}
                          name="fabricColor"
                          placeholder="Enter Fabric Color"
                          value={fabricColor}
                          //ref={register}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setFabricColor(e.target.value);
                          }}
                        />
                        {errors.fabricColor && (
                          <span style={{ color: "hotpink" }}>
                            {errors.fabricColor.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={postFabricColor}>
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setlineResponsiblePersoNShowColor(false)}
            >
              Close
            </Button>

            <Button variant="danger" onClick={resetFabricColorForm}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      <React.Fragment>
        <Modal
          show={markerStatusShow}
          onHide={handleCloseMarkerStatus}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setMarkerStatusShow(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Marker Status</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {/* <div className="modal-dialog modal-dialog-scrollable"> */}

            <div className="col-md-12">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Marker Status:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      id="markerStatus"
                      name="markerStatus"
                      placeholder="Enter Marker Status"
                      value={markerStatus}
                      //ref={register}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setMarkerStatus(e.target.value);
                      }}
                    />
                    {errors.markerStatus && (
                      <span style={{ color: "hotpink" }}>
                        {errors.markerStatus.message}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={postMarkerStatus}>
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setMarkerStatusShow(false)}
            >
              Close
            </Button>

            <Button variant="danger" onClick={resetMarkerStatusForm}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default MarkerRatioRequisitionCreate;
