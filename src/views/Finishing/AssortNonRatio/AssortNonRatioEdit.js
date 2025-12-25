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
import TextareaAutosize from "@material-ui/core/TextareaAutosize";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";
import ReportBaseURL from "src/axios/ReportUrl";
import { round } from "lodash";
import jwt_decode from "jwt-decode";
import $ from "jquery";

function AssortNonRatioEdit() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "35px",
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

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  var userId = decoded.userid;
  const { Id } = useParams();
  const [masterId, setMasterId] = useState(null);
  const [isShow, setTIsShow] = useState(false);

  const backToList = () => {
    history.goBack();
    reset();
  };

  const [pcbQuantityOption, setPcbQuantityOption] = useState([]);
  const [selectedPcbQuantity, setSelectedPcbQuantity] = useState({
    label: "",
    value: "",
  });
  const [checkSelectedPcbQuantity, setCheckSelectedPcbQuantity] = useState({
    label: "",
    value: "",
  });
  const [orderQty, setOrderQty] = useState(0);
  const [selectedCartonMeasurement, setSelectedCartonMeasurement] = useState({
    label: "",
    value: "",
  });
  const [cartonMeasurementOption, setCartonMeasurementOption] = useState([]);
  const [checkPcsQuantity, setCheckPcsQuantity] = useState(0);
  const [PreviousPackQty, setPreviousPackQty] = useState(0);
  const [TotalPolyQty, setTotalPolyQty] = useState(0);
  const [sampleSendQty, setSampleSendQty] = useState(0);
  const [isDisabled, setIsDisabled] = useState("disabled");
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [remarks, setRemarks] = useState("");
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [sizeValue, setSizeValue] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [selectedAssortCompany, setSelectedAssortCompany] = useState({
    label: "",
    value: "",
  });
  const [assortFloorOption, setAssortFloorOption] = useState([]);
  const [selectedAssortFloor, setSelectedAssortFloor] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [protoNoOption, setProtoNoOption] = useState(null);
  const [selectedProtoNo, setSelectedProtoNo] = useState({
    label: "",
    value: "",
  });
  const [buyDateOption, setBuyDateOption] = useState(null);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: "",
  });
  const [shipDateOption, setShipDateOption] = useState(null);
  const [selectedShipDate, setSelectedShipDate] = useState({
    label: "",
    value: "",
  });
  const [destinationPlaceOption, setDestinationPlaceOption] = useState(null);
  const [destinationPlace, setDestinationPlace] = useState({
    label: "",
    value: "",
  });
  const [deliveryPlaceOption, setDeliveryPlaceOption] = useState(null);
  const [deliveryPlace, setDeliveryPlace] = useState({ label: "", value: "" });
  const [setCodeOption, setSetCodeOption] = useState(null);
  const [selectedSetCode, setSelectedSetCode] = useState({
    label: "",
    value: "",
  });
  const [itemNumberOption, setItemNumberOption] = useState(null);
  const [selectedItemNumber, setSelectedItemNumber] = useState({
    label: "",
    value: "",
  });
  const [data, setData] = useState([]);
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [ctnQty, setCtnQty] = useState(1);
  const [cbm, setCbm] = useState(0.0);
  const [pcsQty, setPcsQty] = useState(null);
  const [lineId, setLineId] = useState();
  const [currentDate, setCurrentDate] = useState(null);
  const [packingDate, setPackingDate] = useState(null);
  const [PerCartonWeight, setPerCartonWeight] = useState();
  const [totalTakePcsQty, setTotalTakePcsQty] = useState(0);
  const [availableTakePcsQty, setAvailableTakePcsQty] = useState(0);

  const [show, setShow] = useState(false);
  const [weightSeasonOption, setWeightSeasonOption] = useState([]);
  const [selectedWeightSeason, setSelectedWeightSeason] = useState({
    label: "",
    value: "",
  });
  const [weightStyleOption, setWeightStyleOption] = useState([]);
  const [selectedWeightStyle, setSelectedWeightStyle] = useState({
    label: "",
    value: "",
  });
  const [selectedWeightCartonMeasurement, setSelectedWeightCartonMeasurement] =
    useState({
      label: "",
      value: "",
    });
  const [weightCartonMeasurementOption, setWeightCartonMeasurementOption] =
    useState([]);
  const [PerGmtNetWeight, setPerGmtNetWeight] = useState("");
  const [PerBoxWeight, setPerBoxWeight] = useState("");
  const [TmpPerBoxWeight, setTempPerBoxWeight] = useState("");
  const [TotalPerGmtNetWeight, setTotalPerGmtNetWeight] = useState(0);

  useEffect(() => {
    GetMasterByID();
    loadCompany();
    // getDate();
    loadPcbQuantity();
    loadMeasurement();
    // loadBuyer();
  }, []);

  const handleClose = () => {
    setShow(false);
  };

  const addMeasurement = () => {
    setSelectedCartonMeasurement({
      label: selectedWeightCartonMeasurement.label,
      value: selectedWeightCartonMeasurement.value,
    });
    setPerBoxWeight(TmpPerBoxWeight);
    if (TmpPerBoxWeight) {
      setPerCartonWeight(
        (
          parseFloat(TmpPerBoxWeight ? TmpPerBoxWeight : 0) +
          parseFloat(TotalPerGmtNetWeight ? TotalPerGmtNetWeight : 0)
        ).toFixed(3)
      );
    } else {
      setPerCartonWeight(0);
    }

    setShow(false);
    setIsSubmitDisabled(false);
  };

  const handleShow = () => {
    GetWeightSeason();
    setShow(true);
  };

  const GetWeightSeason = () => {
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(selectedBuyer.value)}`)
      .then((res) => {
        setWeightSeasonOption(res.data.res);
      });
  };

  const GetWeightStyle = (seasonId) => {
    var buyerId = selectedBuyer.value;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        setWeightStyleOption(res.data.res);
      });
  };

  const GetBoxWeight = (MsuId) => {
    debugger;
    var buyerId = selectedBuyer.value;
    var seasonId = selectedWeightSeason.value;
    var styleId = selectedWeightStyle.value;

    instance
      .post(
        `PolyPackCommon/get_carton_box_weight/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(MsuId)}`
      )
      .then((res) => {
        if (res.data.res.length > 0) {
          setTempPerBoxWeight(
            res.data.res[0].value ? res.data.res[0].value : 0
          );
        } else {
          setTempPerBoxWeight(0);
          setPerBoxWeight(0);
          setPerCartonWeight("");
        }
      });
  };

  const GetMasterByID = async () => {
    debugger;
    instance
      .post(
        `AssortNonRatio/get_assort_non_ratio_master_by_id/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result !== null) {
          //Master Data Bind
          setMasterId(result[0].Id);
          setPackingDate(result[0].PackingDate);
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
          setSelectedAssortCompany({
            label: result[0].CompanyName,
            value: result[0].CompanyId,
          });
          setSelectedAssortFloor({
            label: result[0].FloorName,
            value: result[0].FloorName,
          });
          setSelectedPcbQuantity({
            label: result[0].PCBQty,
            value: result[0].PcbId,
          });
          setCheckSelectedPcbQuantity({
            label: result[0].PCBQty,
            value: result[0].PcbId,
          });

          setCtnQty(result[0].CartonQty);
          setSelectedCartonMeasurement({
            label: result[0].CbmName,
            value: result[0].CbmId,
          });
          setCbm(result[0].CBM);
          setPerCartonWeight(parseFloat(result[0].PerCartonWeight).toFixed(3));
          setPerBoxWeight(parseFloat(result[0].MsuWeight).toFixed(3));
          setRemarks(result[0].Comments);
          //End Master Data Bind

          let vTotal = 0;

          result[0].detailsData.map((e) => {
            vTotal = parseFloat(vTotal) + parseFloat(e.percntgmtnetweight);
          });

          setTotalPerGmtNetWeight(parseFloat(vTotal).toFixed(3));

          setData(result[0].detailsData);
          setTIsShow(true);
        }
      });
  };

  const loadCompany = () => {
    instance
      .post(
        `PolyPackCommon/get_poly_company_by_userId/${encodeURIComponent(
          userId
        )}`
      )
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (companyid) => {
    instance
      .post(
        `PolyPackCommon/get_poly_floor_by_companyid/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => {
        setFloorOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const loadBuyer = () => {
    return instance
      .post(`Common/GetDropDownBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadAssortFloor = (companyid) => {
    instance
      .post(
        `PolyPackCommon/get_poly_floor_by_companyid/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => {
        setAssortFloorOption(res.data.res);
      });
  };

  const loadMeasurement = () => {
    setWeightCartonMeasurementOption([]);
    setSelectedWeightCartonMeasurement({ label: "", value: "" });

    return instance
      .post(`PolyPackCommon/get_fin_packing_measurement`)
      .then((res) => setWeightCartonMeasurementOption(res.data.res));
  };

  // const loadMeasurement = () => {
  //   setCartonMeasurementOption([]);
  //   setSelectedCartonMeasurement({ label: "", value: "" });

  //   return instance
  //     .post(`PolyPackCommon/get_fin_packing_measurement`)
  //     .then((res) => setCartonMeasurementOption(res.data.res));
  // };

  const loadPcbQuantity = () => {
    setPcbQuantityOption([]);
    setSelectedPcbQuantity({ label: "", value: "" });

    return instance
      .post(`PolyPackCommon/get_fin_packing_pcb_quantity`)
      .then((res) => setPcbQuantityOption(res.data.res));
  };

  const changeMeasurement = (value) => {
    var vMeasurement = [];
    var vCartonQuantity = ctnQty ? ctnQty : 0;
    var vTotalMeasurement;
    var vCbm;
    vMeasurement = value.split(`*`);

    if (vMeasurement.length > 0) {
      for (var i = 0; i < vMeasurement.length; i++) {
        if (i == 0) {
          vTotalMeasurement = parseInt(vMeasurement[i]) / 100;
        } else {
          vTotalMeasurement =
            parseFloat(vTotalMeasurement) * (parseInt(vMeasurement[i]) / 100);
        }
      }
    } else {
      vTotalMeasurement = 0;
    }

    vCbm =
      parseFloat(vTotalMeasurement ? vTotalMeasurement : 0) *
      parseInt(vCartonQuantity);
    setCbm(vCbm ? vCbm.toFixed(3) : "0");
  };

  const getDate = () => {
    let d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setPackingDate(today);
    setCurrentDate(today);
  };

  const handleChangePolyFloor = (floorName) => {
    var value = selectedBuyer.value;
    var companyId = selectedCompany.value;
    // var floorName = selectedFloor.label;

    instance
      .post(
        `PolyPackCommon/get_poly_season/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}/${encodeURIComponent(value)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (value) => {
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;
    var buyerId = selectedBuyer.value;

    instance
      .post(
        `PolyPackCommon/get_poly_style/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var operation = 0;

    instance
      .post(
        `PolyPackCommon/get_poly_po/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          value
        )}/${encodeURIComponent(operation)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const getShipDate = (pono) => {
    //Get get_poly_ship_date option

    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;
    var operation = 0;
    var po = pono;
    var color = "0";

    instance
      .post(
        `Assort/get_poly_ship_date/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(
          po
        )}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setShipDateOption(res.data.res);
      });

    instance
      .post(
        `Assort/get_poly_basic_info_by_po/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(po)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result?.length === 1) {
          setSelectedShipDate({
            label: result[0].ShipDate,
            value: result[0].ShipDate,
          });
          setSelectedBuyDate({
            label: result[0].BuyDate,
            value: result[0].BuyDate,
          });
          setSelectedProtoNo({
            label: result[0].ProtoNo,
            value: result[0].ProtoNo,
          });
          setSelectedSetCode({
            label: result[0].SetCode,
            value: result[0].SetCode,
          });
          setDestinationPlace({
            label: result[0].DestinationPlace,
            value: result[0].DestinationPlace,
          });
          setDeliveryPlace({
            label: result[0].DeliveryPlace,
            value: result[0].DeliveryPlace,
          });
        }
      });
  };

  const handleChangeShipDate = (shipdate) => {
    const dataByShipdate = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,
      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label ? selectedColor.label : "",
      size: "",
      shipDate: shipdate ? shipdate : "0",
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: "0",
    };

    const getDataByShipdate = { ...dataByShipdate, ...globalValue };
    debugger;
    //Get buy date option
    instance
      .post(`Assort/get_poly_buy_date`, JSON.stringify(getDataByShipdate))
      .then((res) => {
        setBuyDateOption(res.data.res);
        debugger;
      });

    // get Proto No
    instance
      .post(`Assort/get_poly_proto_no`, JSON.stringify(getDataByShipdate))
      .then((res) => {
        setProtoNoOption(res.data.res);
      });

    // get setCode
    instance
      .post(`Assort/get_poly_set_code`, JSON.stringify(getDataByShipdate))
      .then((res) => setSetCodeOption(res.data.res));

    //Get destination option
    instance
      .post(
        `Assort/get_poly_destination_place`,
        JSON.stringify(getDataByShipdate)
      )
      .then((res) => {
        setDestinationPlaceOption(res.data.res);
      });

    //Get destination option
    instance
      .post(`Assort/get_poly_delivery_place`, JSON.stringify(getDataByShipdate))
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });
  };

  const handleChangeBuyDate = (buydate) => {
    const dataByBuydate = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,
      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label ? selectedColor.label : "",
      size: "",
      shipDate: selectedShipDate.label ? selectedShipDate.label : "0",
      pcdDate: "0",
      buyDate: buydate ? buydate : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: "0",
    };

    const getDataByBuydate = { ...dataByBuydate, ...globalValue };

    // get Proto No
    instance
      .post(`Assort/get_poly_proto_no`, JSON.stringify(getDataByBuydate))
      .then((res) => {
        setProtoNoOption(res.data.res);
      });

    // get setCode
    instance
      .post(`Assort/get_poly_set_code`, JSON.stringify(getDataByBuydate))
      .then((res) => setSetCodeOption(res.data.res));

    //Get destination option
    instance
      .post(
        `Assort/get_poly_destination_place`,
        JSON.stringify(getDataByBuydate)
      )
      .then((res) => {
        setDestinationPlaceOption(res.data.res);
      });

    //Get destination option
    instance
      .post(`Assort/get_poly_delivery_place`, JSON.stringify(getDataByBuydate))
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });
  };

  const handleChangeProtoNo = (protono) => {
    const dataByProtoNo = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,
      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label ? selectedColor.label : "",
      size: "",
      shipDate: selectedShipDate.label ? selectedShipDate.label : "0",
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: protono ? protono : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: "0",
    };

    const getDataByProtoNo = { ...dataByProtoNo, ...globalValue };
    // get setCode
    instance

      .post(`Assort/get_poly_set_code`, JSON.stringify(getDataByProtoNo))
      .then((res) => setSetCodeOption(res.data.res));
    debugger;
    //Get destination option
    instance

      .post(
        `Assort/get_poly_destination_place`,
        JSON.stringify(getDataByProtoNo)
      )
      .then((res) => {
        setDestinationPlaceOption(res.data.res);
      });

    //Get destination option
    instance

      .post(`Assort/get_poly_delivery_place`, JSON.stringify(getDataByProtoNo))
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });
  };

  const handleChangeSetCode = (setcode) => {
    const dataBySetcode = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,
      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label ? selectedColor.label : "",
      size: "",
      shipDate: selectedShipDate.label ? selectedShipDate.label : "0",
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: setcode ? setcode : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: "0",
    };

    const getDataBySetcode = { ...dataBySetcode, ...globalValue };

    //Get destination option
    instance
      .post(
        `Assort/get_poly_destination_place`,
        JSON.stringify(getDataBySetcode)
      )
      .then((res) => {
        setDestinationPlaceOption(res.data.res);
      });

    //Get Delivery option
    instance
      .post(`Assort/get_poly_delivery_place`, JSON.stringify(getDataBySetcode))
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });
  };

  const handleChangeDestinationPlace = (destinationplace) => {
    const dataByDestination = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,
      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label ? selectedColor.label : "",
      size: "",
      shipDate: selectedShipDate.label ? selectedShipDate.label : "0",
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationplace ? destinationplace : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: "0",
    };

    const getDataByDestination = { ...dataByDestination, ...globalValue };
    //Get Delivery option
    instance
      .post(
        `Assort/get_poly_delivery_place`,
        JSON.stringify(getDataByDestination)
      )
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });
  };

  const handleChangeDeliveryPlace = (deliveryplace) => {
    const dataByDelivery = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,
      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label ? selectedColor.label : "",
      size: "",
      shipDate: selectedShipDate.label ? selectedShipDate.label : "0",
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryplace ? deliveryplace : "0",
      itemNumber: "0",
    };

    const getDataByDelivery = { ...dataByDelivery, ...globalValue };

    //Get Item option
    instance
      .post(`Assort/get_poly_item_number`, JSON.stringify(getDataByDelivery))
      .then((res) => {
        setItemNumberOption(res.data.res);
      });
  };

  const loadColorData = () => {
    const sizeList = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,
      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: "0",

      size: "",
      shipDate: selectedShipDate.label ? selectedShipDate.label : "0",
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: "0",
    };

    const getData = { ...sizeList, ...globalValue };

    if (
      selectedShipDate.label &&
      (buyDateOption.length > 0 && selectedBuyDate.label == ""
        ? false
        : true) &&
      (protoNoOption.length > 0 && selectedProtoNo.label == ""
        ? false
        : true) &&
      (setCodeOption.length > 0 && selectedSetCode.label == ""
        ? false
        : true) &&
      (destinationPlaceOption.length > 0 && destinationPlace.label == ""
        ? false
        : true) &&
      (deliveryPlaceOption.length > 0 && deliveryPlace.label == ""
        ? false
        : true)
    ) {
      instance
        .post(`Assort/get_poly_color`, JSON.stringify(getData))
        .then((res) => {
          setColorOption(res.data.res);
        });
    } else {
      toast.error(
        `Please select Ship Date,Pcd Date,Buy Date,Proto No,Set Code,Destination Place,Delivery Place & Item Number`
      );
    }
  };

  const handleChangeColor = (value) => {
    const sizeList = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,
      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: value,

      size: "",
      shipDate: selectedShipDate.label ? selectedShipDate.label : "0",
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: "0",
    };

    const getData = { ...sizeList, ...globalValue };

    // get size
    instance
      .post(`Assort/get_poly_size`, JSON.stringify(getData))
      .then((res) => {
        //setTableShowHide(true);
        setSizeValue(res.data.res);
      });
  };

  const getPpcQuantity = (label, value) => {
    debugger;
    const ppcQtyData = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,
      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label,
      size: label,
      shipDate: selectedShipDate.label,
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: "0",
    };

    const getData = { ...ppcQtyData, ...globalValue };

    //Get Order Qty
    instance
      .post("Packing/get_order_quantity", JSON.stringify(getData))
      .then((res) => {
        debugger;
        var orderResult = JSON.parse(res.data.res);
        if (orderResult !== null) {
          setOrderQty(orderResult[0].orderQty);
        }
      });
    //Get Item option
    instance
      .post(`Assort/get_poly_item_number`, JSON.stringify(getData))
      .then((res) => {
        var result = res.data.res;
        debugger;
        setItemNumberOption(res.data.res);

        if (result.length == 1 || result.length == 0) {
          if (result.length == 1) {
            getData.itemNumber = result[0].label;
            setSelectedItemNumber({
              label: result[0].label,
              value: result[0].value,
            });
          }

          instance
            .post("Assort/get_ppc_quantity", JSON.stringify(getData))
            .then((res) => {
              var result = JSON.parse(res.data.res);

              if (result !== null) {
                setCheckPcsQuantity(result[0].ProductionQty);
                setPreviousPackQty(result[0].PreviousPackQty);
                setTotalPolyQty(result[0].PolyQty);
                setSampleSendQty(result[0].SampleQty);
                setPerGmtNetWeight(result[0].GmtNetWeight);

                if (result[0].ProductionQty == 0) {
                  setPcsQty(0);
                } else {
                  setPcsQty(result[0].ProductionQty);
                }
              }
            });
        }

        //Get poly line name
        instance
          .post(`Assort/get_poly_line`, JSON.stringify(getData))
          .then((res) => {
            var result = JSON.parse(res.data.res);

            if (result !== null) {
              setLineId(result[0].LineName);
            }
          });
      });
  };

  const handleRowAdd = () => {
    debugger;
    var newData = [];
    var tableRowData = {};
    var vTotalPerCtnWeight = 0;

    if (parseInt(pcsQty) > parseInt(availableTakePcsQty)) {
      toast.error("Take PCS Quantity cannot be more than available quantity");
    } else {
      if (
        selectedCompany.value &&
        selectedFloor.value &&
        selectedSeason.value &&
        selectedStyle.value &&
        selectedPo.label &&
        selectedShipDate.label &&
        selectedColor.label &&
        selectedSize.label &&
        pcsQty > 0
      ) {
        let vCheckExist = 0;
        let vDataMismatchCheckStatus = 1;
        data.map((e) => {
          if (
            e.PolyCompanyId == selectedCompany.value &&
            e.PolyFloor == selectedFloor.label &&
            e.SeasonId == selectedSeason.value &&
            e.StyleId == selectedStyle.value &&
            e.Po == selectedPo.label &&
            e.Color == selectedColor.label &&
            e.Size == selectedSize.label
          ) {
            vCheckExist = 1;
          }

          //data mismatch
          if (
            e.ShipDate
              ? e.ShipDate
              : null == selectedShipDate.label
              ? selectedShipDate.label
              : null &&
                // e.BuyDate? e.BuyDate: null == selectedBuyDate.label? selectedBuyDate.label: null &&
                // e.ShipDate == selectedShipDate.label &&
                // e.BuyDate == selectedBuyDate.label &&
                e.ProtoNo == selectedProtoNo.label &&
                e.SetCode == selectedSetCode.label &&
                e.DestinationPlace == destinationPlace.label &&
                e.DeliveryPlace == deliveryPlace.label
          ) {
            vDataMismatchCheckStatus = 1;
            vTotalPerCtnWeight =
              parseFloat(vTotalPerCtnWeight) +
              parseFloat(e.percntgmtnetweight ? e.percntgmtnetweight : 0);
          } else {
            vDataMismatchCheckStatus = 0;
          }
        });

        if (vCheckExist == 0) {
          if (parseInt(vDataMismatchCheckStatus) == 1) {
            tableRowData.PolyCompanyId = selectedCompany.value;
            tableRowData.PolyCompany = selectedCompany.label;
            tableRowData.PolyFloor = selectedFloor.label;
            tableRowData.SeasonId = selectedSeason.value;
            tableRowData.Season = selectedSeason.label;
            tableRowData.StyleId = selectedStyle.value;
            tableRowData.Style = selectedStyle.label;
            tableRowData.Po = selectedPo.label;
            tableRowData.Color = selectedColor.label;
            tableRowData.Size = selectedSize.label;
            tableRowData.ShipDate = selectedShipDate.label
              ? selectedShipDate.label
              : null;
            tableRowData.BuyDate = selectedBuyDate.label
              ? selectedBuyDate.label
              : null;
            tableRowData.ProtoNo = selectedProtoNo.label;
            tableRowData.SetCode = selectedSetCode.label;
            tableRowData.DestinationPlace = destinationPlace.label;
            tableRowData.DeliveryPlace = deliveryPlace.label;
            tableRowData.LineName = lineId;
            tableRowData.ItemNumber = selectedItemNumber.label;
            tableRowData.PcsQty = pcsQty;
            tableRowData.gmtnetweight = PerGmtNetWeight
              ? parseFloat(PerGmtNetWeight)
              : "0";
            tableRowData.percntgmtnetweight = PerGmtNetWeight
              ? (parseFloat(pcsQty) * parseFloat(PerGmtNetWeight)).toFixed(3)
              : "0";

            newData.push(tableRowData);
            setData([...data, ...newData]);

            setTotalTakePcsQty(parseInt(totalTakePcsQty) + parseInt(pcsQty));
            setAvailableTakePcsQty(
              parseInt(availableTakePcsQty) - parseInt(pcsQty)
            );
            setTotalPerGmtNetWeight(
              (
                parseFloat(vTotalPerCtnWeight) +
                parseFloat(pcsQty) *
                  parseFloat(PerGmtNetWeight ? PerGmtNetWeight : 0)
              ).toFixed(3)
            );

            if (PerBoxWeight) {
              setPerCartonWeight(
                (
                  parseFloat(vTotalPerCtnWeight) +
                  +parseFloat(PerBoxWeight) +
                  parseFloat(pcsQty) *
                    parseFloat(PerGmtNetWeight ? PerGmtNetWeight : 0)
                ).toFixed(3)
              );
            } else {
              setPerCartonWeight(0);
            }

            setSelectedSize({ label: "", value: "" });
            setPcsQty("");

            setItemNumberOption([]);
            setSelectedItemNumber({ label: "", value: "" });
            setLineId("");
            setIsSubmitDisabled(false);
          } else {
            toast.error(`Selected ship date & exist ship date not matched`);
          }
        } else {
          toast.error(`Data already added`);
        }
      } else {
        toast.error(`Please Enter Required Fields`);
      }
    }
  };

  //old
  // const handleRowAdd = () => {
  //   debugger;
  //   var newData = [];
  //   var tableRowData = {};

  //   if (parseInt(pcsQty) > parseInt(availableTakePcsQty)) {
  //     toast.error("Take PCS Quantity cannot be more than available quantity");
  //   } else {
  //     if (
  //       selectedCompany.value &&
  //       selectedFloor.value &&
  //       selectedSeason.value &&
  //       selectedStyle.value &&
  //       selectedPo.label &&
  //       selectedShipDate.label &&
  //       selectedColor.label &&
  //       selectedSize.label &&
  //       pcsQty > 0
  //     ) {
  //       let vCheckExist = 0;
  //       let vDataMismatchCheckStatus = 1;
  //       data.map((e) => {
  //         if (
  //           e.PolyCompanyId == selectedCompany.value &&
  //           e.PolyFloor == selectedFloor.label &&
  //           e.SeasonId == selectedSeason.value &&
  //           e.StyleId == selectedStyle.value &&
  //           e.Po == selectedPo.label &&
  //           e.Color == selectedColor.label &&
  //           e.Size == selectedSize.label
  //         ) {
  //           vCheckExist = 1;
  //         }

  //         //data mismatch
  //         if (
  //           e.ShipDate == selectedShipDate.label &&
  //           e.BuyDate == selectedBuyDate.label &&
  //           e.ProtoNo == selectedProtoNo.label &&
  //           e.SetCode == selectedSetCode.label &&
  //           e.DestinationPlace == destinationPlace.label &&
  //           e.DeliveryPlace == deliveryPlace.label
  //         ) {
  //           vDataMismatchCheckStatus = 1;
  //         } else {
  //           vDataMismatchCheckStatus = 0;
  //         }
  //       });

  //       if (vCheckExist == 0) {
  //         if (parseInt(vDataMismatchCheckStatus) == 1) {
  //           tableRowData.PolyCompanyId = selectedCompany.value;
  //           tableRowData.PolyCompany = selectedCompany.label;
  //           tableRowData.PolyFloor = selectedFloor.label;
  //           tableRowData.SeasonId = selectedSeason.value;
  //           tableRowData.Season = selectedSeason.label;
  //           tableRowData.StyleId = selectedStyle.value;
  //           tableRowData.Style = selectedStyle.label;
  //           tableRowData.Po = selectedPo.label;
  //           tableRowData.Color = selectedColor.label;
  //           tableRowData.Size = selectedSize.label;
  //           tableRowData.ShipDate = selectedShipDate.label
  //             ? selectedShipDate.label
  //             : null;
  //           tableRowData.BuyDate = selectedBuyDate.label
  //             ? selectedBuyDate.label
  //             : null;
  //           tableRowData.ProtoNo = selectedProtoNo.label;
  //           tableRowData.SetCode = selectedSetCode.label;
  //           tableRowData.DestinationPlace = destinationPlace.label;
  //           tableRowData.DeliveryPlace = deliveryPlace.label;
  //           tableRowData.LineName = lineId;
  //           tableRowData.ItemNumber = selectedItemNumber.label;
  //           tableRowData.PcsQty = pcsQty;

  //           newData.push(tableRowData);
  //           setData([...data, ...newData]);

  //           setTotalTakePcsQty(parseInt(totalTakePcsQty) + parseInt(pcsQty));
  //           setAvailableTakePcsQty(
  //             parseInt(availableTakePcsQty) - parseInt(pcsQty)
  //           );

  //           setSelectedSize({ label: "", value: "" });
  //           setPcsQty("");
  //           setItemNumberOption([]);
  //           setSelectedItemNumber({ label: "", value: "" });
  //           setLineId("");
  //           setIsSubmitDisabled(false);
  //         } else {
  //           toast.error(`Selected ship date & exist ship date not matched`);
  //         }
  //       } else {
  //         toast.error(`Data already added`);
  //       }
  //     } else {
  //       toast.error(`Please Enter Required Fields`);
  //     }
  //   }
  // };

  var columns = [
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    // },
    {
      title: "poly com.",
      field: "PolyCompany",
    },
    {
      title: "poly floor",
      field: "PolyFloor",
    },
    {
      title: "season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Po",
      field: "Po",
    },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "size",
      field: "Size",
    },
    {
      title: "Pcs Qty",
      field: "PcsQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#F4C0C8",
            textAlign: "center",
          }}
        >
          {rowData.PcsQty}
        </div>
      ),
    },
    {
      title: "per cnt gmt-w",
      field: "percntgmtnetweight",
      render: (rowData) => (
        <div>{parseFloat(rowData.percntgmtnetweight).toFixed(3)}</div>
      ),
    },
    {
      title: "gmt-w",
      field: "gmtnetweight",
      render: (rowData) => (
        <div>{parseFloat(rowData.gmtnetweight).toFixed(3)}</div>
      ),
    },
    {
      title: "ship date",
      field: "ShipDate",
    },
    {
      title: "buy date",
      field: "BuyDate",
    },
    {
      title: "destination place",
      field: "DestinationPlace",
    },
    {
      title: "LINE",
      field: "LineName",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
    {
      title: "proto no",
      field: "ProtoNo",
    },
    {
      title: "set code",
      field: "SetCode",
    },
    {
      title: "delivery place",
      field: "DeliveryPlace",
    },
  ];

  const postAllData = () => {
    debugger;

    var DetailArray = [];

    data.forEach((data) => {
      DetailArray.push({
        id: data.Id ? data.Id : 0,
        assortnonratiomasterid: data.AssortNonRatioMasterId,
        polycompanyid: data.PolyCompanyId,
        polyfloorname: data.PolyFloor,
        seasonid: data.SeasonId,
        seasonname: data.Season,
        styleid: data.StyleId,
        stylename: data.Style,
        operation: null,
        pono: data.Po,
        color: data.Color,
        size: data.Size,
        pcsqty: data.PcsQty,
        linename: data.LineName,
        shipdate: data.ShipDate,
        buydate: data.BuyDate ? data.BuyDate : null,
        pcd: null,
        protono: data.ProtoNo,
        setcode: data.SetCode,
        destinationplace: data.DestinationPlace,
        deliveryplace: data.DeliveryPlace,
        itemnumber: data.ItemNumber,
        pergmttotalweight: data.percntgmtnetweight
          ? data.percntgmtnetweight
          : 0,
        pergmtweight: data.gmtnetweight ? data.gmtnetweight : 0,
        active: 1,
        ssogno: 0,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
    });

    var masterData = {};
    masterData.id = Id;
    masterData.packingdate = packingDate;
    masterData.buyerid = selectedBuyer.value;
    masterData.companyid = selectedAssortCompany.value;
    masterData.floorname = selectedAssortFloor.label;
    masterData.pcbid = selectedPcbQuantity.value;
    masterData.pcsqty = selectedPcbQuantity.label;
    masterData.cartonqty = ctnQty;
    masterData.cbmid = selectedCartonMeasurement.value;
    masterData.cbm = parseFloat(cbm ? cbm : 0).toFixed(3);
    masterData.percartonweight = parseFloat(
      PerCartonWeight ? PerCartonWeight : 0
    ).toFixed(3);
    masterData.comments = remarks;
    masterData.msuweight = PerBoxWeight ? PerBoxWeight : 0;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.userid = globalValue.userid;
    masterData.adloginid = globalValue.adloginid;
    masterData.detailsrowdeleteid = 0;
    masterData.tagid = 0;
    masterData.detailData = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (
      packingDate &&
      selectedBuyer.value &&
      selectedAssortCompany.value &&
      selectedAssortFloor.value &&
      selectedPcbQuantity.value &&
      ctnQty &&
      selectedCartonMeasurement.value &&
      cbm > 0 &&
      PerCartonWeight > 0
    ) {
      if (data.length > 0 && DetailArray.length > 0) {
        instance
          .post(
            "AssortNonRatio/AddUpdateAssortNonRatio",
            JSON.stringify(master)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Updated`);
              setTimeout(function () {
                // resetForm();
                backToList();
              }, 1000);
            } else {
              setIsSubmitDisabled(false);
              toast.error(`Data not saved`);
            }
          });
      } else {
        setIsSubmitDisabled(false);
        toast.error(`Details data not found`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const resetForm = (e) => {
    getDate();
    reset({ packingDate: currentDate });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedAssortCompany({ label: "", value: "" });
    setAssortFloorOption([]);
    setSelectedAssortFloor({ label: "", value: "" });
    setSelectedPcbQuantity({ label: "", value: "" });
    setSelectedCartonMeasurement({ label: "", value: "" });
    setCbm("");
    setPerCartonWeight("");
    setRemarks("");
    setSelectedCompany({ label: "", value: "" });
    setFloorOption([]);
    setSelectedFloor({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setPoOption(null);
    setSelectedPo({ label: "", value: "" });
    setSelectedShipDate({ label: "", value: "" });
    setSelectedBuyDate({ label: "", value: "" });
    setBuyDateOption([]);
    setProtoNoOption([]);
    setSelectedProtoNo({ label: "", value: "" });
    setSetCodeOption([]);
    setSelectedSetCode({ label: "", value: "" });
    setDestinationPlaceOption([]);
    setDestinationPlace({ label: "", value: "" });
    setDeliveryPlaceOption([]);
    setDeliveryPlace({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSizeValue([]);
    setSelectedSize({ label: "", value: "" });
    setItemNumberOption([]);
    setSelectedItemNumber({ label: "", value: "" });
    setLineId("");
    setPcsQty(0);
    setTotalTakePcsQty(0);
    setAvailableTakePcsQty(0);
    setData([]);
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{
              backgroundColor: "#b6e2b6",
              paddingTop: "5px",
            }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Packing Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="packingDate"
                      id="packingDate"
                      defaultValue={packingDate}
                      onChange={(e) => {
                        setPackingDate(e.target.value);
                        setIsSubmitDisabled(false);
                      }}
                      ref={register}
                      readOnly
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
                          options={buyerOption ? buyerOption : ""}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedPcbQuantity({ label: "", value: "" });
                            setSelectedCompany({ label: "", value: "" });
                            setFloorOption([]);
                            setSelectedFloor({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption(null);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption(null);
                            setSelectedPo({ label: "", value: "" });
                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedBuyDate({ label: "", value: "" });
                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeValue([]);
                            setSelectedSize({ label: "", value: "" });
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setLineId("");
                            setPcsQty(0);
                            setTotalTakePcsQty(0);
                            setAvailableTakePcsQty(0);
                            setData([]);
                            setIsSubmitDisabled(false);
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
                    <label
                      className="control-label required"
                      style={{ color: "blue", fontSize: "12px" }}
                    >
                      Assort Company:
                    </label>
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
                          options={companyOption ? companyOption : ""}
                          onChange={(e) => {
                            onChange(e.label);
                            setIsSubmitDisabled(false);
                            setAssortFloorOption([]);
                            setSelectedAssortFloor({ label: "", value: "" });
                            setSelectedAssortCompany({
                              label: e.label,
                              value: e.value,
                            });
                            loadAssortFloor(e.value);
                          }}
                          value={{
                            value: selectedAssortCompany.value,
                            label: selectedAssortCompany.label,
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
                    <label
                      className="control-label required"
                      style={{ color: "blue", fontSize: "12px" }}
                    >
                      Assort Floor:
                    </label>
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
                          options={assortFloorOption ? assortFloorOption : ""}
                          onChange={(e) => {
                            onChange(e.label);
                            setIsSubmitDisabled(false);
                            setSelectedAssortFloor({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedAssortFloor.value,
                            label: selectedAssortFloor.label,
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">PCB:</label>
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
                          options={pcbQuantityOption ? pcbQuantityOption : []}
                          onChange={(val) => {
                            onChange(val.value, val.label);
                            debugger;
                            var vTotalPcsQty = 0;
                            data.map((e) => {
                              vTotalPcsQty =
                                parseInt(vTotalPcsQty) + parseInt(e.PcsQty);
                            });

                            if (parseInt(val.label) > parseInt(vTotalPcsQty)) {
                              setSelectedPcbQuantity({
                                label: val.label,
                                value: val.value,
                              });
                              setTotalTakePcsQty(parseInt(vTotalPcsQty));
                              setAvailableTakePcsQty(
                                parseInt(val.label) - parseInt(vTotalPcsQty)
                              );
                              setIsSubmitDisabled(true);
                            } else {
                              for (
                                var i = 0;
                                i < pcbQuantityOption.length;
                                i++
                              ) {
                                if (
                                  parseInt(pcbQuantityOption[i].label) ==
                                  parseInt(vTotalPcsQty)
                                ) {
                                  setSelectedPcbQuantity({
                                    label:
                                      pcbQuantityOption[i].label.toString(),
                                    value: pcbQuantityOption[i].value,
                                  });
                                  setTotalTakePcsQty(parseInt(vTotalPcsQty));
                                  setAvailableTakePcsQty(0);
                                  break;
                                }
                              }
                              toast.error(
                                `Selected quantity can not less than taken quantity`
                              );
                            }

                            setSelectedCompany({ label: "", value: "" });
                            setFloorOption([]);
                            setSelectedFloor({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption(null);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption(null);
                            setSelectedPo({ label: "", value: "" });
                            setSelectedShipDate([]);
                            setSelectedShipDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedBuyDate({ label: "", value: "" });
                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeValue([]);
                            setSelectedSize({ label: "", value: "" });
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setLineId("");
                            setPcsQty(0);
                          }}
                          value={{
                            label: selectedPcbQuantity.label,
                            value: selectedPcbQuantity.value,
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
                    <label className="control-label required">
                      Carton Quantity:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      disabled={isDisabled}
                      autoComplete="off"
                      type="number"
                      style={inputStyle}
                      name="ctnQty"
                      min="0"
                      value={ctnQty}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setCtnQty(e.target.value);
                      }}
                      readOnly
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4">
                    <label className="control-label required">
                      Measurement:
                    </label>
                  </div>
                  <div className="col-lg-6">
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
                              color: "Black",
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={
                            cartonMeasurementOption
                              ? cartonMeasurementOption
                              : []
                          }
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedCartonMeasurement({
                                label: val.label,
                                value: val.value,
                              }),
                              changeMeasurement(val.label),
                              setIsSubmitDisabled(false)
                            )
                          }
                          value={{
                            label: selectedCartonMeasurement.label,
                            value: selectedCartonMeasurement.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                  <div className="col-lg-2">
                    <Button
                      className="btn btn-primary"
                      onClick={handleShow}
                      size="md"
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-plus"></i>
                    </Button>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">CBM:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autoComplete="off"
                      type="number"
                      style={inputStyle}
                      name="cbm"
                      min="0"
                      value={cbm}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setCbm(e.target.value);
                      }}
                      readOnly
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Ctn Weight (KG):
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      type="number"
                      style={inputStyle}
                      name="weight"
                      id="weight"
                      min="0"
                      step="1"
                      value={PerCartonWeight}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setPerCartonWeight(e.target.value);
                        setIsSubmitDisabled(false);
                      }}
                      readOnly
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Remarks:</label>
                  </div>
                  <div className="col-lg-8">
                    <textarea
                      className="col-lg-12"
                      placeholder="Enter Remarks"
                      value={remarks}
                      onChange={(e) => {
                        setRemarks(e.target.value);
                      }}
                      // ref={register}
                      name="remarksTxt"
                      id="remarksTxt"
                    ></textarea>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-12 text-center">
                    <label
                      className="control-label "
                      style={{ color: "blue", fontWeight: "bold" }}
                    >
                      MSU Weight:&nbsp;{PerBoxWeight}
                    </label>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    {/* <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat "> </i> Reset
                    </button> */}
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
      </div>

      {availableTakePcsQty > 0 && (
        <div className="card">
          <div
            className="card-body"
            style={{
              backgroundColor: "#D3ECA7",
              paddingTop: "5px",
              marginBottom: "0px",
            }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Poly Company:
                    </label>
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
                          options={
                            selectedBuyer.value && selectedPcbQuantity.label
                              ? companyOption
                                ? companyOption
                                : ""
                              : ""
                          }
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            setFloorOption([]);
                            setSelectedFloor({ label: "", value: "" });
                            loadFloor(e.value);

                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption(null);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption(null);
                            setSelectedPo({ label: "", value: "" });
                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedBuyDate({ label: "", value: "" });
                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeValue([]);
                            setSelectedSize({ label: "", value: "" });
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setLineId("");
                            setPcsQty(0);
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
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
                    <label className="control-label required">
                      Poly Floor:
                    </label>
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
                          options={floorOption ? floorOption : ""}
                          onChange={(e) => {
                            onChange(e.label);

                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setSelectedFloor({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangePolyFloor(e.label);

                            setStyleOption(null);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption(null);
                            setSelectedPo({ label: "", value: "" });
                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedBuyDate({ label: "", value: "" });
                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeValue([]);
                            setSelectedSize({ label: "", value: "" });
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setLineId("");
                            setPcsQty(0);
                          }}
                          value={{
                            value: selectedFloor.value,
                            label: selectedFloor.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              {/* Season  */}
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Season:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setStyleOption(null);
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeSeason(e.value);

                              setPoOption(null);
                              setSelectedPo({ label: "", value: "" });
                              setShipDateOption([]);
                              setSelectedShipDate({ label: "", value: "" });
                              setSelectedBuyDate({ label: "", value: "" });
                              setBuyDateOption([]);
                              setProtoNoOption([]);
                              setSelectedProtoNo({ label: "", value: "" });
                              setSetCodeOption([]);
                              setSelectedSetCode({ label: "", value: "" });
                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setLineId("");
                              setPcsQty(0);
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
                              setPoOption(null),
                              setSelectedPo({ label: "", value: "" }),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              handleChangeStyle(val.value),
                              setSelectedShipDate({ label: "", value: "" }),
                              setShipDateOption([]),
                              setSelectedBuyDate({ label: "", value: "" }),
                              setBuyDateOption([]),
                              setProtoNoOption([]),
                              setSelectedProtoNo({ label: "", value: "" }),
                              setSetCodeOption([]),
                              setSelectedSetCode({ label: "", value: "" }),
                              setDestinationPlaceOption([]),
                              setDestinationPlace({ label: "", value: "" }),
                              setDeliveryPlaceOption([]),
                              setDeliveryPlace({ label: "", value: "" }),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setSizeValue([]),
                              setSelectedSize({ label: "", value: "" }),
                              setItemNumberOption([]),
                              setSelectedItemNumber({ label: "", value: "" }),
                              setLineId(""),
                              setPcsQty(0)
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
            </div>
            <div className="form-row">
              {/* PO  */}
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">PO:</label>
                  </div>
                  <div className="col-lg-8">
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
                          getOptionValue={(e) => e.value}
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setShipDateOption([]),
                              setSelectedShipDate({ label: "", value: "" }),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),
                              getShipDate(val.label),

                              setSelectedBuyDate({ label: "", value: "" }),
                              setBuyDateOption([]),
                              setProtoNoOption([]),
                              setSelectedProtoNo({ label: "", value: "" }),
                              setSetCodeOption([]),
                              setSelectedSetCode({ label: "", value: "" }),
                              setDestinationPlaceOption([]),
                              setDestinationPlace({ label: "", value: "" }),
                              setDeliveryPlaceOption([]),
                              setDeliveryPlace({ label: "", value: "" }),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setSizeValue([]),
                              setSelectedSize({ label: "", value: "" }),
                              setItemNumberOption([]),
                              setSelectedItemNumber({ label: "", value: "" }),
                              setLineId(""),
                              setPcsQty(0)
                            )
                          }
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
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
                    <label
                      style={{ paddingTop: "10px" }}
                      className="control-label required"
                    >
                      Date / Ship Date:{""}
                    </label>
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
                          options={shipDateOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedShipDate({
                              label: e.label,
                              value: e.label,
                            });
                            handleChangeShipDate(e.label);

                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeValue([]);
                            setSelectedSize({ label: "", value: "" });
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setLineId("");
                            setPcsQty(0);
                          }}
                          value={{
                            value: selectedShipDate.label,
                            label: selectedShipDate.label,
                          }}
                        />
                      )}
                      name="protono"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Buy Date:</label>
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
                            options={buyDateOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setProtoNoOption([]);
                              setSelectedProtoNo({ label: "", value: "" });
                              setSelectedBuyDate({
                                label: e.label,
                                value: e.label,
                              });
                              handleChangeBuyDate(e.label);

                              setSetCodeOption([]);
                              setSelectedSetCode({ label: "", value: "" });
                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setLineId("");
                              setPcsQty(0);
                            }}
                            value={{
                              value: selectedBuyDate.value,
                              label: selectedBuyDate.label,
                            }}
                          />
                        )}
                        name="protono"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label ">Proto No:</label>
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
                            options={protoNoOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSetCodeOption([]);
                              setSelectedSetCode({ label: "", value: "" });
                              setSelectedProtoNo({
                                label: e.label,
                                value: e.label,
                              });
                              handleChangeProtoNo(e.label);

                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setLineId("");
                              setPcsQty(0);
                            }}
                            value={{
                              value: selectedProtoNo.value,
                              label: selectedProtoNo.label,
                            }}
                          />
                        )}
                        name="protono"
                        control={control}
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
                    <label className="col-md-4 control-label ">Set Code:</label>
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
                            options={setCodeOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setSelectedSetCode({
                                label: e.label,
                                value: e.label,
                              });
                              handleChangeSetCode(e.label);

                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setLineId("");
                              setPcsQty(0);
                            }}
                            value={{
                              value: selectedSetCode.value,
                              label: selectedSetCode.label,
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
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label ">
                      Destination Place:
                    </label>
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
                            options={
                              destinationPlaceOption
                                ? destinationPlaceOption
                                : 0
                            }
                            onChange={(e) => {
                              onChange(e.label);
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setDestinationPlace({
                                label: e.label,
                                value: e.label,
                              });
                              handleChangeDestinationPlace(e.label);

                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setLineId("");
                              setPcsQty(0);
                            }}
                            value={{
                              value: destinationPlace.value,
                              label: destinationPlace.label,
                            }}
                          />
                        )}
                        name="destinationPlace"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Delivery Place:
                    </label>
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
                            options={deliveryPlaceOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setLineId("");
                              setPcsQty(0);

                              setDeliveryPlace({
                                label: e.label,
                                value: e.label,
                              });
                            }}
                            value={{
                              value: deliveryPlace.value,
                              label: deliveryPlace.label,
                            }}
                          />
                        )}
                        name="deliveryPlace"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
              </div>
              {availableTakePcsQty > 0 && (
                <div className="form-group col-md-3">
                  <div className="row justify-content-end">
                    <div className="pull-right" style={{ marginRight: "13em" }}>
                      <button
                        className="btn btn-primary"
                        onClick={loadColorData}
                      >
                        <i className="fa fa-search"></i>Find
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {colorOption.length > 0 && availableTakePcsQty > 0 && (
        <div className="card">
          <div
            className="card-body"
            style={{
              backgroundColor: "#b6e2b6",
              paddingTop: "5px",
            }}
          >
            <div className="form-row">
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
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSizeValue([]),
                              setSelectedSize({ label: "", value: "" }),
                              setSelectedColor({
                                label: val.label,
                                value: val.value,
                              }),
                              handleChangeColor(val.label),

                              setItemNumberOption([]),
                              setSelectedItemNumber({ label: "", value: "" }),
                              setLineId(""),
                              setPcsQty(0)
                            )
                          }
                          value={{
                            label: selectedColor.label,
                            value: selectedColor.value,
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
                    <label className="control-label required">Size:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="SIZE"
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
                          options={sizeValue ? sizeValue : []}
                          onChange={(value) => {
                            onChange(
                              (value.value, value.label, value.masterid),
                              setItemNumberOption([]),
                              setSelectedItemNumber({ label: "", value: "" }),
                              setLineId(""),
                              setPcsQty(0),

                              setSelectedSize({
                                label: value.label,
                                value: value.value,
                              }),
                              getPpcQuantity(value.label, value.value)
                            );
                          }}
                          value={{
                            label: selectedSize.label,
                            value: selectedSize.value,
                          }}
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
                      Item Number:
                    </label>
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
                            options={itemNumberOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedItemNumber({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedItemNumber.value,
                              label: selectedItemNumber.label,
                            }}
                          />
                        )}
                        name="itemNumber"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label text-right">
                      Line:
                    </label>
                    <div className="col-md-8">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="lineId"
                        id="lineId"
                        value={lineId}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setLineId(e.target.value);
                        }}
                        readOnly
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
                    <label className="col-md-4 required control-label text-right">
                      Take PCS Qty:
                    </label>
                    <div className="col-md-8">
                      <input
                        autoComplete="off"
                        type="number"
                        style={inputStyle}
                        name="pcsQty"
                        min="0"
                        value={pcsQty}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setPcsQty(parseInt(e.target.value));
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <label className="col-md-3 control-label text-right"></label>
                  <button
                    id="btnAddNew1"
                    className="btn bg-primary text-white"
                    style={{
                      height: "38px",
                    }}
                    type="button"
                    onClick={handleRowAdd}
                  >
                    <i className="fa fa-plus-circle"></i>Add to list
                  </button>
                </div>
              </div>
              {/* {pcsQty > 0 && ( */}
              <div
                className="form-group col-md-6"
                style={{
                  backgroundColor: "#44E3C7",
                  paddingTop: "5px",
                  paddingBottom: "0px",
                  color: "Black",
                  // fontWeight: "bold",
                  borderRadius: "4px",
                }}
              >
                <div className="form-row">
                  <div className="col-md-2">
                    PerGmt-W: {PerGmtNetWeight ? PerGmtNetWeight : 0}
                  </div>
                  <div className="col-md-2">
                    OrdQty: {orderQty ? orderQty : 0}
                  </div>
                  <div className="col-md-2">
                    Poly: {TotalPolyQty ? TotalPolyQty : 0}
                  </div>
                  <div className="col-md-2">
                    Pack: {PreviousPackQty ? PreviousPackQty : 0}
                  </div>
                  <div className="col-md-2">
                    SmpSend: {sampleSendQty ? sampleSendQty : 0}
                  </div>
                  <div className="col-md-2">
                    AvailQty: {checkPcsQuantity ? checkPcsQuantity : 0}
                  </div>
                </div>
              </div>
              {/* )} */}
            </div>
          </div>
        </div>
      )}
      {/* {availableTakePcsQty > 0 && ( */}
      <div className="card">
        <div
          className="card-body"
          style={{
            backgroundColor: "#44B7E1",
            paddingTop: "6px",
            paddingBottom: "0px",
          }}
        >
          <div className="form-row" style={{ fontWeight: "bold" }}>
            <div className="form-group col-md-3">
              <div className="col-lg-12 text-left text-white">
                <label className="control-label">
                  Total Take PCS Qty:&nbsp;{totalTakePcsQty}
                </label>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div
                className="col-lg-12 text-left"
                style={{
                  color: availableTakePcsQty ? "white" : "yellow",
                }}
              >
                <label className="control-label">
                  Available Take PCS Qty:&nbsp;{availableTakePcsQty}
                </label>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="col-lg-12 text-left text-white">
                <label className="control-label">
                  Per Carton Gmt Weight:&nbsp;{TotalPerGmtNetWeight}
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* )} */}
      {data.length > 0 && (
        <>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title="CARTON DETAILS"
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
                  exportButton: false,
                  exportAllData: true,
                  paging: false,
                  search: false,
                  headerStyle: {
                    padding: "10px",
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
                  maxBodyHeight: 400,
                  actionsColumnIndex: 0,
                  addRowPosition: "last",
                }}
                // editable={{
                //   // onRowAdd: (newData) =>
                //   //   new Promise((resolve, reject) => {
                //   //     setTimeout(() => {
                //   //       handleRowAdd(newData, resolve);
                //   //     }, 10);
                //   //   }),
                //   // onRowUpdate: (newData, oldData) =>
                //   //   new Promise((resolve, reject) => {
                //   //     setTimeout(() => {
                //   //       handleRowUpdate1(newData, oldData, resolve);
                //   //       resolve();
                //   //     }, 10);
                //   //   }),
                //   onRowDelete: (deleteData) =>
                //     new Promise((resolve, reject) => {
                //       setTimeout(() => {
                //         // const dataDelete = [...data];
                //         // const index = deleteData.tableData.id;
                //         // setData2([...dataDelete]);

                //         setTotalTakePcsQty(
                //           parseInt(totalTakePcsQty) -
                //             parseInt(deleteData.PcsQty)
                //         );
                //         setAvailableTakePcsQty(
                //           parseInt(availableTakePcsQty) +
                //             parseInt(deleteData.PcsQty)
                //         );
                //         data.splice(deleteData.tableData.id, 1);
                //         setData((data) => [...data]);
                //         resolve();
                //       }, 1000);
                //     }),
                // }}
              />
            </Grid>
          </Grid>
          {availableTakePcsQty == 0 && (
            <div className="form-group col-md-12">
              <div className="form-row justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      setIsSubmitDisabled(true);
                      postAllData();
                    }}
                    disabled={isSubmitDisabled}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    submit
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <Modal
        show={show}
        onHide={handleClose}
        centered
        backdrop="static"
        keyboard={false}
        size="lg"
        style={{ borderRadius: "4px" }}
      >
        <Modal.Header closeButton>
          <Modal.Title>MEASUREMENT WEIGHT</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="form-row">
            <div className="form-group col-md-6">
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
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={weightSeasonOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedWeightStyle({ label: "", value: "" });

                            GetWeightStyle(e.value);
                            setSelectedWeightSeason({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedWeightSeason.value,
                            label: selectedWeightSeason.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-6">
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
                        options={weightStyleOption}
                        onChange={(val) => {
                          setSelectedWeightStyle({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedWeightStyle.label,
                          value: selectedWeightStyle.value,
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
            <div className="form-group col-md-6">
              <div className="row">
                <div className="col-lg-4  text-right">
                  <label className="control-label required">Measurement:</label>
                </div>
                <div className="col-lg-8">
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
                            color: "Black",
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={weightCartonMeasurementOption}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedWeightCartonMeasurement({
                              label: val.label,
                              value: val.value,
                            }),
                            changeMeasurement(val.label),
                            GetBoxWeight(val.value)
                          )
                        }
                        value={{
                          label: selectedWeightCartonMeasurement.label,
                          value: selectedWeightCartonMeasurement.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-6">
              <div className="row">
                <div className="col-lg-12 text-center">
                  <label
                    className="control-label "
                    style={{ color: "blue", fontWeight: "bold" }}
                  >
                    MSU Weight:&nbsp;{TmpPerBoxWeight}
                  </label>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={handleClose}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
          <Button
            variant="primary"
            onClick={addMeasurement}
            style={{ borderRadius: "4px" }}
          >
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default AssortNonRatioEdit;
