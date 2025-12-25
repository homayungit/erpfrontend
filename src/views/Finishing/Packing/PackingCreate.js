import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import ReportBaseURL from "src/axios/ReportUrl";
import $ from "jquery";

function PackingCreate() {
  const history = useHistory();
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
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [validating, setValidating] = useState(false);
  const [btnShowHide, setBtnShowHide] = useState(false);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [newData, setNewData] = useState([]);
  const [orderQty, setOrderQty] = useState(0);
  const [sampleSendQty, setSampleSendQty] = useState(0);

  const [stickerBtnDisplay, setstickerBtnDisplay] = useState(false);
  const [packingMasterId, setPackingMasterId] = useState();
  const [pcsQtyDisplay, setPCsQtyDisplay] = useState(false);

  const [dataCartonNo, setDataCartonNo] = useState([]);
  const [dataNewCartonNo, setdataNewCartonNo] = useState([]);
  const [tableRowIndex, setTableRowIndex] = useState(null);

  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: 0,
  });

  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: 0 });

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [operationOption, setOperationOption] = useState([]);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [packingFloorOption, setPackingFloorOption] = useState([]);
  const [selectedPackingCompany, setSelectedPackingCompany] = useState({
    label: "",
    value: "",
  });
  const [selectedPackingFloor, setSelectedPackingFloor] = useState({
    label: "",
    value: "",
  });

  const [model, setModel] = useState("");
  //const [shipDate, setShipDate] = useState("");
  const [countryOption, setCountryOption] = useState([]);
  const [selectedCountry, setSelectedCounttry] = useState({
    label: "",
    value: "",
  });
  const [factoryAddress, setFactoryAddress] = useState(
    "Snowtex Outerwear Ltd. B 65/3, Lakuriapara, Dhulivita, Dhamrai, Dhaka-1350."
  );
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [description, setDescription] = useState("");
  const [itemCode, setItemCode] = useState("");
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [pcbQuantityOption, setPcbQuantityOption] = useState([]);
  const [selectedPcbQuantity, setSelectedPcbQuantity] = useState({
    label: "",
    value: "",
  });
  const [ueQuantityOption, setUeQuantityOption] = useState([]);
  const [selectedUeQuantity, setSelectedUeQuantity] = useState({
    label: "",
    value: "",
  });
  const [pcsQuantity, setPcsQuantity] = useState(0);
  const [oldPcsQuantity, setOldPcsQuantity] = useState(0);
  const [checkPcsQuantity, setCheckPcsQuantity] = useState(0);
  const [PreviousPackQty, setPreviousPackQty] = useState(0);
  const [TotalPolyQty, setTotalPolyQty] = useState(0);

  const [cartonQuantity, setCartonQuantity] = useState(0);
  const [cartonMeasurementOption, setCartonMeasurementOption] = useState([]);
  const [selectedCartonMeasurement, setSelectedCartonMeasurement] = useState({
    label: "",
    value: "",
  });
  const [totalPcsQuantity, setTotalPcsQuantity] = useState(0);
  const [totalCartonQuantity, setTotalCartonQuantity] = useState(0);
  const [totalCBM, setTotalCBM] = useState(0);
  const [cbm, setCbm] = useState(0);
  const [lineId, setLineId] = useState();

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
  const [pcdOption, setPcdOption] = useState(null);
  const [selectedPcd, setSelectedPcd] = useState({ label: "", value: "" });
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
  const [polyStatus] = useState([
    {
      label: "Full Poly",
      value: "Full Poly",
    },
    {
      label: "Without Accessories",
      value: "Without Accessories",
    },
  ]);

  const [selectedPolyStatus, setSelectedPolyStatus] = useState({
    label: "Full Poly",
    value: "Full Poly",
  });
  //Create Measuremnet
  const [Length, setLength] = useState(0);
  const [Width, setWidth] = useState(0);
  const [Height, setHeight] = useState(0);
  const [Remarks, setRemarks] = useState("");
  const [
    lineResponsiblePersoNShowMeasurement,
    setlineResponsiblePersoNShowMeasurement,
  ] = useState(false);
  const handleCloseMeasurement = () => setShowMeasurement(false);
  const [showMeasurement, setShowMeasurement] = useState(false);

  //Create Carton No
  const [handleShowCartonSlNo, sethandleShowCartonSlNo] = useState(false);
  const handleCloseCartonSlNo = () => setShowCartonSlNo(false);
  const [showCartonSlNo, setShowCartonSlNo] = useState(false);
  const [cartonNoGen, setCartonNoGen] = useState("");

  const [getPcsQty, setGetPcsQty] = useState();
  const [tableShowHide, setTableShowHide] = useState(false);

  const [currentDate, setCurrentDate] = useState(null);
  const [packingDate, setPackingDate] = useState(null);

  const [PerCartonWeight, setPerCartonWeight] = useState("");
  const [PerGmtNetWeight, setPerGmtNetWeight] = useState("");
  const [PerBoxWeight, setPerBoxWeight] = useState("");

  useEffect(() => {
    loadCompany();
    // loadBuyer();
    loadUeQuantity();
    loadPcbQuantity();
    loadMeasurement();
    getDate();
  }, []);

  const loadPolyFloor = (companyid) => {
    //debugger
    instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyid)}`)
      .then((res) => {
        setPackingFloorOption(res.data.res);
        console.log(res.data.res);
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
    setPackingDate(today);
    setCurrentDate(today);
  };

  const loadCompany = () => {
    //debugger
    //console.log(decoded);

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

  const loadBuyer = (floorName) => {
    var companyId = selectedCompany.value;

    return instance
      .post(
        `PolyPackCommon/get_poly_buyer/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;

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

  const handleChangePo = (value) => {
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;

    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;
    var operation = 0;

    instance
      .post(
        `PolyPackCommon/get_poly_color/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(value)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const GetBoxWeight = (MsuId) => {
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;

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
          setPerBoxWeight(res.data.res[0].value ? res.data.res[0].value : 0);

          if (
            res.data.res[0].value &&
            PerGmtNetWeight &&
            selectedPcbQuantity.label
          ) {
            setPerCartonWeight(
              parseFloat(
                parseFloat(selectedPcbQuantity.label) *
                  parseFloat(PerGmtNetWeight) +
                  parseFloat(res.data.res[0].value ? res.data.res[0].value : 0)
              ).toFixed(3)
            );
          } else {
            setPerCartonWeight("");
          }
        } else {
          setPerBoxWeight(0);
          setPerCartonWeight("");
        }
      });
  };

  const getShipDate = (color) => {
    //Get get_poly_ship_date option

    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;

    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;
    var operation = 0;
    var po = selectedPo.label;

    instance
      .post(
        `PolyPackCommon/get_poly_ship_date/${encodeURIComponent(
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
    const sizeList = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,

      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label,

      size: selectedSize.label,
      shipDate: shipdate,
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: selectedItemNumber.label ? selectedItemNumber.label : "0",
    };
    const getData = { ...sizeList, ...globalValue };

    //Get buy date option
    instance
      .post(`PolyPackCommon/get_poly_buy_date`, JSON.stringify(getData))
      .then((res) => {
        setBuyDateOption(res.data.res);
      });

    // get Proto No
    instance
      .post(`PolyPackCommon/get_poly_proto_no`, JSON.stringify(getData))
      .then((res) => {
        setProtoNoOption(res.data.res);
      });

    // get setCode
    instance
      .post(`Packing/get_poly_set_code`, JSON.stringify(getData))
      .then((res) => setSetCodeOption(res.data.res));

    //Get destination option
    instance
      .post(`Packing/get_poly_destination_place`, JSON.stringify(getData))
      .then((res) => {
        setDestinationPlaceOption(res.data.res);
      });

    //Get destination option
    instance
      .post(`Packing/get_poly_delivery_place`, JSON.stringify(getData))
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });
  };

  const handleChangeBuyDate = (buydate) => {
    const sizeList = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,

      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label,

      size: selectedSize.label,
      shipDate: selectedShipDate.label,
      pcdDate: "0",
      buyDate: buydate ? buydate : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: selectedItemNumber.label ? selectedItemNumber.label : "0",
    };
    const getData = { ...sizeList, ...globalValue };

    // get Proto No
    instance
      .post(`PolyPackCommon/get_poly_proto_no`, JSON.stringify(getData))
      .then((res) => {
        setProtoNoOption(res.data.res);
      });

    // get setCode
    instance
      .post(`Packing/get_poly_set_code`, JSON.stringify(getData))
      .then((res) => setSetCodeOption(res.data.res));

    //Get destination option
    instance
      .post(`Packing/get_poly_destination_place`, JSON.stringify(getData))
      .then((res) => {
        setDestinationPlaceOption(res.data.res);
      });

    //Get destination option
    instance
      .post(`Packing/get_poly_delivery_place`, JSON.stringify(getData))
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });
  };

  const handleChangeProtoNo = (protono) => {
    const sizeList = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,

      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label,

      size: selectedSize.label,
      shipDate: selectedShipDate.label,
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: protono ? protono : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: selectedItemNumber.label ? selectedItemNumber.label : "0",
    };
    const getData = { ...sizeList, ...globalValue };

    // get setCode
    instance
      .post(`Packing/get_poly_set_code`, JSON.stringify(getData))
      .then((res) => setSetCodeOption(res.data.res));

    //Get destination option
    instance
      .post(`Packing/get_poly_destination_place`, JSON.stringify(getData))
      .then((res) => {
        setDestinationPlaceOption(res.data.res);
      });

    //Get destination option
    instance
      .post(`Packing/get_poly_delivery_place`, JSON.stringify(getData))
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });
  };

  const handleChangeSetCode = (setcode) => {
    const sizeList = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,

      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label,

      size: selectedSize.label,
      shipDate: selectedShipDate.label,
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: setcode ? setcode : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: selectedItemNumber.label ? selectedItemNumber.label : "0",
    };
    const getData = { ...sizeList, ...globalValue };

    //Get destination option
    instance
      .post(`Packing/get_poly_destination_place`, JSON.stringify(getData))
      .then((res) => {
        setDestinationPlaceOption(res.data.res);
      });

    //Get destination option
    instance
      .post(`Packing/get_poly_delivery_place`, JSON.stringify(getData))
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });
  };

  const handleChangeDestinationPlace = (destinationplace) => {
    const sizeList = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,

      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label,

      size: selectedSize.label,
      shipDate: selectedShipDate.label,
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationplace ? destinationplace : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: selectedItemNumber.label ? selectedItemNumber.label : "0",
    };
    const getData = { ...sizeList, ...globalValue };

    //Get destination option
    instance
      .post(`Packing/get_poly_delivery_place`, JSON.stringify(getData))
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });
  };

  const loadSizeData = () => {
    debugger;
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });
    setPcsQuantity(0);
    setModel("");
    setSelectedCounttry({ label: "", value: "" });
    setLineId("");
    setSelectedPcbQuantity({ label: "", value: "" });
    setSelectedUeQuantity({ label: "", value: "" });
    setCartonQuantity("");
    setSelectedCartonMeasurement({
      label: "",
      value: "",
    });
    setCbm("");
    setOldPcsQuantity(0);
    setPCsQtyDisplay(false);
    setSelectedPcd({ label: "", value: "" });
    setPcdOption([]);
    setItemCode("");
    setData([]);
    setTotalPcsQuantity(0);
    setTotalCartonQuantity(0);
    setTotalCBM(0);
    setIsSubmitDisabled(true);
    setItemNumberOption([]);
    setSelectedItemNumber({ label: "", value: "" });
    setPerGmtNetWeight(0);
    setPerBoxWeight(0);

    const sizeList = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,

      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label,

      size: selectedSize.label,
      shipDate: selectedShipDate.label,
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: selectedItemNumber.label ? selectedItemNumber.label : "0",
    };

    const getData = { ...sizeList, ...globalValue };

    if (
      selectedPackingCompany.value &&
      selectedPackingFloor.value &&
      selectedShipDate.label &&
      // selectedPcd.label &&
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
      // get size
      instance
        .post(`Packing/get_poly_size`, JSON.stringify(getData))
        .then((res) => {
          setTableShowHide(true);
          setSizeOption(res.data.res);
        });
    } else {
      toast.error(
        `Please select Ship Date,Pcd Date,Buy Date,Proto No,Set Code,Destination Place & Delivery Place`
      );
    }
  };

  const getPpcQuantity = (value, label) => {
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
      polystatus: selectedPolyStatus.label,
    };

    const getData = { ...ppcQtyData, ...globalValue };

    //Get Order Qty
    instance
      .post("Packing/get_order_quantity", JSON.stringify(getData))
      .then((res) => {
        var orderResult = JSON.parse(res.data.res);
        if (orderResult !== null) {
          setOrderQty(orderResult[0].orderQty);
          // setPCsQtyDisplay(true);
        }
      });
    //Get Item option
    instance
      .post(`Packing/get_poly_item_number`, JSON.stringify(getData))
      .then((res) => {
        var result = res.data.res;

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
            .post("Packing/get_ppc_quantity", JSON.stringify(getData))
            .then((res) => {
              var result = JSON.parse(res.data.res);

              if (result !== null) {
                setPcsQuantity(result[0].ProductionQty);
                setOldPcsQuantity(result[0].ProductionQty);
                setCheckPcsQuantity(result[0].ProductionQty);
                setPreviousPackQty(result[0].PreviousPackQty);
                setTotalPolyQty(result[0].PolyQty);
                setSampleSendQty(result[0].SampleQty);
                setPerGmtNetWeight(result[0].GmtNetWeight);
                // setPerCartonWeight(result[0].GmtNetWeight);
                setPCsQtyDisplay(true);
              }
            });
        }
        //Get poly line name
        instance
          .post(`Packing/get_poly_line`, JSON.stringify(getData))
          .then((res) => {
            var result = JSON.parse(res.data.res);

            if (result !== null) {
              setLineId(result[0].LineName);
            }
          });
      });
  };

  const handleChangeItemNumber = (itemnumber) => {
    const ppcQtyData = {
      companyId: selectedCompany.value.toString(),
      floorName: selectedFloor.label,
      buyerId: selectedBuyer.value.toString(),
      seasonId: selectedSeason.value.toString(),
      styleId: selectedStyle.value.toString(),
      operation: "0",
      po: selectedPo.label,
      color: selectedColor.label,
      size: selectedSize.label,
      shipDate: selectedShipDate.label,
      pcdDate: "0",
      buyDate: selectedBuyDate.label ? selectedBuyDate.label : "0",
      protoNo: selectedProtoNo.label ? selectedProtoNo.label : "0",
      setCode: selectedSetCode.label ? selectedSetCode.label : "0",
      destination: destinationPlace.label ? destinationPlace.label : "0",
      deliveryPlace: deliveryPlace.label ? deliveryPlace.label : "0",
      itemNumber: itemnumber ? itemnumber : "0",
    };

    const getData = { ...ppcQtyData, ...globalValue };

    instance
      .post("Packing/get_ppc_quantity", JSON.stringify(getData))
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setPcsQuantity(result[0].ProductionQty);
          setOldPcsQuantity(result[0].ProductionQty);
          setCheckPcsQuantity(result[0].ProductionQty);
          setPreviousPackQty(result[0].PreviousPackQty);
          setTotalPolyQty(result[0].PolyQty);
          setSampleSendQty(result[0].SampleQty);
          setPerGmtNetWeight(result[0].GmtNetWeight);
          setPCsQtyDisplay(true);
        }
      });

    instance
      .post(`Packing/get_poly_line`, JSON.stringify(getData))
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setLineId(result[0].LineName);
        }
      });
  };

  const loadCountry = () => {
    setCountryOption([]);
    setSelectedCounttry({ label: "", value: "" });
    return instance
      .post(`Common/GetDropDownDestinationCountry`)
      .then((res) => setCountryOption(res.data.res));
  };

  const loadPcbQuantity = () => {
    setPcbQuantityOption([]);
    setSelectedPcbQuantity({ label: "", value: "" });

    return instance
      .post(`PolyPackCommon/get_fin_packing_pcb_quantity`)
      .then((res) => setPcbQuantityOption(res.data.res));
  };

  const loadUeQuantity = () => {
    setUeQuantityOption([]);
    setSelectedUeQuantity({ label: "", value: "" });

    return instance
      .post(`PolyPackCommon/get_fin_packing_ue_quantity`)
      .then((res) => setUeQuantityOption(res.data.res));
  };

  const loadMeasurement = () => {
    setCartonMeasurementOption([]);
    setSelectedCartonMeasurement({ label: "", value: "" });

    return instance
      .post(`PolyPackCommon/get_fin_packing_measurement`)
      .then((res) => setCartonMeasurementOption(res.data.res));
  };

  const resetForm = (e) => {
    getDate();
    reset({ packingDate: currentDate });

    setPerCartonWeight("");
    setTableShowHide(false);
    // setCompanyOption([]);
    setSelectedCompany({ label: "", value: "" });
    setFloorOption([]);
    setSelectedFloor({ label: "", value: "" });

    setSelectedPackingCompany({ label: "", value: "" });
    setPackingFloorOption([]);
    setSelectedPackingFloor({ label: "", value: "" });

    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });

    setOperationOption([]);
    setSelectedOperation({ label: "", value: "" });

    setItemNumberOption([]);
    setSelectedItemNumber({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setModel("");

    setCountryOption([]);
    setSelectedCounttry({ label: "", value: "" });
    setFactoryAddress(
      "Snowtex Outerwear Ltd. B 65/3, Lakuriapara, Dhulivita, Dhamrai, Dhaka-1350."
    );
    setDeliveryAddress("");
    setDescription("");
    setItemCode("");
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });
    setPcbQuantityOption([]);
    setSelectedPcbQuantity({ label: "", value: "" });
    setUeQuantityOption([]);
    setSelectedUeQuantity({ label: "", value: "" });
    setPcsQuantity(0);
    setOldPcsQuantity(0);
    setCartonQuantity(0);
    setCartonMeasurementOption([]);
    setSelectedCartonMeasurement({ label: "", value: "" });
    setCbm(0);
    setTotalPcsQuantity(0);
    setTotalCartonQuantity(0);
    setTotalCBM(0);
    setLineId("");
    setPackingMasterId("");
    setstickerBtnDisplay(false);
    setPCsQtyDisplay(false);

    setShipDateOption([]);
    setSelectedShipDate({ label: "", value: "" });
    setProtoNoOption([]);
    setSelectedProtoNo({ label: "", value: "" });
    setDestinationPlaceOption([]);
    setDestinationPlace({ label: "", value: "" });
    setDeliveryPlaceOption([]);
    setDeliveryPlace({ label: "", value: "" });
    setSetCodeOption([]);
    setSelectedSetCode({ label: "", value: "" });
    setSelectedBuyDate({ label: "", value: "" });
    setBuyDateOption([]);
    setSelectedPcd({ label: "", value: "" });
    setPcdOption([]);
    setItemCode("");

    setPerGmtNetWeight(0);
    setPerBoxWeight(0);
    setPerCartonWeight(0);
    // loadCompany();

    loadUeQuantity();
    loadPcbQuantity();
    loadMeasurement();

    setData([]);
    setDetailData([]);
    setNewData([]);
    setIsSubmitDisabled(true);
    setBtnShowHide(false);
    // setData((data) => [...data]);
  };

  const resetForSubmit = (e) => {
    // getDate();
    // reset({ packingDate: currentDate });

    setPerCartonWeight("");
    // setTableShowHide(false);
    // setCompanyOption([]);
    // setSelectedCompany({ label: "", value: "" });
    // setFloorOption([]);
    // setSelectedFloor({ label: "", value: "" });

    // setSelectedPackingCompany({ label: "", value: "" });
    // setPackingFloorOption([]);
    // setSelectedPackingFloor({ label: "", value: "" });

    // setBuyerOption([]);
    // setSelectedBuyer({ label: "", value: "" });
    // setSeasonOption([]);
    // setSelectedSeason({ label: "", value: "" });
    // setStyleOption([]);
    // setSelectedStyle({ label: "", value: "" });

    // setOperationOption([]);
    // setSelectedOperation({ label: "", value: "" });

    setItemNumberOption([]);
    setSelectedItemNumber({ label: "", value: "" });
    // setPoOption([]);
    // setSelectedPo({ label: "", value: "" });
    // setColorOption([]);
    // setSelectedColor({ label: "", value: "" });
    // setModel("");

    // setCountryOption([]);
    // setSelectedCounttry({ label: "", value: "" });
    // setFactoryAddress(
    //   "Snowtex Outerwear Ltd. B 65/3, Lakuriapara, Dhulivita, Dhamrai, Dhaka-1350."
    // );
    // setDeliveryAddress("");
    // setDescription("");
    // setItemCode("");
    // setSizeOption([]);
    setSelectedSize({ label: "", value: "" });
    setPcbQuantityOption([]);
    setSelectedPcbQuantity({ label: "", value: "" });
    setUeQuantityOption([]);
    setSelectedUeQuantity({ label: "", value: "" });
    setPcsQuantity(0);
    setOldPcsQuantity(0);
    setCartonQuantity(0);
    setCartonMeasurementOption([]);
    setSelectedCartonMeasurement({ label: "", value: "" });
    setCbm(0);
    setTotalPcsQuantity(0);
    setTotalCartonQuantity(0);
    setPreviousPackQty(0);
    setTotalPolyQty(0);
    setSampleSendQty(0);
    setTotalCBM(0);
    setLineId("");
    // setPackingMasterId("");
    // setstickerBtnDisplay(false);
    setPCsQtyDisplay(false);

    // setShipDateOption([]);
    // setSelectedShipDate({ label: "", value: "" });
    // setProtoNoOption([]);
    // setSelectedProtoNo({ label: "", value: "" });
    // setDestinationPlaceOption([]);
    // setDestinationPlace({ label: "", value: "" });
    // setDeliveryPlaceOption([]);
    // setDeliveryPlace({ label: "", value: "" });
    // setSetCodeOption([]);
    // setSelectedSetCode({ label: "", value: "" });
    // setSelectedBuyDate({ label: "", value: "" });
    // setBuyDateOption([]);
    setSelectedPcd({ label: "", value: "" });
    setPcdOption([]);
    setItemCode("");

    setPerGmtNetWeight(0);
    setPerBoxWeight(0);
    setPerCartonWeight(0);

    // loadCompany();

    loadUeQuantity();
    loadPcbQuantity();
    loadMeasurement();

    setData([]);
    setDetailData([]);
    setNewData([]);
    // setIsSubmitDisabled(true);
    // setBtnShowHide(false);
  };

  const changePcbQuantity = (value) => {
    var pcbQuantity = value == null ? "0" : value;
    var vPcsQuantity = oldPcsQuantity == null ? "0" : oldPcsQuantity;
    let vCartonQuantity = parseInt(vPcsQuantity) / parseInt(pcbQuantity);

    vCartonQuantity = Math.trunc(vCartonQuantity);
    vPcsQuantity = parseInt(pcbQuantity) * parseInt(vCartonQuantity);

    setPcsQuantity(parseInt(vPcsQuantity) ? parseInt(vPcsQuantity) : "0");
    setCartonQuantity(
      parseInt(vCartonQuantity) ? parseInt(vCartonQuantity) : "0"
    );
    setCheckPcsQuantity(
      parseInt(oldPcsQuantity) - parseInt(vPcsQuantity ? vPcsQuantity : 0)
    );

    if (PerBoxWeight && PerGmtNetWeight && pcbQuantity) {
      setPerCartonWeight(
        parseFloat(
          parseFloat(pcbQuantity) * parseFloat(PerGmtNetWeight) +
            parseFloat(PerBoxWeight)
        ).toFixed(3)
      );
    }

    //Calculation CBM
    var vCbm;
    var vTotalMeasurement;
    var vMeasurement = [];
    var vMeasurementLabel = selectedCartonMeasurement.label;

    vMeasurement = vMeasurementLabel.split(`*`);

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
      parseInt(vCartonQuantity ? vCartonQuantity : 0);
    setCbm(vCbm ? vCbm.toFixed(3) : "0");
  };

  const validationCheck = (value) => {
    var vPcsQuantity = value == null ? "0" : value;
    var pcbQuantity =
      selectedPcbQuantity.label == null ? "0" : selectedPcbQuantity.label;
    let vCartonQuantity = parseInt(vPcsQuantity) / parseInt(pcbQuantity);

    if (parseInt(vPcsQuantity) <= parseInt(oldPcsQuantity)) {
      if (Number.isInteger(vCartonQuantity)) {
        setBtnShowHide(false);
      } else {
        setBtnShowHide(true);
        toast.error(`Carton quantity has fraction value`);
      }
    }
  };

  const changePcsQuantity = (value) => {
    var vPcsQty = value ? value : 0;

    if (parseInt(vPcsQty) > 0) {
      if (parseInt(vPcsQty) > parseInt(oldPcsQuantity)) {
        setPcsQuantity(0);
        setCheckPcsQuantity(0);
        setBtnShowHide(true);
        toast.error(`PCS quantity greater than available quantity!!!`);
      } else {
        //debugger
        var vPcsQuantity = value == null ? "0" : value;
        var pcbQuantity =
          selectedPcbQuantity.label == null ? "0" : selectedPcbQuantity.label;
        let vCartonQuantity = parseInt(vPcsQuantity) / parseInt(pcbQuantity);

        // if(Number.isInteger(vCartonQuantity))
        // {
        vCartonQuantity = Math.trunc(vCartonQuantity);

        var vCheckPcsQuantity =
          parseInt(pcbQuantity) * parseInt(vCartonQuantity);
        setCheckPcsQuantity(
          parseInt(oldPcsQuantity) - parseInt(vCheckPcsQuantity)
        );

        setCartonQuantity(
          parseInt(vCartonQuantity) ? parseInt(vCartonQuantity) : "0"
        );

        //Calculation CBM
        var vCbm;
        var vTotalMeasurement;
        var vMeasurement = [];
        var vMeasurementLabel = selectedCartonMeasurement.label;

        vMeasurement = vMeasurementLabel.split(`*`);

        if (vMeasurement.length > 0) {
          for (var i = 0; i < vMeasurement.length; i++) {
            if (i == 0) {
              vTotalMeasurement = parseInt(vMeasurement[i]) / 100;
            } else {
              vTotalMeasurement =
                parseFloat(vTotalMeasurement) *
                (parseInt(vMeasurement[i]) / 100);
            }
          }
        } else {
          vTotalMeasurement = 0;
        }

        vCbm =
          parseFloat(vTotalMeasurement ? vTotalMeasurement : 0) *
          parseInt(vCartonQuantity ? vCartonQuantity : 0);
        setCbm(vCbm ? vCbm.toFixed(3) : "0");
        setBtnShowHide(false);
      }
    } else {
      setCheckPcsQuantity(parseInt(oldPcsQuantity));
    }
  };

  const changeMeasurement = (value) => {
    var vMeasurement = [];
    var vCartonQuantity = cartonQuantity ? cartonQuantity : 0;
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

  const handleRowAdd = () => {
    var errList = [];
    var duplicateList = [];
    var cartonSlNo = [];
    var tableRowData = {};
    setNewData([]);

    if (
      selectedSize.label == null ||
      selectedSize.label == "" ||
      selectedSize.label == "undefined" ||
      selectedSize.label == undefined
    ) {
      errList.push(`Error`);
    }

    if (
      selectedPcbQuantity.label == null ||
      selectedPcbQuantity.label == "" ||
      selectedPcbQuantity.label == "undefined" ||
      selectedPcbQuantity.label == undefined
    ) {
      errList.push(`Error`);
    }

    if (
      pcsQuantity == null ||
      pcsQuantity == "" ||
      pcsQuantity == "undefined" ||
      pcsQuantity == undefined ||
      pcsQuantity < 0
    ) {
      errList.push(`Error`);
    }

    if (
      selectedCartonMeasurement.label == null ||
      selectedCartonMeasurement.label == "" ||
      selectedCartonMeasurement.label == "undefined" ||
      selectedCartonMeasurement.label == undefined
    ) {
      errList.push(`Error`);
    }

    if (
      PerCartonWeight == null ||
      PerCartonWeight == "" ||
      PerCartonWeight == "undefined" ||
      PerCartonWeight == undefined ||
      PerCartonWeight <= 0
    ) {
      errList.push(`Error`);
    }

    if (errList.length == 0) {
      //debugger

      var vPcbQuantity = selectedPcbQuantity.label
        ? selectedPcbQuantity.label
        : "0";
      var vPcsQuantity = pcsQuantity ? pcsQuantity : 0;
      var vCartonQuantity = parseInt(vPcsQuantity) / parseInt(vPcbQuantity);

      if (Number.isInteger(vCartonQuantity)) {
        //Duplicate check
        for (var i = 0; i < data.length; i++) {
          if (data[i].size == selectedSize.label) {
            duplicateList.push(selectedSize.label);
          }
        }
        if (duplicateList.length == 0) {
          if (parseInt(pcsQuantity) <= parseInt(oldPcsQuantity)) {
            tableRowData.itemCode = itemCode;
            tableRowData.sizeId = selectedSize.value;
            tableRowData.size = selectedSize.label;
            tableRowData.pcbId = selectedPcbQuantity.value;
            tableRowData.pcb = selectedPcbQuantity.label;
            tableRowData.ueId = selectedUeQuantity.value;
            tableRowData.ue = selectedUeQuantity.label;
            tableRowData.pcsQuantity = pcsQuantity;
            tableRowData.cartonQuantity = cartonQuantity;
            tableRowData.cartonMeasurementId = selectedCartonMeasurement.value;
            tableRowData.cartonMeasurement = selectedCartonMeasurement.label;
            tableRowData.cbm = cbm;
            tableRowData.cartonSlNo = cartonSlNo;
            tableRowData.lineName = lineId;

            //
            tableRowData.buydate = selectedBuyDate.label
              ? selectedBuyDate.label
              : null;
            tableRowData.shipdate = selectedShipDate.label
              ? selectedShipDate.label
              : null;
            tableRowData.pcd = selectedPcd.label ? selectedPcd.label : null;
            tableRowData.protono = selectedProtoNo.label;
            tableRowData.setcode = selectedSetCode.label;
            tableRowData.destinationplace = destinationPlace.label;
            tableRowData.deliveryplace = deliveryPlace.label;
            tableRowData.itemNumber = selectedItemNumber.label;
            tableRowData.PerCartonWeight = PerCartonWeight;
            //
            // tableRowData.itemNumber = selectedItemNumber.label;

            newData.push(tableRowData);
            setData([...data, ...newData]);
            setDetailData([...data, ...newData]);

            //Total Quantity Calculation
            var vTotalPcsQuantity = pcsQuantity;
            var vTotalCartonQuantity = cartonQuantity;
            var vTotalCBM = cbm;

            if (data.length > 0) {
              for (var i = 0; i < data.length; i++) {
                vTotalPcsQuantity =
                  parseInt(vTotalPcsQuantity) +
                  (data[i].pcsQuantity ? parseInt(data[i].pcsQuantity) : 0);
                vTotalCartonQuantity =
                  parseInt(vTotalCartonQuantity) +
                  (data[i].cartonQuantity
                    ? parseInt(data[i].cartonQuantity)
                    : 0);
                vTotalCBM =
                  parseFloat(vTotalCBM) +
                  (data[i].cbm ? parseFloat(data[i].cbm) : 0);
              }
            }

            setTotalPcsQuantity(parseInt(vTotalPcsQuantity));
            setTotalCartonQuantity(parseInt(vTotalCartonQuantity));
            setTotalCBM(parseFloat(vTotalCBM).toFixed(3));

            //setItemCode("");
            selectedSize.value = "";
            selectedSize.label = "";
            selectedPcbQuantity.label = "";
            selectedPcbQuantity.value = "";
            selectedUeQuantity.label = "";
            selectedUeQuantity.value = "";
            setPcsQuantity(0);
            setCheckPcsQuantity(0);
            setCartonQuantity(0);
            setPreviousPackQty(0);
            setTotalPolyQty(0);
            setSampleSendQty(0);
            selectedCartonMeasurement.label = "";
            selectedCartonMeasurement.value = "";
            setItemNumberOption([]);
            setSelectedItemNumber({
              label: "",
              value: "",
            });
            setCbm(0);
            setLineId("");
            setPerGmtNetWeight(0);
            setPerBoxWeight(0);
            setPerCartonWeight(0);
            setIsSubmitDisabled(false);
            setPCsQtyDisplay(false);
          } else {
            toast.error(`PCS quantity greater than available quantity!!!`);
          }
        } else {
          toast.error(`Data already added!!!`);
        }
      } else {
        toast.error(`Carton quantity has fraction value`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const handleRowUpdate = (newData, oldData, resolve) => {
    //debugger
    var errorList = [];

    if (errorList.length < 1) {
      const dataUpdate = [...data];
      const index = oldData.tableData.id;

      dataUpdate[index] = newData;

      setData([...dataUpdate]);
      setDetailData([...dataUpdate]);

      //Total Quantity Calculation
      var vTotalPcsQuantity = newData.pcsQuantity;
      var vTotalCartonQuantity = newData.cartonQuantity;
      var vTotalCBM = newData.cbm;

      if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
          if (i !== oldData.tableData.id) {
            vTotalPcsQuantity =
              parseInt(vTotalPcsQuantity) +
              (data[i].pcsQuantity ? parseInt(data[i].pcsQuantity) : 0);
            vTotalCartonQuantity =
              parseInt(vTotalCartonQuantity) +
              (data[i].cartonQuantity ? parseInt(data[i].cartonQuantity) : 0);
            vTotalCBM =
              parseFloat(vTotalCBM) +
              (data[i].cbm ? parseFloat(data[i].cbm) : 0);
          }
        }
      }

      setTotalPcsQuantity(parseInt(vTotalPcsQuantity));
      setTotalCartonQuantity(parseInt(vTotalCartonQuantity));
      setTotalCBM(parseFloat(vTotalCBM).toFixed(3));

      toast.success("Updated");
      resolve();
    } else {
      toast.error(`Error!!!`);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    setDetailData([...dataDelete]);

    //Total Quantity Calculation
    var vTotalPcsQuantity = 0;
    var vTotalCartonQuantity = 0;
    var vTotalCBM = 0;

    if (data.length > 0) {
      for (var i = 0; i < data.length; i++) {
        if (i !== deletedData.tableData.id) {
          vTotalPcsQuantity =
            parseInt(vTotalPcsQuantity) +
            (data[i].pcsQuantity ? parseInt(data[i].pcsQuantity) : 0);
          vTotalCartonQuantity =
            parseInt(vTotalCartonQuantity) +
            (data[i].cartonQuantity ? parseInt(data[i].cartonQuantity) : 0);
          vTotalCBM =
            parseFloat(vTotalCBM) + (data[i].cbm ? parseFloat(data[i].cbm) : 0);
        }
      }
    }

    setTotalPcsQuantity(parseInt(vTotalPcsQuantity));
    setTotalCartonQuantity(parseInt(vTotalCartonQuantity));
    setTotalCBM(parseFloat(vTotalCBM).toFixed(3));

    toast.success("Successfully Deleted");
    resolve();
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

    //   editComponent: (rowData) => {
    //     return <input type="text" style={inputStyle} disabled />;
    //   },
    // },
    {
      title: "size",
      field: "size",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "ITEM NUMBER",
      field: "itemNumber",
    },
    {
      title: "LINE",
      field: "lineName",
    },
    {
      title: "pcb",
      field: "pcb",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "ue",
      field: "ue",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "PCS Quantity",
      field: "pcsQuantity",
    },
    {
      title: "Carton Quantity",
      field: "cartonQuantity",
    },
    {
      title: "carton Measurement",
      field: "cartonMeasurement",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "CBM",
      field: "cbm",
    },
    {
      title: "PER CARTON WEIGHT",
      field: "PerCartonWeight",
    },
    {
      title: "TOT CARTON WEIGHT",
      render: (rowData) => (
        <div>{rowData.PerCartonWeight * rowData.cartonQuantity}</div>
      ),
    },
  ];

  const postCartonSLNo = () => {
    const dataUpdate = [...dataCartonNo];
    console.log(dataUpdate);
    const index = dataUpdate[tableRowIndex].tableData.id;

    data[index].cartonSlNo = dataUpdate;
    sethandleShowCartonSlNo(false);
    setTableRowIndex(null);
  };

  var columns2 = [
    {
      title: "SL",
      field: "sl",
    },
    {
      title: "Packing Detail Id",
      field: "packingDetailId",
      render: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
      hidden: true,
    },
    {
      title: "Carton No",
      field: "cartonNo",
      render: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            name="cartonNo"
            defaultValue={props.cartonNo}
            onChange={(e) => {
              props.cartonNo = e.target.value;
            }}
            //value={cartonNoGen}
          />
        );
      },
    },
  ];

  const postAllData = () => {
    //
    setPackingMasterId("");
    var detailErrorList = [];
    var DetailArray = [];

    //
    if (data.length > 0) {
      data.forEach((data) => {
        if (
          data.size &&
          data.pcbId &&
          parseInt(data.pcsQuantity) > 0 &&
          parseInt(data.cartonQuantity) > 0 &&
          data.cartonMeasurementId
        ) {
          var check = 0;
        } else {
          detailErrorList.push(`Error`);
        }
      });

      if (detailErrorList.length == 0) {
        data?.forEach((data) => {
          DetailArray.push({
            id: 0,
            packingmasterid: 0,
            itemcode: data.itemCode,
            sizeid: data.size,
            pcbid: data.pcbId,
            ueid: data.ueId ? data.ueId : 0,
            pcsqty: data.pcsQuantity,
            cartonqty: data.cartonQuantity,
            cartonmeasurementaid: data.cartonMeasurementId,
            cbm: data.cbm ? parseFloat(data.cbm).toFixed(3) : 0,
            comments: "",
            linename: data.lineName,
            buydate: data.buydate ? data.buydate : null,
            shipdate: data.shipdate ? data.shipdate : null,
            pcd: data.pcd ? data.pcd : null,
            protono: data.protono,
            setcode: data.setcode,
            destinationplace: data.destinationplace,
            deliveryplace: data.deliveryplace,
            itemnumber: data.itemNumber,
            percartonweight: data.PerCartonWeight
              ? data.PerCartonWeight.toString()
              : "",
            active: 1,
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        });
      } else {
        toast.error(`Please Enter All Details Required Fields!!!`);
      }
    } else {
      setTimeout(function () {
        toast.error(`Details data not found!!!`);
      }, 800);
    }

    const masterData = {};

    masterData.id = 0;
    masterData.polycompanyid = selectedCompany.value;
    masterData.polyfloorname = selectedFloor.label;
    masterData.companyid = selectedPackingCompany.value;
    masterData.floorname = selectedPackingFloor.label;
    masterData.buyerid = selectedBuyer.value;
    masterData.buyername = selectedBuyer.label;
    masterData.seasonid = selectedSeason.value;
    masterData.seasonname = selectedSeason.label;
    masterData.styleid = selectedStyle.value;
    masterData.stylename = selectedStyle.label;
    masterData.operation = selectedOperation.label;
    masterData.pono = selectedPo.label;
    masterData.colorid = selectedColor.label;
    masterData.countryid = selectedCountry.value ? selectedCountry.value : 0;
    masterData.model = model;
    masterData.factoryaddress = null;
    masterData.deliveryaddress = deliveryAddress;
    masterData.description = description;
    masterData.comments = "";
    masterData.buydate = null;
    masterData.shipdate = null;
    masterData.pcd = null;
    masterData.protono = null;
    masterData.setcode = null;
    masterData.destinationplace = null;
    masterData.deliveryplace = null;
    masterData.itemnumber = null;
    masterData.packingdate = packingDate;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.polystatus = selectedPolyStatus.label;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    // Check master data
    if (
      masterData.buyerid &&
      masterData.seasonid &&
      masterData.styleid &&
      masterData.pono &&
      masterData.colorid &&
      masterData.companyid &&
      masterData.floorname &&
      masterData.packingdate &&
      masterData.polycompanyid &&
      masterData.polyfloorname
    ) {
      if (DetailArray.length > 0) {
        instance
          .post("Packing/CreateUpdateMaster", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              setPackingMasterId(vMasterId);
              setstickerBtnDisplay(true);
              toast.success(`Successfully Saved`);

              setTimeout(function () {
                resetForSubmit();
              }, 1000);
            } else {
              toast.error(`Data not saved`);
            }
          });
      } else {
        toast.error(`Details data not found`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const generatePackingSticker = () => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Finishing/PackingSticker/generatePackingSticker.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&MasterId=" +
      packingMasterId +
      "&IsAssort=" +
      IsAssort;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const postMeasurement = () => {
    const masterData = {};
    masterData.id = 0;
    masterData.Length = Length;
    masterData.Width = Width;
    masterData.Height = Height;
    masterData.Remarks = Remarks;
    var MeasurementLabel =
      parseFloat(masterData.Length).toFixed(2) +
      "*" +
      parseFloat(masterData.Width).toFixed(2) +
      "*" +
      parseFloat(masterData.Height).toFixed(2);

    const master = { ...masterData, ...globalValue };
    console.log(master);

    if (
      parseInt(masterData.Length) > 0 &&
      parseInt(masterData.Width) > 0 &&
      parseInt(masterData.Height) > 0
    ) {
      instance
        .post("Packing/AddUpdateMeasurement", JSON.stringify(master))
        .then((response) => {
          var resl = response.data.res;
          if (resl) {
            if (parseInt(resl)) {
              loadMeasurement();
              setSelectedCartonMeasurement({
                label: MeasurementLabel,
                value: parseInt(resl),
              });
              changeMeasurement(MeasurementLabel);

              resetMeasurementForm();
              toast.success(`Successfully Saved!!!`);

              setTimeout(function () {
                setlineResponsiblePersoNShowMeasurement(false);
              }, 1000);
            } else {
              toast.error(`Data Already Exists!!!`);
              //toast.error(resl);
            }
          } else {
            toast.error("Error Found!!!");
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please Enter All Required Fields!!!");
    }
  };

  const resetMeasurementForm = () => {
    $("#Length").val("");
    $("#Width").val("");
    $("#Height").val("");
    $("#Remarks").val("");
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
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setFloorOption([]);
                            setSelectedFloor({ label: "", value: "" });
                            setBuyerOption([]);
                            setSelectedBuyer({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setOperationOption([]);
                            setSelectedOperation({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });
                            setPcsQuantity(0);
                            setModel("");
                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });
                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedPcd({ label: "", value: "" });
                            setPcdOption([]);
                            setItemCode("");

                            setTableShowHide(false);
                            setData([]);
                            setTotalPcsQuantity(0);
                            setTotalCartonQuantity(0);
                            setTotalCBM(0);

                            setSelectedPcbQuantity({ label: "", value: "" });
                            setSelectedUeQuantity({ label: "", value: "" });
                            setSelectedCartonMeasurement({
                              label: "",
                              value: "",
                            });
                            setCbm("");
                            setOldPcsQuantity(0);
                            setPCsQtyDisplay(false);

                            setSelectedCounttry({ label: "", value: "" });
                            setLineId("");

                            loadFloor(e.value);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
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
                          options={floorOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setBuyerOption([]);
                            setSelectedBuyer({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setOperationOption([]);
                            setSelectedOperation({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });
                            setPcsQuantity(0);
                            setModel("");
                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });
                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedPcd({ label: "", value: "" });
                            setPcdOption([]);
                            setItemCode("");

                            setTableShowHide(false);
                            setData([]);
                            setTotalPcsQuantity(0);
                            setTotalCartonQuantity(0);
                            setTotalCBM(0);
                            setSelectedCounttry({ label: "", value: "" });
                            setLineId("");

                            setSelectedPcbQuantity({ label: "", value: "" });
                            setSelectedUeQuantity({ label: "", value: "" });
                            setSelectedCartonMeasurement({
                              label: "",
                              value: "",
                            });
                            setCbm("");
                            setOldPcsQuantity(0);
                            setPCsQtyDisplay(false);

                            loadBuyer(e.label);
                            setSelectedFloor({
                              label: e.label,
                              value: e.value,
                            });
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
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setOperationOption([]);
                            setSelectedOperation({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });
                            setPcsQuantity(0);
                            setModel("");
                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });
                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedPcd({ label: "", value: "" });
                            setPcdOption([]);
                            setItemCode("");

                            setTableShowHide(false);
                            setData([]);
                            setTotalPcsQuantity(0);
                            setTotalCartonQuantity(0);
                            setTotalCBM(0);
                            setSelectedCounttry({ label: "", value: "" });
                            setLineId("");

                            setSelectedPcbQuantity({ label: "", value: "" });
                            setSelectedUeQuantity({ label: "", value: "" });
                            setSelectedCartonMeasurement({
                              label: "",
                              value: "",
                            });
                            setCbm("");
                            setOldPcsQuantity(0);
                            setPCsQtyDisplay(false);

                            handleChangeBuyer(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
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
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setOperationOption([]);
                              setSelectedOperation({ label: "", value: "" });
                              setPoOption([]);
                              setSelectedPo({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });
                              setPcsQuantity(0);
                              setModel("");
                              setShipDateOption([]);
                              setSelectedShipDate({ label: "", value: "" });
                              setShipDateOption([]);
                              setSelectedShipDate({ label: "", value: "" });
                              setProtoNoOption([]);
                              setSelectedProtoNo({ label: "", value: "" });
                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setSetCodeOption([]);
                              setSelectedSetCode({ label: "", value: "" });
                              setSelectedBuyDate({ label: "", value: "" });
                              setBuyDateOption([]);
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setItemCode("");

                              setTableShowHide(false);
                              setData([]);
                              setTotalPcsQuantity(0);
                              setTotalCartonQuantity(0);
                              setTotalCBM(0);
                              setSelectedCounttry({ label: "", value: "" });
                              setLineId("");

                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedUeQuantity({ label: "", value: "" });
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCbm("");
                              setOldPcsQuantity(0);
                              setPCsQtyDisplay(false);

                              handleChangeSeason(e.value);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setPoOption([]);
                              setSelectedPo({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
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
            </div>

            <div className="form-row">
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
                              setItemNumberOption([]),
                              setSelectedItemNumber({ label: "", value: "" }),
                              setOperationOption([]),
                              setSelectedOperation({ label: "", value: "" }),
                              setPoOption([]),
                              setSelectedPo({ label: "", value: "" }),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setSizeOption([]),
                              setSelectedSize({ label: "", value: "" }),
                              setPcsQuantity(0),
                              setModel(""),
                              setShipDateOption([]),
                              setSelectedShipDate({ label: "", value: "" }),
                              setProtoNoOption([]),
                              setSelectedProtoNo({ label: "", value: "" }),
                              setDestinationPlaceOption([]),
                              setDestinationPlace({ label: "", value: "" }),
                              setDeliveryPlaceOption([]),
                              setDeliveryPlace({ label: "", value: "" }),
                              setSetCodeOption([]),
                              setSelectedSetCode({ label: "", value: "" }),
                              setSelectedBuyDate({ label: "", value: "" }),
                              setBuyDateOption([]),
                              setSelectedPcd({ label: "", value: "" }),
                              setPcdOption([]),
                              setItemCode(""),

                              setData([]),
                              setTotalPcsQuantity(0),
                              setTotalCartonQuantity(0),
                              setTotalCBM(0),
                              setSelectedPcbQuantity({ label: "", value: "" }),
                              setSelectedUeQuantity({ label: "", value: "" }),
                              setCartonQuantity(""),
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              }),
                              setCbm(""),
                              setOldPcsQuantity(0),
                              setPCsQtyDisplay(false),
                              setTableShowHide(false),

                              setSelectedCounttry({ label: "", value: "" }),
                              setLineId(""),

                              handleChangeStyle(val.value),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),

                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" })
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
                              setItemNumberOption([]),
                              setSelectedItemNumber({ label: "", value: "" }),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setSizeOption([]),
                              setSelectedSize({ label: "", value: "" }),
                              setPcsQuantity(0),
                              setModel(""),
                              setShipDateOption([]),
                              setSelectedShipDate({ label: "", value: "" }),
                              setProtoNoOption([]),
                              setSelectedProtoNo({ label: "", value: "" }),
                              setDestinationPlaceOption([]),
                              setDestinationPlace({ label: "", value: "" }),
                              setDeliveryPlaceOption([]),
                              setDeliveryPlace({ label: "", value: "" }),
                              setSetCodeOption([]),
                              setSelectedSetCode({ label: "", value: "" }),
                              setSelectedBuyDate({ label: "", value: "" }),
                              setBuyDateOption([]),
                              setSelectedPcd({ label: "", value: "" }),
                              setPcdOption([]),
                              setItemCode(""),

                              setTableShowHide(false),
                              setData([]),
                              setTotalPcsQuantity(0),
                              setTotalCartonQuantity(0),
                              setTotalCBM(0),

                              setSelectedPcbQuantity({ label: "", value: "" }),
                              setSelectedUeQuantity({ label: "", value: "" }),
                              setCartonQuantity(""),
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              }),
                              setCbm(""),
                              setOldPcsQuantity(0),
                              setPCsQtyDisplay(false),

                              setSelectedCounttry({ label: "", value: "" }),
                              setLineId(""),

                              handleChangePo(val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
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
                              setItemNumberOption([]),
                              setSelectedItemNumber({ label: "", value: "" }),
                              setSizeOption([]),
                              setSelectedSize({ label: "", value: "" }),
                              setPcsQuantity(0),
                              setModel(""),
                              setTableShowHide(false),
                              setSelectedCounttry({ label: "", value: "" }),
                              setLineId(""),
                              setSelectedPcbQuantity({ label: "", value: "" }),
                              setSelectedUeQuantity({ label: "", value: "" }),
                              setCartonQuantity(""),
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              }),
                              setCbm(""),
                              setOldPcsQuantity(0),
                              setPCsQtyDisplay(false),
                              setShipDateOption([]),
                              setSelectedShipDate({ label: "", value: "" }),
                              setProtoNoOption([]),
                              setSelectedProtoNo({ label: "", value: "" }),
                              setDestinationPlaceOption([]),
                              setDestinationPlace({ label: "", value: "" }),
                              setDeliveryPlaceOption([]),
                              setDeliveryPlace({ label: "", value: "" }),
                              setSetCodeOption([]),
                              setSelectedSetCode({ label: "", value: "" }),
                              setSelectedBuyDate({ label: "", value: "" }),
                              setBuyDateOption([]),
                              setSelectedPcd({ label: "", value: "" }),
                              setPcdOption([]),
                              setItemCode(""),

                              setData([]),
                              setTotalPcsQuantity(0),
                              setTotalCartonQuantity(0),
                              setTotalCBM(0),
                              getShipDate(val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.value,
                              })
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
                            setSelectedShipDate({
                              label: e.label,
                              value: e.label,
                            });
                            setTableShowHide(false);
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });
                            setPcsQuantity(0);
                            setModel("");
                            setSelectedCounttry({ label: "", value: "" });
                            setLineId("");
                            setSelectedPcbQuantity({ label: "", value: "" });
                            setSelectedUeQuantity({ label: "", value: "" });
                            setCartonQuantity("");
                            setSelectedCartonMeasurement({
                              label: "",
                              value: "",
                            });
                            setCbm("");
                            setOldPcsQuantity(0);
                            setPCsQtyDisplay(false);
                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedPcd({ label: "", value: "" });
                            setPcdOption([]);
                            setItemCode("");
                            setData([]);
                            setTotalPcsQuantity(0);
                            setTotalCartonQuantity(0);
                            setTotalCBM(0);

                            handleChangeShipDate(e.label);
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
            </div>
            <div className="form-row">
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
                              setSelectedBuyDate({
                                label: e.label,
                                value: e.label,
                              });
                              setTableShowHide(false);
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });
                              setPcsQuantity(0);
                              setModel("");
                              setSelectedCounttry({ label: "", value: "" });
                              setLineId("");
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedUeQuantity({ label: "", value: "" });
                              setCartonQuantity("");
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCbm("");
                              setOldPcsQuantity(0);
                              setPCsQtyDisplay(false);
                              setProtoNoOption([]);
                              setSelectedProtoNo({ label: "", value: "" });
                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setSetCodeOption([]);
                              setSelectedSetCode({ label: "", value: "" });
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setItemCode("");
                              setData([]);
                              setTotalPcsQuantity(0);
                              setTotalCartonQuantity(0);
                              setTotalCBM(0);

                              handleChangeBuyDate(e.label);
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
                    <label className="col-md-4 control-label">Proto No:</label>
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
                              setSelectedProtoNo({
                                label: e.label,
                                value: e.label,
                              });
                              setTableShowHide(false);
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });
                              setPcsQuantity(0);
                              setModel("");
                              setSelectedCounttry({ label: "", value: "" });
                              setLineId("");
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedUeQuantity({ label: "", value: "" });
                              setCartonQuantity("");
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCbm("");
                              setOldPcsQuantity(0);
                              setPCsQtyDisplay(false);
                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setSetCodeOption([]);
                              setSelectedSetCode({ label: "", value: "" });
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setItemCode("");
                              setData([]);
                              setTotalPcsQuantity(0);
                              setTotalCartonQuantity(0);
                              setTotalCBM(0);

                              handleChangeProtoNo(e.label);
                            }}
                            value={{
                              value: selectedProtoNo.label,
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

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Set Code:</label>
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
                              setSelectedSetCode({
                                label: e.label,
                                value: e.label,
                              });
                              setTableShowHide(false);
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });
                              setPcsQuantity(0);
                              setModel("");
                              setSelectedCounttry({ label: "", value: "" });
                              setLineId("");
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedUeQuantity({ label: "", value: "" });
                              setCartonQuantity("");
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCbm("");
                              setOldPcsQuantity(0);
                              setPCsQtyDisplay(false);
                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setItemCode("");
                              setData([]);
                              setTotalPcsQuantity(0);
                              setTotalCartonQuantity(0);
                              setTotalCBM(0);

                              handleChangeSetCode(e.label);
                            }}
                            value={{
                              value: selectedSetCode.label,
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
                    <label className="col-md-4 control-label">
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
                            options={destinationPlaceOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setDestinationPlace({
                                label: e.label,
                                value: e.label,
                              });
                              setTableShowHide(false);
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });
                              setPcsQuantity(0);
                              setModel("");
                              setSelectedCounttry({ label: "", value: "" });
                              setLineId("");
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedUeQuantity({ label: "", value: "" });
                              setCartonQuantity("");
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCbm("");
                              setOldPcsQuantity(0);
                              setPCsQtyDisplay(false);
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setItemCode("");
                              setData([]);
                              setTotalPcsQuantity(0);
                              setTotalCartonQuantity(0);
                              setTotalCBM(0);
                              setPerCartonWeight(0);

                              handleChangeDestinationPlace(e.label);
                            }}
                            value={{
                              value: destinationPlace.label,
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
                              setDeliveryPlace({
                                label: e.label,
                                value: e.label,
                              });
                              setTableShowHide(false);
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });
                              setPcsQuantity(0);
                              setModel("");
                              setSelectedCounttry({ label: "", value: "" });
                              setLineId("");
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedUeQuantity({ label: "", value: "" });
                              setCartonQuantity("");
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCbm("");
                              setOldPcsQuantity(0);
                              setPCsQtyDisplay(false);
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setItemCode("");
                              setData([]);
                              setTotalPcsQuantity(0);
                              setTotalCartonQuantity(0);
                              setTotalCBM(0);
                            }}
                            value={{
                              value: deliveryPlace.label,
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
                      }}
                      ref={register}
                      disabled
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
                      Packing Company:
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
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedPackingCompany({
                              label: e.label,
                              value: e.value,
                            });

                            setPackingFloorOption([]);
                            setSelectedPackingFloor({ label: "", value: "" });
                            loadPolyFloor(e.label);
                            setData([]);
                          }}
                          value={{
                            value: selectedPackingCompany.value,
                            label: selectedPackingCompany.label,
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
                    <label
                      className="control-label required"
                      style={{ color: "blue", fontSize: "12px" }}
                    >
                      Packing Floor:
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
                          options={packingFloorOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedPackingFloor({
                              label: e.label,
                              value: e.value,
                            });
                            setData([]);
                          }}
                          value={{
                            value: selectedPackingFloor.value,
                            label: selectedPackingFloor.label,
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Poly Status:</label>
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
                          options={polyStatus}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedPolyStatus({
                              label: e.label,
                              value: e.value,
                            });
                            setTableShowHide(false);
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setLineId("");
                            setSelectedUeQuantity({ label: "", value: "" });
                            setSelectedPcbQuantity({ label: "", value: "" });
                            setPcsQuantity(0);
                            setCartonQuantity("");
                            setSelectedCartonMeasurement({
                              label: "",
                              value: "",
                            });
                            setCbm("");
                            setPerCartonWeight(0);
                            setModel("");
                            setOldPcsQuantity(0);
                            setPCsQtyDisplay(false);
                            setItemCode("");
                            setTotalPcsQuantity(0);
                            setTotalCartonQuantity(0);
                            setTotalCBM(0);
                            setData([]);
                          }}
                          value={{
                            value: selectedPolyStatus.value,
                            label: selectedPolyStatus.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-9">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button className="btn btn-primary" onClick={loadSizeData}>
                      <i className="fa fa-search"></i>Find
                    </button>
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat "> </i> Reset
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
      </div>
      {tableShowHide && (
        <div>
          <div className="card">
            <div>
              <div
                className="card-body"
                style={{ backgroundColor: "#D3ECA7", paddingTop: "5px" }}
              >
                <div className="form-row">
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4  control-label required">
                          Size :
                        </label>
                        <div className="col-md-8 ">
                          <Controller
                            control={control}
                            name="size"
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
                                options={sizeOption ? sizeOption : []}
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    setSelectedSize({
                                      label: val.label,
                                      value: val.value,
                                    }),
                                    setItemNumberOption([]),
                                    setSelectedItemNumber({
                                      label: "",
                                      value: "",
                                    }),
                                    setLineId(""),
                                    setPcsQuantity(0),
                                    setSelectedPcbQuantity({
                                      label: "",
                                      value: "",
                                    }),
                                    setSelectedUeQuantity({
                                      label: "",
                                      value: "",
                                    }),
                                    setCartonQuantity(""),
                                    setSelectedCartonMeasurement({
                                      label: "",
                                      value: "",
                                    }),
                                    setCbm(""),
                                    setOldPcsQuantity(0),
                                    setPerGmtNetWeight(0),
                                    setPerBoxWeight(0),
                                    setPerCartonWeight(0),
                                    setPCsQtyDisplay(false),
                                    getPpcQuantity(val.value, val.label)
                                  )
                                }
                                value={{
                                  label: selectedSize.label,
                                  value: selectedSize.value,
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
                                  onChange(e.label, e.value);
                                  setSelectedItemNumber({
                                    label: e.label,
                                    value: e.value,
                                  });

                                  setPcsQuantity(0);
                                  setLineId("");
                                  setSelectedPcbQuantity({
                                    label: "",
                                    value: "",
                                  });
                                  setSelectedUeQuantity({
                                    label: "",
                                    value: "",
                                  });
                                  setCartonQuantity("");
                                  setSelectedCartonMeasurement({
                                    label: "",
                                    value: "",
                                  });
                                  setCbm("");
                                  setPerGmtNetWeight(0);
                                  setPerBoxWeight(0);
                                  setPerCartonWeight(0);
                                  setOldPcsQuantity(0);
                                  setPCsQtyDisplay(false);

                                  handleChangeItemNumber(e.label);
                                }}
                                value={{
                                  value: selectedItemNumber.label,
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
                        <label className="col-md-4 control-label">Line:</label>
                        <div className="col-md-7">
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
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-3 text-right">
                        <label className="control-label">UE:</label>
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
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={ueQuantityOption ? ueQuantityOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedUeQuantity({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedUeQuantity.label,
                                value: selectedUeQuantity.value,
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
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Per Cnt PCS (PCB):
                        </label>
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
                              options={
                                pcbQuantityOption ? pcbQuantityOption : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedPcbQuantity({
                                    label: val.label,
                                    value: val.value,
                                  }),
                                  changePcbQuantity(val.label)
                                )
                              }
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
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          Tot PCS Qty:
                        </label>
                        <div className="col-md-8">
                          <input
                            autocomplete="off"
                            type="number"
                            style={inputStyle}
                            name="pcsQuantity"
                            id="pcsQuantity"
                            min="0"
                            step="1"
                            value={pcsQuantity || ""}
                            ref={register({ required: true })}
                            onBlur={(e) => {
                              validationCheck(e.target.value);
                            }}
                            onChange={(e) => {
                              setPcsQuantity(e.target.value);
                              changePcsQuantity(e.target.value);
                              if (
                                PerBoxWeight &&
                                PerGmtNetWeight &&
                                selectedPcbQuantity.label
                              ) {
                                setPerCartonWeight(
                                  parseFloat(
                                    parseFloat(selectedPcbQuantity.label) *
                                      parseFloat(PerGmtNetWeight) +
                                      parseFloat(PerBoxWeight)
                                  ).toFixed(3)
                                );
                              }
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
                          Carton Quantity:
                        </label>
                        <div className="col-md-7">
                          <input
                            autocomplete="off"
                            type="number"
                            style={inputStyle}
                            name="cartonQuantity"
                            id="cartonQuantity"
                            min="0"
                            step="1"
                            value={cartonQuantity || ""}
                            ref={register({ required: true })}
                            onChange={(e) => {
                              setCartonQuantity(e.target.value);
                            }}
                            readOnly
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">
                          MS. Unit:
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
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={
                                cartonMeasurementOption
                                  ? cartonMeasurementOption
                                  : []
                              }
                              onChange={(val) => {
                                setSelectedCartonMeasurement({
                                  label: val.label,
                                  value: val.value,
                                });
                                changeMeasurement(val.label);
                                GetBoxWeight(val.value);
                              }}
                              value={{
                                label: selectedCartonMeasurement.label,
                                value: selectedCartonMeasurement.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>

                      <div
                        className="col-lg-1 text-center"
                        style={{ paddingLeft: "0px" }}
                      >
                        <button
                          className="btn btn-info"
                          onClick={(e) => {
                            setlineResponsiblePersoNShowMeasurement(true);
                          }}
                        >
                          {" "}
                          <i className="fa fa-plus"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label">CBM:</label>
                        <div className="col-md-8">
                          <input
                            autocomplete="off"
                            type="number"
                            style={inputStyle}
                            name="cbm"
                            id="cbm"
                            min="0"
                            step="1"
                            value={cbm || ""}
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
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          Per Carton Weight (KG):
                        </label>
                        <div className="col-md-8">
                          <input
                            autocomplete="off"
                            type="number"
                            style={inputStyle}
                            name="weight"
                            id="weight"
                            min="0"
                            step="1"
                            value={PerCartonWeight || ""}
                            ref={register({ required: true })}
                            onChange={(e) => {
                              setPerCartonWeight(e.target.value);
                            }}
                            readOnly
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <div className="col-md-4 d-md-flex justify-content-md-end">
                          <button
                            disabled={btnShowHide}
                            id="btnAddNew"
                            className="btn bg-primary text-white"
                            style={{
                              padding: "7px",
                              //,marginRight: "45px",
                            }}
                            type="button"
                            onClick={handleRowAdd}
                          >
                            <i className="fa fa-plus-circle"></i>Add List
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  {pcsQtyDisplay && (
                    <div
                      className="form-group col-md-3 bg-warning"
                      style={{ borderRadius: "4px", padding: "7px" }}
                    >
                      <div className="form-row">
                        <div className="col-md-3">
                          <p>OrdQty: {orderQty ? orderQty : 0}</p>
                        </div>
                        <div className="col-md-3">
                          Poly: {TotalPolyQty ? TotalPolyQty : 0}
                        </div>{" "}
                        <div className="col-md-3">
                          Pack: {PreviousPackQty ? PreviousPackQty : 0}
                        </div>
                        <div className="col-md-3">
                          SmpSend: {sampleSendQty ? sampleSendQty : 0}
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="col-md-3">
                          AvailQty: {checkPcsQuantity ? checkPcsQuantity : 0}
                        </div>{" "}
                        <div className="col-md-5">
                          PerGmtW: {PerGmtNetWeight ? PerGmtNetWeight : 0}
                        </div>
                        <div className="col-md-4">
                          CtnWeight: {PerBoxWeight ? PerBoxWeight : 0}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title="Packing Details"
                icons={tableIcons}
                data={data}
                style={{
                  boxShadow: "none",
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
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
                editable={{
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                        handleRowDelete(deleteData, resolve);
                        resolve();
                      }, 700);
                    }),
                }}
              />
            </Grid>
          </Grid>
          <div>
            <div
              className="card-body"
              style={{
                backgroundColor: "#FFFFFF",
                paddingTop: "20px",
                paddingBottom: "1px",
              }}
            >
              <div className="form-row">
                <div className="row col-md-12">
                  <div className="col-md-4"></div>
                  <div className="col-md-8">
                    <div className="row col-md-12">
                      <div className="row col-md-3">
                        <div className="col-md-5 text-left font-weight-bold text-primary">
                          <label className="control-label">Total :</label>
                        </div>
                        <div className="col-md-6 text-left font-weight-bold">
                          <label className="control-label">
                            {totalPcsQuantity}
                          </label>
                        </div>
                      </div>
                      <div className="row col-md-2">
                        <div className="col-md-5 text-left font-weight-bold">
                          <label className="control-label">
                            {totalCartonQuantity}
                          </label>
                        </div>
                      </div>
                      <div className="row col-md-5">
                        <div className="col-md-7 text-left text-danger">
                          <label className="control-label"></label>
                        </div>
                        <div className="col-md-3 text-left font-weight-bold">
                          <label className="control-label">{totalCBM}</label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="form-row justify-content-end">
              <div className="form-group col-md-4 justify-content-end">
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
                    Submit
                  </button>
                  {stickerBtnDisplay && (
                    <button
                      type="button"
                      className="btn btn-warning btn-lg rounded-2 font-weight-bold text-dark"
                      onClick={generatePackingSticker}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Generate Sticker"
                    >
                      {" "}
                      Generate Sticker
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Measuremnet */}
      <React.Fragment>
        <Modal
          show={lineResponsiblePersoNShowMeasurement}
          onHide={handleCloseMeasurement}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setlineResponsiblePersoNShowMeasurement(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Measurement Create</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="col-md-12">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Length:</label>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="number"
                      style={inputStyle}
                      id="Length"
                      name="Length"
                      placeholder="Enter Length"
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setLength(e.target.value);
                      }}
                    />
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
                        Width:
                      </label>
                      <div className="col-md-8 ">
                        <input
                          autocomplete="off"
                          type="number"
                          id="Width"
                          style={inputStyle}
                          name="Width"
                          placeholder="Enter Width"
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setWidth(e.target.value);
                          }}
                        />
                      </div>
                    </div>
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
                        Height:
                      </label>
                      <div className="col-md-8 ">
                        <input
                          autocomplete="off"
                          type="number"
                          id="Height"
                          style={inputStyle}
                          name="Height"
                          placeholder="Enter Height"
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setHeight(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Remarks:
                      </label>
                      <div className="col-md-8 ">
                        <input
                          autocomplete="off"
                          type="text"
                          id="Remarks"
                          style={inputStyle}
                          name="Remarks"
                          placeholder="Enter Remarks"
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setRemarks(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={postMeasurement}>
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setlineResponsiblePersoNShowMeasurement(false)}
            >
              Close
            </Button>

            <Button variant="danger" onClick={resetMeasurementForm}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      {/* Create Carton No */}
      <React.Fragment>
        <Modal
          show={handleShowCartonSlNo}
          onHide={handleCloseCartonSlNo}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => {
              sethandleShowCartonSlNo(false);
            }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Carton No Create</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={columns2}
                  title="Packing Details"
                  icons={tableIcons}
                  data={dataCartonNo}
                  style={{
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  options={{
                    exportButton: false,
                    exportAllData: true,
                    paging: false,
                    search: false,
                    toolbar: false,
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
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={postCartonSLNo}>
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => sethandleShowCartonSlNo(false)}
            >
              Close
            </Button>

            <Button variant="danger">Reset</Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default PackingCreate;
