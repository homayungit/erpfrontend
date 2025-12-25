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
import TextareaAutosize from "@material-ui/core/TextareaAutosize";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { forEach, round, size, upperCase } from "lodash";
import { Button, Modal } from "react-bootstrap";
import $, { error } from "jquery";
import { confirmAlert } from "react-confirm-alert";
import { ContactlessOutlined } from "@material-ui/icons";

function ChallanEntryCreate() {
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
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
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

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [gpsDisable, setGpsDisable] = useState(false);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [sampleData, setSampleData] = useState([]);

  const [masterId, setMasterId] = useState();
  const [brand, setBrand] = useState();
  const [challanData, setChallanData] = useState([]);
  const [challanData1, setChallanData1] = useState([]);
  const [date, setDate] = useState("");
  const [loadDateTime, setLoadDateTime] = useState("");
  const [unloadDateTime, setUnloadDateTime] = useState("");
  const [checkedValue, setCheckedValue] = useState([]);
  const [sampleLable, setSampleLabel] = useState("");
  const [challanNo, setChallanNo] = useState(0);
  const [deliveryBy, setDeliveryBy] = useState("sea");
  const [depoOption, setDepoOption] = useState([]);
  const [selectedDepo, setSelectedDepo] = useState({
    label: "",
    value: "",
  });
  const [gatePass, setGatePass] = useState(null);
  const [transporterOption, setTransporterOption] = useState([]);
  const [selectedTransporter, setSelectedTransporter] = useState({
    label: "",
    value: "",
  });
  const [cnfOption, setCnfOption] = useState([]);
  const [selectedCnf, setSelectedCnf] = useState({
    label: "",
    value: "",
  });
  const [forwarderOption, setForwarderOption] = useState([]);
  const [selectedForwarder, setSelectedForwarder] = useState({
    label: "",
    value: "",
  });
  const [licenseOption, setLicenseOption] = useState([]);
  const [selectedLicenseNo, setSelectedLicenseNo] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [driverName, setDriverName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [coverVanOption, setCoverVanOption] = useState([]);
  const [selectedCoverVanNo, setSelectedCoverVanNo] = useState({
    label: "",
    value: "",
  });

  const [securitylock, setSecuritylock] = useState("");
  const [description, setDescription] = useState(
    "100% Complete garments for export."
  );
  const [remarks, setRemarks] = useState("");

  const [allCustomInfoList, setAllCustomInfoList] = useState([]);
  const [customSampleStyleOption, setCustomSampleStyleOption] = useState([]);
  const [selectedCustomSampleStyle, setSelectedCustomSampleStyle] = useState({
    label: "",
    value: "",
  });
  const [customSampleColorOption, setCustomSampleColorOption] = useState([]);
  const [selectedCustomSampleColor, setSelectedCustomSampleColor] = useState({
    label: "",
    value: "",
  });
  const [customSampleSizeOption, setCustomSampleSizeOption] = useState([]);
  const [selectedCustomSampleSize, setSelectedCustomSampleSize] = useState({
    label: "",
    value: "",
  });

  const [challanInfoCheckBox, setChallanInfoCheckBox] = useState(0);
  const [challanIsFinalCheckBox, setChallanIsFinalCheckBox] = useState(0);

  const [customSamplePcs, setCustomSamplePcs] = useState(null);
  const [customGPS, setCustomGPS] = useState(null);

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
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [challanLastNo, setChallanLastNo] = useState(0);
  const [sendDate, setSendDate] = useState("");

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [driverOption, setDriverOption] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState({
    label: "",
    value: "",
    mobile: "",
    license: "",
  });

  const [companyFindOption, setCompanyFindOption] = useState([]);
  const [selectedFindCompany, setSelectedFindCompany] = useState({
    label: "",
    value: "",
  });

  const [selectedSalesContact, setSelectedSalesContact] = useState("");
  const [totalAvailableCtnQty, setTotalAvailableCtnQty] = useState(0);
  const [totalDeliveryCtnQty, setTotalDeliveryCtnQty] = useState(0);
  const [totalAvailablePcsQty, setTotalAvailablePcsQty] = useState(0);
  const [totalDeliveryPcsQty, setTotalDeliveryPcsQty] = useState(0);
  const [totalAvailableCBM, setTotalAvailableCBM] = useState(0);
  const [totalDeliveryCBM, setTotalDeliveryCBM] = useState(0);

  const [totalChallanDeliveryCtnQty, setTotalChallanDeliveryCtnQty] =
    useState(0);
  const [totalChallanDeliveryPcsQty, setTotalChallanDeliveryPcsQty] =
    useState(0);
  const [totalChallanDeliveryCBM, setTotalChallanDeliveryCBM] = useState(0);
  const [customSample, setSetCustomSample] = useState("");
  const [riseRow, setRiseRow] = useState("");

  const driverCreate = () => {
    const win = window.open(
      "/#/finishing/setup/transport/cover-van-driver-create"
    );
    win.focus();
  };

  const covervanCreate = () => {
    const win = window.open(
      "/#/finishing/setup/transport/transport-company-cover-van-create"
    );
    win.focus();
  };

  useEffect(() => {
    getDateTime();
    loadDepo();
    loadCnf();
    loadForwarder();
    loadTransporter();
    loadCustomSampleStyle();
    loadAllCustomInfoList();
    loadBuyer();
    loadCompany();
  }, []);

  const getDateTime = () => {
    var vDate;
    var now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    vDate = now.toISOString().slice(0, 16);
    setDate(vDate);
  };

  const loadCompany = () => {
    return instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
      setCompanyFindOption(res.data.res);
    });
  };

  const loadDepo = () => {
    return instance.post(`CustomInformation/GetDropDownDepo`).then((res) => {
      setDepoOption(res.data.res);
    });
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

  const loadCnf = () => {
    return instance.post(`CustomInformation/GetDropDownCnf`).then((res) => {
      setCnfOption(res.data.res);
    });
  };
  const loadForwarder = () => {
    return instance
      .post(`CustomInformation/GetDropDownForwarder`)
      .then((res) => {
        setForwarderOption(res.data.res);
      });
  };
  const loadTransporter = () => {
    return instance
      .post(`CustomInformation/GetDropDownTransporter`)
      .then((res) => {
        setTransporterOption(res.data.res);
      });
  };

  const handleChangeTransporter = (transporterId) => {
    var transporterId = transporterId;

    instance
      .post(
        `CustomInformation/GetDropDownLicense/${encodeURIComponent(
          transporterId
        )}`
      )
      .then((res) => {
        setLicenseOption(res.data.res);
      });

    instance
      .post(
        `CustomInformation/GetDropDownCoverVan/${encodeURIComponent(
          transporterId
        )}`
      )
      .then((res) => {
        setCoverVanOption(res.data.res);
      });
  };

  const handleChangeLicense = (licenseNo) => {
    var licenseNo = licenseNo;

    instance
      .post(
        `CustomInformation/GetDriverNameMobileNo/${encodeURIComponent(
          licenseNo
        )}`
      )
      .then((res) => {
        setDriverOption(res.data.res);
      });
  };

  const loadAllCustomInfoList = () => {
    return instance
      .post(`CustomInformation/GetAllCustomInfoList`)
      .then((res) => {
        setAllCustomInfoList(res.data.res);
      });
  };

  const loadCustomSampleStyle = () => {
    return instance
      .post(`CustomInformation/GetDropDownCustomSampleStyle`)
      .then((res) => {
        setCustomSampleStyleOption(res.data.res);
      });
  };

  const handleChangeCustomSampleStyle = (styleId) => {
    var style = styleId;

    return instance
      .post(
        `CustomInformation/GetDropDownCustomSampleColor/${encodeURIComponent(
          style
        )}`
      )
      .then((res) => {
        setCustomSampleColorOption(res.data.res);
      });
  };
  const handleChangeCustomSampleColor = (color) => {
    var style = selectedCustomSampleStyle.value;
    var color = color;

    return instance
      .post(
        `CustomInformation/GetDropDownCustomSampleSize/${encodeURIComponent(
          style
        )}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setCustomSampleSizeOption(res.data.res);
      });
  };

  const loadBuyer = () => {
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

  const loadLastChallanNo = () => {
    instance.post(`Challan/get_last_challan_no`).then((res) => {
      var Result = res.data.res;

      setChallanLastNo(Result[0].manualChallanNo);
      setChallanNo((parseInt(Result[0].manualChallanNo) + 1).toString());
    });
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

  const InsertGatePassNo = async () => {
    const tableName = "Fin_Delivery_Challan_Master";

    data.id = 0;
    data.tableName = tableName;
    data.active = 1;
    data.ssogno = 0;

    var fdata = { ...data, ...globalValue };

    await instance
      .post(
        "stock_balance_declaration/AddUpdateLeftoverSecondGoodsGatePass",
        JSON.stringify(fdata)
      )
      .then((res) => {
        res.data.res == "Duplicate found"
          ? toast.error("Duplicate Found")
          : // : toast.success("Saved");
            setGatePass(res.data.res);
      }, reset())
      .catch((error) => console.log(error));
  };

  // const kafka = () => {
  //   instance
  //   .post(`Challan/get_shipmentdetails_kafka_by_challanid/${encodeURIComponent('123')}`)
  //   .then((res) => {

  //   })
  // }

  const getChallanData = () => {
    loadLastChallanNo();

    if (selectedBuyer.label) {
      var buyerId = selectedBuyer.value;
      var seasonId = selectedSeason.value || 0;
      var styleId = selectedStyle.value || 0;
      var po = selectedPo.label || 0;
      var color = selectedColor.label || 0;
      var size = selectedSize.label || 0;
      var v_riserow = riseRow || 0;
      // selectedFindCompany.value;

      setData([]);
      instance
        .post(
          `WarehouseStockReceived/get_challan_list_for_sending/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
            styleId
          )}/${encodeURIComponent(po)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(size)}/${encodeURIComponent(v_riserow)}`
        )
        .then((res) => {
          debugger;

          var Result = JSON.parse(res.data.res);
          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            if (Result[0].Error === "InspectionNotExits") {
              toast.error(`Inspection data not found.`);
            } else {
              if (challanData.length > 0) {
                challanData.forEach((data) => {
                  // var detailsId = data.WarehouseStockDetailsId;
                  var companyId = data.CompanyId;
                  var buyerId = data.BuyerId;
                  var seasonId = data.SeasonId;
                  var styleId = data.StyleId;
                  var po = data.Po;
                  var color = data.Color;
                  var size = data.Size;
                  var challanStatus = data.ChallanStatus;

                  Result.map((item) => {
                    var CompanyId = item.CompanyId;
                    var BuyerId = item.BuyerId;
                    var SeasonId = item.SeasonId;
                    var StyleId = item.StyleId;
                    var Po = item.Po;
                    var Color = item.Color;
                    var Size = item.Size;
                    var ChallanStatus = item.ChallanStatus;
                    // item.WarehouseStockDetailsId === detailsId
                    if (
                      companyId === CompanyId &&
                      buyerId === BuyerId &&
                      seasonId === SeasonId &&
                      styleId === StyleId &&
                      po === Po &&
                      color === Color &&
                      size === Size &&
                      challanStatus === ChallanStatus
                    ) {
                      let index = Result.indexOf(item);
                      Result.splice(index, 1);
                    }
                  });
                });

                if (Result.length > 0) {
                  setData(Result);
                } else {
                  setData(Result);
                  toast.error(`Data not found!!!`);
                }
              } else {
                setData(Result);
              }

              setTotalDeliveryCtnQty(0);
              setTotalDeliveryPcsQty(0);
              setTotalDeliveryCBM(0);
              setTotalAvailableCtnQty(0);
              setTotalAvailablePcsQty(0);
              setTotalAvailableCBM(0);
            }
          }
        });
    } else {
      toast.error("Please Select All Required Fields!!!");
    }
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Status",
      field: "ChallanStatus",
      render: (rowData) => (
        <div
          style={{
            color: rowData.ChallanStatus == "Opening Stock" ? "Yellow" : "",
          }}
        >
          {rowData.ChallanStatus}
        </div>
      ),
    },
    {
      title: "COMPANY",
      field: "CompanyName",
    },
    {
      title: "Season",
      field: "SeasonName",
    },
    {
      title: "Style",
      field: "StyleName",
    },
    {
      title: "Po",
      field: "Po",
      render: (rowData) => (
        <div
          style={{
            paddingRight: "5px",
            paddingLeft: "5px",
          }}
        >
          {rowData.Po}
        </div>
      ),
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Size",
      field: "Size",
      render: (rowData) => (
        <div
          style={{
            paddingRight: "5px",
            paddingLeft: "5px",
          }}
        >
          {rowData.Size}
        </div>
      ),
    },
    {
      title: "Destination",
      field: "DestinationPlace",
    },
    {
      title: "Cnt type",
      field: "PackingStatus",
      render: (rowData) => (
        <div
          style={{
            color: rowData.PackingStatus == "Solid" ? "Blue" : "Yellow",
          }}
        >
          {rowData.PackingStatus}
        </div>
      ),
    },
    {
      title: "Aval Ctn Qty",
      field: "AvailableCtnQty",
    },
    {
      title: "Del Ctn Qty",
      field: "DeliveryCtnQty",
      width: "120px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.DeliveryCtnQty || ""}
            onChange={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                if (parseInt(e.target.value) > props.AvailableCtnQty) {
                  e.target.value = props.AvailableCtnQty;
                  props.DeliveryCtnQty = e.target.value;
                  props.AvailableCBM = 0.0;
                  setData((data) => [...data]);
                  value = e.target.value;
                  toast.error(
                    "Delivery Carton Quantity Can't be Greatter Than Available Carton Quantity"
                  );
                } else {
                  // value = e.target.value;

                  props.DeliveryCtnQty = parseInt(e.target.value);

                  props.AvailablePcsQty =
                    (props.AvailableCtnQty - parseInt(e.target.value)) *
                    props.PerCtnPcs;

                  props.DeliveryPcsQty =
                    props.PerCtnPcs * parseInt(e.target.value);

                  props.AvailableCBM = (
                    (props.AvailableCtnQty - parseInt(e.target.value)) *
                    props.cbm
                  ).toFixed(3);

                  props.DeliveryCBM = (
                    props.cbm * parseInt(e.target.value)
                  ).toFixed(3);

                  props.AvailableCBMnotFixed =
                    (props.AvailableCtnQty - parseInt(e.target.value)) *
                    props.cbm;

                  props.DeliveryCBMnotFixed =
                    props.cbm * parseInt(e.target.value);

                  setData((data) => [...data]);
                  value = e.target.value;
                }
              }
              props.DeliveryCtnQty = value;
              setData((data) => [...data]);

              //Challan summation calculation
              var vTotalAvailableCtnQty = 0;
              var vTotalDeliveryCtnQty = 0;
              var vTotalAvailablePcsQty = 0;
              var vTotalDeliveryPcsQty = 0;
              var vTotalAvailableCBM = 0;
              var vTotalDeliveryCBM = 0;

              data.map((e) => {
                if (e.tableData.checked) {
                  vTotalAvailableCtnQty =
                    parseInt(vTotalAvailableCtnQty) +
                    (parseInt(e.AvailableCtnQty) - parseInt(e.DeliveryCtnQty));

                  vTotalDeliveryCtnQty =
                    parseInt(vTotalDeliveryCtnQty) + parseInt(e.DeliveryCtnQty);

                  vTotalAvailablePcsQty =
                    parseInt(vTotalAvailablePcsQty) +
                    parseInt(e.AvailablePcsQty);
                  vTotalDeliveryPcsQty =
                    parseInt(vTotalDeliveryPcsQty) + parseInt(e.DeliveryPcsQty);

                  vTotalAvailableCBM =
                    vTotalAvailableCBM +
                    e.cbm *
                      (parseInt(e.AvailableCtnQty) -
                        parseInt(e.DeliveryCtnQty));
                  vTotalDeliveryCBM =
                    vTotalDeliveryCBM + e.cbm * parseInt(e.DeliveryCtnQty);
                }
              });

              setTotalAvailableCtnQty(vTotalAvailableCtnQty);
              setTotalDeliveryCtnQty(vTotalDeliveryCtnQty);

              setTotalAvailablePcsQty(vTotalAvailablePcsQty);
              setTotalDeliveryPcsQty(vTotalDeliveryPcsQty);

              setTotalAvailableCBM(parseFloat(vTotalAvailableCBM).toFixed(3));
              setTotalDeliveryCBM(parseFloat(vTotalDeliveryCBM).toFixed(3));
            }}
          />
        );
      },
    },
    {
      title: "Per Ctn Pcs",
      field: "PerCtnPcs",
    },
    {
      title: "Aval Pcs Qty",
      field: "AvailablePcsQty",
    },
    {
      title: "Del Pcs Qty",
      field: "DeliveryPcsQty",
    },
    {
      title: "Aval CBM",
      field: "AvailableCBM",
    },
    {
      title: "Del CBM",
      field: "DeliveryCBM",
    },
    {
      title: "TOT Ctn QTY",
      field: "TotalCtnQty",
    },
    {
      title: "previous DEL QTY",
      field: "ChallanCartonQty",
    },
    {
      title: "Per CBM",
      field: "cbm",
    },
    {
      title: "MSU",
      field: "CbmName",
    },
    {
      title: "PER CTN WEIGHT",
      field: "PerCartonWeight",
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
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
    {
      title: "SO PACK MST ID",
      field: "PackingMasterId",
    },
    {
      title: "SO PACK DTL ID",
      field: "PackingDetailsId",
    },
  ];

  var challanColumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Status",
      field: "ChallanStatus",
      render: (rowData) => (
        <div
          style={{
            color: rowData.ChallanStatus == "Opening Stock" ? "Yellow" : "",
          }}
        >
          {rowData.ChallanStatus}
        </div>
      ),
    },
    {
      title: "COMPANY",
      field: "CompanyName",
    },
    {
      title: "Buyer",
      field: "BuyerName",
    },
    {
      title: "Season",
      field: "SeasonName",
      grow: 1,
    },
    {
      title: "Style",
      field: "StyleName",
    },
    {
      title: "Po",
      field: "Po",
      render: (rowData) => (
        <div
          style={{
            paddingRight: "5px",
            paddingLeft: "5px",
          }}
        >
          {rowData.Po}
        </div>
      ),
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Size",
      field: "Size",
      render: (rowData) => (
        <div
          style={{
            paddingRight: "5px",
            paddingLeft: "5px",
          }}
        >
          {rowData.Size}
        </div>
      ),
    },
    {
      title: "Cnt type",
      field: "PackingStatus",
      render: (rowData) => (
        <div
          style={{
            color: rowData.PackingStatus == "Solid" ? "Blue" : "Yellow",
          }}
        >
          {rowData.PackingStatus}
        </div>
      ),
    },
    {
      title: "Del Ctn Qty",
      field: "DeliveryCtnQty",
    },
    {
      title: "Del Pcs Qty",
      field: "DeliveryPcsQty",
    },
    {
      title: "Del CBM",
      field: "DeliveryCBM",
    },
    {
      title: "Per Ctn Pcs",
      field: "PerCtnPcs",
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
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DESTINATION",
      field: "DestinationPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  var sampleColumns = [
    {
      title: "Sl No",
      field: "slNo",
      render: (rowData) => rowData.tableData.id + 1,
    },
    {
      title: "SAMple style",
      field: "sampleStyle",
    },
    {
      title: "Sample Color",
      field: "sampleColor",
    },
    {
      title: "Sample Size",
      field: "sampleSize",
    },
    {
      title: "Sample Pcs",
      field: "samplePcs",
    },
  ];

  const handelChangeChallanCheckBox = (e) => {
    if (e.target.checked == true) {
      setChallanInfoCheckBox(1);
    } else {
      setChallanInfoCheckBox(0);
    }
  };

  const handelChangeIsFinalCheckBox = (e) => {
    if (e.target.checked == true) {
      setChallanIsFinalCheckBox(1);
    } else {
      setChallanIsFinalCheckBox(0);
    }
  };

  const postAllData = () => {
    debugger;
    var DetailArray = [],
      vSampleArray = [];

    if (challanData.length > 0) {
      challanData.forEach((data) => {
        DetailArray.push({
          id: 0,
          // challanMasterId: parseInt(masterId),
          challanMasterId: 0,
          warehouseStockDetailsId: data.WarehouseStockDetailsId,
          companyid: data.CompanyId,
          buyerId: data.BuyerId,
          seasonId: data.SeasonId,
          styleId: data.StyleId,
          po: data.Po,
          color: data.Color,
          size: data.Size,
          destination: data.Destination,
          // cartoonQuantity: data.CtnQty,
          availableCtnQty: data.AvailableCtnQty,
          deliveryCtnQty: parseInt(data.DeliveryCtnQty),
          additionalCtnQty: 0,
          perCtnPcs: data.PerCtnPcs,
          availablePcsQty: parseInt(data.AvailablePcsQty),
          deliveryPcsQty: data.DeliveryPcsQty,
          availableCBM: parseInt(data.AvailableCBM),
          deliveryCBM: data.DeliveryCBM,
          shipdate: data.ShipDate ? data.ShipDate : null,
          pcd: data.PCD ? data.PCD : null,
          buydate: data.BuyDate ? data.BuyDate : null,
          protono: data.ProtoNo,
          setcode: data.SetCode,
          destinationplace: data.DestinationPlace,
          deliveryplace: "",
          challanMessage: "",
          itemnumber: data.ItemNumber,
          percartonweight: data.PerCartonWeight ? data.PerCartonWeight : 0,
          cbmid: data.CbmId,
          challanstatus: data.ChallanStatus,
          packingmasterid: data.PackingMasterId,
          packingdetailsid: data.PackingDetailsId,
          packingstatus: data.PackingStatus,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });

      sampleData.forEach((e) => {
        vSampleArray.push({
          sampleid: 0,
          challanmasterid: 0,
          samplestyle: e.sampleStyle ? e.sampleStyle : "",
          samplecolor: e.sampleColor ? e.sampleColor : "",
          samplesize: e.sampleSize ? e.sampleSize : "",
          samplepcs: e.samplePcs ? e.samplePcs : 0,
          samplecomments: "",
        });
      });
    }

    var masterData = {};

    if (
      challanNo &&
      deliveryBy &&
      selectedDepo.value &&
      selectedCnf.value &&
      date &&
      selectedCompany.value &&
      selectedCoverVanNo.label
    ) {
      if (DetailArray.length > 0) {
        masterData.id = 0;
        masterData.depoId = selectedDepo.value;
        masterData.depoAddres = selectedDepo.depoAddress
          ? selectedDepo.depoAddress
          : "";
        masterData.cnfNameId = selectedCnf.value;
        masterData.cnfContactNo = selectedCnf.contactNo
          ? selectedCnf.contactNo
          : "";
        masterData.date = date ? date : null;
        masterData.loaddatetime = loadDateTime ? loadDateTime : null;
        masterData.unloaddatetime = unloadDateTime ? unloadDateTime : null;
        masterData.forwarderId = selectedForwarder.value
          ? selectedForwarder.value
          : 0;
        masterData.transporterId = selectedTransporter.value
          ? selectedTransporter.value
          : 0;
        masterData.licenseNo = selectedDriver.license
          ? selectedDriver.license
          : "";
        masterData.driverName = selectedDriver.label
          ? selectedDriver.label
          : "";
        masterData.driverMobile = selectedDriver.mobile
          ? selectedDriver.mobile
          : "";
        masterData.coverVanNo = selectedCoverVanNo.label
          ? selectedCoverVanNo.label
          : "";
        masterData.securitylock = securitylock ? securitylock : "";
        masterData.description = description ? description : "";
        masterData.remarks = remarks ? remarks : "";
        masterData.challanNo = challanNo;
        masterData.deliveryBy = deliveryBy;
        masterData.challanInfoCheckBox = challanInfoCheckBox
          ? challanInfoCheckBox
          : 0;
        masterData.companyId = selectedCompany.value;
        masterData.gatepass = gatePass ? gatePass : "";
        masterData.salesContact = selectedSalesContact;
        masterData.brand = brand;
        masterData.isfinal = challanIsFinalCheckBox
          ? challanIsFinalCheckBox
          : 0;
        // Sample Data
        // masterData.sampleId = 0;
        // masterData.challanMasterId = 0;
        // masterData.sampleStyle = selectedCustomSampleStyle.label
        //   ? selectedCustomSampleStyle.label
        //   : "";
        // masterData.sampleColor = selectedCustomSampleColor.label
        //   ? selectedCustomSampleColor.label
        //   : "";
        // masterData.sampleSize = selectedCustomSampleSize.label
        //   ? selectedCustomSampleSize.label
        //   : "";
        // masterData.samplePcs = customSamplePcs ? customSamplePcs : 0;
        masterData.gps = customGPS ? customGPS : "";
        masterData.sampleDetails = document.getElementById("textarea").value
          ? document.getElementById("textarea").value
          : "";

        masterData.detailData = DetailArray;
        masterData.detailsRowDelete = 0;
        masterData.challanType = null;
        masterData.sampleDetailData = vSampleArray;

        const master = { ...masterData, ...globalValue };

        instance
          .post("Challan/CreateUpdateMaster", JSON.stringify(master))
          .then((res) => {
            var masterId = res.data.res;

            if (parseInt(masterId) > 0) {
              // instance
              //   .post(
              //     `Challan/get_export_delivery_pass_kafka_by_challanid/${encodeURIComponent(
              //       masterId
              //     )}`
              //   )
              //   .then((res) => {});

              toast.success(`Successfully Saved`);
              setSelectedCompany({ lavel: "", value: "" });
              setGatePass(null);
              setTimeout(function () {
                resetForm();
              }, 1200);
            } else {
              toast.error(`Data not saved!!!`);
            }
          });
      } else {
        setTimeout(function () {
          toast.error(`Details data not found!!!`);
        }, 1000);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const getCheckedValue = (e, label, value) => {
    var array2 = [];
    if (e.target.checked == true) {
      checkedValue.push({
        label: label,
        value: value,
      });
      setCheckedValue([...checkedValue]);
    } else if (e.target.checked == false) {
      checkedValue.splice(
        checkedValue.findIndex((item) => item.value === value),
        1
      );
    }

    var aa = Array.prototype.map
      .call(checkedValue, function (item) {
        return item.label;
      })
      .join(",");
    setSetCustomSample(aa);
  };

  const handleSelectChange = (row) => {
    if (row.length > 0) {
      setIsSubmitDisabled(false);

      var vTotalAvailableCtnQty = 0;
      var vTotalDeliveryCtnQty = 0;
      var vTotalAvailablePcsQty = 0;
      var vTotalDeliveryPcsQty = 0;
      var vTotalAvailableCBM = 0;
      var vTotalDeliveryCBM = 0;

      //Challan summation calculation
      row.map((e) => {
        vTotalAvailableCtnQty =
          parseInt(vTotalAvailableCtnQty) +
          (parseInt(e.AvailableCtnQty) - parseInt(e.DeliveryCtnQty));
        vTotalDeliveryCtnQty =
          parseInt(vTotalDeliveryCtnQty) + parseInt(e.DeliveryCtnQty);

        vTotalAvailablePcsQty =
          parseInt(vTotalAvailablePcsQty) + parseInt(e.AvailablePcsQty);
        vTotalDeliveryPcsQty =
          parseInt(vTotalDeliveryPcsQty) + parseInt(e.DeliveryPcsQty);

        vTotalAvailableCBM = vTotalAvailableCBM + e.AvailableCBM;
        vTotalDeliveryCBM = vTotalDeliveryCBM + e.DeliveryCBM;
      });

      setTotalAvailableCtnQty(parseInt(vTotalAvailableCtnQty));
      setTotalDeliveryCtnQty(vTotalDeliveryCtnQty);

      setTotalAvailablePcsQty(vTotalAvailablePcsQty);
      setTotalDeliveryPcsQty(vTotalDeliveryPcsQty);

      setTotalAvailableCBM(parseFloat(vTotalAvailableCBM).toFixed(3));
      setTotalDeliveryCBM(parseFloat(vTotalDeliveryCBM).toFixed(3));
    } else {
      setIsSubmitDisabled(true);
      setTotalAvailableCtnQty(0);
      setTotalDeliveryCtnQty(0);
      setTotalAvailablePcsQty(0);
      setTotalDeliveryPcsQty(0);
      setTotalAvailableCBM(0);
      setTotalDeliveryCBM(0);
    }
  };

  const AddToChalan = () => {
    var vCheckQtyStatus = 1;
    data.forEach((elem) => {
      if (elem.tableData.checked) {
        if ((elem.DeliveryCtnQty ? elem.DeliveryCtnQty : 0) < 1) {
          vCheckQtyStatus = 0;
        }
      }
    });

    console.log(challanData);
    var data2 = [];
    var data3 = [];
    var vTotalChallanDeliveryCtnQty = 0;
    var vTotalChallanDeliveryPcsQty = 0;
    var vTotalChallanDeliveryCBM = 0;

    if (parseInt(vCheckQtyStatus) == 1) {
      data.forEach((elem) => {
        if (elem.tableData.checked) {
          elem.tableData.checked = false;
          // challanData.push(elem);
          data2.push(elem);
        }
      });
      setChallanData((challanData) => [...challanData, ...data2]);

      //summation calculation//
      data3.push([...challanData, ...data2]);
      console.log(data3);

      data3[0].map((e) => {
        vTotalChallanDeliveryCtnQty =
          parseInt(vTotalChallanDeliveryCtnQty) + parseInt(e.DeliveryCtnQty);
        vTotalChallanDeliveryPcsQty =
          parseInt(vTotalChallanDeliveryPcsQty) + parseInt(e.DeliveryPcsQty);
        vTotalChallanDeliveryCBM =
          parseFloat(vTotalChallanDeliveryCBM) + parseFloat(e.DeliveryCBM);
      });

      setTotalChallanDeliveryCtnQty(vTotalChallanDeliveryCtnQty);
      setTotalChallanDeliveryPcsQty(vTotalChallanDeliveryPcsQty);
      setTotalChallanDeliveryCBM(
        parseFloat(vTotalChallanDeliveryCBM).toFixed(3)
      );
      //end summation//

      resetChallanFindGrid();
    } else {
      toast.error(`Please enter delivery carton quantity`);
    }
  };

  const resetChallanFindGrid = (e) => {
    setData([]);
    //resetDropdown();
    setTotalAvailableCtnQty(0);
    setTotalDeliveryCtnQty(0);
    setTotalAvailablePcsQty(0);
    setTotalDeliveryPcsQty(0);
    setTotalAvailableCBM(0);
    setTotalDeliveryCBM(0);
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...challanData];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setChallanData([...dataDelete]);

    //summation calculation//

    var vTotalChallanDeliveryCtnQty = 0;
    var vTotalChallanDeliveryPcsQty = 0;
    var vTotalChallanDeliveryCBM = 0;

    dataDelete.map((e) => {
      vTotalChallanDeliveryCtnQty =
        vTotalChallanDeliveryCtnQty + e.DeliveryCtnQty;
      vTotalChallanDeliveryPcsQty =
        vTotalChallanDeliveryPcsQty + e.DeliveryPcsQty;
      vTotalChallanDeliveryCBM = vTotalChallanDeliveryCBM + e.DeliveryCBM;
    });

    setTotalChallanDeliveryCtnQty(vTotalChallanDeliveryCtnQty);
    setTotalChallanDeliveryPcsQty(vTotalChallanDeliveryPcsQty);
    setTotalChallanDeliveryCBM(parseFloat(vTotalChallanDeliveryCBM).toFixed(3));
    //end summation//

    // Delete Detail Row
    var masterData = {};
    if (deletedData.Id) {
      console.log(deletedData.Id);
      console.log(deletedData.Id);
      //
      masterData.id = 0;
      masterData.depoId = 0;
      masterData.depoAddres = "";
      masterData.cnfNameId = 0;
      masterData.cnfContactNo = "";
      masterData.date = "";
      masterData.forwarderId = 0;
      masterData.transporterId = 0;
      masterData.licenseNo = "";
      masterData.driverName = "";
      masterData.driverMobile = "";
      masterData.coverVanNo = "";
      masterData.securitylock = "";
      masterData.description = "";
      masterData.challanNo = "";
      masterData.deliveryBy = "";
      masterData.challanInfoCheckBox = 0;
      masterData.companyId = 0;
      masterData.salesContact = "";
      masterData.brand = "";
      masterData.isfinal = 0;
      // Sample Data
      masterData.sampleId = 0;
      masterData.challanMasterId = 0;
      masterData.sampleStyle = "";
      masterData.sampleColor = "";
      masterData.sampleSize = "";
      masterData.samplePcs = 0;
      masterData.gps = "";
      masterData.sampleDetails = "";
      masterData.sampleComments = "";
      // End Sample Data
      masterData.detailData = null;
      masterData.detailsRowDelete = deletedData.Id;

      const master = { ...masterData, ...globalValue };
      //
      instance
        .post("Challan/CreateUpdateMaster", JSON.stringify(master))
        .then((res) => {
          toast.success("Successfully Deleted");
          resolve();
        });
    } else {
      toast.success("Successfully Deleted");
    }

    resolve();
  };

  const resetForm = (e) => {
    resetChallanFindGrid();

    setDepoOption([]);
    setSelectedDepo({ label: "", value: "" });

    setCnfOption([]);
    setSelectedCnf({
      label: "",
      value: "",
    });

    setForwarderOption([]);
    setSelectedForwarder({
      label: "",
      value: "",
    });

    setTransporterOption([]);
    setSelectedTransporter({
      label: "",
      value: "",
    });

    setDate("");
    setLoadDateTime("");
    setUnloadDateTime("");
    setLicenseOption([]);
    setSelectedLicenseNo({
      label: "",
      value: "",
    });

    setCoverVanOption([]);
    setSelectedCoverVanNo({
      label: "",
      value: "",
    });

    setDriverName("");
    setMobileNo("");
    setDescription("100% Complete garments for export.");
    setRemarks("");
    setSecuritylock("");
    setChallanInfoCheckBox(0);

    setAllCustomInfoList([]);
    setCheckedValue([]);
    setChallanData([]);
    getDateTime();

    setCustomSampleColorOption([]);
    setSelectedCustomSampleColor({
      label: "",
      value: "",
    });
    setCustomSampleStyleOption([]);
    setSelectedCustomSampleStyle({
      label: "",
      value: "",
    });
    setCustomSampleSizeOption([]);
    setSelectedCustomSampleSize({
      label: "",
      value: "",
    });
    setCustomSamplePcs("");
    setCustomGPS("");
    loadDepo();
    loadCnf();
    loadForwarder();
    loadTransporter();
    loadAllCustomInfoList();
    loadCustomSampleStyle();

    loadBuyer();
    setData([]);
    setDetailData([]);
    setIsSubmitDisabled(true);
    setTotalDisplay(false);
    setSampleData([]);
    setSetCustomSample("");
    setRiseRow("");
  };

  const resetDropdown = (e) => {
    setSelectedFindCompany({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSeasonOption([]);
    setSelectedSeason({ value: "", label: "" });
    setStyleOption([]);
    setSelectedStyle({ value: "", label: "" });
    setPoOption([]);
    setSelectedPo({ value: "", label: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });
    setData([]);
    setRiseRow("");
  };

  const AddNewSample = () => {
    if (customSamplePcs) {
      const masterData = {};
      const vArray = [];

      // Sample Data
      masterData.sampleId = 0;
      masterData.challanMasterId = 0;
      masterData.sampleStyle = selectedCustomSampleStyle.label
        ? selectedCustomSampleStyle.label
        : "";
      masterData.sampleColor = selectedCustomSampleColor.label
        ? selectedCustomSampleColor.label
        : "";
      masterData.sampleSize = selectedCustomSampleSize.label
        ? selectedCustomSampleSize.label
        : "";
      masterData.samplePcs = customSamplePcs ? customSamplePcs : 0;
      masterData.sampleComments = "";
      // End Sample Data

      vArray.push(masterData);

      setSampleData((sampleData) => [...sampleData, ...vArray]);

      setSelectedCustomSampleStyle({ label: "", value: "" });
      setCustomSampleColorOption([]);
      setSelectedCustomSampleColor({ value: "", label: "" });
      setCustomSampleSizeOption([]);
      setSelectedCustomSampleSize({ value: "", label: "" });
      setCustomSamplePcs("");
    } else {
      toast.error(`Please select all required filed`);
    }
  };

  const resetCustomSample = () => {
    setSetCustomSample("");
    setSelectedCustomSampleStyle({ label: "", value: "" });
    setCustomSampleColorOption([]);
    setSelectedCustomSampleColor({ value: "", label: "" });
    setCustomSampleSizeOption([]);
    setSelectedCustomSampleSize({ value: "", label: "" });
    setCustomSamplePcs("");
    setCustomGPS("");
    setSampleData([]);
  };

  const getRadioValue = (e) => {
    if (document.getElementById("inlineRadio1").checked) {
      var deliveryValue = document.getElementById("inlineRadio1").value;
      setDeliveryBy(deliveryValue);
    } else if (document.getElementById("inlineRadio2").checked) {
      var deliveryValue = document.getElementById("inlineRadio2").value;
      setDeliveryBy(deliveryValue);
    }
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <div className="container-fluid m-0 col-md-12">
      <ToastLoad />
      {/* <div className="card"> */}
      <div id="accordionEx" role="tablist" aria-multiselectable="true">
        {/* className="accordion md-accordion" id="accordionEx" role="tablist" aria-multiselectable="true" */}
        <div className="card">
          <div className="card-header" role="tab" id="headingOne1">
            <a
              data-toggle="collapse"
              data-parent="#accordionEx"
              href="#collapseOne1"
              aria-expanded="true"
              aria-controls="collapseOne1"
            >
              <h5 className="mb-0" style={{ fontWidth: "Bolder" }}>
                Depo & Driver Information{" "}
                <span style={{ paddingLeft: "99%" }}>
                  <i className="fas fa-angle-down rotate-icon "></i>
                </span>
              </h5>
            </a>
          </div>

          <div
            id="collapseOne1"
            className="collapse show"
            role="tabpanel"
            aria-labelledby="headingOne1"
            data-parent="#accordionEx"
          >
            <div className="card-body">
              <div>
                <div
                  className="card-body"
                  style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
                >
                  <div className="form-row">
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right required">
                          <label className="control-label">Depo:</label>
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
                                options={depoOption ? depoOption : []}
                                onChange={(e) => {
                                  onChange(e.label);

                                  // handleChangeBuyer(e.value);
                                  setSelectedDepo({
                                    label: e.label,
                                    value: e.value,
                                    depoAddress: e.text,
                                  });
                                  setIsSubmitDisabled(false);
                                }}
                                value={{
                                  value: selectedDepo.value,
                                  label: selectedDepo.label,
                                }}
                              />
                            )}
                            name="depo"
                            control={control}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Depo Address:</label>
                        </div>
                        <div className="col-lg-8">
                          <label>{selectedDepo.depoAddress}</label>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label required">
                            Cover Van No:
                          </label>
                        </div>
                        <div className="col-lg-6">
                          <Controller
                            control={control}
                            name="covervanno"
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
                                options={coverVanOption ? coverVanOption : []}
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    handleChangeLicense(val.value),
                                    //setPoOption([]),
                                    //setSelectedPo({ label: "", value: "" }),
                                    setSelectedDriver({
                                      label: "",
                                      value: "",
                                      mobile: "",
                                      license: "",
                                    }),
                                    setSelectedCoverVanNo({
                                      label: val.label,
                                      value: val.label,
                                    })
                                  )
                                }
                                value={{
                                  label: selectedCoverVanNo.label,
                                  value: selectedCoverVanNo.label,
                                }}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                        </div>
                        <div
                          style={{ paddingLeft: "0px", marginLeft: "-15PX" }}
                          className="col-lg-2"
                        >
                          <button
                            className="btn btn-info"
                            onClick={(e) => {
                              covervanCreate();
                            }}
                          >
                            {" "}
                            <i className="fa fa-arrow-right"></i>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-4  control-label">
                            License No :
                          </label>
                          <div className="col-md-8 ">
                            <input
                              readOnly
                              autocomplete="off"
                              type="text"
                              style={inputStyle}
                              name="license"
                              id="license"
                              value={selectedDriver.license}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right required">
                          <label className="control-label">CNF Name:</label>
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
                                options={cnfOption ? cnfOption : []}
                                onChange={(e) => {
                                  onChange(e.label);
                                  setSelectedCnf({
                                    label: e.label,
                                    value: e.value,
                                    contactNo: e.text,
                                  });
                                  setIsSubmitDisabled(false);
                                }}
                                value={{
                                  value: selectedCnf.value,
                                  label: selectedCnf.label,
                                }}
                              />
                            )}
                            name="cnfname"
                            control={control}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">
                            CNF Contact No:
                          </label>
                        </div>
                        <div className="col-lg-8">
                          <label>{selectedCnf.contactNo}</label>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Driver Name:</label>
                        </div>
                        <div className="col-lg-6">
                          <Controller
                            control={control}
                            name="covervanno"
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
                                options={driverOption ? driverOption : []}
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    //setPoOption([]),
                                    //setSelectedPo({ label: "", value: "" }),

                                    setSelectedDriver({
                                      label: val.label,
                                      value: val.label,
                                      mobile: val.text,
                                      license: val.text1,
                                    })
                                  )
                                }
                                value={{
                                  label: selectedDriver.label,
                                  value: selectedDriver.label,
                                }}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                        </div>
                        <div
                          style={{ paddingLeft: "0px", marginLeft: "-15PX" }}
                          className="col-lg-2"
                        >
                          <button
                            className="btn btn-info"
                            onClick={(e) => {
                              driverCreate();
                            }}
                          >
                            {" "}
                            <i className="fa fa-arrow-right"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">
                            Security Lock:
                          </label>
                        </div>
                        <div className="col-lg-8">
                          <input
                            autocomplete="off"
                            type="text"
                            style={inputStyle}
                            name="securitylock"
                            id="securitylock"
                            value={securitylock}
                            ref={register({ required: true })}
                            onChange={(e) => {
                              setSecuritylock(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Forwarder:</label>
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
                                options={forwarderOption ? forwarderOption : []}
                                onChange={(e) => {
                                  onChange(e.label);
                                  setSelectedForwarder({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  setIsSubmitDisabled(false);
                                }}
                                value={{
                                  value: selectedForwarder.value,
                                  label: selectedForwarder.label,
                                }}
                              />
                            )}
                            name="forwarder"
                            control={control}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label required">
                            Challan Date:
                          </label>
                        </div>
                        <div className="col-lg-6">
                          <input
                            type="datetime-local"
                            style={inputStyle}
                            name="date"
                            id="date"
                            // defaultValue={date}
                            value={date}
                            onChange={(e) => {
                              setDate(e.target.value);
                              setIsSubmitDisabled(false);
                            }}
                            // ref={register({ required: true })}
                          />
                          <p
                            style={{
                              fontSize: "11px",
                              marginBottom: "0px",
                              color: "#1684e9",
                            }}
                          >
                            (MM/DD/YYYY HH:MI AM)
                          </p>
                        </div>
                        {/* <p>(mm/dd/yyyy )</p> */}
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-4  control-label">
                            Mobile No :
                          </label>
                          <div className="col-md-8 ">
                            <input
                              readOnly
                              autocomplete="off"
                              type="text"
                              style={inputStyle}
                              name="mobileno"
                              id="mobileno"
                              value={selectedDriver.mobile}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Description:</label>
                        </div>
                        <div className="col-lg-8">
                          <input
                            autocomplete="off"
                            type="text"
                            style={inputStyle}
                            name="description"
                            id="description"
                            // defaultValue={shipDate}
                            value={description}
                            onChange={(e) => {
                              setDescription(e.target.value);
                            }}
                            // ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Transporter:</label>
                        </div>
                        <div className="col-lg-8">
                          <Controller
                            control={control}
                            name="transporter"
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
                                  transporterOption ? transporterOption : []
                                }
                                onChange={(val) => {
                                  onChange(
                                    (val.value, val.label),
                                    handleChangeTransporter(val.value),
                                    setSelectedTransporter({
                                      label: val.label,
                                      value: val.value,
                                    }),
                                    setSelectedDriver({
                                      label: "",
                                      value: "",
                                      mobile: "",
                                      license: "",
                                    }),
                                    setDriverOption([]),
                                    setLicenseOption([]),
                                    setSelectedLicenseNo({
                                      value: "",
                                      label: "",
                                    }),
                                    setCoverVanOption([]),
                                    setSelectedCoverVanNo({
                                      value: "",
                                      label: "",
                                    }),

                                    val.label == "SNOWTEX"
                                      ? (setGpsDisable(true), setCustomGPS(""))
                                      : setGpsDisable(false),
                                    setDriverName(""),
                                    setMobileNo("")
                                  );
                                }}
                                value={{
                                  label: selectedTransporter.label,
                                  value: selectedTransporter.value,
                                }}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row form-group">
                        <label className="col-md-8  control-label p-0">
                          Are you want to challan information blank?
                        </label>
                        <div className="col-lg-4">
                          <input
                            style={{ height: "20px", width: "20px" }}
                            type="checkbox"
                            id="isFinal"
                            checked={challanInfoCheckBox === 1 ? "checked" : ""}
                            onChange={handelChangeChallanCheckBox}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">
                            Load Date-Time:
                          </label>
                        </div>
                        <div className="col-lg-6">
                          <input
                            type="datetime-local"
                            style={inputStyle}
                            name="date"
                            id="date"
                            // defaultValue={date}
                            value={loadDateTime}
                            onChange={(e) => {
                              setLoadDateTime(e.target.value);
                              setIsSubmitDisabled(false);
                            }}
                            // ref={register({ required: true })}
                          />
                          <p
                            style={{
                              fontSize: "11px",
                              marginBottom: "0px",
                              color: "#1684e9",
                            }}
                          >
                            (MM/DD/YYYY HH:MI AM)
                          </p>
                        </div>
                        {/* <p>(mm/dd/yyyy )</p> */}
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">
                            Unload Date-Time:
                          </label>
                        </div>
                        <div className="col-lg-6">
                          <input
                            type="datetime-local"
                            style={inputStyle}
                            name="date"
                            id="date"
                            // defaultValue={date}
                            value={unloadDateTime}
                            onChange={(e) => {
                              setUnloadDateTime(e.target.value);
                              setIsSubmitDisabled(false);
                            }}
                            // ref={register({ required: true })}
                          />
                          <p
                            style={{
                              fontSize: "11px",
                              marginBottom: "0px",
                              color: "#1684e9",
                            }}
                          >
                            (MM/DD/YYYY HH:MI AM)
                          </p>
                        </div>
                        {/* <p>(mm/dd/yyyy )</p> */}
                      </div>
                    </div>
                  </div>

                  <div
                    className="form-row"
                    // style={{
                    //   backgroundColor: "rgb(49 78 183)",
                    //   paddingTop: "10px",
                    //   marginLeft: "5px",
                    //   marginRight: "5px",
                    // }}
                  >
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right required">
                          <label
                            className="control-label"
                            // style={{ color: "white", fontSize: "13px" }}
                          >
                            Company:
                          </label>
                        </div>
                        <div className="col-lg-8">
                          <Controller
                            control={control}
                            name="transporter"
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
                                options={companyOption ? companyOption : []}
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    setSelectedCompany({
                                      label: val.label,
                                      value: val.value,
                                    }),
                                    setIsSubmitDisabled(false),
                                    InsertGatePassNo()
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
                          <label
                            className="control-label"
                            // style={{ color: "white", fontSize: "15px" }}
                          >
                            Sales Contact:
                          </label>
                        </div>
                        <div className="col-lg-8">
                          <input
                            autocomplete="off"
                            type="text"
                            style={inputStyle}
                            name="description"
                            id="description"
                            // defaultValue={shipDate}
                            value={selectedSalesContact}
                            onChange={(e) => {
                              setSelectedSalesContact(e.target.value);
                            }}
                            // ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label
                            className="control-label"
                            // style={{ color: "white", fontSize: "15px" }}
                          >
                            Brand:
                          </label>
                        </div>
                        <div className="col-lg-8">
                          <input
                            autocomplete="off"
                            type="text"
                            style={inputStyle}
                            name="description"
                            id="description"
                            // defaultValue={shipDate}
                            value={brand}
                            onChange={(e) => {
                              setBrand(e.target.value);
                            }}
                            // ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label
                            className="control-label"
                            // style={{ color: "white", fontSize: "15px" }}
                          >
                            Remarks:
                          </label>
                        </div>
                        <div className="col-lg-8">
                          <textarea
                            // readOnly
                            id="remarks"
                            name="remarks"
                            rows="2"
                            style={{ width: "100%" }}
                            value={remarks}
                            onChange={(e) => {
                              setRemarks(e.target.value);
                            }}
                          ></textarea>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Gate Pass: </label>
                        </div>
                        <div className="col-lg-8">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="gatepass"
                            id="gatepass"
                            defaultValue={gatePass}
                            // value={date}
                            onChange={(e) => {
                              setGatePass(e.target.value);
                              // setIsSubmitDisabled(false);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">GPS: </label>
                        </div>
                        <div className="col-lg-8">
                          <input
                            autocomplete="off"
                            style={inputStyle}
                            type="text"
                            className="form-control"
                            id="GPS"
                            aria-describedby="GPS"
                            //  placeholder="GPS"
                            value={customGPS}
                            onChange={(e) => {
                              setCustomGPS(e.target.value);
                            }}
                            disabled={gpsDisable}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="d-flex gap-2 justify-content-end">
                        <Button
                          variant="info"
                          onClick={backToList}
                          style={{ borderRadius: "4px" }}
                        >
                          Back
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="custominfo" role="tablist" aria-multiselectable="true">
        <div className="card">
          <div className="card-header " role="tab" id="custominfo">
            <a
              data-toggle="collapse"
              data-parent="#custominfo"
              href="#custominfoEntry"
              aria-expanded="true"
              aria-controls="custominfoEntry"
            >
              <h5 className="mb-0">
                Custom Information Entry{" "}
                <span style={{ paddingLeft: "99%" }}>
                  <i className="fas fa-angle-down rotate-icon "></i>
                </span>
              </h5>
            </a>
          </div>

          <div
            id="custominfoEntry"
            className="collapse"
            // className="collapse show"
            role="tabpanel"
            aria-labelledby="custominfo"
            data-parent="#custominfo"
          >
            <div className="card-body">
              <div>
                <div
                  className="card-body"
                  style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
                >
                  <div className="form-row">
                    <div className="form-group col-md-5">
                      <div className="row form-group">
                        {allCustomInfoList?.map((data) => {
                          return (
                            <div className="col-lg-12 d-flex">
                              <input
                                style={{
                                  height: "20px",
                                  width: "20px",
                                }}
                                type="checkbox"
                                id="isFinal"
                                // checked={isFinal === 1 ? "checked" : ""}
                                // onChange={handelChangeProductionComplete}
                                onChange={(e) => {
                                  var label = data.label;
                                  var value = data.value;
                                  getCheckedValue(e, label, value);
                                }}
                              />
                              <label
                                style={{
                                  paddingLeft: "10px",
                                }}
                              >
                                {data.label}
                              </label>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="form-group col-md-7">
                      <div className="form-row">
                        <div className="form-group col-md-3">
                          <div className="row">
                            <label
                              for="exampleInputEmail1"
                              style={{ margin: "auto" }}
                            >
                              Sample Style:
                            </label>
                            <div className="col-lg-12">
                              <Controller
                                render={({ onChange, value }) => (
                                  <Select
                                    styles={{
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    options={customSampleStyleOption}
                                    onChange={(e) => {
                                      onChange(e.label);

                                      // handleChangeBuyer(e.value);
                                      handleChangeCustomSampleStyle(e.value);
                                      setSelectedCustomSampleStyle({
                                        label: e.label,
                                        value: e.value,
                                      });
                                      setCustomSampleColorOption([]);
                                      setSelectedCustomSampleColor({
                                        value: "",
                                        label: "",
                                      });
                                      setCustomSampleSizeOption([]);
                                      setSelectedCustomSampleSize({
                                        value: "",
                                        label: "",
                                      });
                                    }}
                                    value={{
                                      value: selectedCustomSampleStyle.value,
                                      label: selectedCustomSampleStyle.label,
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
                            <label
                              for="exampleInputEmail1"
                              style={{ margin: "auto" }}
                            >
                              Sample Color:
                            </label>
                            <div className="col-lg-12">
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
                                      customSampleColorOption
                                        ? customSampleColorOption
                                        : []
                                    }
                                    onChange={(e) => {
                                      onChange(e.label);

                                      handleChangeCustomSampleColor(e.label);
                                      setSelectedCustomSampleColor({
                                        label: e.label,
                                        value: e.label,
                                      });
                                      setCustomSampleSizeOption([]);
                                      setSelectedCustomSampleSize({
                                        value: "",
                                        label: "",
                                      });
                                    }}
                                    value={{
                                      value: selectedCustomSampleColor.label,
                                      label: selectedCustomSampleColor.label,
                                    }}
                                  />
                                )}
                                name="customsamplecolor"
                                control={control}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="form-group col-md-2">
                          <div className="row">
                            <label
                              className="control-label"
                              style={{ margin: "auto" }}
                            >
                              Sample Size:
                            </label>
                            {/* </div> */}
                            <div className="col-lg-12">
                              <Controller
                                render={({ onChange, value }) => (
                                  <Select
                                    styles={{
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    options={customSampleSizeOption}
                                    onChange={(e) => {
                                      onChange(e.label);

                                      // handleChangeBuyer(e.value);
                                      setSelectedCustomSampleSize({
                                        label: e.label,
                                        value: e.label,
                                      });
                                    }}
                                    value={{
                                      value: selectedCustomSampleSize.label,
                                      label: selectedCustomSampleSize.label,
                                    }}
                                  />
                                )}
                                name="customsamplesize"
                                control={control}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="form-group col-md-2">
                          <div className="row">
                            <label
                              className="control-label"
                              style={{ margin: "auto" }}
                            >
                              Sample Pcs:
                            </label>
                            <div className="col-lg-12">
                              <input
                                autocomplete="off"
                                style={inputStyle}
                                type="text"
                                className="form-control"
                                id="exampleInputEmail1"
                                aria-describedby="emailHelp"
                                // placeholder=""
                                value={customSamplePcs}
                                onChange={(e) => {
                                  setCustomSamplePcs(e.target.value);
                                }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="form-group col-md-2">
                          <div className="row">
                            <div className="col-lg-12">
                              <label
                                className="control-label"
                                style={{ margin: "auto" }}
                              ></label>
                            </div>
                            <div className="col-lg-12">
                              <button
                                className="btn btn-primary"
                                type="button"
                                style={{ borderRadius: "4px" }}
                                onClick={AddNewSample}
                              >
                                <i className="fa fa-plus-circle"></i> Add to
                                list
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="form-row" style={{ marginBottom: "5px" }}>
                        <div className="col-md-12">
                          <Grid container spacing={1}>
                            <Grid item xs={12}>
                              <MaterialTable
                                title="CHALLAN DATA"
                                // onSelectionChange={handleSelectChange}
                                columns={sampleColumns}
                                data={sampleData}
                                icons={tableIcons}
                                style={{
                                  whiteSpace: "pre",
                                  overflowY: "auto",
                                  textOverflow: "ellipsis",
                                }}
                                options={{
                                  // selection: true,
                                  showTitle: false,
                                  toolbar: false,
                                  search: false,
                                  paging: false,
                                  headerStyle: {
                                    position: "sticky",
                                    top: "0",
                                    backgroundColor: "#3c8dbc",
                                    color: "#A1EEBD",
                                    // <--- ADD THIS AND IT WILL WORK
                                    height: 8,
                                    fontSize: "14px",
                                    overflow: "hidden",
                                    textTransform: "upperCase",
                                    paddingTop: "5px",
                                    paddingBottom: "5px",
                                    textAlign: "center",
                                  },
                                  cellStyle: {
                                    backgroundColor: "white",
                                    color: "black",
                                    height: "15px",
                                    padding: "1px",
                                    textAlign: "center",
                                  },
                                  rowStyle: {
                                    fontSize: "13px",
                                    border: "none",
                                    height: "10px",
                                    padding: "1px",
                                  },
                                  width: "600px",
                                  maxBodyHeight: "400px",
                                  overflowY: "inherit",
                                  actionsColumnIndex: 0,
                                  addRowPosition: "first",
                                }}
                                // editable={{
                                //   // onRowAdd: (newData) =>
                                //   //   new Promise((resolve, reject) => {
                                //   //     setTimeout(() => {
                                //   //       //handleRowAdd(newData, resolve);
                                //   //     }, 10);
                                //   //   }),
                                //   // onRowUpdate: (newData, oldData) =>
                                //   //   new Promise((resolve, reject) => {
                                //   //     setTimeout(() => {
                                //   //       handleRowUpdate(newData, oldData, resolve);
                                //   //       resolve();
                                //   //     }, 10);
                                //   //   }),
                                //   onRowDelete: (deleteData) =>
                                //     new Promise((resolve, reject) => {
                                //       setTimeout(() => {
                                //         handleRowDelete(deleteData, resolve);
                                //         resolve();
                                //       }, 700);
                                //     }),
                                // }}
                              />
                            </Grid>
                          </Grid>
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group col-md-10">
                          <div className="row">
                            <div className="col-lg-12">
                              <textarea
                                // readOnly
                                id="textarea"
                                name="w3review"
                                rows="3"
                                style={{ width: "100%" }}
                                value={customSample}
                                onChange={(e) => {
                                  setSetCustomSample(e.target.value);
                                }}
                                // defaultValue={
                                //      checkedValue
                                //     ? checkedValue.map((data) => {
                                //         return `${data.label}`;
                                //       })
                                //     : ""
                                // }
                              ></textarea>
                            </div>
                          </div>
                        </div>
                        <div className="form-group col-md-2">
                          <div className="row">
                            <div className="col-lg-3 text-right">
                              <Button
                                variant="danger"
                                onClick={resetCustomSample}
                                style={{ width: "117px", borderRadius: "4px" }}
                              >
                                Reset sample
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="poList" role="tablist" aria-multiselectable="true">
        <div className="card">
          <div className="card-header" role="tab" id="poListInfo">
            <a
              data-toggle="collapse"
              data-parent="#poList"
              href="#polistInfoId"
              aria-expanded="true"
              aria-controls="polistInfoId"
            >
              <h5 className="mb-0">
                PO Select For Challan{" "}
                <span style={{ paddingLeft: "99%" }}>
                  <i className="fas fa-angle-down rotate-icon "></i>
                </span>
              </h5>
            </a>
          </div>

          <div
            id="polistInfoId"
            className="collapse show"
            role="tabpanel"
            aria-labelledby="poListInfo"
            data-parent="#poList"
          >
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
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
                      <label className="control-label">PO:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value, name }) => (
                          <Select
                            // cacheOptions
                            // defaultOptions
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
              </div>
              <div className="form-row">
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
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Rise Row:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autocomplete="off"
                        type="number"
                        style={inputStyle}
                        value={riseRow}
                        onChange={(e) => {
                          setRiseRow(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-12 text-right">
                      <Button
                        onClick={getChallanData}
                        style={{ borderRadius: "4px" }}
                      >
                        Find
                      </Button>
                      <Button
                        variant="danger"
                        onClick={resetDropdown}
                        style={{ borderRadius: "4px" }}
                      >
                        Reset
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="ADD TO CHALLAN"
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
                  selection: true,
                  showTitle: true,
                  toolbar: true,
                  search: true,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 8,
                    fontSize: "12px",
                    overflow: "hidden",
                    textTransform: "upperCase",
                    paddingTop: "3px",
                    paddingBottom: "3px",
                  },
                  cellStyle: {
                    backgroundColor: "#05AABE",
                    color: "#fff",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "14px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "400px",
                  overflowY: "inherit",
                  actionsColumnIndex: 0,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
          <br></br>
          <div
            className="form-row"
            style={{
              backgroundColor: "rgb(44 129 55)",
              paddingTop: "10px",
              // color: "white",
              marginLeft: "2px",
              marginRight: "2px",
            }}
          >
            <div className="form-group col-md-9">
              <div className="row">
                <div className="col-lg-2">
                  <label
                    className="control-label"
                    style={{
                      color: "#F7F551",
                      fontSize: "15px",
                      fontWeight: "700",
                    }}
                  >
                    Delivery Ctn Qty:{totalDeliveryCtnQty}
                  </label>
                </div>
                <div className="col-lg-2">
                  <label
                    className="control-label"
                    style={{
                      color: "#F7F551",
                      fontSize: "15px",
                      fontWeight: "700",
                    }}
                  >
                    Delivery Pcs Qty:{totalDeliveryPcsQty}
                  </label>
                </div>
                <div className="col-lg-2">
                  <label
                    className="control-label"
                    style={{
                      color: "#F7F551",
                      fontSize: "15px",
                      fontWeight: "700",
                    }}
                  >
                    Delivery CBM:{totalDeliveryCBM}
                  </label>
                </div>
                <div className="col-lg-2">
                  <label
                    className="control-label"
                    style={{
                      color: "white",
                      fontSize: "15px",
                      fontWeight: "700",
                    }}
                  >
                    Available Ctn Qty:{totalAvailableCtnQty}
                  </label>
                </div>

                <div className="col-lg-2">
                  <label
                    className="control-label"
                    style={{
                      color: "white",
                      fontSize: "15px",
                      fontWeight: "700",
                    }}
                  >
                    Available Pcs Qty:{totalAvailablePcsQty}
                  </label>
                </div>

                <div className="col-lg-2">
                  <label
                    className="control-label"
                    style={{
                      color: "white",
                      fontSize: "15px",
                      fontWeight: "700",
                    }}
                  >
                    Available CBM:{totalAvailableCBM}
                  </label>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  onClick={AddToChalan}
                  disabled={isSubmitDisabled}
                  style={{ borderRadius: "4px" }}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  Add To Challan
                </button>
                <button
                  className="btn btn-danger"
                  onClick={resetChallanFindGrid}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-repeat "> </i> Reset
                </button>
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={backToList}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {challanData.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="CHALLAN DATA"
                // onSelectionChange={handleSelectChange}
                columns={challanColumns}
                data={challanData}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  // selection: true,
                  showTitle: true,
                  // toolbar: false,
                  // search: true,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 8,
                    fontSize: "12px",
                    overflow: "hidden",
                    textTransform: "upperCase",
                    paddingTop: "5px",
                    paddingBottom: "5px",
                  },
                  cellStyle: {
                    backgroundColor: "#05AABE",
                    color: "#fff",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "400px",
                  overflowY: "inherit",
                  actionsColumnIndex: 0,
                  addRowPosition: "first",
                }}
                editable={{
                  // onRowAdd: (newData) =>
                  //   new Promise((resolve, reject) => {
                  //     setTimeout(() => {
                  //       //handleRowAdd(newData, resolve);
                  //     }, 10);
                  //   }),
                  // onRowUpdate: (newData, oldData) =>
                  //   new Promise((resolve, reject) => {
                  //     setTimeout(() => {
                  //       handleRowUpdate(newData, oldData, resolve);
                  //       resolve();
                  //     }, 10);
                  //   }),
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
              className="form-row"
              style={{
                backgroundColor: "green",
                marginTop: "7px",
              }}
            >
              <div
                className="form-group col-md-12"
                style={{ paddingTop: "7px" }}
              >
                <div className="row justify-content-end">
                  <div className="col-lg-2">
                    <label
                      className="control-label"
                      style={{
                        color: "#F7F551",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      Delivery Ctn Qty:{totalChallanDeliveryCtnQty}
                    </label>
                  </div>
                  <div className="col-lg-2">
                    <label
                      className="control-label"
                      style={{
                        color: "#F7F551",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      Delivery Pcs Qty:{totalChallanDeliveryPcsQty}
                    </label>
                  </div>
                  <div className="col-lg-2">
                    <label
                      className="control-label"
                      style={{
                        color: "#F7F551",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      Delivery CBM:{totalChallanDeliveryCBM}
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3 mt-3">
                <div className="row form-group">
                  <label
                    className="col-md-4  control-label"
                    style={{ color: "black", fontWeight: "bold" }}
                  >
                    Is Final?
                  </label>
                  <div className="col-lg-2">
                    <input
                      style={{ height: "20px", width: "20px" }}
                      type="checkbox"
                      id="isFinal"
                      checked={challanIsFinalCheckBox === 1 ? "checked" : ""}
                      onChange={handelChangeIsFinalCheckBox}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3 mt-2">
                <div className="row">
                  <div className="input-group">
                    <div className="input-group-prepend">
                      <label
                        style={{ fontSize: "15px", fontWeight: "700" }}
                        className="input-group-text"
                        id="basic-addon3"
                      >
                        Manual Challan No
                        <span
                          style={{
                            color: "red",
                            marginRight: "2px",
                            marginLeft: "2px",
                          }}
                        >
                          {" "}
                          *{" "}
                        </span>
                        <span style={{ color: "red" }}>
                          {" "}
                          Already Deliverd - {challanLastNo}{" "}
                        </span>
                      </label>
                    </div>
                    <input
                      autocomplete="off"
                      type="text"
                      className="form-control"
                      id="basic-url"
                      aria-describedby="basic-addon3"
                      style={{ fontSize: "15px" }}
                      value={challanNo}
                      onChange={(e) => {
                        setChallanNo(e.target.value);
                      }}
                      readOnly
                    ></input>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3 mt-3 pl-5">
                <div className="form-check form-check-inline">
                  <input
                    style={{ marginLeft: "30px" }}
                    className="form-check-input"
                    type="radio"
                    name="inlineRadioOptions"
                    id="inlineRadio1"
                    value="sea"
                    checked={deliveryBy === "sea"}
                    onChange={(e) => {
                      getRadioValue(e);
                      setIsSubmitDisabled(false);
                    }}
                  ></input>
                  <label
                    className="form-check-label"
                    style={{ fontSize: "15px", fontWeight: "500" }}
                    for="inlineRadio1"
                  >
                    Sea
                  </label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    style={{ marginLeft: "30px" }}
                    className="form-check-input"
                    type="radio"
                    name="inlineRadioOptions"
                    id="inlineRadio2"
                    value="air"
                    checked={deliveryBy === "air"}
                    onChange={(e) => {
                      getRadioValue(e);
                      setIsSubmitDisabled(false);
                    }}
                  ></input>
                  <label
                    className="form-check-label"
                    for="inlineRadio2"
                    style={{ fontSize: "15px", fontWeight: "500" }}
                  >
                    Air
                  </label>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      setIsSubmitDisabled(true);
                      postAllData();
                    }}
                    disabled={isSubmitDisabled}
                    style={{ borderRadius: "4px" }}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Challan Create
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-repeat "> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default ChallanEntryCreate;
