import React, { useState, useEffect, useCallback, useContext } from "react";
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
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import * as Yup from "yup";
import { Button, Modal } from "react-bootstrap";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import ReportBaseURL from "src/axios/ReportUrl";
import BasicInfoKontoor from "./BasicInfo/Kontoor.jsx";
import BasicInfoBestseller from "./BasicInfo/Bestseller.jsx";
import BasicInfoGstar from "./BasicInfo/Gstar.jsx";
import BasicInfoColumbia from "./BasicInfo/Columbia.jsx";
import BasicInfoDecathlon from "./BasicInfo/Decathlon.jsx";

function CreatePackingEntry() {
  const history = useHistory();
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

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;

  const [checkingValidation, setCheckValidated] = useState(0);
  const globalValue = useContext(GlobalValue);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "SOL",
    value: "2",
    valueString: "B-65/3, Lakuriapara, Dhulivita, Dhamrai, Dhaka-1350.",
  });
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [countryOption, setCountryOption] = useState([]);
  const [selectedCountry, setSelectedCounttry] = useState({
    label: "",
    value: "",
  });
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
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [selectedDataList, setSelectedDataList] = useState([]);
  const [factoryAddress, setFactoryAddress] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [description, setDescription] = useState("");
  const [showModalSendTo, setShowModalSendTo] = useState(false);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPoList, setSelectedPoList] = useState(null);
  const [selectedPoNameList, setSelectedPoNameList] = useState(null);
  const [currentDate, setCurrentDate] = useState(null);
  const [packingDate, setPackingDate] = useState(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  const [onselectTotalQty, setOnselectTotalQty] = useState(0);
  const [onselectTotalPcsQty, setOnselectTotalPcsQty] = useState(0);
  const [onselectTotalCbm, setOnselectTotalCbm] = useState(0);

  const [TotalQty, setTotalQty] = useState(0);
  const [TotalPcsQty, setTotalPcsQty] = useState(0);
  const [TotalCbm, setTotalCbm] = useState(0);

  // Packing report basic information
  const [productDescOption, setProductDescOption] = useState([]);
  const [selectedProductDesc, setSelectedProductDesc] = useState({
    label: "",
    value: "",
  });
  const [shipmentInfoOption, setShipmentInfoOption] = useState([]);
  const [selectedShipmentInfo, setSelectedShipmentInfo] = useState({
    label: "",
    value: "",
  });
  const [vendertelOption, setVendertelOption] = useState([]);
  const [selectedVendertel, setSelectedVendertel] = useState({
    label: "",
    value: "",
  });
  const [venderfaxOption, setVenderfaxOption] = useState([]);
  const [selectedVenderfax, setSelectedVenderfax] = useState({
    label: "",
    value: "",
  });
  const [invoicenoOption, setInvoicenoOption] = useState([]);
  const [selectedInvoiceno, setSelectedInvoiceno] = useState({
    label: "",
    value: "",
  });
  const [contractrefOption, setContractrefOption] = useState([]);
  const [selectedContractref, setSelectedContractref] = useState({
    label: "",
    value: "",
  });
  const [carrierflightvesselOption, setCarrierflightvesselOption] = useState(
    []
  );
  const [selectedCarrierflightvessel, setSelectedCarrierflightvessel] =
    useState({
      label: "",
      value: "",
    });
  const [containernoOption, setContainernoOption] = useState([]);
  const [selectedContainerno, setSelectedContainerno] = useState({
    label: "",
    value: "",
  });
  const [hblnoOption, setHblnoOption] = useState([]);
  const [selectedHblno, setSelectedHblno] = useState({
    label: "",
    value: "",
  });
  const [freightOption, setFreightOption] = useState([]);
  const [selectedFreight, setSelectedFreight] = useState({
    label: "",
    value: "",
  });
  const [brPiOption, setBrPiOption] = useState([]);
  const [selectedBrPi, setSelectedBrPi] = useState({
    label: "",
    value: "",
  });
  const [shipDestinationOption, setShipDestinationOption] = useState([]);
  const [selectedShipDestination, setSelectedShipDestination] = useState({
    label: "",
    value: "",
  });
  const [stLoc, setStLoc] = useState("");
  //inputs
  const [etd, setEtd] = useState("");
  const [eta, setEta] = useState("");
  const [etaId, setEtaId] = useState("");
  const [modeOfTransport, setModeOfTransport] = useState("");
  const [contractDate, setContractDate] = useState("");
  const [countryOfOrigin, setCountryOfOrigin] = useState("");
  const [invoiceDate, setInvoiceDate] = useState("");
  const [folding, setFolding] = useState("");
  const [inspectionDate, setInspectionDate] = useState("");
  const [goodsDescription, setGoodsDescription] = useState("");
  const [caseSlNo, setCaseSlNo] = useState("");
  const [packCtnType, setPackCtnType] = useState("");
  const [hangerType, setHangerType] = useState("");
  const [ReportData, setReportData] = useState([
    23, 18, 93, 1, 22, 25, 15, 64, 11, 3, 106, 26,
  ]);
  const [btnShowHide, setBtnShowHide] = useState([26, 1, 22, 25, 15]);

  useEffect(() => {
    loadBuyerOptions();
    loadCompany();
    getDate();
  }, []);

  const useDebounce = (value, delay) => {
    const [debouncedValue, setDebouncedValue] = useState(value);
    const handler = useCallback(() => {
      setDebouncedValue(value);
    }, [value]);

    useEffect(() => {
      if (delay <= 0) {
        setDebouncedValue(value);
        return;
      }
      const timer = setTimeout(handler, delay);
      return () => {
        clearTimeout(timer);
      };
    }, [handler, delay]);
    return debouncedValue;
  };

  const ProductDescQuery = useDebounce(selectedProductDesc.label, 500); // Debounce delay of 250ms
  const ShipmentInfoQuery = useDebounce(selectedShipmentInfo.label, 500);

  useEffect(() => {
    getProductDesc(selectedBuyer.value, ProductDescQuery);
  }, [ProductDescQuery]);
  useEffect(() => {
    getShipmentInfo(selectedBuyer.value, ShipmentInfoQuery);
  }, [ShipmentInfoQuery]);

  const getProductDesc = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_product_desc/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        var vArray = res.data.res;
        setProductDescOption(res.data.res);
      });
  };

  const getShipmentInfo = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_shipment_info/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setShipmentInfoOption(res.data.res);
      });
  };

  const getVendertel = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_vendertel/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setVendertelOption(res.data.res);
      });
  };

  const getVenderfax = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_venderfax/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setVenderfaxOption(res.data.res);
      });
  };

  const getInvoiceno = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_invoiceno/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setInvoicenoOption(res.data.res);
      });
  };

  const getContractref = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_contractref/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setContractrefOption(res.data.res);
      });
  };

  const getCarrierflightvessel = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_carrierflightvessel/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setCarrierflightvesselOption(res.data.res);
      });
  };

  const getContainerno = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_containerno/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setContainernoOption(res.data.res);
      });
  };

  const getHblno = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_hblno/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setHblnoOption(res.data.res);
      });
  };

  const getFreight = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_freight/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setFreightOption(res.data.res);
      });
  };

  const getBrPi = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_brPi/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setBrPiOption(res.data.res);
      });
  };

  const getShipDestination = (buyerId, searchValue) => {
    return instance
      .post(
        `PackingList/get_pack_list_shipDestination/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(searchValue)}`
      )
      .then((res) => {
        setShipDestinationOption(res.data.res);
      });
  };

  // Packing report basic information

  const loadCountry = () => {
    setCountryOption([]);
    setSelectedCounttry({ label: "", value: "" });
    return instance
      .post(`Common/GetDropDownDestinationCountry`)
      .then((res) => setCountryOption(res.data.res));
  };

  const loadCompany = () => {
    //debugger
    setFactoryAddress("");

    instance
      .post(
        `SendFinishGoods/get_finishing_company/${encodeURIComponent(userId)}`
      )
      .then((res) => {
        if (res.data.res) {
          setCompanyOption(res.data.res);
          setFactoryAddress(
            "B-65/3, Lakuriapara, Dhulivita, Dhamrai, Dhaka-1350."
          );
        }
      });
  };

  const loadFloor = (companyid) => {
    debugger;
    instance
      .post(
        `SendFinishGoods/get_finishing_floor/${encodeURIComponent(companyid)}`
      )
      .then((res) => {
        setFloorOption(res.data.res);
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

  const loadBuyerOptions = () => {
    instance
      .post(`CustomInformation/GetFinWarehouseBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(
        `CustomInformation/GetFinWarehouseSeasonByBuyer/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `Challan/GetFinWarehouseStyle/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, poNo) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = poNo ? poNo : 0;

    instance
      .post(
        `Challan/GetFinWarehousePo/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const loadColor = (po) => {
    instance
      .post(
        `PackingList/get_packing_list_color/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const loadColorSize = (PoNo) => {
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });

    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value ? selectedSeason.value : 0;
    var styleId = selectedStyle.value ? selectedStyle.value : 0;
    var color = "0";

    instance
      .post(
        `CustomInformation/get_color/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(PoNo)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });

    instance
      .post(
        `CustomInformation/get_size/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(PoNo)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setSizeOption(res.data.res);
      });
  };

  const loadSize = (color) => {
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });

    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value ? selectedSeason.value : 0;
    var styleId = selectedStyle.value ? selectedStyle.value : 0;
    var PoNo = selectedPo.label;

    instance
      .post(
        `CustomInformation/get_size/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(PoNo)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setSizeOption(res.data.res);
      });
  };

  const assignBasicInfo = () => {
    if (selectedDataList.length === 0) {
      toast.error("Select Packing Details First !");
      return;
    }
    setShowModalSendTo(true);
  };

  const handleCloseSendTo = () => {
    setShowModalSendTo(false);
    setHangerType("WHO");
  };

  const handleHangerTypeChange = (e) => {
    debugger;
    setHangerType(e.target.value);
  };

  var columns = [
    {
      title: "STATUS",
      field: "PoPackingStatus",
      render: (rowData) => (
        <div
          style={{
            color: rowData.PoPackingStatus == "Normal" ? "#DA1884" : "Blue",
          }}
        >
          {rowData.PoPackingStatus}
        </div>
      ),
    },
    {
      title: "COMPANY",
      field: "CompanyName",
    },
    {
      title: "Floor",
      field: "FloorName",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Po",
      field: "PoNo",
    },
    {
      title: "Color",
      field: "DisplayColor",
      cellStyle: {
        whiteSpace: "pre-wrap",
        wordWrap: "break-word",
      },
    },
    {
      title: "Size",
      field: "Size",
    },
    {
      title: "Per Cbm",
      field: "PerCbm",
    },
    {
      title: "Pcs Per Qty",
      field: "PcsPerQty",
    },
    {
      title: "Avail Pcs",
      field: "AvailablePcsQty",
    },
    {
      title: "Take Pcs",
      field: "TakePcsQty",
      width: "120px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.TakePcsQty || ""}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            onBlur={(e) => {
              debugger;
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null ||
                parseInt(e.target.value) < 1
              ) {
                var value = 0;
              } else {
                setIsSubmitDisabled(false);
                var vCheckTakeCtnQty =
                  parseInt(e.target.value) / parseInt(props.PcsPerQty);

                var vCheckPcsQty = true;
                if (
                  parseInt(e.target.value) > parseInt(props.AvailablePcsQty)
                ) {
                  vCheckPcsQty = false;
                } else {
                  vCheckPcsQty = true;
                }

                if (Number.isInteger(vCheckTakeCtnQty) && vCheckPcsQty) {
                  setCheckValidated(1);
                  props.TakePcsQty = parseInt(e.target.value);
                  props.TakeCartonQty = parseInt(vCheckTakeCtnQty);
                  props.TakeCbm = parseFloat(
                    parseInt(vCheckTakeCtnQty) * parseFloat(props.PerCbm)
                  ).toFixed(3);
                } else {
                  setCheckValidated(0);
                  props.TakePcsQty = 0;
                  props.TakeCartonQty = 0;
                  props.TakeCbm = 0;
                  toast.error(`Carton quantity has fraction value`);
                }
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },
    {
      title: "Take Ctn",
      field: "TakeCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "rgb(0 255 2)",
          }}
        >
          {rowData.TakeCartonQty}
        </div>
      ),
    },
    {
      title: "Take Cbm",
      field: "TakeCbm",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "rgb(0 255 2)",
          }}
        >
          {rowData.TakeCbm}
        </div>
      ),
    },
    {
      title: "msu",
      field: "CbmName",
    },
    {
      title: "Total Ctn",
      field: "AvailableCartonQty",
    },
    {
      title: "Total Cbm",
      field: "AvailableCbm",
    },
    {
      title: "CTN type",
      field: "ItemStatus",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "PACK MST-ID",
      field: "ShipOutPackingMasterId",
    },
    {
      title: "PACK DTL-ID",
      field: "ShipOutPackingDetailsId",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
    {
      title: "Item Number",
      field: "ItemNumber",
    },
  ];

  var columns2 = [
    {
      title: "STATUS",
      field: "PoPackingStatus",
      render: (rowData) => (
        <div
          style={{
            color: rowData.PoPackingStatus == "Normal" ? "#DA1884" : "Blue",
          }}
        >
          {rowData.PoPackingStatus}
        </div>
      ),
    },
    {
      title: "COMPANY",
      field: "CompanyName",
    },
    {
      title: "Floor",
      field: "FloorName",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Po",
      field: "PoNo",
    },
    {
      title: "Color",
      field: "DisplayColor",
      cellStyle: {
        whiteSpace: "pre-wrap",
        wordWrap: "break-word",
      },
    },
    {
      title: "Size",
      field: "Size",
    },
    {
      title: "Per Cbm",
      field: "PerCbm",
    },
    {
      title: "Pcs Per Qty",
      field: "PcsPerQty",
    },
    {
      title: "Avail Pcs",
      field: "AvailablePcsQty",
    },
    {
      title: "Take Pcs",
      field: "TakePcsQty",
      width: "120px",
      render: (props, olddata) => {
        return (
          <input
            readOnly
            type="number"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.TakePcsQty || ""}
            key={`${Math.floor(Math.random() * 1000)}-min`}
          />
        );
      },
    },
    {
      title: "Take Ctn",
      field: "TakeCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "rgb(0 255 2)",
          }}
        >
          {rowData.TakeCartonQty}
        </div>
      ),
    },
    {
      title: "Take Cbm",
      field: "TakeCbm",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "rgb(0 255 2)",
          }}
        >
          {rowData.TakeCbm}
        </div>
      ),
    },
    {
      title: "msu",
      field: "CbmName",
    },
    {
      title: "Total Ctn",
      field: "AvailableCartonQty",
    },
    {
      title: "Total Cbm",
      field: "AvailableCbm",
    },
    {
      title: "CTN type",
      field: "ItemStatus",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "PACK MST-ID",
      field: "ShipOutPackingMasterId",
    },
    {
      title: "PACK DTL-ID",
      field: "ShipOutPackingDetailsId",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
    {
      title: "Item Number",
      field: "ItemNumber",
    },
  ];

  const getPackingListData = () => {
    if (selectedBuyer.label && selectedPo.label && packingDate) {
      var buyerId = selectedBuyer.value;
      var seasonId = selectedSeason.value ? selectedSeason.value : 0;
      var styleId = selectedStyle.value ? selectedStyle.value : 0;
      var po = selectedPo.label ? selectedPo.label : 0;
      var color = selectedColor.label ? selectedColor.label : 0;
      var size = selectedSize.label ? selectedSize.label : 0;

      setData([]);
      instance
        .post(
          `PackingList/get_packing_list_for_sending/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
            styleId
          )}/${encodeURIComponent(po)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(size)}`
        )
        .then((res) => {
          debugger;
          var Result = JSON.parse(res.data.res);
          if (
            Result == null ||
            Result[0].Error === "WipExist" ||
            Result[0].Error === "WeightNotExist"
          ) {
            if (Result == null) {
              toast.error(`Data not found!!!`);
            } else if (Result[0].Error === "WipExist") {
              toast.error(`Please addjust HWIP in production`);
            } else if (Result[0].Error === "WeightNotExist") {
              toast.error(`Buyer wise weight data not found`);
            }
          } else {
            setData(Result);
            //************* summation *************
            var vAvailablePcsQty = 0;
            var vTakeCartonQty = 0;
            var vTakeCbm = 0;

            Result.map((e) => {
              vAvailablePcsQty =
                parseInt(vAvailablePcsQty) + parseInt(e.AvailablePcsQty);
              vTakeCartonQty =
                parseInt(vTakeCartonQty) + parseInt(e.TakeCartonQty);
              vTakeCbm = parseFloat(vTakeCbm) + parseFloat(e.TakeCbm);
            });

            setTotalQty(parseInt(vTakeCartonQty));
            setTotalPcsQty(parseInt(vAvailablePcsQty));
            setTotalCbm(parseFloat(vTakeCbm).toFixed(3));
          }
        });
    } else {
      toast.error("Please Select All Required Fields!!!");
    }
    setOnselectTotalQty(0);
    setOnselectTotalPcsQty(0);
    setOnselectTotalCbm(0);
  };

  const onSelectList = (row) => {
    if (
      selectedDataList.some((slctVal) =>
        row.some(
          (dtlVal) =>
            dtlVal.BuyerId == slctVal.BuyerId &&
            dtlVal.SeasonId == slctVal.SeasonId &&
            dtlVal.StyleId == slctVal.StyleId &&
            dtlVal.PoNo == slctVal.PoNo &&
            dtlVal.DisplayColor == slctVal.DisplayColor &&
            dtlVal.Size == slctVal.Size &&
            dtlVal.ShipOutPackingMasterId == slctVal.ShipOutPackingMasterId &&
            dtlVal.ShipOutPackingDetailsId == slctVal.ShipOutPackingDetailsId
        )
      )
    ) {
      toast.warning("Item is already Exist in the List !");
    }

    var vAvailablePcsQty = 0;
    var vTakeCartonQty = 0;
    var vTakeCbm = 0;

    row.map((e) => {
      vAvailablePcsQty = parseInt(vAvailablePcsQty) + parseInt(e.TakePcsQty);
      vTakeCartonQty = parseInt(vTakeCartonQty) + parseInt(e.TakeCartonQty);
      vTakeCbm = parseFloat(vTakeCbm) + parseFloat(e.TakeCbm);
    });

    setOnselectTotalQty(parseInt(vTakeCartonQty));
    setOnselectTotalPcsQty(parseInt(vAvailablePcsQty));
    setOnselectTotalCbm(parseFloat(vTakeCbm).toFixed(3));

    setDetailData(row);
  };

  const addToList = () => {
    if (detailData.length == 0) {
      toast.warning("Select Item First.");
    } else if (
      detailData.some(
        (e) => parseInt(e.TakePcsQty) == 0 || parseInt(e.TakeCartonQty) == 0
      )
    ) {
      toast.warning("Taken PCS QTY can't be 0 .");
    } else if (
      !selectedDataList.some((slctVal) =>
        detailData.some(
          (dtlVal) =>
            dtlVal.BuyerId == slctVal.BuyerId &&
            dtlVal.SeasonId == slctVal.SeasonId &&
            dtlVal.StyleId == slctVal.StyleId &&
            dtlVal.PoNo == slctVal.PoNo &&
            dtlVal.DisplayColor == slctVal.DisplayColor &&
            dtlVal.Size == slctVal.Size &&
            dtlVal.ShipOutPackingMasterId == slctVal.ShipOutPackingMasterId &&
            dtlVal.ShipOutPackingDetailsId == slctVal.ShipOutPackingDetailsId
        )
      )
    ) {
      setSelectedDataList([...selectedDataList, ...detailData]);

      setData(
        data.filter(
          (slctVal) =>
            !detailData.some(
              (dtlVal) =>
                dtlVal.BuyerId == slctVal.BuyerId &&
                dtlVal.SeasonId == slctVal.SeasonId &&
                dtlVal.StyleId == slctVal.StyleId &&
                dtlVal.PoNo == slctVal.PoNo &&
                dtlVal.DisplayColor == slctVal.DisplayColor &&
                dtlVal.Size == slctVal.Size &&
                dtlVal.ShipOutPackingMasterId ==
                  slctVal.ShipOutPackingMasterId &&
                dtlVal.ShipOutPackingDetailsId ==
                  slctVal.ShipOutPackingDetailsId
            )
        )
      );

      //*************summation
      var vAvailablePcsQty = 0;
      var vTakeCartonQty = 0;
      var vTakeCbm = 0;

      [...selectedDataList, ...detailData].map((e) => {
        vAvailablePcsQty = parseInt(vAvailablePcsQty) + parseInt(e.TakePcsQty);
        vTakeCartonQty = parseInt(vTakeCartonQty) + parseInt(e.TakeCartonQty);
        vTakeCbm = parseFloat(vTakeCbm) + parseFloat(e.TakeCbm);
      });

      setTotalQty(parseInt(vTakeCartonQty));
      setTotalPcsQty(parseInt(vAvailablePcsQty));
      setTotalCbm(parseFloat(vTakeCbm).toFixed(3));
      setDetailData([]);
      setOnselectTotalQty(0);
      setOnselectTotalPcsQty(0);
      setOnselectTotalCbm(0);
    } else {
      toast.warning("An Item is already Exist in the List !");
    }
  };

  // const sendPkListNotificationToKafka = (packingId, buyerId, PoNo) => {
  //   instance
  //     .post(
  //       `Challan/get_export_pk_list_notification/${encodeURIComponent(
  //         packingId
  //       )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(PoNo)}`
  //     )
  //     .then((rlt) => {});
  // };

  const getCheckValidation = () => {
    debugger;
    switch (parseInt(selectedBuyer.value)) {
      case 25: //KONTOOR
        return selectedProductDesc.label ? 0 : 1;
      case 22: //BESTSELLER
        return selectedShipmentInfo.label && etaId ? 0 : 1;
      case 15: //G-Star
        return stLoc ? 0 : 1;
      case 1: //Columbia
        return selectedProductDesc.label && selectedShipmentInfo.label ? 0 : 1;
      case 26: //Decathlon
        return hangerType ? 0 : 1;
      default:
        return 0;
    }
  };

  const postAllData = () => {
    debugger;
    var vValidationCheck = getCheckValidation();

    if (vValidationCheck == 0) {
      var DetailArray = [];

      if (selectedDataList.length > 0) {
        selectedDataList.forEach((elem) => {
          if (
            elem.tableData.checked == true &&
            parseInt(elem.TakeCartonQty) > 0
          ) {
            DetailArray.push({
              id: 0,
              packinglistmasterid: 0,
              companyid: elem.CompanyId ? elem.CompanyId : 0,
              floorname: elem.FloorName ? elem.FloorName : "",
              buyerid: elem.BuyerId,
              seasonid: elem.SeasonId.toString(),
              styleid: elem.Styleid.toString(),
              pono: elem.PoNo,
              color: elem.Color,
              size: elem.Size,
              linename: "",
              pcbid: elem.PcbId,
              ueid: elem.UeId,
              pcsqty: elem.TakePcsQty,
              cartonqty: elem.TakeCartonQty,
              cbmid: elem.CbmId,
              cbm: elem.TakeCbm,
              pcsPerCarton: elem.PcsPerQty,
              shipdate: elem.ShipDate ? elem.ShipDate : null,
              pcd: elem.PCD ? elem.PCD : null,
              buydate: elem.BuyDate ? elem.BuyDate : null,
              protono: elem.ProtoNo,
              setcode: elem.SetCode,
              destinationplace: elem.DestinationPlace,
              deliveryplace: elem.DeliveryPlace,
              itemnumber: elem.ItemNumber,
              active: 1,
              ssogno: 0,
              comments: "",
              packingstatus: elem.PackingStatus,
              packingmasterid: elem.ShipOutPackingMasterId,
              packingdetailsid: elem.ShipOutPackingDetailsId,
              itemstatus: elem.ItemStatus,

              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            });
          }
        });
      }

      const masterData = {};
      masterData.id = 0;
      masterData.packinglistdate = packingDate;
      masterData.buyerid = selectedBuyer.value;
      masterData.companyid = selectedCompany.value;
      masterData.factoryaddress = factoryAddress ? factoryAddress : "";
      masterData.deliveryaddress = deliveryAddress ? deliveryAddress : "";
      masterData.description = description ? description : "";
      masterData.active = 1;
      masterData.ssogno = 0;
      masterData.comments = "";
      masterData.detaildata = DetailArray;

      //Packing information
      masterData.productdesc = selectedProductDesc.label
        ? selectedProductDesc.label
        : "";
      masterData.shipto = selectedShipmentInfo.label
        ? selectedShipmentInfo.label
        : "";
      masterData.vendertel = selectedVendertel.label;
      masterData.venderfax = selectedVenderfax.label;
      masterData.invoiceno = selectedInvoiceno.label;
      masterData.invoicedate = invoiceDate ? invoiceDate : null;
      masterData.contractref = selectedContractref.label;
      masterData.contractdate = contractDate ? contractDate : null;
      masterData.shipmentmode = modeOfTransport;
      masterData.carrierflightvessel = selectedCarrierflightvessel.label;
      masterData.containerno = selectedContainerno.label;
      masterData.hblno = selectedHblno.label;
      masterData.freight = selectedFreight.label;
      masterData.etd = etd ? etd : null;
      masterData.eta = eta ? eta : null;
      masterData.etaid = etaId;
      masterData.folding = folding ? folding : null;
      masterData.inspectionDate = inspectionDate ? inspectionDate : null;
      masterData.brPi = selectedBrPi.label;
      masterData.shipDestination = selectedShipDestination.label;
      masterData.stloc = stLoc;
      masterData.goodsdescription = goodsDescription;
      masterData.caseslno = caseSlNo ? caseSlNo : 0;
      masterData.packctntype = packCtnType;
      masterData.hangertype = hangerType ? hangerType : "";

      const master = { ...masterData, ...globalValue };

      const vPoNo = [...new Set(DetailArray.map((item) => item.pono))].join(
        ","
      );

      if (DetailArray.length > 0) {
        instance
          .post(
            "PackingList/AddUpdatePackingListMaster",
            JSON.stringify(master)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);

              setTimeout(function () {
                handleViews(
                  selectedBuyer.value,
                  vMasterId.toString() + "-" + vPoNo.toString()
                );
              }, 500);

              // sendPkListNotificationToKafka(
              //   vMasterId,
              //   selectedBuyer.value,
              //   vPoNo
              // );

              setTimeout(function () {
                resetForm();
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
      toast.error(`Please select all required filed`);
    }
  };

  const resetForm = (e) => {
    getDate();
    reset({ packingDate: currentDate });
    setDeliveryAddress("");
    setDescription("");
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setColorOption(null);
    setSelectedColor({ label: "", value: "" });
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });
    setData([]);
    setDetailData([]);
    setSelectedDataList([]);
    setSelectedPoList(null);
    setSelectedPoNameList(null);
    setOnselectTotalQty(0);
    setOnselectTotalPcsQty(0);
    setOnselectTotalCbm(0);
  };

  const handleViews = (BuyerId, PoNo) => {
    if (BuyerId && PoNo) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Finishing/BuyerWisePackingList/BuyerWisePackingList.aspx?";
      src = src + "tkcnfrce=" + Token + "&BuyerId=" + BuyerId + "&PoNo=" + PoNo;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label ">Packing Company:</label>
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
                          debugger;
                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
                          if (e.valueString) {
                            setFactoryAddress(e.valueString);
                          } else {
                            setFactoryAddress("");
                          }
                        }}
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
                        }}
                      />
                    )}
                    name="company"
                    control={control}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Factory Address:</label>
                </div>
                <div className="col-lg-8">
                  <textarea
                    readOnly="true"
                    id="factoryAddress"
                    name="factoryAddress"
                    rows="3"
                    style={{ width: "100%" }}
                    value={factoryAddress}
                    onChange={(e) => {
                      setFactoryAddress(e.target.value);
                    }}
                  ></textarea>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Delivery Address:</label>
                </div>
                <div className="col-lg-8">
                  <textarea
                    id="deliveryAddress"
                    name="deliveryAddress"
                    rows="3"
                    style={{ width: "100%" }}
                    value={deliveryAddress}
                    onChange={(e) => {
                      setDeliveryAddress(e.target.value);
                    }}
                  ></textarea>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Description:</label>
                </div>
                <div className="col-lg-8">
                  <textarea
                    id="description"
                    name="description"
                    rows="3"
                    style={{ width: "100%" }}
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                    }}
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
          <div className="form-row pt-2">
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
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                          handleChangeBuyer(e.value);
                          setSelectedSeason({ label: "", value: "" });
                          setSelectedStyle({ label: "", value: "" });
                          setSelectedPo({ label: "", value: "" });
                          setStyleOption([]);
                          setPoOption([]);
                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          setSizeOption([]);
                          setSelectedSize({ label: "", value: "" });
                          loadStyle(e.value, 0, 0);
                          loadPo(e.value, 0, 0, 0);
                          setData([]);
                          setSelectedDataList([]);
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
                  <label className="col-md-4 control-label">Season:</label>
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

                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedPo({ label: "", value: "" });
                            setStyleOption([]);
                            setPoOption([]);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });
                            loadStyle(selectedBuyer.value, e.value, 0);
                            loadPo(selectedBuyer.value, e.value, 0, 0);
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
                            setSelectedPo({ label: "", value: "" }),
                            setPoOption([]),
                            setColorOption([]),
                            setSelectedColor({ label: "", value: "" }),
                            setSizeOption([]),
                            setSelectedSize({ label: "", value: "" }),
                            loadPo(
                              selectedBuyer.value,
                              selectedSeason.value,
                              val.value,
                              0
                            )
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadStyle(
                              selectedBuyer.value,
                              selectedSeason.value,
                              e
                            );
                          }
                        }}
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
                  <label className="control-label  required">PO:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value, name }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={poOption ? poOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedPo({
                              label: val.label,
                              value: val.label,
                            }),

                            setSelectedColor({ label: "", value: "" }),
                            setSizeOption([]),
                            setSelectedSize({ label: "", value: "" }),
                            loadColorSize(val.label)
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadPo(
                              selectedBuyer.value,
                              selectedSeason.value,
                              selectedStyle.value,
                              e
                            );
                          }
                        }}
                        value={{
                          label: selectedPo.label,
                          value: selectedPo.label,
                        }}
                      />
                    )}
                    name="pojhggnbNo"
                    control={control}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Color:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={colorOption}
                        onChange={(e) => {
                          setSelectedColor({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedSize({ label: "", value: "" });
                          loadSize(e.label);
                        }}
                        value={{
                          value: selectedColor.value,
                          label: selectedColor.label,
                        }}
                      />
                    )}
                    name="unitid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Size:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={sizeOption}
                        onChange={(e) => {
                          setSelectedSize({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSize.value,
                          label: selectedSize.label,
                        }}
                      />
                    )}
                    name="unitid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="pull-right" style={{ marginRight: "1em" }}>
                <button
                  className="btn btn-primary"
                  style={{ borderRadius: "5px" }}
                  onClick={getPackingListData}
                >
                  <i className="fa fa-search"> </i> Find
                </button>
                <button
                  style={{ borderRadius: "5px" }}
                  className="btn btn-danger"
                  onClick={resetForm}
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
                <button
                  style={{ borderRadius: "5px" }}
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

      {data.length > 0 && (
        <>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="PACKING DETAILS"
                onSelectionChange={(row) => onSelectList(row)}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  paging: false,
                  headerStyle: {
                    height: 10,
                    width: "10%",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    fontSize: "12px",
                    fontWeight: "bold",
                    textTransform: "Uppercase",
                    padding: "2px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  width: "900px",
                  maxBodyHeight: "400px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  selection: true,
                }}
              />
            </Grid>
          </Grid>
          <div
            className="form-row bg-primary pt-3 mb-0"
            style={{ borderRadius: "5px", marginTop: "7px" }}
          >
            <div className="form-group col-md-3"></div>
            <div className="form-group col-md-6">
              <div className="row" style={{ color: "black" }}>
                <div className="col-lg-2 text-right">
                  <label className="control-label">Total Carton:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={onselectTotalQty}
                    ref={register({ required: true })}
                  />
                </div>
                <div className="col-lg-2 text-right">
                  <label className="control-label">Total PCS Qty:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={onselectTotalPcsQty}
                    ref={register({ required: true })}
                  />
                </div>
                <div className="col-lg-2 text-right">
                  <label className="control-label">Total CBM:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={onselectTotalCbm}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-1"></div>
            <div className="col-md-2 text-right">
              <button
                style={{ borderRadius: "5px" }}
                className="btn btn-info"
                onClick={() => addToList()}
              >
                <i className="fa fa-plus"></i>
                Add To List
              </button>
            </div>
          </div>
        </>
      )}
      <br />
      {selectedDataList.length > 0 && (
        <>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="SELECTED LIST"
                columns={columns2}
                data={selectedDataList}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  paging: false,
                  headerStyle: {
                    height: 10,
                    width: "10%",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    fontSize: "12px",
                    fontWeight: "bold",
                    textTransform: "Uppercase",
                    padding: "2px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  width: "900px",
                  maxBodyHeight: "400px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
          <div
            className="form-row bg-info pt-3 mb-0"
            style={{ borderRadius: "5px", marginTop: "7px" }}
          >
            <div className="form-group col-md-3"></div>
            <div className="form-group col-md-6">
              <div className="row" style={{ color: "black" }}>
                <div className="col-lg-2 text-right">
                  <label className="control-label">Total Carton:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={TotalQty}
                    ref={register({ required: true })}
                  />
                </div>
                <div className="col-lg-2 text-right">
                  <label className="control-label">Total PCS Qty:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={TotalPcsQty}
                    ref={register({ required: true })}
                  />
                </div>
                <div className="col-lg-2 text-right">
                  <label className="control-label">Total CBM:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={TotalCbm}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-1"></div>
            <div className="col-md-2 text-right">
              {btnShowHide.includes(parseInt(selectedBuyer.value)) ? (
                <button
                  style={{ borderRadius: "5px" }}
                  className="btn btn-success"
                  onClick={() => assignBasicInfo()}
                >
                  <i className="fa fa-location-arrow"> </i> Assign Basic Info
                </button>
              ) : (
                <Button
                  Button
                  variant="success"
                  onClick={() => postAllData()}
                  style={{ borderRadius: "4px", fontSize: "12px" }}
                >
                  <i className="fa fa-save"></i>
                  SUBMIT
                </Button>
              )}
            </div>
          </div>
        </>
      )}

      {/* ------------Delivery Modal------------------------------------ */}
      <Modal
        size="xl"
        show={showModalSendTo}
        onHide={() => handleCloseSendTo()}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;
            <b>
              ASSIGN PACKING INFORMATION.&nbsp;&nbsp;BUYER:&nbsp;
              {selectedBuyer.label}
            </b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ marginTop: "8px" }}>
          {parseInt(selectedBuyer.value) == 25 ? (
            <BasicInfoKontoor
              productDescOption={productDescOption}
              selectedProductDesc={selectedProductDesc}
              setSelectedProductDesc={setSelectedProductDesc}
              getProductDesc={getProductDesc}
              selectedBuyer={selectedBuyer}
              goodsDescription={goodsDescription}
              setGoodsDescription={setGoodsDescription}
              inspectionDate={inspectionDate}
              setInspectionDate={setInspectionDate}
              packCtnType={packCtnType}
              setPackCtnType={setPackCtnType}
            ></BasicInfoKontoor>
          ) : parseInt(selectedBuyer.value) == 22 ? (
            <BasicInfoBestseller
              selectedBuyer={selectedBuyer}
              shipmentInfoOption={shipmentInfoOption}
              selectedShipmentInfo={selectedShipmentInfo}
              setSelectedShipmentInfo={setSelectedShipmentInfo}
              invoicenoOption={invoicenoOption}
              setInvoicenoOption={setInvoicenoOption}
              selectedInvoiceno={selectedInvoiceno}
              setSelectedInvoiceno={setSelectedInvoiceno}
              invoiceDate={invoiceDate}
              setInvoiceDate={setInvoiceDate}
              etaId={etaId}
              setEtaId={setEtaId}
              getInvoiceno={getInvoiceno}
            ></BasicInfoBestseller>
          ) : parseInt(selectedBuyer.value) == 15 ? (
            <BasicInfoGstar stLoc={stLoc} setStLoc={setStLoc}></BasicInfoGstar>
          ) : parseInt(selectedBuyer.value) == 1 ? (
            <BasicInfoColumbia
              selectedBuyer={selectedBuyer}
              productDescOption={productDescOption}
              setProductDescOption={setProductDescOption}
              shipmentInfoOption={shipmentInfoOption}
              selectedProductDesc={selectedProductDesc}
              setSelectedProductDesc={setSelectedProductDesc}
              selectedShipmentInfo={selectedShipmentInfo}
              setSelectedShipmentInfo={setSelectedShipmentInfo}
              brPiOption={brPiOption}
              setBrPiOption={setBrPiOption}
              selectedBrPi={selectedBrPi}
              setSelectedBrPi={setSelectedBrPi}
              shipDestinationOption={shipDestinationOption}
              setShipDestinationOption={setShipDestinationOption}
              selectedShipDestination={selectedShipDestination}
              setSelectedShipDestination={setSelectedShipDestination}
              invoicenoOption={invoicenoOption}
              setInvoicenoOption={setInvoicenoOption}
              selectedInvoiceno={selectedInvoiceno}
              setSelectedInvoiceno={setSelectedInvoiceno}
              modeOfTransport={modeOfTransport}
              setModeOfTransport={setModeOfTransport}
              getInvoiceno={getInvoiceno}
              getBrPi={getBrPi}
              getShipDestination={getShipDestination}
            ></BasicInfoColumbia>
          ) : parseInt(selectedBuyer.value) == 26 ? (
            <BasicInfoDecathlon
              hangerType={hangerType}
              setHangerType={setHangerType}
              handleHangerTypeChange={handleHangerTypeChange}
            ></BasicInfoDecathlon>
          ) : (
            <></>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseSendTo()}
            style={{ borderRadius: "4px", fontSize: "12px" }}
          >
            Close
          </Button>
          <Button
            Button
            variant="success"
            onClick={() => postAllData()}
            style={{ borderRadius: "4px", fontSize: "12px" }}
          >
            <i className="fa fa-save"></i>
            SUBMIT
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default CreatePackingEntry;
