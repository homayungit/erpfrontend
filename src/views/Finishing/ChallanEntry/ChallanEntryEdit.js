import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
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
import { forEach, round } from "lodash";
import { Button, Modal } from "react-bootstrap";
import { confirmAlert } from "react-confirm-alert";

function ChallanEntryEdit() {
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

  const backToList = () => {
    history.goBack();
    reset();
  };

  const { Id } = useParams();
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  const globalValue = useContext(GlobalValue);

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [isSubmitDisabled1, setIsSubmitDisabled1] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [gpsDisable, setGpsDisable] = useState(false);

  const [gatePass, setGatePass] = useState(null);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [multiDeleteData, setMultiDeleteData] = useState([]);
  const [masterId, setMasterId] = useState();
  const [detailId, setDetailId] = useState();
  const [sampleId, setSampleId] = useState();
  const [challanData, setChallanData] = useState([]);
  const [brand, setBrand] = useState();
  const [date, setDate] = useState("");
  const [loadDateTime, setLoadDateTime] = useState("");
  const [unloadDateTime, setUnloadDateTime] = useState("");
  const [checkedValue, setCheckedValue] = useState([]);
  const [challanNo, setChallanNo] = useState();
  const [deliveryBy, setDeliveryBy] = useState("");
  const [depoOption, setDepoOption] = useState([]);
  const [selectedDepo, setSelectedDepo] = useState({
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
  const [deletedChallanData, setDeletedChallanData] = useState([]);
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
  const [driverName, setDriverName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [coverVanOption, setCoverVanOption] = useState([]);
  const [selectedCoverVanNo, setSelectedCoverVanNo] = useState({
    label: "",
    value: "",
  });
  const [securitylock, setSecuritylock] = useState("");
  const [description, setDescription] = useState("");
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
  const [challanLastNo, setChallanLastNo] = useState();
  const [sendDate, setSendDate] = useState("");
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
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

  const [driverOption, setDriverOption] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState({
    label: "",
    value: "",
    mobile: "",
    license: "",
  });
  const [customSample, setSetCustomSample] = useState("");
  const [sampleData, setSampleData] = useState([]);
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
    loadAllCustomInfoList();
    loadDepo();
    loadCnf();
    loadForwarder();
    loadTransporter();
    loadCustomSampleStyle();
    loadBuyer();
    // loadCompany();
    GetMasterByID();
  }, []);

  const loadCompany = () => {
    return instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
      setCompanyFindOption(res.data.res);
    });
  };

  const loadAllCustomInfoList = () => {
    return instance
      .post(`CustomInformation/GetAllCustomInfoList`)
      .then((res) => {
        setAllCustomInfoList(res.data.res);
      });
  };

  const GetMasterByID = async () => {
    var vMainCustData = [];

    await instance
      .post(`CustomInformation/GetAllCustomInfoList`)
      .then((res) => {
        vMainCustData = res.data.res;
      });

    instance
      .post(`Challan/get_challan_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setGatePass(result[0].GatepassNo ? result[0].GatepassNo : "");
        setMasterId(result[0].id ? result[0].id : "");
        setSelectedDepo({
          label: result[0].depoName,
          value: result[0].depoId,
          depoAddress: result[0].depoAddress,
        });
        setSelectedCnf({
          label: result[0].cnfName,
          value: result[0].cnfId,
          contactNo: result[0].cnfContactNo,
        });
        setSelectedForwarder({
          label: result[0].forwarderName,
          value: result[0].forwarderId,
        });
        setDate(result[0].date);
        setLoadDateTime(result[0].LoadDateTime);
        setUnloadDateTime(result[0].UnloadDateTime);
        setSelectedTransporter({
          label: result[0].transportCompany,
          value: result[0].transportCompanyId,
        });
        handleChangeTransporter(result[0].transportCompanyId);

        setSelectedLicenseNo({
          label: result[0].licenseNo,
          value: result[0].licenseNo,
        });
        setSelectedDriver({
          label: result[0].driverName,
          value: result[0].driverId,
          license: result[0].licenseNo,
          mobile: result[0].mobileNo,
        });

        setSelectedCoverVanNo({
          label: result[0].coverVanNo,
          value: result[0].coverVanId,
        });
        handleChangeLicense(result[0].coverVanId);
        setSelectedCompany({
          label: result[0].companyName,
          value: result[0].CompanyId,
        });
        setSelectedSalesContact(result[0].SalesContact);
        setBrand(result[0].Brand);

        setDescription(result[0].description);
        setRemarks(result[0].remarks);
        setSecuritylock(result[0].securityLockNo);
        setChallanInfoCheckBox(result[0].isChallanBlank);
        setChallanIsFinalCheckBox(result[0].IsFinal);

        //bind sample data
        setSampleData(result[0].sample);
        setCustomGPS(result[0].GPS);

        var detailsArr = [];
        var details = result[0]?.SampleDetails;
        setSetCustomSample(details ? details : "");

        if (details) {
          detailsArr.push(details.split(","));
          setCheckedValue(detailsArr);
          for (var i = 0; i < detailsArr[0].length; i++) {
            for (var y = 0; y < vMainCustData.length; y++) {
              if (detailsArr[0][i] == vMainCustData[y].label) {
                vMainCustData[y].checked = true;
              }
            }
          }
        }

        setAllCustomInfoList(vMainCustData);

        result[0]?.details.map((dt) => {
          setDetailId(dt.Id);
        });

        // details data
        setChallanData(result[0].details);

        //summation
        setTotalChallanDeliveryCtnQty(
          result[0].detailsSumData[0].DeliveryCtnQty
            ? result[0].detailsSumData[0].DeliveryCtnQty
            : 0
        );
        setTotalChallanDeliveryPcsQty(
          result[0].detailsSumData[0].DeliveryPcsQty
            ? result[0].detailsSumData[0].DeliveryPcsQty
            : 0
        );
        setTotalChallanDeliveryCBM(
          result[0].detailsSumData[0].DeliveryCBM
            ? result[0].detailsSumData[0].DeliveryCBM
            : 0
        );

        if (result[0].shipBy == "sea") {
          document.getElementById("inlineRadio1").checked = true;
          setDeliveryBy(document.getElementById("inlineRadio1").value);
        } else {
          document.getElementById("inlineRadio2").checked = true;
          setDeliveryBy(document.getElementById("inlineRadio2").value);
        }
        setChallanNo(result[0].challanNo);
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
        `CustomInformation/GetDropDownCustomSampleColor/${
          style ? encodeURIComponent(style) : encodeURIComponent("0")
        }`
      )
      .then((res) => {
        setCustomSampleColorOption(res.data.res);
      });
  };
  // const handleChangeCustomSampleColor = (style, color) => {
  //   return instance
  //     .post(
  //       `CustomInformation/GetDropDownCustomSampleSize/${
  //         style ? encodeURIComponent(style) : encodeURIComponent("0")
  //       }/${color ? encodeURIComponent(color) : encodeURIComponent("0")}`
  //     )
  //     .then((res) => {
  //       setCustomSampleSizeOption(res.data.res);
  //     });
  // };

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
        `CustomInformation/GetFinWarehouseStyle/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadLastChallanNo = () => {
    instance.post(`Challan/get_last_challan_no`).then((res) => {
      var Result = res.data.res;
      setChallanLastNo(Result[0].manualChallanNo);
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
          var Result = JSON.parse(res.data.res);
          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(Result);
            setTotalDeliveryCtnQty(0);
            setTotalDeliveryPcsQty(0);
            setTotalDeliveryCBM(0);
            setTotalAvailableCtnQty(0);
            setTotalAvailablePcsQty(0);
            setTotalAvailableCBM(0);
          }
        });
    } else {
      toast.error("Please Select All Required Fields!!!");
    }
  };

  const InsertGatePassNo = async () => {
    const tableName = "Fin_Delivery_Challan_Master";

    data.id = 0;
    data.tableName = tableName;
    data.active = 1;
    data.ssogno = 0;

    var fdata = { ...data, ...globalValue };
    debugger;
    await instance
      .post(
        "stock_balance_declaration/AddUpdateLeftoverSecondGoodsGatePass",
        JSON.stringify(fdata)
      )
      .then((res) => {
        debugger;
        res.data.res == "Duplicate found"
          ? toast.error("Duplicate Found")
          : // : toast.success("Saved");
            setGatePass(res.data.res);
      }, reset())
      .catch((error) => console.log(error));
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
                  debugger;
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

  const pageReload = () => {
    window.location.reload(false);
  };

  const postAllData = () => {
    var DetailArray = [],
      vSampleArray = [];

    if (challanData.length > 0) {
      challanData.forEach((data) => {
        if (!parseInt(data.Id)) {
          DetailArray.push({
            id: data.Id ? data.Id : 0,
            // challanMasterId: parseInt(masterId),
            challanMasterId: masterId,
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
            // percartonweight: data.PerCartonWeight
            //   ? data.PerCartonWeight.toString()
            //   : "",
            percartonweight: data.PerCartonWeight ? data.PerCartonWeight : 0,
            cbmid: data.CbmId,
            challanstatus: data.ChallanStatus,
            packingmasterid: data.PackingMasterId,
            packingdetailsid: data.PackingDetailsId,
            packingstatus: data.PackingStatus,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });

      sampleData.forEach((e) => {
        vSampleArray.push({
          sampleid: e.sampleId ? e.sampleId : 0,
          challanmasterid: e.challanMasterId ? e.challanMasterId : 0,
          samplestyle: e.sampleStyle ? e.sampleStyle : "",
          samplecolor: e.sampleColor ? e.sampleColor : "",
          samplesize: e.sampleSize ? e.sampleSize : "",
          samplepcs: e.samplePcs ? e.samplePcs : 0,
          samplecomments: "",
        });
      });
    }
    //

    var masterData = {};

    if (
      challanNo &&
      deliveryBy &&
      selectedDepo.value &&
      selectedCnf.value &&
      // selectedForwarder.value
      selectedCompany.value &&
      selectedCoverVanNo.label
    ) {
      if (challanData.length > 0) {
        masterData.id = masterId;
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
        masterData.salesContact = selectedSalesContact;
        masterData.brand = brand;
        masterData.isfinal = challanIsFinalCheckBox
          ? challanIsFinalCheckBox
          : 0;

        // Sample Data
        // masterData.sampleId = sampleId ? sampleId : 0;
        // masterData.challanMasterId = masterId;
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
        masterData.sampleComments = "";
        // End Sample Data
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
              //     `Challan/get_shipmentdetails_kafka_by_challanid/${encodeURIComponent(
              //       masterId
              //     )}`
              //   )
              //   .then((res) => {});

              // instance
              //   .post(
              //     `Challan/get_export_delivery_pass_kafka_by_challanid/${encodeURIComponent(
              //       masterId
              //     )}`
              //   )
              //   .then((res) => {});

              instance
                .post(`CustomInformation/GetAllCustomInfoList`)
                .then((res) => {
                  setAllCustomInfoList(res.data.res);
                });

              toast.success(`Successfully Saved`);
              setSelectedCompany({ lavel: "", value: "" });
              setGatePass(null);
              setTimeout(function () {
                resetForm();
              }, 1200);
            } else {
              setTimeout(function () {
                toast.error(`Data not saved!!!`);
              }, 1000);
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
    debugger;
    var vArray = [];
    vArray = [...allCustomInfoList];

    for (var y = 0; y < vArray.length; y++) {
      if (e.target.checked == true) {
        if (value == vArray[y].value) {
          vArray[y].checked = true;
        }
      } else {
        if (value == vArray[y].value) {
          vArray[y].checked = false;
        }
      }
    }

    setAllCustomInfoList([]);
    setCheckedValue([]);
    setAllCustomInfoList(vArray);

    var vCheckValueArray = [];

    for (var y = 0; y < vArray.length; y++) {
      if (vArray[y].checked == true) {
        vCheckValueArray.push(vArray[y].label);
      }
    }
    var abc = "";
    if (e.target.checked == true) {
      var abc = customSample.concat(customSample != "" ? "," : "", label);
      setSetCustomSample(abc);
    }

    setCheckedValue(vCheckValueArray);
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

      setTotalAvailableCtnQty(vTotalAvailableCtnQty);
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

    var data2 = [];
    var data3 = [];
    var vTotalChallanDeliveryCtnQty = 0;
    var vTotalChallanDeliveryPcsQty = 0;
    var vTotalChallanDeliveryCBM = 0;

    if (parseInt(vCheckQtyStatus) == 1) {
      data.forEach((elem) => {
        if (elem.tableData.checked) {
          var CheckExistRow = 0;

          challanData.map((e) => {
            if (
              e.Id == elem.Id &&
              e.CompanyId == elem.CompanyId &&
              e.BuyerId == elem.BuyerId &&
              e.SeasonId == elem.SeasonId &&
              e.StyleId == elem.StyleId &&
              e.Po == elem.Po &&
              e.Color == elem.Color &&
              e.Size == elem.Size &&
              e.ChallanStatus == elem.ChallanStatus &&
              e.PackingMasterId == elem.PackingMasterId &&
              e.PackingDetailsId == elem.PackingDetailsId &&
              e.PerCtnPcs == elem.PerCtnPcs &&
              e.CbmId == elem.CbmId
            ) {
              CheckExistRow = 1;
            }
          });

          if (parseInt(CheckExistRow) == 0) {
            elem.tableData.checked = false;
            elem.Id = 0;
            // challanData.push(elem);
            data2.push(elem);
          }
        }
      });
      setChallanData((challanData) => [...challanData, ...data2]);

      //summation calculation//
      data3.push([...challanData, ...data2]);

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

      //resetDropdown();
    } else {
      toast.error(`Please enter delivery carton quantity`);
    }
  };

  const resetChallanFindGrid = (e) => {
    setData([]);
    setIsSubmitDisabled1(true);
  };

  const handleRowDelete = (deletedData, resolve) => {
    if (deletedData.Id) {
      confirmAlert({
        customUI: ({ onClose }) => {
          return (
            <div className="alert alert-success">
              <h1>Are you sure?</h1>
              <p>You want to delete this record?</p>
              <button className="btn btn-danger" onClick={onClose}>
                No
              </button>{" "}
              <button
                className="btn btn-success"
                onClick={() => {
                  setDeletedChallanData([...deletedChallanData, deletedData]);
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
                    vTotalChallanDeliveryCBM =
                      vTotalChallanDeliveryCBM + e.DeliveryCBM;
                  });

                  setTotalChallanDeliveryCtnQty(vTotalChallanDeliveryCtnQty);
                  setTotalChallanDeliveryPcsQty(vTotalChallanDeliveryPcsQty);
                  setTotalChallanDeliveryCBM(
                    parseFloat(vTotalChallanDeliveryCBM).toFixed(3)
                  );
                  //end summation//

                  // Delete Detail Row
                  var DetailArray = [];
                  DetailArray.push({
                    id: 0,
                    // challanMasterId: parseInt(masterId),
                    challanMasterId: 0,
                    warehouseStockDetailsId: 0,
                    companyid: 0,
                    buyerId: 0,
                    seasonId: "0",
                    styleId: "0",
                    po: "0",
                    color: "0",
                    size: "0",
                    destination: "0",
                    // cartoonQuantity: data.CtnQty,
                    availableCtnQty: 0,
                    deliveryCtnQty: 0,
                    perCtnPcs: 0,
                    availablePcsQty: 0,
                    deliveryPcsQty: 0,
                    availableCBM: 0.0,
                    deliveryCBM: 0.0,
                    shipdate: null,
                    pcd: null,
                    buydate: null,
                    protono: "0",
                    setcode: "0",
                    destinationplace: "0",
                    deliveryplace: "0",
                    challanMessage: "0",
                    itemnumber: "0",
                    percartonweight: "0",
                    cbmid: 0,
                    challanstatus: "0",
                    userid: globalValue.userid,
                    adloginid: globalValue.adloginid,
                  });

                  var masterData = {};
                  if (deletedData.Id) {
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
                    masterData.detailData = DetailArray;
                    masterData.detailsRowDelete = deletedData.Id;

                    const master = { ...masterData, ...globalValue };
                    //
                    instance
                      .post(
                        "Challan/DeleteChallanDetailsRowWise",
                        JSON.stringify(master)
                      )
                      .then((res) => {
                        if (res) {
                          toast.success("SuccessFully Deleted");
                          // setTimeout(function () {
                          //   // GetMasterByID();
                          //   const reloadCount =
                          //     localStorage.getItem("ChallanCreate");
                          //   if (reloadCount < 1) {
                          //     localStorage.setItem(
                          //       "ChallanCreate",
                          //       String(reloadCount + 1)
                          //     );
                          //     window.location.reload();
                          //   } else {
                          //     localStorage.removeItem("ChallanCreate");
                          //   }
                          // }, 300);
                        }
                      })
                      .catch((error) => console.log(error))
                      .finally();
                    onClose();
                  } else {
                    toast.success("Successfully Deleted");
                  }
                }}
              >
                Yes, Delete it!
              </button>
            </div>
          );
        },
      });
    } else {
      setDeletedChallanData([...deletedChallanData, deletedData]);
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
      setTotalChallanDeliveryCBM(
        parseFloat(vTotalChallanDeliveryCBM).toFixed(3)
      );
      //end summation//
    }

    resolve();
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

  const resetForm = (e) => {
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setSendDate("");
    loadDepo();
    setData([]);
    setDetailData([]);
    setIsSubmitDisabled(false);
    setTotalDisplay(false);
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

  const deleteCustomSample = () => {
    var finaldata = {};
    var finaldata = {
      id: Id,
      ...globalValue,
    };

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    `Challan/DeleteChallanCustomSample/${encodeURIComponent(
                      finaldata.id
                    )}/${encodeURIComponent(finaldata.userid)}`
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      // setTimeout(function () {
                      //   // GetMasterByID();
                      //   const reloadCount =
                      //     localStorage.getItem("ChallanCreate");
                      //   if (reloadCount < 1) {
                      //     localStorage.setItem(
                      //       "ChallanCreate",
                      //       String(reloadCount + 1)
                      //     );
                      //     window.location.reload();
                      //   } else {
                      //     localStorage.removeItem("ChallanCreate");
                      //   }
                      // }, 300);
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  const handleMultiDelete = (row) => {
    setMultiDeleteData([...row]);
  };

  const deleteMultiRow = () => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                if (multiDeleteData.length > 0) {
                  var DetailArray = [];
                  var MainDataArray = [];

                  challanData.map((e) => {
                    if (e.tableData.checked == true) {
                      DetailArray.push({
                        id: e.Id ? e.Id : 0,
                        challanMasterId: e.ChallanMasterId
                          ? e.ChallanMasterId
                          : 0,
                        warehouseStockDetailsId: 0,
                        companyid: 0,
                        buyerId: 0,
                        seasonId: "0",
                        styleId: "0",
                        po: "0",
                        color: "0",
                        size: "0",
                        destination: "0",
                        availableCtnQty: 0,
                        deliveryCtnQty: parseInt(e.DeliveryCtnQty),
                        perCtnPcs: 0,
                        availablePcsQty: 0,
                        deliveryPcsQty: 0,
                        availableCBM: 0.0,
                        deliveryCBM: 0.0,
                        shipdate: null,
                        pcd: null,
                        buydate: null,
                        protono: "0",
                        setcode: "0",
                        destinationplace: "0",
                        deliveryplace: "0",
                        challanMessage: "0",
                        itemnumber: "0",
                        percartonweight: "0",
                        cbmid: 0,
                        challanstatus: "0",
                        packingmasterid: e.PackingMasterId,
                        packingdetailsid: e.PackingDetailsId,
                        packingstatus: e.PackingStatus,
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      });
                    } else {
                      MainDataArray.push(e);
                    }
                  });

                  var masterData = {};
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
                  masterData.detailData = DetailArray;
                  masterData.detailsRowDelete = 0;

                  const master = { ...masterData, ...globalValue };
                  //
                  instance
                    .post(
                      "Challan/DeleteChallanDetailsMulti",
                      JSON.stringify(master)
                    )
                    .then((res) => {
                      if (res) {
                        var masterId = res.data.res;
                        if (parseInt(masterId) > 0) {
                          setChallanData([...MainDataArray]);
                          setMultiDeleteData([]);

                          //summation calculation//
                          var vTotalChallanDeliveryCtnQty = 0;
                          var vTotalChallanDeliveryPcsQty = 0;
                          var vTotalChallanDeliveryCBM = 0;

                          MainDataArray.map((e) => {
                            challanData.push(e);
                            vTotalChallanDeliveryCtnQty =
                              vTotalChallanDeliveryCtnQty + e.DeliveryCtnQty;
                            vTotalChallanDeliveryPcsQty =
                              vTotalChallanDeliveryPcsQty + e.DeliveryPcsQty;
                            vTotalChallanDeliveryCBM =
                              vTotalChallanDeliveryCBM + e.DeliveryCBM;
                          });

                          setTotalChallanDeliveryCtnQty(
                            vTotalChallanDeliveryCtnQty
                          );
                          setTotalChallanDeliveryPcsQty(
                            vTotalChallanDeliveryPcsQty
                          );
                          setTotalChallanDeliveryCBM(
                            parseFloat(vTotalChallanDeliveryCBM).toFixed(3)
                          );
                          //end summation//

                          toast.success("SuccessFully Deleted");
                        }
                      }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                  onClose();
                } else {
                  setTimeout(function () {
                    toast.error(`Details data not found!!!`);
                    onClose();
                  }, 1000);
                }
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  return (
    <>
      <ToastLoad />
      {/* <div className="card"> */}
      <div id="accordionEx" role="tablist" aria-multiselectable="true">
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
                            style={{ borderRadius: "4px" }}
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
                            style={{ borderRadius: "4px" }}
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
                          <label className="control-label">Challan Date:</label>
                        </div>
                        <div className="col-lg-6">
                          <input
                            // type="date"
                            type="datetime-local"
                            style={inputStyle}
                            name="date"
                            id="date"
                            // defaultValue={shipDate}
                            value={date}
                            onChange={(e) => {
                              setDate(e.target.value);
                            }}
                            // ref={register({ required: true })}
                            // disabled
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
                              debugger;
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
                              debugger;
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
                                isDisabled="true"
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
                    {/* 
                    <div className="form-group col-md-3">
                      <div className="row">
                        <label
                          className="control-label"
                          style={{ margin: "auto" }}
                        >
                          GPS
                        </label>
                        <div className="col-lg-12">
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
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="custominfo" role="tablist" aria-multiselectable="true">
        <div className="card">
          <div className="card-header" role="tab" id="custominfo">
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
            // className="collapse show"
            className="collapse"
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
                        {allCustomInfoList.map((data) => {
                          return (
                            <div className="col-lg-12 d-flex">
                              <input
                                style={{
                                  height: "20px",
                                  width: "20px",
                                }}
                                type="checkbox"
                                id="customInfoList"
                                checked={data.checked}
                                onChange={(e) => {
                                  getCheckedValue(e, data.label, data.value);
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
                                id="textarea"
                                name="w3review"
                                rows="3"
                                style={{ width: "100%", outline: "none" }}
                                value={customSample}
                                onChange={(e) => {
                                  setSetCustomSample(e.target.value);
                                }}
                              ></textarea>
                            </div>
                          </div>
                        </div>
                        <div className="form-group col-md-2">
                          <div className="row">
                            <div className="col-lg-3 text-right">
                              <Button
                                variant="danger"
                                onClick={deleteCustomSample}
                                style={{
                                  width: "115px",
                                  paddingLeft: "5px",
                                  paddingRight: "5px",
                                  borderRadius: "4px",
                                }}
                              >
                                delete sample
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
                      <label className="col-md-4  control-label">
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
                      <label className="control-label">Style :</label>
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

                        // rules={{ required: "Please Select" }}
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
                title="Add To Challan"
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
                    top: "0",
                    backgroundColor: "gray",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 8,
                    fontSize: "12px",
                    overflow: "hidden",
                    textTransform: "upperCase",
                    paddingTop: "3px",
                    paddingBottom: "3px",
                    position: "sticky",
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
                  actionsColumnIndex: -1,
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
                onSelectionChange={handleMultiDelete}
                columns={challanColumns}
                data={challanData}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  showSelectAllCheckbox: false,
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
            <div className="form-row justify-content-end">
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
                    onChange={(e) => {
                      getRadioValue(e);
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
                    onChange={(e) => {
                      getRadioValue(e);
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
                  <Button
                    variant="danger"
                    onClick={deleteMultiRow}
                    style={{
                      width: "115px",
                      paddingLeft: "5px",
                      paddingRight: "5px",
                      display: multiDeleteData.length == 0 ? "none" : false,
                    }}
                  >
                    delete multi row
                  </Button>
                  <button
                    className="btn btn-primary"
                    onClick={postAllData}
                    disabled={isSubmitDisabled}
                    style={{ borderRadius: "4px" }}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Challan Update
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ChallanEntryEdit;
