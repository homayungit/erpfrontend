import React, { useState, useEffect, useCallback, useContext } from "react";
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
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import $, { map } from "jquery";
import jwt_decode from "jwt-decode";
import { values } from "lodash";
import ReportBaseURL from "src/axios/ReportUrl";
import BasicInfoKontoor from "./BasicInfo/Kontoor.jsx";
import BasicInfoBestseller from "./BasicInfo/Bestseller.jsx";
import BasicInfoGstar from "./BasicInfo/Gstar.jsx";
import BasicInfoColumbia from "./BasicInfo/Columbia.jsx";
import BasicInfoDecathlon from "./BasicInfo/Decathlon.jsx";

function EditPackingEntry() {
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

  // const backToList = () => {
  //   history.goBack();
  //   reset();
  // };

  const backToList = () => {
    window.close();
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [checkingValidation, setCheckValidated] = useState(0);
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;

  const globalValue = useContext(GlobalValue);

  const { Id } = useParams();
  const [masterId, setMasterId] = useState();
  const [basicInfoId, setBasicInfoId] = useState(0);

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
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
    label: "DECATHLON",
    value: 26,
  });

  const [season, setSeason] = useState([null]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [data, setData] = useState([]);
  const [tempData, setTempData] = useState([]);
  const [detaislData, setDetailData] = useState([]);

  const [factoryAddress, setFactoryAddress] = useState(
    "Snowtex Outerwear Ltd. B 65/3, Lakuriapara, Dhulivita, Dhamrai, Dhaka-1350."
  );
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [description, setDescription] = useState("");

  const [selectedPo, setSelectedPo] = useState(null);
  const [poOption, setPoOption] = useState([]);
  const [selectedPoList, setSelectedPoList] = useState(null);
  const [selectedPoNameList, setSelectedPoNameList] = useState(null);

  const [currentDate, setCurrentDate] = useState(null);
  const [packingDate, setPackingDate] = useState(null);

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  const [TotalQty, setTotalQty] = useState(0);
  const [TotalPcsQty, setTotalPcsQty] = useState(0);
  const [TotalCbm, setTotalCbm] = useState(0);

  const [NewAddedTotalQty, setNewAddedTotalQty] = useState(0);
  const [NewAddedTotalPcsQty, setNewAddedTotalPcsQty] = useState(0);
  const [NewAddedTotalCbm, setNewAddedTotalCbm] = useState(0);
  const [InsPrefinalPassStatus, setInsPrefinalPassStatus] = useState(0);
  const [InsFinalPassStatus, setInsFinalPassStatus] = useState(0);

  const [showModalSendTo, setShowModalSendTo] = useState(false);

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
    GetMasterByID();
  }, []);

  // Packing report basic information

  const getPackingListMaster = (buyerId, packingMstId) => {
    instance
      .post(
        `PackingList/get_pack_List_BasicInfo/${encodeURIComponent(buyerId)}/
          ${encodeURIComponent(packingMstId)}`
      )
      .then((res) => {
        var arrData = JSON.parse(res.data.res);
        if (arrData) {
          var data = arrData[0];
          setBasicInfoId(data.Id);
          setSelectedProductDesc({
            label: data.ProductDesc,
            value: data.ProductDesc,
          });
          setSelectedShipmentInfo({ label: data.ShipTo, value: data.ShipTo });
          setSelectedVendertel({
            label: data.VenderTel,
            value: data.VenderTel,
          });
          setSelectedVenderfax({
            label: data.VenderFax,
            value: data.VenderFax,
          });
          setSelectedInvoiceno({
            label: data.InvoiceNo,
            value: data.InvoiceNo,
          });
          setSelectedContractref({
            label: data.ContractRef,
            value: data.ContractRef,
          });
          setSelectedCarrierflightvessel({
            label: data.CarrierFlightVessel,
            value: data.CarrierFlightVessel,
          });
          setSelectedContainerno({
            label: data.ContainerNo,
            value: data.ContainerNo,
          });
          setSelectedHblno({ label: data.HblNo, value: data.HblNo });
          setSelectedFreight({ label: data.Freight, value: data.Freight });

          setSelectedBrPi({ label: data.BrPi, value: data.BrPi });
          setSelectedShipDestination({
            label: data.ShipDestination,
            value: data.ShipDestination,
          });

          setEtd(data.Etd);
          setEta(data.Eta);
          setEtaId(data.EtaId);
          setFolding(data.Folding);
          setInspectionDate(data.InspectionDate);
          setModeOfTransport(data.ShipmentMode);
          setContractDate(data.ContractDate);
          setInvoiceDate(data.InvoiceDate);
          setStLoc(data.StLoc);
          setGoodsDescription(data.GoodsDescription);
          setCaseSlNo(data.CaseSl);
          setPackCtnType(data.PackCtnType);
          setHangerType(data.HangerType);
        }
      });

    getProductDesc(buyerId, "0");
    getShipmentInfo(buyerId, "0");
    getVendertel(buyerId, "0");
    getVenderfax(buyerId, "0");
    getInvoiceno(buyerId, "0");
    getContractref(buyerId, "0");
    getCarrierflightvessel(buyerId, "0");
    getContainerno(buyerId, "0");
    getHblno(buyerId, "0");
    getFreight(buyerId, "0");
    getBrPi(buyerId, "0");
    getShipDestination(buyerId, "0");
  };

  // Time Debouncer Function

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
    debugger;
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

  const GetMasterByID = async () => {
    debugger;
    instance
      .post(`PackingList/get_packing_list_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setMasterId(result[0].id);
          setFactoryAddress(result[0].FactoryAddress);
          setDescription(result[0].Description);
          setDeliveryAddress(result[0].DeliveryAddress);
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
          loadPo(result[0].BuyerId, 0);
          setPackingDate(result[0].PackingListDate);
          setData(result[0].details);

          setSelectedCompany({
            label: result[0].PackingCompanyName,
            value: result[0].PackingCompanyId,
            valueString: result[0].FactoryAddress,
          });
          setInsPrefinalPassStatus(result[0].InsPrefinalPassStatus);
          setInsFinalPassStatus(result[0].InsFinalPassStatus);

          //*************summation
          setTotalQty(parseInt(result[0].detailSumData[0].AvailableCartonQty));
          setTotalPcsQty(parseInt(result[0].detailSumData[0].AvailablePcsQty));
          setTotalCbm(
            parseFloat(result[0].detailSumData[0].AvailableCbm).toFixed(3)
          );

          getPackingListMaster(result[0].BuyerId, Id);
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

  const loadCompany = () => {
    //debugger
    //console.log(decoded);

    instance
      .post(
        `SendFinishGoods/get_finishing_company/${encodeURIComponent(userId)}`
      )
      .then((res) => setCompanyOption(res.data.res));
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
    debugger;
    instance.post(`PackingList/get_packing_list_buyer`).then((res) => {
      setBuyerOption(res.data.res);
      loadPo(26, 0);
    });
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`PackingList/get_packing_list_season/${buyer}`)
      .then((res) => setSeason(res.data.res));
  };

  const loadPo = (buyerid, value) => {
    instance
      .post(
        `PackingList/get_packing_list_po/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(value)}`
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

  const handleHangerTypeChange = (e) => {
    debugger;
    setHangerType(e.target.value);
  };

  var tempColumns = [
    {
      title: "STATUS",
      field: "PoPackingStatus",
      // field: "PackingStatus",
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
    // {
    //   title: "Color",
    //   field: "Color",
    // },
    {
      title: "Color",
      field: "DisplayColor",
      cellStyle: {
        whiteSpace: "pre-wrap", // Wrap text in the cell
        wordWrap: "break-word", // Break long words
        // width: 300, // Set minimum width, you can adjust it as needed
        // minWidth: 300,
      },
    },
    {
      title: "Size",
      field: "Size",
    },
    // {
    //   title: "UE",
    //   field: "UEQty",
    // },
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
    // {
    //   title: "Delivery Place",
    //   field: "DeliveryPlace",
    // },
    {
      title: "Item Number",
      field: "ItemNumber",
    },
    // {
    //   title: "carton status",
    //   field: "Status",
    //   render: (rowData) => (
    //     <div style={{ color: rowData.Status == "Assort" ? "#DA1884" : "Blue" }}>
    //       {rowData.Status}
    //     </div>
    //   ),
    // },
  ];

  var columns = [
    {
      title: "Row Type",
      field: "RowType",
      defaultSort: "desc",
    },
    {
      title: "STATUS",
      field: "PackingStatus",
      render: (rowData) => (
        <div
          style={{
            color: rowData.PackingStatus == "Normal" ? "#DA1884" : "Blue",
          }}
        >
          {rowData.PackingStatus}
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
    // {
    //   title: "Color",
    //   field: "Color",
    // },
    {
      title: "Color",
      field: "DisplayColor",
      cellStyle: {
        whiteSpace: "pre-wrap", // Wrap text in the cell
        wordWrap: "break-word", // Break long words
        // width: 300, // Set minimum width, you can adjust it as needed
        // minWidth: 300,
      },
    },
    {
      title: "Size",
      field: "Size",
      defaultGroupOrder: 0,
      defaultGroupSort: "asc",
    },
    // {
    //   title: "UE",
    //   field: "UEQty",
    // },
    {
      title: "Per Cbm",
      field: "PerCbm",
    },
    {
      title: "PCB",
      field: "PcsPerQty",
      defaultGroupOrder: 1,
      defaultGroupSort: "asc",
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
            defaultValue={props.TakePcsQty}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            onBlur={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null ||
                parseInt(e.target.value) <= 0
              ) {
                var value = 0;
                setCheckValidated(1);
                props.TakePcsQty = 0;
                props.TakeCartonQty = 0;
                props.TakeCbm = 0;
                setData((data) => [...data]);
              } else {
                if (
                  parseInt(e.target.value) > parseInt(props.AvailablePcsQty)
                ) {
                  setIsSubmitDisabled(true);
                  setCheckValidated(1);
                  props.TakePcsQty = 0;
                  props.TakeCartonQty = 0;
                  props.TakeCbm = 0;
                  setData((data) => [...data]);
                  toast.error(
                    "Packing PCS quantity cannot be more than total PCS quantity"
                  );
                } else {
                  setIsSubmitDisabled(false);
                  setCheckValidated(1);
                  var vCheckTakeCtnQty =
                    parseInt(e.target.value) / parseInt(props.PcsPerQty);

                  if (Number.isInteger(vCheckTakeCtnQty)) {
                    props.TakePcsQty = parseInt(e.target.value);
                    props.TakeCartonQty = parseInt(vCheckTakeCtnQty);
                    props.TakeCbm = parseFloat(
                      parseInt(vCheckTakeCtnQty) * parseFloat(props.PerCbm)
                    ).toFixed(3);
                  } else {
                    setIsSubmitDisabled(true);
                    setCheckValidated(0);
                    props.TakePcsQty = 0;
                    props.TakeCartonQty = 0;
                    props.TakeCbm = 0;
                    toast.error(`Carton quantity has fraction value`);
                  }
                  setData((data) => [...data]);
                }
              }
            }}
            // readOnly={
            //   parseInt(props.id) > 0 && parseInt(InsPrefinalPassStatus) > 0
            //     ? true
            //     : false
            // }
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
    // {
    //   title: "STATUS",
    //   field: "PackingStatus",
    //   render: (rowData) => (
    //     <div
    //       style={{
    //         color: rowData.PackingStatus == "Normal" ? "#DA1884" : "Blue",
    //       }}
    //     >
    //       {rowData.PackingStatus}
    //     </div>
    //   ),
    // },
    {
      title: "CTN TYPE",
      field: "ItemStatus",
      // defaultGroupOrder: 0,
      // defaultGroupSort: "desc",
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
    // {
    //   title: "Delivery Place",
    //   field: "DeliveryPlace",
    // },
    {
      title: "Item Number",
      field: "ItemNumber",
    },
  ];

  const getPackingListData = () => {
    debugger;
    if (selectedBuyer.label && selectedPoList) {
      var buyerId = selectedBuyer.value;
      var po = selectedPoList ? selectedPoList : 0;
      var color = selectedColor.label ? selectedColor.label : 0;

      var seasonId = 0;
      var styleId = 0;
      var size = 0;

      instance
        // .post(
        //   `PackingList/get_packing_list_for_sending/${encodeURIComponent(
        //     buyerId
        //   )}/${encodeURIComponent(po)}/${encodeURIComponent(color)}`
        // )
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
          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setTempData(Result);

            //*************summation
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

            setNewAddedTotalQty(parseInt(vTakeCartonQty));
            setNewAddedTotalPcsQty(parseInt(vAvailablePcsQty));
            setNewAddedTotalCbm(parseFloat(vTakeCbm).toFixed(3));
          }
        });
    } else {
      toast.error("Please Select All Required Fields!!!");
    }
  };

  const handleSelectChangeTemp = (row) => {
    setIsSubmitDisabled(false);
    setDetailData([]);

    //*************summation
    var vAvailablePcsQty = 0;
    var vTakeCartonQty = 0;
    var vTakeCbm = 0;

    row.map((e) => {
      vAvailablePcsQty = parseInt(vAvailablePcsQty) + parseInt(e.TakePcsQty);
      vTakeCartonQty = parseInt(vTakeCartonQty) + parseInt(e.TakeCartonQty);
      vTakeCbm = parseFloat(vTakeCbm) + parseFloat(e.TakeCbm);
    });

    setNewAddedTotalQty(parseInt(vTakeCartonQty));
    setNewAddedTotalPcsQty(parseInt(vAvailablePcsQty));
    setNewAddedTotalCbm(parseFloat(vTakeCbm).toFixed(3));

    // setDetailData([...row]);
  };

  const handleSelectChange = (row) => {
    debugger;
    setIsSubmitDisabled(false);
    setDetailData([]);

    //*************summation
    var vAvailablePcsQty = 0;
    var vTakeCartonQty = 0;
    var vTakeCbm = 0;

    row.map((e) => {
      vAvailablePcsQty = parseInt(vAvailablePcsQty) + parseInt(e.TakePcsQty);
      vTakeCartonQty = parseInt(vTakeCartonQty) + parseInt(e.TakeCartonQty);
      vTakeCbm = parseFloat(vTakeCbm) + parseFloat(e.TakeCbm);
    });

    setTotalQty(parseInt(vTakeCartonQty));
    setTotalPcsQty(parseInt(vAvailablePcsQty));
    setTotalCbm(parseFloat(vTakeCbm).toFixed(3));

    setDetailData([...row]);
  };

  const assignBasicInfo = () => {
    if (detaislData.length === 0) {
      toast.error("Select Packing Details First !");
      return;
    }
    setShowModalSendTo(true);
  };

  const handleCloseSendTo = () => {
    // setSelectedUser({ label: "", value: "" });
    // setMobileNo();
    // setAddress();
    // setReqList(null);
    setShowModalSendTo(false);
  };

  const addToList = () => {
    debugger;
    var isExist = 0,
      isExist1 = 0,
      vTempData = [];

    tempData.map((val) => {
      val.RowType = "New Added";

      isExist = 0;
      if (val.tableData.checked == true && parseInt(val.TakeCartonQty) > 0) {
        data.map((e) => {
          if (
            parseInt(val.id) == parseInt(e.id) &&
            val.ShipOutPackingMasterId == e.ShipOutPackingMasterId &&
            val.ShipOutPackingDetailsId == e.ShipOutPackingDetailsId
          ) {
            isExist = 1;
            isExist1 = 1;
          }
        });

        if (parseInt(isExist) == 0) {
          vTempData.push(val);
        }
      }
    });

    if (parseInt(isExist1) == 0 && vTempData.length > 0) {
      setData((data) => [...data, ...vTempData]);
      setDetailData((setDetailData) => [...data, ...vTempData]);

      setTempData([]);

      setTotalQty(parseInt(TotalQty) + parseInt(NewAddedTotalQty));
      setTotalPcsQty(parseInt(TotalPcsQty) + parseInt(NewAddedTotalPcsQty));
      setTotalCbm(
        parseFloat(parseFloat(TotalCbm) + parseFloat(NewAddedTotalCbm)).toFixed(
          3
        )
      );
    } else if (parseInt(isExist1) == 1) {
      toast.error("Data already added in selected list !");
    } else if (parseInt(isExist1) == 0 && vTempData.length == 0) {
      toast.error("Details data not found !");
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

      if (data.length > 0) {
        data.forEach((elem) => {
          if (
            elem.tableData.checked == true &&
            parseInt(elem.TakeCartonQty) >= 0
            // && parseInt(elem.id) > 0
          ) {
            DetailArray.push({
              id: elem.id,
              packinglistmasterid: masterId,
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
              // itemstatus: elem.Status,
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
      masterData.id = masterId;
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
      masterData.productdesc = selectedProductDesc.label;
      masterData.shipto = selectedShipmentInfo.label;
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
      masterData.hangertype = selectedBuyer.value == "26" ? hangerType : "";

      const master = { ...masterData, ...globalValue };

      const vPoNo = [...new Set(data.map((item) => item.PoNo))].join(",");

      if (DetailArray.length > 0) {
        instance
          .post(
            "PackingList/AddUpdatePackingListMaster",
            JSON.stringify(master)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Updated`);

              setTimeout(function () {
                handleViews(selectedBuyer.value, vMasterId + "-" + vPoNo);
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

  const postPackingDataOnly = () => {
    var vValidationCheck = getCheckValidation();

    if (vValidationCheck == 0) {
      const masterData = {};
      masterData.id = masterId;
      masterData.packinglistdate = packingDate;
      masterData.buyerid = selectedBuyer.value;
      masterData.companyid = selectedCompany.value;
      masterData.factoryaddress = factoryAddress ? factoryAddress : "";
      masterData.deliveryaddress = deliveryAddress ? deliveryAddress : "";
      masterData.description = description ? description : "";
      masterData.active = 1;
      masterData.ssogno = 0;
      masterData.comments = "";

      //Packing information
      masterData.productdesc = selectedProductDesc.label;
      masterData.shipto = selectedShipmentInfo.label;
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

      instance
        .post("PackingList/AddUpdatePackingInfoOnly", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Updated`);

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
      toast.error(`Please select all required filed`);
      setIsSubmitDisabled(false);
    }
  };

  const resetForm = (e) => {
    getDate();
    reset({ packingDate: currentDate });

    setSelectedBuyer({
      label: "DECATHLON",
      value: 26,
    });
    loadPo(26, 0);
    setDeliveryAddress("");
    setDescription("");
    setColorOption(null);
    setSelectedColor({ label: "", value: "" });
    setData([]);
    setDetailData([]);
    setSelectedPo(null);
    setPoOption([]);
    setSelectedPoList(null);
    setSelectedPoNameList(null);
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
        <div>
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
                          isDisabled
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
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setData([]);
                            setDetailData([]);
                            setSelectedColor({ label: "", value: "" });
                            setColorOption([]);
                            setPoOption([]);
                            setSelectedPo(null);
                            setSelectedPoList(null);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            // loadPo(e.value, 0);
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
                    <label className="col-md-4  control-label required">
                      Po No:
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
                            options={poOption}
                            // defaultValue={selectedPo}
                            value={selectedPo}
                            components={animatedComponents}
                            onChange={(e) => {
                              debugger;
                              if (e) {
                                setSelectedColor({ label: "", value: "" });
                                setColorOption([]);
                                setSelectedPo(e);
                                var po = e.map(function (item) {
                                  return item["label"];
                                });
                                var poGrp = po.toString();
                                setSelectedPoList(poGrp);

                                loadColor(poGrp);
                                setTempData([]);
                              } else {
                                setSelectedPo(null);
                                setSelectedPoList(null);
                                setTempData([]);
                                setSelectedColor({ label: "", value: "" });
                                setColorOption([]);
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Model:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={colorOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedColor({
                              label: e.label,
                              value: e.value,
                            });
                            setTempData([]);
                          }}
                          value={{
                            value: selectedColor.value,
                            label: selectedColor.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6"></div>

              {parseInt(InsPrefinalPassStatus) > 0 &&
              parseInt(InsFinalPassStatus) === 0 ? (
                <div
                  className="form-group col-md-3"
                  style={{ textAlign: "center" }}
                >
                  <p
                    style={{
                      backgroundColor: "yellow",
                      padding: "5px",
                      borderRadius: "3px",
                    }}
                  >
                    NT: This PO already inspection prefinal offered
                  </p>
                </div>
              ) : parseInt(InsPrefinalPassStatus) > 0 &&
                parseInt(InsFinalPassStatus) > 0 ? (
                <div
                  className="form-group col-md-3"
                  style={{ textAlign: "center" }}
                >
                  <p
                    style={{
                      backgroundColor: "#FF8C9E",
                      padding: "5px",
                      borderRadius: "3px",
                    }}
                  >
                    NT: This PO already inspection final offered
                  </p>
                </div>
              ) : (
                <div className="form-group col-md-3"></div>
              )}

              {/* <div
                className="form-group col-md-3"
                style={{ textAlign: "center" }}
              >
                <p
                  style={{
                    backgroundColor: "yellow",
                    padding: "5px",
                    borderRadius: "3px",
                  }}
                >
                  NT: This po already inspection prefinal offered
                </p>
              </div> */}
              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1em" }}>
                  <button
                    className="btn btn-primary"
                    style={{ borderRadius: "5px" }}
                    // disabled={data && data.length > 0}
                    onClick={() => {
                      setTempData([]);
                      getPackingListData();
                    }}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  {/* <button
                    style={{ borderRadius: "5px" }}
                    className="btn btn-danger"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button> */}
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
      </div>

      {tempData.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="PACKING DETAILS (NEW)"
                onSelectionChange={handleSelectChangeTemp}
                columns={tempColumns}
                data={tempData}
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
                    backgroundColor: "#798645",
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
            className="form-row pt-3 mb-0"
            style={{
              borderRadius: "5px",
              marginTop: "7px",
              backgroundColor: "#96CEB4",
            }}
          >
            <div className="form-group col-md-2"></div>
            <div className="form-group col-md-8">
              <div className="row" style={{ color: "black" }}>
                <div className="col-lg-2 text-right">
                  <label className="control-label">
                    New Added Total Carton:
                  </label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={NewAddedTotalQty}
                    ref={register({ required: true })}
                  />
                </div>
                <div className="col-lg-2 text-right">
                  <label className="control-label">
                    New Added Total PCS Qty:
                  </label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={NewAddedTotalPcsQty}
                    ref={register({ required: true })}
                  />
                </div>
                <div className="col-lg-2 text-right">
                  <label className="control-label">New Added Total CBM:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={NewAddedTotalCbm}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="col-md-2 text-right">
              <button
                style={{
                  borderRadius: "5px",
                  padding: "5px",
                  // margin: "10px",
                }}
                type="button"
                className="btn btn-info"
                onClick={addToList}
              >
                <i className="fa fa-plus"> </i> Add to list
              </button>
            </div>
          </div>
          <br></br>
        </div>
      )}

      <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            title="SELECTED PACKING DETAILS"
            onSelectionChange={handleSelectChange}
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
              grouping: true,
              defaultExpanded: false, // Ensures groups are always expanded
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
        <div className="form-group col-md-3">
          <div className="form-row justify-content-end">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              {/* <button
                className="btn btn-warning"
                style={{
                  fontSize: "11px",
                  borderRadius: "5px",
                  marginTop: "-4px",
                  marginBottom: "-5px",
                }}
                onClick={(e) => {
                  postAllData();
                  setIsSubmitDisabled(true);
                }}
                disabled={isSubmitDisabled}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                SUBMIT
              </button> */}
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
        </div>
      </div>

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
            &nbsp;&nbsp;{" "}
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
            <>
              {/* ALL BUYER */}
              {/* <div className="form-row">
                <div className="row col-md-6">
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Product Description:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          // readOnly={isReadOnly}
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedProductDesc.value
                              ? selectedProductDesc.value
                              : "",
                            label: selectedProductDesc.label
                              ? selectedProductDesc.label
                              : "",
                          }}
                          options={productDescOption ? productDescOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedProductDesc({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedProductDesc({
                                label: value,
                                value: value,
                              });
                              //getProductDesc(selectedBuyer.value, value);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              // type="number"
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Consignee/Shipment To:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedShipmentInfo.value
                              ? selectedShipmentInfo.value
                              : "",
                            label: selectedShipmentInfo.label
                              ? selectedShipmentInfo.label
                              : "",
                          }}
                          options={shipmentInfoOption ? shipmentInfoOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedShipmentInfo({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedShipmentInfo({
                                label: value,
                                value: value,
                              });
                              //getShipmentInfo(selectedBuyer.value, value);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Vender Tel:</label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          // readOnly={isReadOnly}
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedVendertel.value
                              ? selectedVendertel.value
                              : "",
                            label: selectedVendertel.label
                              ? selectedVendertel.label
                              : "",
                          }}
                          options={vendertelOption ? vendertelOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedVendertel({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedVendertel({
                                label: value,
                                value: value,
                              });
                              getVendertel(selectedBuyer.value, value);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              // type="number"
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Vender Fax:</label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          // readOnly={isReadOnly}
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedVenderfax.value
                              ? selectedVenderfax.value
                              : "",
                            label: selectedVenderfax.label
                              ? selectedVenderfax.label
                              : "",
                          }}
                          options={venderfaxOption ? venderfaxOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedVenderfax({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedVenderfax({
                                label: value,
                                value: value,
                              });
                              getVenderfax(selectedBuyer.value, value);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              // type="number"
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Contract Ref: </label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedContractref.value
                              ? selectedContractref.value
                              : "",
                            label: selectedContractref.label
                              ? selectedContractref.label
                              : "",
                          }}
                          options={contractrefOption ? contractrefOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedContractref({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedContractref({
                                label: value,
                                value: value,
                              });
                              getContractref(selectedBuyer.value, value);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">Contract Date:</label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <input
                          type="date"
                          style={inputStyle}
                          name="contractDate"
                          id="contractDate"
                          value={contractDate}
                          onChange={(e) => {
                            setContractDate(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Invoice No:</label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedInvoiceno.value
                              ? selectedInvoiceno.value
                              : "",
                            label: selectedInvoiceno.label
                              ? selectedInvoiceno.label
                              : "",
                          }}
                          options={invoicenoOption ? invoicenoOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedInvoiceno({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedInvoiceno({
                                label: value,
                                value: value,
                              });
                              getInvoiceno(selectedBuyer.value, value);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">Invoice Date:</label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <input
                          type="date"
                          style={inputStyle}
                          name="invoiceDate"
                          id="invoiceDate"
                          value={invoiceDate}
                          onChange={(e) => {
                            setInvoiceDate(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">
                          Carrier/Flight/Vessel:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedCarrierflightvessel.value
                              ? selectedCarrierflightvessel.value
                              : "",
                            label: selectedCarrierflightvessel.label
                              ? selectedCarrierflightvessel.label
                              : "",
                          }}
                          options={
                            carrierflightvesselOption
                              ? carrierflightvesselOption
                              : []
                          }
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedCarrierflightvessel({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedCarrierflightvessel({
                                label: value,
                                value: value,
                              });
                              getCarrierflightvessel(
                                selectedBuyer.value,
                                value
                              );
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">ST LOC:</label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <input
                          type="text"
                          style={inputStyle}
                          name="stLoc"
                          id="stLoc"
                          defaultValue={stLoc}
                          onChange={(e) => {
                            setStLoc(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">Hanger Type:</label>
                      </div>
                      <div className="col-lg-8">
                        <input
                          type="radio"
                          value="WOH"
                          checked={hangerType === "WOH"}
                          onChange={handleHangerTypeChange}
                        />{" "}
                        <span>Without Hanger</span>
                        <input
                          style={{ marginLeft: "8px", color: "blue" }}
                          type="radio"
                          value="WH"
                          checked={hangerType === "WH"}
                          onChange={handleHangerTypeChange}
                        />{" "}
                        <span>With Hanger</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row col-md-6">
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">
                          Mode of Transportation:
                        </label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <input
                          type="text"
                          style={inputStyle}
                          name="modeOfTransport"
                          id="modeOfTransport"
                          defaultValue={modeOfTransport}
                          onChange={(e) => {
                            setModeOfTransport(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Container No:</label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedContainerno.value
                              ? selectedContainerno.value
                              : "",
                            label: selectedContainerno.label
                              ? selectedContainerno.label
                              : "",
                          }}
                          options={containernoOption ? containernoOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedContainerno({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedContainerno({
                                label: value,
                                value: value,
                              });
                              setSelectedContainerno(
                                selectedBuyer.value,
                                value
                              );
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">HBL No:</label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedHblno.value
                              ? selectedHblno.value
                              : "",
                            label: selectedHblno.label
                              ? selectedHblno.label
                              : "",
                          }}
                          options={hblnoOption ? hblnoOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedHblno({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedHblno({
                                label: value,
                                value: value,
                              });
                              getHblno(selectedBuyer.value, value);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label ">Freight:</label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedFreight.value
                              ? selectedFreight.value
                              : "",
                            label: selectedFreight.label
                              ? selectedFreight.label
                              : "",
                          }}
                          options={freightOption ? freightOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedFreight({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedFreight({
                                label: value,
                                value: value,
                              });
                              getFreight(selectedBuyer.value, value);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">ETD:</label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <input
                          type="date"
                          style={inputStyle}
                          name="Etd"
                          id="Etd"
                          defaultValue={etd}
                          onChange={(e) => {
                            setEtd(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">ETA:</label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <input
                          type="date"
                          style={inputStyle}
                          name="Eta"
                          id="Eta"
                          defaultValue={eta}
                          onChange={(e) => {
                            setEta(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">Id/Packing Id:</label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <input
                          type="text"
                          style={inputStyle}
                          name="EtaId"
                          id="EtaId"
                          defaultValue={etaId}
                          onChange={(e) => {
                            setEtaId(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">Folding:</label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <input
                          type="text"
                          style={inputStyle}
                          name="Folding"
                          id="Folding"
                          defaultValue={folding}
                          onChange={(e) => {
                            setFolding(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label">
                          Inspection Date:
                        </label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <input
                          type="date"
                          style={inputStyle}
                          name="InspDate"
                          id="InspDate"
                          defaultValue={inspectionDate}
                          onChange={(e) => {
                            setInspectionDate(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label ">BR/PI:</label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedBrPi.value ? selectedBrPi.value : "",
                            label: selectedBrPi.label ? selectedBrPi.label : "",
                          }}
                          options={brPiOption ? brPiOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedBrPi({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedBrPi({
                                label: value,
                                value: value,
                              });
                              getBrPi(selectedBuyer.value, value);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              // type="number"
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label ">
                          Ship Destination/Country:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <Autocomplete
                          // readOnly={isReadOnly}
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedShipDestination.value
                              ? selectedShipDestination.value
                              : "",
                            label: selectedShipDestination.label
                              ? selectedShipDestination.label
                              : "",
                          }}
                          options={
                            shipDestinationOption ? shipDestinationOption : []
                          }
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedShipDestination({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              setSelectedShipDestination({
                                label: value,
                                value: value,
                              });
                              getShipDestination(selectedBuyer.value, value);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            fontSize: "28px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <div className="container-fluid">
            <div className="row">
              <div className="col text-start">
                {/* {basicInfoId > 0 && (
                  <Button
                    variant="secondary"
                    onClick={() => postPackingDataOnly()}
                    style={{ borderRadius: "4px" }}
                  >
                    save only Packing info
                  </Button>
                )} */}
              </div>
              <div className="text-end">
                {basicInfoId > 0 && (
                  <Button
                    variant="info"
                    onClick={() => postPackingDataOnly()}
                    style={{ borderRadius: "4px" }}
                  >
                    submit only assign information
                  </Button>
                )}
                <Button
                  variant="primary"
                  onClick={() => postAllData()}
                  style={{ borderRadius: "4px" }}
                >
                  SUBMIT
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleCloseSendTo()}
                  style={{ borderRadius: "4px" }}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default EditPackingEntry;
