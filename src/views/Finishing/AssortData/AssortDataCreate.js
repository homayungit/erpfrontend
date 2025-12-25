import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";
import ReportBaseURL from "src/axios/ReportUrl";
import jwt_decode from "jwt-decode";
import $ from "jquery";

// require("./styles2.css");

function AssortDataCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "36px",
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

  const backToList = () => {
    history.goBack();
    reset();
  };

  //Create Carton No
  const [pcbQuantityOption, setPcbQuantityOption] = useState([]);
  const [selectedPcbQuantity, setSelectedPcbQuantity] = useState({
    label: "",
    value: "",
  });
  const [orderQty, setOrderQty] = useState(0);

  const [pcsQuantity, setPcsQuantity] = useState(0);
  const [cartonQuantity, setCartonQuantity] = useState(0);

  //Create Measuremnet
  const [selectedCartonMeasurement, setSelectedCartonMeasurement] = useState({
    label: "",
    value: "",
  });
  const [fixedCtnQty, setFixedCtnQty] = useState(0);
  const [ctnQtyNew, setCtnQtyNew] = useState(0);

  const [cartonMeasurementOption, setCartonMeasurementOption] = useState([]);

  const [Length, setLength] = useState(0);
  const [Width, setWidth] = useState(0);
  const [Height, setHeight] = useState(0);
  const [Remarks1, setRemarks1] = useState("");
  const [
    lineResponsiblePersoNShowMeasurement,
    setlineResponsiblePersoNShowMeasurement,
  ] = useState(false);
  const handleCloseMeasurement = () => setShowMeasurement(false);
  const [showMeasurement, setShowMeasurement] = useState(false);

  const [handleShowCartonSlNo, sethandleShowCartonSlNo] = useState(false);
  const handleCloseCartonSlNo = () => setShowCartonSlNo(false);
  const [showCartonSlNo, setShowCartonSlNo] = useState(false);
  const [cartonNoGen, setCartonNoGen] = useState("");

  const [dataCartonNo, setDataCartonNo] = useState([]);
  const [dataNewCartonNo, setdataNewCartonNo] = useState([]);
  const [tableRowIndex, setTableRowIndex] = useState(null);
  const [stickerBtnDisplay, setstickerBtnDisplay] = useState(false);
  const [assortMasterId, setAssortMasterId] = useState();
  const [pcsQtyDisplay, setPCsQtyDisplay] = useState(false);
  const [pcsQtyDisplay1, setPCsQtyDisplay1] = useState(false);
  const [checkPcsQuantity, setCheckPcsQuantity] = useState(0);
  const [checkPerCtnPcsQuantity, setCheckPerCtnPcsQuantity] = useState(0);
  const [checkCartonQuantity, setCheckCartonQuantity] = useState(0);
  const [PreviousPackQty, setPreviousPackQty] = useState(0);
  const [TotalPolyQty, setTotalPolyQty] = useState(0);
  const [sampleSendQty, setSampleSendQty] = useState(0);
  const [isDisabled, setIsDisabled] = useState("disabled");
  const [addIsDisabled, setAddIsDisabled] = useState("disabled");
  const [isSubmitDisabled, setIsSubmitDisabled] = useState("disabled");
  const [sizeDetails, setSizeDetails] = useState([]);
  const [model, setModel] = useState("");
  const [date, setDate] = useState("");
  const [remarks, setRemarks] = useState("");

  const [iserror, setIserror] = useState(false);
  const [detailsData, setdetailsData] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [totalPcsQty, setTotalPcsQty] = useState(null);
  const [totalDisplay, setTotalDisplay] = useState(false);

  const [destinationOption, setDestinationOption] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState({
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

  const [yearValue, setYearValue] = useState(null);
  const [selectedYear, setSelecteYear] = useState({
    label: "",
    value: "",
  });

  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [lineOption, setLineOption] = useState([]);
  const [selectedLine, setSelectedLine] = useState({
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

  const [data1, setData1] = useState([]);

  const [data2, setData2] = useState([]);

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [rowNumber, setRowNumber] = useState(0);

  const [ctnQty, setCtnQty] = useState(null);
  const [pcbQty, setPcbQty] = useState(null);
  const [l, setL] = useState(null);
  const [w, setW] = useState(null);
  const [h, setH] = useState(null);
  const [cbm, setCbm] = useState(0.0);

  const [size, setSize] = useState(null);
  const [pcsQty, setPcsQty] = useState(null);
  const [perCtnPcQty, setPerCtnPcQty] = useState(null);

  const [operationOption, setOperationOption] = useState([]);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  // const [polyStatus] = useState([
  //   {
  //     label: "Full Poly",
  //     value: "Full Poly",
  //   },
  //   {
  //     label: "Without Accessories",
  //     value: "Without Accessories",
  //   },
  // ]);

  // const [selectedPolyStatus, setSelectedPolyStatus] = useState({
  //   label: "Full Poly",
  //   value: "Full Poly",
  // });
  const [lineId, setLineId] = useState();

  const [factoryAddress, setFactoryAddress] = useState(
    "Snowtex Outerwear Ltd. B 65/3, Lakuriapara, Dhulivita, Dhamrai, Dhaka-1350."
  );
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [description, setDescription] = useState("");

  const [tableShowHide, setTableShowHide] = useState(false);

  const [currentDate, setCurrentDate] = useState(null);
  const [packingDate, setPackingDate] = useState(null);
  const [PerCartonWeight, setPerCartonWeight] = useState("");
  const [PerGmtNetWeight, setPerGmtNetWeight] = useState(0);
  const [TotalPerGmtNetWeight, setTotalPerGmtNetWeight] = useState(0);
  const [PerBoxWeight, setPerBoxWeight] = useState("");
  const [ctnBoxNo, setCtnBoxNo] = useState("");

  useEffect(() => {
    loadCompany();
    getDate();
    loadPcbQuantity();
    loadMeasurement();
  }, []);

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
    //debugger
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

  const loadAssortFloor = (companyid) => {
    //debugger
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
    setCartonMeasurementOption([]);
    setSelectedCartonMeasurement({ label: "", value: "" });

    return instance
      .post(`PolyPackCommon/get_fin_packing_measurement`)
      .then((res) => setCartonMeasurementOption(res.data.res));
  };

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

          if (res.data.res[0].value && TotalPerGmtNetWeight) {
            setPerCartonWeight(
              parseFloat(
                parseFloat(TotalPerGmtNetWeight) +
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

  const changePcbQuantity = (value) => {
    var pcbQuantity = value == null ? "0" : value;
    var vPcsQuantity = totalPcsQty == null ? "0" : totalPcsQty;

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
      parseInt(fixedCtnQty ? fixedCtnQty : 0);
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

    //Get buy date option
    instance
      .post(`Assort/get_poly_buy_date`, JSON.stringify(getDataByShipdate))
      .then((res) => {
        setBuyDateOption(res.data.res);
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
    setData1([]);
    setCtnQty(0);
    setPcbQty(0);
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSizeValue([]);
    setSelectedSize({ label: "", value: "" });
    setLineId("");
    setPcsQty(0);
    setPerCtnPcQty(0);
    setPerCartonWeight(0);
    setPerGmtNetWeight(0);
    setTotalPerGmtNetWeight(0);
    setPerBoxWeight(0);
    setTotalPcsQty(0);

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
      if (selectedAssortCompany.value && selectedAssortFloor.label) {
        //Get color option
        instance
          .post(`Assort/get_poly_color`, JSON.stringify(getData))
          .then((res) => {
            setColorOption(res.data.res);
            setTableShowHide(true);
          });
      } else {
        toast.error(`Please select poly company & floor`);
      }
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

  const loadDestination = () => {
    setDestinationOption([]);
    setSelectedDestination({ label: "", value: "" });

    return instance.post("PolyPackCommon/get_ppc_destination").then((res) => {
      setDestinationOption(res.data.res);
    });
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

  const getPpcQuantity = (label, value) => {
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
      // polystatus: selectedPolyStatus.label,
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
      .post(`Assort/get_poly_item_number`, JSON.stringify(getData))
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
            .post("Assort/get_ppc_quantity", JSON.stringify(getData))
            .then((res) => {
              var result = JSON.parse(res.data.res);

              if (result !== null) {
                setCheckPcsQuantity(result[0].ProductionQty);
                setPreviousPackQty(result[0].PreviousPackQty);
                setTotalPolyQty(result[0].PolyQty);
                setSampleSendQty(result[0].SampleQty);
                setPerGmtNetWeight(result[0].GmtNetWeight);
                setPCsQtyDisplay(true);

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

  const calculateCbm = (qty, l, w, h) => {
    // var qty = qty;
    var length = l / 100;
    var width = w / 100;
    var height = h / 100;

    var CalculatedCbm = qty * length * width * height;

    setCbm(CalculatedCbm);
  };

  const checkMasterData = () => {
    if (
      // selectedCompany.value &&
      // selectedFloor.label &&
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedPo.label &&
      selectedShipDate.label &&
      packingDate
    ) {
      return true;
    } else {
      return false;
    }
  };

  var totalQty1 = 0;

  const handleRowAdd1 = (value) => {
    let errorList = [];
    var tableRowData1 = {};

    if (
      selectedColor.label === "" ||
      selectedColor.label === "undefined" ||
      selectedColor.label === undefined
    ) {
      errorList.push("Please Enter Color");
    }

    if (
      selectedSize.label === "" ||
      selectedSize.label === "undefined" ||
      selectedSize.label === undefined
    ) {
      errorList.push("Please Enter selectedSize");
    }

    if (
      pcsQty === "" ||
      pcsQty === "undefined" ||
      pcsQty === undefined ||
      pcsQty < 1
    ) {
      errorList.push("Please Enter pcsQty");
    }
    if (
      perCtnPcQty === "" ||
      perCtnPcQty === "undefined" ||
      perCtnPcQty === undefined ||
      perCtnPcQty < 1
    ) {
      errorList.push("Please Enter Per Ctn Pcs Quantity");
    }

    if (errorList.length < 1) {
      if (pcsQty <= checkPcsQuantity) {
        setFixedCtnQty((f) => ctnQtyNew);

        tableRowData1.color = selectedColor.label;
        tableRowData1.sizeTable = selectedSize.label;
        tableRowData1.buydate = selectedBuyDate.label
          ? selectedBuyDate.label
          : null;
        tableRowData1.pcd = selectedPcd.label ? selectedPcd.label : null;
        tableRowData1.shipdate = selectedShipDate.label
          ? selectedShipDate.label
          : null;
        tableRowData1.protono = selectedProtoNo.label;
        tableRowData1.destinationplace = destinationPlace.label;
        tableRowData1.deliveryplace = deliveryPlace.label;
        tableRowData1.setcode = selectedSetCode.label;
        tableRowData1.itemNumber = selectedItemNumber.label;
        tableRowData1.lineName = lineId;
        tableRowData1.pcsQty = parseInt(pcsQty);
        tableRowData1.perCtnPcQty = parseInt(perCtnPcQty);
        tableRowData1.gmtnetweight = PerGmtNetWeight
          ? parseFloat(PerGmtNetWeight)
          : "0";
        tableRowData1.percntgmtnetweight = PerGmtNetWeight
          ? (parseFloat(perCtnPcQty) * parseFloat(PerGmtNetWeight)).toFixed(3)
          : "0";

        var checkStatus = 0;

        for (var i = 0; i < data1.length; i++) {
          if (
            data1[i].sizeTable == selectedSize.label &&
            data1[i].color == selectedColor.label
          ) {
            checkStatus = 1;
          }
        }

        if (checkStatus == 0) {
          setData1([...data1, tableRowData1]);

          data1.forEach((d) => {
            if (pcsQty == "" || pcsQty == "undefined" || pcsQty == undefined) {
              totalQty1 = 0;
            } else {
              totalQty1 += parseInt(d.pcsQty);
            }
          });

          var vPerCtnPcsQty = 0;
          var vTotalPerCtnWeight = 0;
          data1.forEach((data) => {
            vPerCtnPcsQty += data.perCtnPcQty;
            vTotalPerCtnWeight =
              parseFloat(vTotalPerCtnWeight) +
              parseFloat(data.percntgmtnetweight ? data.percntgmtnetweight : 0);
          });

          vPerCtnPcsQty = vPerCtnPcsQty + parseInt(perCtnPcQty);
          setTotalPcsQty(parseInt(totalQty1) + parseInt(pcsQty));
          setTotalPerGmtNetWeight(
            (
              parseFloat(vTotalPerCtnWeight) +
              parseFloat(perCtnPcQty) *
                parseFloat(PerGmtNetWeight ? PerGmtNetWeight : 0)
            ).toFixed(3)
          );

          setPcbQty(vPerCtnPcsQty);
          setCtnQty(ctnQtyNew || "");
          setCtnQty((f) => ctnQtyNew);
          setSelectedSize("");
          setSelectedSize("");
          setPcsQty("");
          setTotalDisplay(true);
          setIsDisabled("");
          setLineId("");
          setCheckPcsQuantity(0);
          setPreviousPackQty(0);
          setTotalPolyQty(0);
          setSampleSendQty(0);
          setPCsQtyDisplay(false);
          setSelectedItemNumber("");
          vPerCtnPcsQty = 0;
          setCheckPerCtnPcsQuantity(0);
          setSelectedCartonMeasurement({ label: "", value: "" });
          setCbm(0);
          setPerCtnPcQty((f) => "");
          setPerCartonWeight(0);
          setPerGmtNetWeight(0);
          setPerBoxWeight(0);
        } else {
          toast.error(`Color & Size already exists!!!`);
        }
      } else {
        toast.error(`PCS quantity greater than available quantity!!!`);
      }
    } else {
      toast.error(`Error Please Enter Required Fields`);
    }
  };

  const handleRowAdd2 = (newData, resolve) => {
    let errorList = [];
    var cartonSlNo = [];
    var tableRowData2 = {};

    if (
      pcbQty == null ||
      pcbQty == "" ||
      pcbQty == "undefined" ||
      pcbQty == undefined
    ) {
      errorList.push(`Error`);
    }

    if (
      ctnQty < 1 ||
      ctnQty === "" ||
      ctnQty === null ||
      ctnQty === "undefined" ||
      ctnQty === undefined
    ) {
      errorList.push("Please Enter cutQty");
    }

    if (
      PerCartonWeight <= 0 ||
      PerCartonWeight === "" ||
      PerCartonWeight === null ||
      PerCartonWeight === "undefined" ||
      PerCartonWeight === undefined
    ) {
      errorList.push("Please Enter cutQty");
    }

    if (
      selectedCartonMeasurement.label == null ||
      selectedCartonMeasurement.label == "" ||
      selectedCartonMeasurement.label == "undefined" ||
      selectedCartonMeasurement.label == undefined
    ) {
      errorList.push(`Error`);
    }

    if (errorList.length < 1) {
      if (data1.length > 1) {
        tableRowData2.pcb = pcbQty;
        tableRowData2.ctnQty = parseInt(ctnQty ? ctnQty : 0);
        tableRowData2.perCtnPcsQty = totalPcsQty ? totalPcsQty : 0;
        tableRowData2.totalPcsQty2 = totalPcsQty * ctnQty;
        tableRowData2.cartonMeasurementId = selectedCartonMeasurement.value;
        tableRowData2.cartonMeasurement = selectedCartonMeasurement.label;
        tableRowData2.cbm = cbm;
        tableRowData2.cartonSlNo = cartonSlNo;
        tableRowData2.sizeDetails = data1;
        tableRowData2.PerCartonWeight = PerCartonWeight;
        tableRowData2.ctnboxno = ctnBoxNo;

        var checkdata = [];
        checkdata = [...data2, tableRowData2];
        setData2([...data2, tableRowData2]);

        if (checkdata.length > 0) {
          setIsSubmitDisabled("");
        } else {
          setIsSubmitDisabled("disabled");
        }

        setData1([]);
        setTotalDisplay(false);
        setTotalPcsQty("");

        setIsDisabled("disabled");
        setPCsQtyDisplay1(false);
        setCtnQty(0);
        setCbm(0);

        setPcbQty(0);
        selectedCartonMeasurement.label = "";
        selectedCartonMeasurement.value = "";
        setSelectedColor({ label: "", value: "" });
        setFixedCtnQty(null);
        setPerCartonWeight("");

        setPerBoxWeight(0);
        setPerGmtNetWeight(0);
        setTotalPerGmtNetWeight(0);
        setCtnBoxNo("");
      } else {
        toast.error(`This carton is not assort carton`);
      }
    } else {
      toast.error(`Please Enter Required Fields`);
    }
  };

  const validatePerCtnPcsQuantity = (perCtnPcs) => {
    var ctnQuantiy = pcsQty / perCtnPcs;

    if (Number.isInteger(ctnQuantiy)) {
      if (fixedCtnQty > 0) {
        if (fixedCtnQty > 0 && fixedCtnQty === ctnQuantiy) {
          setAddIsDisabled("");
        } else {
          setAddIsDisabled("disabled");
          toast.error("Carton Quantity Doesn't Match...!");
        }
      } else {
        setAddIsDisabled("");
        setCtnQtyNew(ctnQuantiy);
      }
    } else {
      setAddIsDisabled("disabled");
      toast.error(`Carton quantity has fraction value`);
    }
  };

  const handleRowUpdate1 = (newData, oldData, resolve) => {
    let errorList = [];
    if (
      newData.size === "" ||
      newData.size === "undefined" ||
      newData.size === undefined
    ) {
      errorList.push("Please Enter Size");
    }
    if (
      newData.pcsQty === "" ||
      newData.pcsQty === "undefined" ||
      newData.pcsQty === undefined
    ) {
      errorList.push("Please Enter Pcs Qty");
    }

    if (errorList.length < 1) {
      const dataUpdate = [...data1];
      const index = oldData.tableData.id;
      dataUpdate[index] = newData;
      setData1([...dataUpdate]);
      resolve();
    } else {
      toast.error(...errorList);
    }
  };

  const handleRowDelete1 = (oldData, resolve) => {
    oldData.ischeck = 0;
    var DDdata = { ...oldData, ...globalValue };
    instance
      .post("ProcessBulletIn/CreateUpdateDetails", DDdata)
      .then((res) => {
        const dataDelete = [...data1];
        const index = oldData.tableData.id;
        dataDelete.splice(index, 1);

        var newArr = [];
        dataDelete.map((c) => {
          if (parseInt(c.partcode) === parseInt(oldData.partcode)) {
            newArr.push(c);
          }
          return 0;
        });
        var newArrFinal = [];
        newArr.map((d, i) => {
          dataDelete.map((c) => {
            if (d.tableData.id === c.tableData.id) {
              var ind = i + 1;
              d.process_index = d.partcode + "." + (ind > 9 ? ind : "0" + ind);
              newArrFinal.push(d);
              var idata = { ...d, ...globalValue };
            }
            return 0;
          });
          return 0;
        });

        setData1(dataDelete);

        resolve();
      })
      .catch((error) => {
        setErrorMessages(["Delete failed! Server error"]);
        setIserror(true);
        resolve();
      });
  };

  const handleRowDelete2 = (oldData, resolve) => {
    oldData.ischeck = 0;
    var DDdata = { ...oldData, ...globalValue };
    instance
      .post("ProcessBulletIn/CreateUpdateDetails", DDdata)
      .then((res) => {
        const dataDelete = [...data1];
        const index = oldData.tableData.id;
        dataDelete.splice(index, 1);

        var newArr = [];
        dataDelete.map((c) => {
          if (parseInt(c.partcode) === parseInt(oldData.partcode)) {
            newArr.push(c);
          }
          return 0;
        });
        var newArrFinal = [];
        newArr.map((d, i) => {
          dataDelete.map((c) => {
            if (d.tableData.id === c.tableData.id) {
              var ind = i + 1;
              d.process_index = d.partcode + "." + (ind > 9 ? ind : "0" + ind);
              newArrFinal.push(d);
              var idata = { ...d, ...globalValue };
              instance
                .post("ProcessBulletIn/CreateUpdateDetails", idata)
                .then((res) => {});
            }
            return 0;
          });
          return 0;
        });

        setData1(dataDelete);

        resolve();
      })
      .catch((error) => {
        setErrorMessages(["Delete failed! Server error"]);
        setIserror(true);
        resolve();
      });
  };

  const onInputChange = (name, data, e) => {
    sizeValue.forEach((element) => {
      if (element.label == data.label) {
        element[name] = e.target.value;
      }
      setSizeValue(sizeValue);
    });
  };

  const cartonRowGen = (detailId, value) => {
    setTableRowIndex(detailId);
    var ExistsCartonSlNo = [];
    ExistsCartonSlNo = data2[detailId].cartonSlNo;
    console.log(ExistsCartonSlNo);

    setDataCartonNo([]);
    setdataNewCartonNo([]);

    if (ExistsCartonSlNo.length == 0) {
      for (var i = 0; i < value; i++) {
        var tableRowData2 = {};
        tableRowData2.packingDetailId = detailId;
        tableRowData2.sl = parseInt(i) + 1;
        tableRowData2.cartonNo = "";

        dataNewCartonNo.push(tableRowData2);
        setDataCartonNo([...dataNewCartonNo]);
        console.log(dataCartonNo);
      }
    } else {
      setDataCartonNo([...ExistsCartonSlNo]);
      console.log(dataCartonNo);
      console.log(dataCartonNo);
    }
  };

  const postCartonSLNo = () => {
    const dataUpdate = [...dataCartonNo];
    console.log(dataUpdate);
    const index = dataUpdate[tableRowIndex].tableData.id;

    data2[index].cartonSlNo = dataUpdate;
    sethandleShowCartonSlNo(false);
    setTableRowIndex(null);
  };

  var columns2 = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "pcb",
      field: "pcb",
    },
    {
      title: "Ctn Qty",
      field: "ctnQty",
    },
    {
      title: "Pcs Qty",
      field: "perCtnPcsQty",
    },
    {
      title: "Measurement",
      field: "cartonMeasurement",
    },
    {
      title: "CBM",
      field: "cbm",
    },
    {
      title: "PER Ctn-W",
      field: "PerCartonWeight",
    },
    {
      title: "TOT Ctn-W",
      // field: "PerCartonWeight",
      render: (rowData) => (
        <div>{rowData.PerCartonWeight * rowData.ctnQty}</div>
      ),
    },
    {
      title: "ctn box no",
      field: "ctnboxno",
    },
    {
      title: "Size Details",
      field: "sizeDetails",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns1}
                data={rowData.sizeDetails}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  headerStyle: {
                    padding: "10px",
                    position: "sticky",

                    top: "0",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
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
        );
      },
    },
  ];

  var columns1 = [
    {
      title: "COLOR",
      field: "color",
    },
    {
      title: "Size",
      field: "sizeTable",
    },
    {
      title: "Tot Pcs",
      field: "pcsQty",
    },
    {
      title: "Per Ctn Pcs",
      field: "perCtnPcQty",
    },
    {
      title: "per cnt gmt-w",
      field: "percntgmtnetweight",
    },
    {
      title: "gmt-w",
      field: "gmtnetweight",
    },
    {
      title: "ITEM NUMBER",
      field: "itemNumber",
    },
    {
      title: "buydate",
      field: "buydate",
    },
    {
      title: "shipdate",
      field: "shipdate",
    },
    {
      title: "setcode",
      field: "setcode",
    },
    {
      title: "protono",
      field: "protono",
    },
    {
      title: "deliveryplace",
      field: "deliveryplace",
    },
    {
      title: "destinationplace",
      field: "destinationplace",
    },
    {
      title: "LINE",
      field: "lineName",
    },
  ];

  var columns4 = [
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
            className="pl-5"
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
    var vSizeLineLabel;
    var vSizeLabel;
    var vLineLabel;
    var vColorLabel;
    var unique;

    var assortMasterId;
    var assortCartonId;
    const masterData = {};
    masterData.id = 0;
    masterData.companyid = selectedCompany.value;
    masterData.floorname = selectedFloor.label;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value;
    masterData.operation = selectedOperation.label;
    masterData.po = selectedPo.label;
    //masterData.color = selectedColor.label;
    masterData.model = model;
    masterData.country = selectedDestination.value
      ? selectedDestination.value
      : 0;
    masterData.date = date;
    masterData.buydate = null;
    masterData.pcd = null;
    masterData.shipdate = null;
    masterData.protono = null;
    masterData.destinationplace = null;
    masterData.deliveryplace = null;
    masterData.setcode = null;
    // masterData.itemnumber = selectedItemNumber.label;
    masterData.itemnumber = null;
    masterData.remarks = remarks;
    masterData.comments = "";
    masterData.factoryaddress = null;
    masterData.deliveryaddress = deliveryAddress;
    masterData.description = description;
    masterData.active = 1;
    masterData.packingdate = packingDate;
    masterData.assortcompanyid = selectedAssortCompany.value;
    masterData.assortfloorname = selectedAssortFloor.label;
    // masterData.polystatus = selectedPolyStatus.label;

    const master = { ...masterData, ...globalValue };

    if (checkMasterData()) {
      instance
        .post("Assort/CreateUpdateMaster", JSON.stringify(master))
        .then((res) => {
          assortMasterId = res.data.res;
          if (res.data.res > 0) {
            setAssortMasterId(res.data.res);

            if (data2.length > 0) {
              data2.forEach((data) => {
                //debugger
                // console.log(data);
                if (
                  data.ctnQty &&
                  data.perCtnPcsQty &&
                  data.totalPcsQty2 &&
                  data.pcb &&
                  data.cartonMeasurementId
                ) {
                  vSizeLineLabel = "";
                  vColorLabel = "";
                  vSizeLabel = "";
                  vLineLabel = "";

                  for (var i = 0; i < data.sizeDetails.length; i++) {
                    if (i == 0) {
                      vColorLabel = data.sizeDetails[i].color;
                      vSizeLabel = data.sizeDetails[i].sizeTable;
                      vLineLabel = data.sizeDetails[i].lineName;
                    } else {
                      vColorLabel =
                        vColorLabel + ":" + data.sizeDetails[i].color;
                      vSizeLabel =
                        vSizeLabel + ":" + data.sizeDetails[i].sizeTable;
                      vLineLabel =
                        vLineLabel + ":" + data.sizeDetails[i].lineName;
                    }
                  }

                  unique = [
                    ...new Set(data.sizeDetails.map((item) => item.color)),
                  ];

                  for (var i = 0; i < unique.length; i++) {
                    if (i == 0) {
                      vColorLabel = unique[i];
                    } else {
                      vColorLabel = vColorLabel + ":" + unique[i];
                    }
                  }

                  vSizeLineLabel =
                    vColorLabel + "::" + vSizeLabel + "::" + vLineLabel;

                  instance
                    .post(
                      "Assort/CreateUpdateCartonDetails",
                      JSON.stringify({
                        id: 0,
                        assortmasterid: assortMasterId,
                        ctnQty: data.ctnQty,
                        perCtnPcsQty: data.pcb ? data.pcb : 0,
                        cartonMeasurementId: data.cartonMeasurementId,
                        cbm: data.cbm ? data.cbm : 0,
                        percartonweight: data.PerCartonWeight
                          ? data.PerCartonWeight.toString()
                          : "",
                        active: 1,
                        comments: "",
                        ctnboxno: data.ctnboxno,
                        sizelinelabel: vSizeLineLabel,
                        colorlabel: vColorLabel,
                        sizelabel: vSizeLabel,
                        // polystatus: selectedPolyStatus.label,
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                    )
                    .then((res) => {
                      assortCartonId = res.data.res;
                      var assortcartonid = res.data.res;

                      if (res.data.res > 0) {
                        data.sizeDetails.forEach((data) => {
                          instance
                            .post(
                              "Assort/CreateUpdateSizeDetails",
                              JSON.stringify({
                                id: 0,
                                assortmasterid: assortMasterId,
                                assortcartonid: assortCartonId,
                                color: data.color,
                                size: data.sizeTable,
                                buydate: data.buydate ? data.buydate : null,
                                pcd: data.pcd ? data.pcd : null,
                                shipdate: data.shipdate ? data.shipdate : null,
                                protono: data.protono,
                                destinationplace: data.destinationplace,
                                deliveryplace: data.deliveryplace,
                                setcode: data.setcode,
                                itemnumber: data.itemNumber,
                                linename: data.lineName,
                                assortQty: data.pcsQty,
                                perCtnPcsQty: data.perCtnPcQty,
                                active: 1,
                                comments: "",
                                linename: data.lineName,
                                // polystatus: selectedPolyStatus.label,
                                userid: globalValue.userid,
                                adloginid: globalValue.adloginid,
                              })
                            )
                            .then((res) => {});
                        });
                      } else {
                        toast.error(`Carton data not found!!!`);
                      }
                    });
                } else {
                  toast.error("Details data not found!!!");
                }
              });
            } else {
              toast.error(`Details data not found!!!`);
            }
          }
          setData2([]);
          setDate([]);
          setstickerBtnDisplay(true);
          toast.success(`Successfully Saved`);
        });
    } else {
      toast.error(`Please Enter All Details Required Fields!!!`);
    }
  };

  const generatePackingSticker = () => {
    var IsAssort = 1;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Finishing/PackingSticker/generatePackingSticker.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&MasterId=" +
      assortMasterId +
      "&IsAssort=" +
      IsAssort;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();

    resetForm();
  };

  const resetForm = (e) => {
    setPerCartonWeight("");
    getDate();
    reset({ packingDate: currentDate });
    setTableShowHide(false);
    setCompanyOption([]);
    setSelectedCompany({ label: "", value: "" });
    setFloorOption([]);
    setSelectedFloor({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setPoOption(null);
    setSelectedPo({ label: "", value: "" });
    setSelectedLine({ label: "", value: "" });
    setSelectedDestination({ label: "", value: "" });
    setDate("");
    setProtoNoOption([]);
    setSelectedProtoNo({ label: "", value: "" });
    setDestinationPlaceOption([]);
    setDestinationPlace({ label: "", value: "" });
    setDeliveryPlaceOption([]);
    setDeliveryPlace({ label: "", value: "" });
    setSetCodeOption([]);
    setSelectedSetCode({ label: "", value: "" });
    setSelectedShipDate({ label: "", value: "" });
    setSelectedBuyDate({ label: "", value: "" });
    setBuyDateOption([]);
    setSelectedPcd({ label: "", value: "" });
    setPcdOption([]);
    setItemNumberOption([]);
    setSelectedItemNumber({ label: "", value: "" });
    setColorOption(null);
    setSelectedColor({ label: "", value: "" });
    setSizeValue([]);
    setSelectedSize({ label: "", value: "" });
    setLineId("");
    setRemarks("");
    setPcsQty("");
    setPerCtnPcQty("");
    setCheckPcsQuantity(0);
    setTotalPcsQty("");
    setCbm("");
    setCtnQty("");
    setPCsQtyDisplay1(false);
    setPcbQuantityOption({ label: "", value: "" });
    setSelectedCartonMeasurement({ label: "", value: "" });
    setData1([]);
    setData2([]);
    setModel("");
    loadCompany();
    setRowNumber(0);
    setTotalDisplay(false);
    setIsDisabled("");
    setIsDisabled("disabled");
    setCtnQty("");
    setCheckPcsQuantity(0);
    setstickerBtnDisplay(false);
    setAssortMasterId("");
    setPCsQtyDisplay(false);
    loadPcbQuantity();
    setCtnQtyNew(0);
    setFixedCtnQty(0);
    setSelectedAssortCompany({ label: "", value: "" });
    setAssortFloorOption([]);
    setSelectedAssortFloor({ label: "", value: "" });
    setPreviousPackQty(0);
    setTotalPolyQty(0);
    setSampleSendQty(0);
    setPerCartonWeight(0);
    setPerGmtNetWeight(0);
    setTotalPerGmtNetWeight(0);
    setPerBoxWeight(0);
    setCtnBoxNo("");
  };

  const postMeasurement = () => {
    //
    const masterData = {};
    masterData.id = 0;
    masterData.Length = Length;
    masterData.Width = Width;
    masterData.Height = Height;
    masterData.Remarks = Remarks1;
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

  // const resetMeasurementForm = () => {
  //   setLength(0);
  //   setWidth(0);
  //   setHeight(0);
  //   setRemarks1("");
  // };

  const resetMeasurementForm = () => {
    $("#Length").val("");
    $("#Width").val("");
    $("#Height").val("");
    $("#Remarks1").val("");
    $("#Remarks").val("");

    // setLength(0);
    // setWidth(0);
    // setHeight(0);
    // setRemarks("");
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
                          options={companyOption ? companyOption : ""}
                          onChange={(e) => {
                            onChange(e.label);

                            loadFloor(e.value);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });

                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedPcd({ label: "", value: "" });
                            setPcdOption([]);

                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });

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
                            setSizeValue([]);
                            setSelectedSize({ label: "", value: "" });
                            setModel("");
                            setTotalDisplay(false);
                            setLineId("");

                            setData1([]);
                            setPcsQty(null);
                            setPerCtnPcQty(null);
                            setCheckPcsQuantity(0);
                            setSelectedPcbQuantity({ label: "", value: "" });
                            setSelectedCartonMeasurement({
                              label: "",
                              value: "",
                            });
                            setCheckCartonQuantity(0);
                            setCbm(0.0);
                            setCtnQty(null);
                            setData2([]);
                            setPCsQtyDisplay(false);
                            setPcsQty(0);
                            setPerCtnPcQty(0);
                            setCtnQty(0);
                            setPCsQtyDisplay1(false);
                            setSelectedAssortCompany({ label: "", value: "" });
                            setAssortFloorOption([]);
                            setSelectedAssortFloor({ label: "", value: "" });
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

                            loadBuyer(e.label);
                            setSelectedFloor({
                              label: e.label,
                              value: e.value,
                            });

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
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedPcd({ label: "", value: "" });
                            setPcdOption([]);

                            setBuyerOption([]);
                            setSelectedBuyer({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setOperationOption([]);
                            setSelectedOperation({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeValue([]);
                            setSelectedSize({ label: "", value: "" });
                            setModel("");
                            setTotalDisplay(false);
                            setLineId("");

                            setData1([]);
                            setPcsQty(null);
                            setPerCtnPcQty(null);
                            setCheckPcsQuantity(0);
                            setSelectedPcbQuantity({ label: "", value: "" });
                            setSelectedCartonMeasurement({
                              label: "",
                              value: "",
                            });
                            setCheckCartonQuantity(0);
                            setCbm(0.0);
                            setCtnQty(null);
                            setData2([]);
                            setPCsQtyDisplay(false);
                            setPcsQty(0);
                            setPerCtnPcQty(0);
                            setCtnQty(0);
                            setPCsQtyDisplay1(false);
                            setSelectedAssortCompany({ label: "", value: "" });
                            setAssortFloorOption([]);
                            setSelectedAssortFloor({ label: "", value: "" });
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
                          options={buyerOption ? buyerOption : ""}
                          onChange={(e) => {
                            onChange(e.label);
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });

                            handleChangeBuyer(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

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
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedPcd({ label: "", value: "" });
                            setPcdOption([]);

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setOperationOption([]);
                            setSelectedOperation({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeValue([]);
                            setSelectedSize({ label: "", value: "" });
                            setModel("");
                            setTotalDisplay(false);
                            setLineId("");

                            setData1([]);
                            setPcsQty(null);
                            setPerCtnPcQty(null);
                            setCheckPcsQuantity(0);
                            setSelectedPcbQuantity({ label: "", value: "" });
                            setSelectedCartonMeasurement({
                              label: "",
                              value: "",
                            });
                            setCheckCartonQuantity(0);
                            setCbm(0.0);
                            setCtnQty(null);
                            setData2([]);
                            setPCsQtyDisplay(false);
                            setPcsQty(0);
                            setPerCtnPcQty(0);
                            setCtnQty(0);
                            setPCsQtyDisplay1(false);
                            setSelectedAssortCompany({ label: "", value: "" });
                            setAssortFloorOption([]);
                            setSelectedAssortFloor({ label: "", value: "" });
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
              {/* Season  */}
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
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setOperationOption([]);
                              setSelectedOperation({ label: "", value: "" });

                              handleChangeSeason(e.value);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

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
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSelectedBuyDate({ label: "", value: "" });
                              setBuyDateOption([]);
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);

                              setPoOption([]);
                              setSelectedPo({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setModel("");
                              setTotalDisplay(false);
                              setLineId("");

                              setData1([]);
                              setPcsQty(null);
                              setPerCtnPcQty(null);
                              setCheckPcsQuantity(0);
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCheckCartonQuantity(0);
                              setCbm(0.0);
                              setCtnQty(null);
                              setData2([]);
                              setPCsQtyDisplay(false);
                              setPcsQty(0);
                              setPerCtnPcQty(0);
                              setCtnQty(0);
                              setPCsQtyDisplay1(false);
                              setSelectedAssortCompany({
                                label: "",
                                value: "",
                              });
                              setAssortFloorOption([]);
                              setSelectedAssortFloor({ label: "", value: "" });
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
              {/* style  */}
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
                              setOperationOption([]),
                              setSelectedOperation({ label: "", value: "" }),
                              setPoOption([]),
                              setSelectedPo({ label: "", value: "" }),

                              handleChangeStyle(val.value),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),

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
                              setItemNumberOption([]),
                              setSelectedItemNumber({ label: "", value: "" }),
                              setSelectedBuyDate({ label: "", value: "" }),
                              setBuyDateOption([]),
                              setSelectedPcd({ label: "", value: "" }),
                              setPcdOption([]),

                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setSizeValue([]),
                              setSelectedSize({ label: "", value: "" }),
                              setModel(""),
                              setTotalDisplay(false),
                              setLineId(""),

                              setData1([]),
                              setPcsQty(null),
                              setPerCtnPcQty(null),
                              setCheckPcsQuantity(0),
                              setSelectedPcbQuantity({ label: "", value: "" }),
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              }),
                              setCheckCartonQuantity(0),
                              setCbm(0.0),
                              setCtnQty(null),
                              setData2([]),
                              setPCsQtyDisplay(false),
                              setPcsQty(0),
                              setPerCtnPcQty(0),
                              setCtnQty(0),
                              setPCsQtyDisplay1(false),
                              setSelectedAssortCompany({
                                label: "",
                                value: "",
                              }),
                              setAssortFloorOption([]),
                              setSelectedAssortFloor({ label: "", value: "" })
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
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setSizeValue([]),
                              setSelectedSize({ label: "", value: "" }),
                              setModel(""),

                              setShipDateOption([]),
                              setSelectedShipDate({ label: "", value: "" }),
                              setProtoNoOption([]),
                              setSelectedProtoNo({ label: "", value: "" }),
                              setDestinationPlaceOption([]),
                              setDestinationPlace({ label: "", value: "" }),
                              setDeliveryPlaceOption([]),
                              setDeliveryPlace({ label: "", value: "" }),
                              setItemNumberOption([]),
                              setSelectedItemNumber({ label: "", value: "" }),
                              setSetCodeOption([]),
                              setSelectedSetCode({ label: "", value: "" }),
                              setSelectedBuyDate({ label: "", value: "" }),
                              setBuyDateOption([]),
                              setSelectedPcd({ label: "", value: "" }),
                              setPcdOption([]),
                              setShipDateOption([]),
                              setSelectedShipDate({ label: "", value: "" }),

                              setData1([]),
                              setPcsQty(null),
                              setPerCtnPcQty(null),
                              setCheckPcsQuantity(0),
                              setSelectedPcbQuantity({ label: "", value: "" }),
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              }),
                              setCheckCartonQuantity(0),
                              setCbm(0.0),
                              setCtnQty(null),
                              setData2([]),
                              setPCsQtyDisplay(false),
                              setPcsQty(0),
                              setPerCtnPcQty(0),
                              setCtnQty(0),
                              setCtnQtyNew(0),
                              setFixedCtnQty(0),
                              setPCsQtyDisplay1(false),
                              setSelectedAssortCompany({
                                label: "",
                                value: "",
                              }),
                              setAssortFloorOption([]),
                              setSelectedAssortFloor({ label: "", value: "" }),

                              //handleChangePo(val.label),
                              getShipDate(val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),
                              setTotalDisplay(false),
                              setLineId("")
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

                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeValue([]);
                            setSelectedSize({ label: "", value: "" });
                            setModel("");
                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });
                            setDestinationPlaceOption([]);
                            setDestinationPlace({ label: "", value: "" });
                            setDeliveryPlaceOption([]);
                            setDeliveryPlace({ label: "", value: "" });
                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });
                            setSetCodeOption([]);
                            setSelectedSetCode({ label: "", value: "" });
                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedPcd({ label: "", value: "" });
                            setPcdOption([]);
                            setCheckPcsQuantity(0);
                            setSelectedPcbQuantity({ label: "", value: "" });
                            setSelectedCartonMeasurement({
                              label: "",
                              value: "",
                            });
                            setCheckCartonQuantity(0);
                            setCbm(0.0);
                            setPCsQtyDisplay(false);
                            setPcsQty(0);
                            setPerCtnPcQty(0);
                            setPCsQtyDisplay1(false);
                            setLineId("");
                            setSelectedShipDate({
                              label: e.label,
                              value: e.label,
                            });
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
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setModel("");
                              setProtoNoOption([]);
                              setSelectedProtoNo({ label: "", value: "" });
                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSetCodeOption([]);
                              setSelectedSetCode({ label: "", value: "" });
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setCheckPcsQuantity(0);
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCheckCartonQuantity(0);
                              setCbm(0.0);
                              setPCsQtyDisplay(false);
                              setPcsQty(0);
                              setPerCtnPcQty(0);
                              setPCsQtyDisplay1(false);
                              setLineId("");
                              setSelectedBuyDate({
                                label: e.label,
                                value: e.label,
                              });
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
            </div>
            <div className="form-row">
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
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setModel("");
                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSetCodeOption([]);
                              setSelectedSetCode({ label: "", value: "" });
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setCheckPcsQuantity(0);
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCheckCartonQuantity(0);
                              setCbm(0.0);
                              setPCsQtyDisplay(false);
                              setPcsQty(0);
                              setPerCtnPcQty(0);
                              setPCsQtyDisplay1(false);
                              setLineId("");
                              setSelectedProtoNo({
                                label: e.label,
                                value: e.label,
                              });
                              handleChangeProtoNo(e.label);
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
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setModel("");
                              setDestinationPlaceOption([]);
                              setDestinationPlace({ label: "", value: "" });
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setCheckPcsQuantity(0);
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCheckCartonQuantity(0);
                              setCbm(0.0);
                              setPCsQtyDisplay(false);
                              setPcsQty(0);
                              setPerCtnPcQty(0);
                              setPCsQtyDisplay1(false);
                              setLineId("");
                              setSelectedSetCode({
                                label: e.label,
                                value: e.label,
                              });
                              handleChangeSetCode(e.label);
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
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeValue([]);
                              setSelectedSize({ label: "", value: "" });
                              setModel("");
                              setDeliveryPlaceOption([]);
                              setDeliveryPlace({ label: "", value: "" });
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setCheckPcsQuantity(0);
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCheckCartonQuantity(0);
                              setCbm(0.0);
                              setPCsQtyDisplay(false);
                              setPcsQty(0);
                              setPerCtnPcQty(0);
                              // setCtnQty(0);
                              setPCsQtyDisplay1(false);
                              setLineId("");
                              setDestinationPlace({
                                label: e.label,
                                value: e.label,
                              });
                              handleChangeDestinationPlace(e.label);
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
                              setModel("");
                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });
                              setSelectedPcd({ label: "", value: "" });
                              setPcdOption([]);
                              setCheckPcsQuantity(0);
                              setSelectedPcbQuantity({ label: "", value: "" });
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setCheckCartonQuantity(0);
                              setCbm(0.0);
                              setPCsQtyDisplay(false);
                              setPcsQty(0);
                              setPerCtnPcQty(0);
                              setPCsQtyDisplay1(false);
                              setLineId("");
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
            </div>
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
                            setSelectedAssortFloor({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedAssortFloor.value,
                            label: selectedAssortFloor.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              {/* Remarks  */}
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
            </div>

            <div className="form-row ">
              <div className="form-group col-md-12 ">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button className="btn btn-primary" onClick={loadColorData}>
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
          <div className="row">
            <div className="col-md-12">
              <div className="row">
                {/* Left Card  */}
                <div className="col-md-6">
                  <div className="card">
                    <div>
                      <div
                        className="card-body"
                        style={{
                          backgroundColor: "#D3ECA7",
                          paddingTop: "1px",
                        }}
                      >
                        <div className="form-row col-md-12 pt-3">
                          <div className="form-group col-md-4">
                            <div className="row">
                              <div className="col-lg-4 text-right">
                                <label className="control-label required">
                                  Color:
                                </label>
                              </div>
                              <div className="col-lg-8">
                                <Controller
                                  control={control}
                                  name="color"
                                  render={({
                                    onChange,
                                    value,
                                    label,
                                    name,
                                    ref,
                                  }) => (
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
                                          setAddIsDisabled("disabled"),
                                          setSizeValue([]),
                                          setSelectedSize({
                                            label: "",
                                            value: "",
                                          }),
                                          setModel(""),
                                          setPcsQty(""),
                                          setPerCtnPcQty(""),
                                          setCheckPerCtnPcsQuantity(0),
                                          setCheckPcsQuantity(0),
                                          setItemNumberOption([]),
                                          setSelectedItemNumber({
                                            label: "",
                                            value: "",
                                          }),
                                          // pcsQtyDisplay(false),

                                          handleChangeColor(val.label),
                                          setSelectedColor({
                                            label: val.label,
                                            value: val.value,
                                          }),
                                          //setTotalDisplay(false),
                                          setLineId("")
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
                          <div className="form-group col-md-4">
                            <div className="row">
                              <div className="col-lg-4 text-left">
                                <label className="control-label required">
                                  Size:
                                </label>
                              </div>

                              <div className="col-lg-8">
                                <Controller
                                  control={control}
                                  // name="size"
                                  name="SIZE"
                                  render={({
                                    onChange,
                                    value,
                                    label,
                                    name,
                                    ref,
                                  }) => (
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
                                          (value.value,
                                          value.label,
                                          value.masterid),
                                          setSelectedSize({
                                            label: value.label,
                                            value: value.value,
                                          }),
                                          setItemNumberOption([]),
                                          setSelectedItemNumber({
                                            label: "",
                                            value: "",
                                          }),
                                          setPerCtnPcQty(""),
                                          getPpcQuantity(
                                            value.label,
                                            value.value
                                          )
                                        );
                                        setAddIsDisabled("disabled");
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
                          <div className="form-group col-md-4">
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
                        </div>

                        <div className="form-row col-md-12">
                          <div className="form-group col-md-4">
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
                                    //min="0"
                                    //step="1"
                                    value={lineId}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setAddIsDisabled("disabled");
                                      setLineId(e.target.value);
                                    }}
                                    readOnly
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-4">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4 required control-label text-right">
                                  Tot PCS Qty:
                                </label>
                                <div className="col-md-8">
                                  <input
                                    //placeholder="Enter Pcs Qty"
                                    autoComplete="off"
                                    type="number"
                                    style={inputStyle}
                                    name="pcsQty"
                                    min="0"
                                    value={pcsQty}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setPerCtnPcQty((f) => "");
                                      setAddIsDisabled("disabled");
                                      setPcsQty(parseInt(e.target.value));
                                      setCheckPerCtnPcsQuantity(
                                        parseInt(checkPcsQuantity) -
                                          parseInt(e.target.value)
                                      );
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-4">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-4 required control-label text-right">
                                  Per Ctn Pcs Qty:
                                </label>
                                <div className="col-md-8">
                                  <input
                                    // placeholder="Enter Per Ctn Pcs Qty"
                                    autoComplete="off"
                                    type="number"
                                    style={inputStyle}
                                    name="perCtnPcQty"
                                    min="0"
                                    value={perCtnPcQty || ""}
                                    defaultValue={perCtnPcQty}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      var val = e.target.value;
                                      if (
                                        val == null ||
                                        val == NaN ||
                                        val == undefined ||
                                        val == "undefined" ||
                                        val == ""
                                      ) {
                                        setAddIsDisabled("disabled");
                                        setPerCtnPcQty(0);
                                      } else {
                                        setAddIsDisabled("");
                                        setPerCtnPcQty(parseInt(val));
                                        validatePerCtnPcsQuantity(
                                          parseInt(val)
                                        );
                                      }
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="form-row col-md-12">
                          <div
                            className="form-group col-md-10 bg-warning"
                            style={{ borderRadius: "4px", padding: "7px" }}
                          >
                            <div className="row">
                              <div className="col-md-3">
                                OrderQty:{orderQty}
                              </div>
                              <div className="col-md-3">
                                Poly:{TotalPolyQty ? TotalPolyQty : 0}
                              </div>
                              <div className="col-md-3">
                                Pack:
                                {PreviousPackQty ? PreviousPackQty : 0}
                              </div>
                              <div className="col-md-3">
                                SmpSend: {sampleSendQty ? sampleSendQty : 0}
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-md-3">
                                AvailPcs:{checkPerCtnPcsQuantity}
                              </div>
                              <div className="col-md-3">
                                TotPcs:{checkPcsQuantity}
                              </div>
                              <div className="col-md-3">
                                PerGmt-W:{" "}
                                {PerGmtNetWeight ? PerGmtNetWeight : 0}
                              </div>
                              <div className="col-md-3">
                                Ctn-W: {PerBoxWeight ? PerBoxWeight : 0}
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-2">
                            <div className="form-horizontal">
                              <label className="col-md-3 control-label text-right"></label>
                              <button
                                id="btnAddNew1"
                                className="btn bg-primary text-white"
                                style={{ padding: "8px" }}
                                type="button"
                                onClick={handleRowAdd1}
                                disabled={addIsDisabled}
                              >
                                <i className="fa fa-plus-circle"></i>Add
                              </button>
                            </div>
                          </div>
                        </div>
                        {totalDisplay && (
                          <div className="form-row bg-info">
                            <div className="form-group col-md-6">
                              <div className="row pt-4 font-weight-bold">
                                <div className="col-lg-4 text-left text-white">
                                  <label className="control-label">
                                    Total PCS Qty:
                                  </label>
                                </div>
                                <div className="col-lg-8">
                                  <label className="control-label text-white">
                                    {" "}
                                    {totalPcsQty ? totalPcsQty : ""}
                                  </label>
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-6">
                              <div className="row pt-4 font-weight-bold">
                                <div className="col-lg-6 text-left text-white">
                                  <label className="control-label">
                                    Per Carton Gmt Weight:
                                  </label>
                                </div>
                                <div className="col-lg-6">
                                  <label className="control-label text-white">
                                    {" "}
                                    {TotalPerGmtNetWeight
                                      ? TotalPerGmtNetWeight
                                      : ""}
                                  </label>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <MaterialTable
                            columns={columns1}
                            title="SIZE DETAILS"
                            icons={tableIcons}
                            data={data1}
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
                              toolbar: false,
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
                            editable={{
                              onRowDelete: (deleteData) =>
                                new Promise((resolve, reject) => {
                                  setTimeout(() => {
                                    const dataDelete = [...data1];
                                    const index = deleteData.tableData.id;
                                    dataDelete[index].active = 2;
                                    dataDelete.splice(
                                      index,
                                      1,
                                      (dataDelete[index].active = 2)
                                    );
                                    dataDelete.splice(index, 1);
                                    setData1([...dataDelete]);

                                    if ([...dataDelete]) {
                                      let vPerCntGmtWeight = 0;

                                      [...dataDelete].forEach((d) => {
                                        totalQty1 += parseInt(d.pcsQty);
                                        vPerCntGmtWeight =
                                          parseFloat(vPerCntGmtWeight) +
                                          parseFloat(d.percntgmtnetweight);
                                      });

                                      setTotalPcsQty(parseInt(totalQty1));
                                      setTotalPerGmtNetWeight(
                                        parseFloat(
                                          vPerCntGmtWeight
                                            ? vPerCntGmtWeight
                                            : 0
                                        ).toFixed(3)
                                      );

                                      if (vPerCntGmtWeight && PerBoxWeight) {
                                        setPerCartonWeight(
                                          parseFloat(
                                            parseFloat(PerBoxWeight) +
                                              parseFloat(vPerCntGmtWeight)
                                          ).toFixed(3)
                                        );
                                      } else {
                                        setPerCartonWeight("");
                                      }

                                      var aPerCtnPcsQty = [...dataDelete];
                                      var vPerCtnPcsQty = 0;
                                      aPerCtnPcsQty.map((data) => {
                                        vPerCtnPcsQty += data.perCtnPcQty;
                                      });
                                      if (aPerCtnPcsQty.length == 0) {
                                        setCtnQty("");
                                        setIsDisabled("disabled");
                                      } else {
                                        setIsDisabled("");
                                      }
                                      setPcbQty(vPerCtnPcsQty);
                                    }

                                    if ([...dataDelete].length == 0) {
                                      setCtnQtyNew(0);
                                      setFixedCtnQty(0);
                                    }

                                    resolve();
                                  }, 1000);
                                  setTimeout(() => {
                                    handleRowDelete1(deleteData, resolve);
                                    resolve();
                                  }, 10);
                                }),
                            }}
                          />
                        </Grid>
                      </Grid>
                    </div>
                  </div>
                </div>
                {/* Right card  */}

                <div className="col-md-6">
                  <div className="card">
                    <div>
                      <div
                        className="card-body"
                        style={{
                          backgroundColor: "#D3ECA7",
                          paddingTop: "1px",
                        }}
                      >
                        <div className="form-row pt-5">
                          <div className="form-group col-md-3">
                            <div className="row">
                              <div className="col-lg-4 text-right">
                                <label className="control-label required">
                                  PCB:
                                </label>
                              </div>
                              <div className="col-lg-7">
                                <input
                                  disabled={isDisabled}
                                  autoComplete="off"
                                  type="number"
                                  style={inputStyle}
                                  name="pcbQty"
                                  min="0"
                                  value={pcbQty}
                                  ref={register({ required: true })}
                                  onChange={(e) => {
                                    setPcbQty(e.target.value);
                                    //calculateCbm(parseInt(e.target.value),l,w,h);
                                  }}
                                  readOnly
                                />
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-3">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-5 control-label">
                                  Ctn Qty:
                                </label>
                                <div className="col-md-6">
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
                                      //calculateCbm(parseInt(e.target.value),l,w,h);
                                    }}
                                    readOnly
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-5">
                            <div className="row">
                              <div className="col-lg-3">
                                <label className="control-label required">
                                  MSU:
                                </label>
                              </div>
                              <div className="col-lg-7">
                                <Controller
                                  control={control}
                                  name="po"
                                  render={({
                                    onChange,
                                    value,
                                    label,
                                    name,
                                    ref,
                                  }) => (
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
                                          changePcbQuantity(pcbQty),
                                          (val.value, val.label),
                                          setSelectedCartonMeasurement({
                                            label: val.label,
                                            value: val.value,
                                          }),
                                          changeMeasurement(val.label),
                                          GetBoxWeight(val.value)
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

                              <div className="col-lg-1 text-center">
                                <button
                                  className="btn btn-info"
                                  onClick={(e) => {
                                    setlineResponsiblePersoNShowMeasurement(
                                      true
                                    );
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
                                <label className="col-md-4 control-label">
                                  CBM:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    //disabled={isDisabled}
                                    autoComplete="off"
                                    type="number"
                                    style={inputStyle}
                                    name="cbm"
                                    min="0"
                                    value={cbm}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setCbm(e.target.value);
                                      //calculateCbm(parseInt(e.target.value),l,w,h);
                                    }}
                                    readOnly
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-4">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-7 control-label required">
                                  Per Ctn Weight (KG):
                                </label>
                                <div className="col-md-5">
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
                          <div className="form-group col-md-4">
                            <div className="form-horizontal">
                              <div className="row form-group">
                                <label className="col-md-5 control-label">
                                  Ctn Box No:
                                </label>
                                <div className="col-md-7">
                                  <input
                                    autocomplete="off"
                                    type="text"
                                    style={inputStyle}
                                    value={ctnBoxNo}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setCtnBoxNo(e.target.value);
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="form-row">
                          {pcsQtyDisplay1 ? (
                            <div className="form-group col-md-6 text-right">
                              <p
                                style={{
                                  paddingLeft: "15px",
                                  marginTop: "5px",
                                }}
                              >
                                Available Carton Qty:{checkCartonQuantity}
                              </p>
                            </div>
                          ) : (
                            <div className="form-group col-md-6 text-right"></div>
                          )}
                          <div className="form-group col-md-6 text-right">
                            <button
                              disabled={isDisabled}
                              id="btnAddNew2"
                              className="btn bg-primary btn-sm text-white"
                              style={{
                                padding: "7px",
                                fontSize: "10px",
                                fontWeight: "300",
                              }}
                              type="button"
                              onClick={handleRowAdd2}
                            >
                              <i className="fa fa-plus-circle"></i> Add Cartoon
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                {/* {data.length>0 && ( */}
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={columns2}
                      title="CARTON DETAILS"
                      icons={tableIcons}
                      data={data2}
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
                      editable={{
                        onRowDelete: (deleteData) =>
                          new Promise((resolve, reject) => {
                            setTimeout(() => {
                              const dataDelete = [...data2];
                              const index = deleteData.tableData.id;
                              dataDelete[index].active = 2;
                              // setDetailData2([...dataDelete]);
                              dataDelete.splice(
                                index,
                                1,
                                (dataDelete[index].active = 2)
                              );
                              dataDelete.splice(index, 1);
                              setData2([...dataDelete]);

                              resolve();
                            }, 1000);
                            setTimeout(() => {
                              handleRowDelete2(deleteData, resolve);
                              resolve();
                            }, 10);
                          }),
                      }}
                    />
                  </Grid>
                </Grid>
              </div>
            </div>
          </div>

          <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div
                  className="pull-right"
                  // style={{ marginRight: "1.5em" }}
                >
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
            {/* <div className="modal-dialog modal-dialog-scrollable"> */}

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
                      // value={Length}
                      //ref={register}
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
                          //value={Width}
                          //ref={register}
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
                          //value={Height}
                          //ref={register}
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
                          //value={Remarks}
                          //ref={register}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setRemarks1(e.target.value);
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
                  columns={columns4}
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
                  // editable={{
                  //   onRowUpdate: (newData, oldData) =>
                  //     new Promise((resolve, reject) => {
                  //       setTimeout(() => {

                  //         resolve();
                  //       }, 10);
                  //     }),

                  // }}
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

            <Button
              variant="danger" //onClick={resetMeasurementForm}
            >
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default AssortDataCreate;
