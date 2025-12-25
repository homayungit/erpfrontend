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
import { forEach, round, size, upperCase } from "lodash";
import { Button, Modal } from "react-bootstrap";
import $, { error } from "jquery";
import { confirmAlert } from "react-confirm-alert";
import { ContactlessOutlined } from "@material-ui/icons";
import { ExcelRenderer } from "react-excel-renderer";
import { Table, Upload } from "antd";
import XLSX from "xlsx";
import moment from "moment";

function ExcelDateToJSDate(serial) {
  var utc_days = Math.floor(serial - 25569);
  var utc_value = utc_days * 86400;
  var date_info = new Date(utc_value * 1000);

  var fractional_day = serial - Math.floor(serial) + 0.0000001;
  var total_seconds = Math.floor(86400 * fractional_day);
  var seconds = total_seconds % 60;
  total_seconds -= seconds;

  var hours = Math.floor(total_seconds / (60 * 60));
  var minutes = Math.floor(total_seconds / 60) % 60;

  return new Date(
    date_info.getFullYear(),
    date_info.getMonth(),
    date_info.getDate(),
    hours,
    minutes,
    seconds
  );
}

function ManualChallanEntryEdit() {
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
    border: "1px solid #F45AA6",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
    fontSize: "14px",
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
  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();
  const [masterId, setMasterId] = useState();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [loadDateTime, setLoadDateTime] = useState("");
  const [unloadDateTime, setUnloadDateTime] = useState("");
  const [brand, setBrand] = useState();
  const [date, setDate] = useState("");
  // const [ItemDescription, setItemDescription] = useState();
  const [ItemDescOption, setItemDescOption] = useState();
  const [selectedItemDesc, setSelectedItemDesc] = useState({
    label: "",
    value: "",
  });
  const [Po, setPo] = useState();
  const [Style, setStyle] = useState();
  const [Color, setColor] = useState();
  const [CntQty, setCntQty] = useState();
  const [PcsQty, setPcsQty] = useState();
  const [Cbm, setCbm] = useState();
  const [Destination, setDestination] = useState();
  const [Remarks, setRemarks] = useState();
  const [checkedValue, setCheckedValue] = useState([]);
  const [depoOption, setDepoOption] = useState([]);
  const [selectedDepo, setSelectedDepo] = useState({
    label: "",
    value: "",
  });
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
  const [description, setDescription] = useState(
    "100% Complete garments for export."
  );
  const [sampleId, setSampleId] = useState();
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
  const [beChangeCheckBox, setBeChangeCheckBox] = useState(0);
  const [customSamplePcs, setCustomSamplePcs] = useState(null);
  const [customGPS, setCustomGPS] = useState(null);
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
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [gpsDisable, setGpsDisable] = useState(false);

  const [selectedSalesContact, setSelectedSalesContact] = useState("");
  const [TotalQty, setTotalQty] = useState(0);
  const [TotalPcsQty, setTotalPcsQty] = useState(0);
  const [TotalCbm, setTotalCbm] = useState(0);
  const [transportType, setTransportType] = useState("Sea");
  const [ManualChallanNo, setManualChallanNo] = useState(0);

  //file download
  const [xlxsHeaderData, setXlxsHeaderData] = useState([]);
  const [column, setcolumn] = useState(initialData);
  const [ExceletableData, setExceletableData] = useState();

  //file download
  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);
  const [customSample, setSetCustomSample] = useState("");

  useEffect(() => {
    // const reloadCount = localStorage.getItem("ChallanCreate");
    // if (reloadCount < 1) {
    //   localStorage.setItem("ChallanCreate", String(reloadCount + 1));
    //   window.location.reload();.
    // } else {
    //   localStorage.removeItem("ChallanCreate");
    // }

    loadDepo();
    loadCnf();
    loadForwarder();
    loadTransporter();
    loadCustomSampleStyle();
    loadAllCustomInfoList();
    loadCompany();
    loadExlHeader();
    loadBuyer();
    loadItemDesctiption();

    GetMasterByID();
  }, []);

  const GetMasterByID = async () => {
    var vMainCustData = [];

    await instance
      .post(`CustomInformation/GetAllCustomInfoList`)
      .then((res) => {
        vMainCustData = res.data.res;
      });

    instance.post(`ManualChallan/get_challan_by_id/${encodeURIComponent(Id)}`).then((res) => {
      var result = JSON.parse(res.data.res);
      debugger;
      //Bind master data
      setMasterId(result[0].id ? result[0].id : "");
      setManualChallanNo(result[0].ManualChallanNo);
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
      setDate(result[0].date);
      setLoadDateTime(result[0].LoadDateTime);
      setUnloadDateTime(result[0].UnloadDateTime);
      setDescription(result[0].description);
      setSecuritylock(result[0].securityLockNo);
      setChallanInfoCheckBox(result[0].isChallanBlank);
      setBeChangeCheckBox(result[0].isBeChangeBlank);
      setTransportType(result[0].shipBy);
      setSelectedBuyer({
        label: result[0].BuyerName,
        value: result[0].BuyerId,
      });

      //*************bind sample data
      if (result[0].sample.length > 0) {
        setSampleId(result[0].sample[0].Id);
        handleChangeCustomSampleStyle(result[0].sample[0].StyleId);
        setSelectedCustomSampleStyle({
          label: result[0].sample[0].SampleStyle,
          value: result[0].sample[0].StyleId,
        });
        setSelectedCustomSampleColor({
          label: result[0].sample[0].SampleColor,
          value: result[0].sample[0].SampleColor,
        });
        handleChangeCustomSampleColor(
          result[0].sample[0].StyleId,
          result[0].sample[0].SampleColor
        );
        setSelectedCustomSampleSize({
          label: result[0].sample[0].SampleSize,
          value: result[0].sample[0].SampleSize,
        });
        setCustomSamplePcs(result[0].sample[0].SamplePcs);
        setCustomGPS(result[0].sample[0].GPS);

        var detailsArr = [];
        var details = result[0]?.sample[0]?.SampleDetails;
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
      }

      //*************Bind details data
      setData(result[0].details);

      //*************summation
      setTotalQty(result[0].detailsSumData[0].DeliveryCtnQty);
      setTotalPcsQty(result[0].detailsSumData[0].DeliveryPcsQty);
      setTotalCbm(result[0].detailsSumData[0].DeliveryCBM);
    });
  };

  const loadBuyer = () => {
    instance
      .post(`CustomInformation/GetFinWarehouseBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadItemDesctiption = () => {
    instance
      .post(`ManualChallan/get_Item_Description`)
      .then((res) => setItemDescOption(res.data.res));
  };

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
      .post(`CustomInformation/GetDropDownLicense/${
        encodeURIComponent(transporterId)}`)
      .then((res) => {
        setLicenseOption(res.data.res);
      });

    instance
      .post(`CustomInformation/GetDropDownCoverVan/${
        encodeURIComponent(transporterId)}`)
      .then((res) => {
        setCoverVanOption(res.data.res);
      });
  };

  const handleChangeLicense = (licenseNo) => {
    var licenseNo = licenseNo;
    instance
      .post(`CustomInformation/GetDriverNameMobileNo/${
        encodeURIComponent(licenseNo)}`)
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
      .post(`CustomInformation/GetDropDownCustomSampleColor/${
        encodeURIComponent(style)}`)
      .then((res) => {
        setCustomSampleColorOption(res.data.res);
      });
  };

  const handleChangeCustomSampleColor = (color) => {
    var style = selectedCustomSampleStyle.value;
    var color = color;
    return instance
      .post(`CustomInformation/GetDropDownCustomSampleSize/${
        encodeURIComponent(style)}/${
          encodeURIComponent(color)}`)
      .then((res) => {
        setCustomSampleSizeOption(res.data.res);
      });
  };

  const handelChangeChallanCheckBox = (e) => {
    if (e.target.checked == true) {
      setChallanInfoCheckBox(1);
    } else {
      setChallanInfoCheckBox(0);
    }
  };
  const handelBeChangeCheckBox = (e) => {
    if (e.target.checked == true) {
      setBeChangeCheckBox(1);
    } else {
      setBeChangeCheckBox(0);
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

    // var array = [];
    //   if (e.target.checked == true) {
    //     setCheckedValue([...checkedValue, value]);
    //   } else if (e.target.checked == false) {

    //     checkedValue.filter((item) => {
    //       if (item != value) {
    //         array.push(item);
    //       }
    //     });

    //     setCheckedValue(array);
    //   }
  };

  // const getCheckedValue = (e, value) => {
  //   var vArray = [];
  //   vArray = [...allCustomInfoList];

  //   for (var y = 0; y < vArray.length; y++) {
  //     if (e.target.checked == true) {
  //       if (value == vArray[y].label) {
  //         vArray[y].checked = true;
  //       }
  //     } else {
  //       if (value == vArray[y].label) {
  //         vArray[y].checked = false;
  //       }
  //     }
  //   }

  //   setAllCustomInfoList([]);
  //   setCheckedValue([]);
  //   setAllCustomInfoList(vArray);

  //   var vCheckValueArray = [];

  //   for (var y = 0; y < vArray.length; y++) {
  //     if (vArray[y].checked == true) {
  //       vCheckValueArray.push(vArray[y].label);
  //     }
  //   }

  //   var abc = "";
  //   if (e.target.checked == true) {
  //     var abc = customSample.concat(customSample != "" ? "," : "", label);
  //     setSetCustomSample(abc);
  //   }

  //   setCheckedValue(vCheckValueArray);
  // };

  const resetForm = (e) => {
    setSelectedItemDesc({
      label: "",
      value: "",
    });
    setPo();
    setStyle();
    setColor();
    setCntQty();
    setPcsQty();
    setCbm();
    setDestination();
    setRemarks();
  };

  /*
  const resetCustomSample = () => {
    setSelectedCustomSampleStyle({ label: "", value: "" });
    setCustomSampleColorOption([]);
    setSelectedCustomSampleColor({ value: "", label: "" });
    setCustomSampleSizeOption([]);
    setSelectedCustomSampleSize({ value: "", label: "" });
    setCustomSamplePcs("");
    setCustomGPS("");
  };

  const GetLastChallanNo = () => {
    instance.post(`ManualChallan/get_last_challan_no`).then((res) => {
      debugger;
      var Result = res.data.res;
      setManualChallanNo(parseInt(Result[0].manualChallanNo));
    });
  };*/

  const AddToList = () => {
    if (parseInt(PcsQty) > 0) {
      var tableRowData = {};
      var newData = [];

      tableRowData.Id = 0;
      tableRowData.ItemDescription = selectedItemDesc.label;
      tableRowData.Po = Po;
      tableRowData.Style = Style;
      tableRowData.Color = Color;
      tableRowData.CntQty = CntQty ? CntQty : 0;
      tableRowData.PcsQty = PcsQty;
      tableRowData.Cbm = parseFloat(Cbm ? Cbm : 0).toFixed(3);
      tableRowData.Destination = Destination;
      tableRowData.Remarks = Remarks;

      newData.push(tableRowData);

      setData([...data, ...newData]);

      setTotalQty(parseInt(TotalQty) + parseInt(CntQty ? CntQty : 0));
      setTotalPcsQty(parseInt(TotalPcsQty) + parseInt(PcsQty));
      setTotalCbm(
        parseFloat(parseFloat(TotalCbm) + parseFloat(Cbm ? Cbm : 0)).toFixed(3)
      );

      setSelectedItemDesc({
        label: "",
        value: "",
      });
      setPo();
      setStyle();
      setColor();
      setCntQty();
      setPcsQty();
      setCbm();
      setDestination();
      setRemarks();
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const handleRowUpdate = (newData, oldData, resolve) => {
    debugger;
    let vOldCntQty = oldData.CntQty;
    let vOldPcsQty = oldData.PcsQty;
    let vOldCbm = oldData.Cbm;

    data.map((e) => {
      if (e.tableData.id == oldData.tableData.id) {
        e.ItemDescription = newData.ItemDescription;
        e.Po = newData.Po;
        e.Style = newData.Style;
        e.Color = newData.Color;
        e.CntQty = newData.CntQty;
        e.PcsQty = newData.PcsQty;
        e.Cbm = newData.Cbm;
        e.Destination = newData.Destination;
        e.Remarks = newData.Remarks;

        //summation
        setTotalQty(
          parseInt(TotalQty) +
            parseInt(newData.CntQty ? newData.CntQty : 0) -
            parseInt(vOldCntQty ? vOldCntQty : 0)
        );
        setTotalPcsQty(
          parseInt(TotalPcsQty) +
            parseInt(newData.PcsQty) -
            parseInt(vOldPcsQty)
        );
        setTotalCbm(
          parseFloat(
            parseFloat(TotalCbm) +
              parseFloat(newData.Cbm ? newData.Cbm : 0) -
              parseFloat(vOldCbm ? vOldCbm : 0)
          ).toFixed(3)
        );
      }
    });

    setData((data) => [...data]);
    resolve();
  };

  const handleRowDelete = (deletedData, resolve) => {
    debugger;
    const deleteData = [...data];
    var index = deletedData.tableData.id;

    if (parseInt(deletedData.Id) > 0) {
      //data delete in data table & database
      instance
        .post(
          "ManualChallan/DeleteChallanDetails",
          JSON.stringify({
            id: parseInt(deletedData.Id),
            challanmasterid: 0,
            itemdescription: "",
            po: "",
            stylename: "",
            colorname: "",
            deliverycartonqty: 0,
            deliverypcsqty: 0,
            deliverycbm: 0.0,
            destination: "",
            active: 1,
            ssogno: 0,
            comments: "",
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          })
        )
        .then((res) => {
          var vDetaisId = res.data.res;
          if (parseInt(vDetaisId) > 0) {
            deleteData.splice(index, 1);
            setData([...deleteData]);

            setTotalQty(parseInt(TotalQty) - parseInt(deletedData.CntQty));
            setTotalPcsQty(
              parseInt(TotalPcsQty) - parseInt(deletedData.PcsQty)
            );
            setTotalCbm(
              parseFloat(
                parseFloat(TotalCbm) -
                  parseFloat(deletedData.Cbm ? deletedData.Cbm : 0)
              ).toFixed(3)
            );
          }
        });
    } else {
      //data delete only data table
      deleteData.splice(index, 1);
      setData([...deleteData]);

      setTotalQty(parseInt(TotalQty) - parseInt(deletedData.CntQty));
      setTotalPcsQty(parseInt(TotalPcsQty) - parseInt(deletedData.PcsQty));
      setTotalCbm(
        parseFloat(
          parseFloat(TotalCbm) -
            parseFloat(deletedData.Cbm ? deletedData.Cbm : 0)
        ).toFixed(3)
      );
    }

    toast.success("Deleted");
    resolve();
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
      title: "ITEM DESCRIPTION",
      field: "ItemDescription",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle1}
            defaultValue={props.rowData.ItemDescription}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "PO",
      field: "Po",
      editComponent: (props) => {
        return (
          <input
            readOnly={props.rowData.ItemDescription ? true : false}
            type="text"
            style={inputStyle1}
            defaultValue={props.rowData.Po}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "STYLE",
      field: "Style",
      editComponent: (props) => {
        return (
          <input
            readOnly={props.rowData.ItemDescription ? true : false}
            type="text"
            style={inputStyle1}
            defaultValue={props.rowData.Style}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "COLOR",
      field: "Color",
      editComponent: (props) => {
        return (
          <input
            type="text"
            readOnly={props.rowData.ItemDescription ? true : false}
            style={inputStyle1}
            defaultValue={props.rowData.Color}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "CTN QTY",
      field: "CntQty",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            defaultValue={props.rowData.CntQty}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "PCS QTY",
      field: "PcsQty",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            defaultValue={props.rowData.PcsQty}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "CBM",
      field: "Cbm",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            defaultValue={props.rowData.Cbm}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "DESTINATION",
      field: "Destination",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle1}
            defaultValue={props.rowData.Destination}
            onChange={(e) => props.onChange(e.target.value)}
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
            style={inputStyle1}
            defaultValue={props.rowData.Remarks}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
  ];

  const handleTransportTypeChange = (e) => {
    setTransportType(e.target.value);
  };

  const backToList = () => {
    window.close();
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  //File Download
  const downloadxls = (e) => {
    e.preventDefault();
    const ws = XLSX.utils.json_to_sheet(xlxsHeaderData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "SheetJS");
    /* generate XLSX file and send to client */
    XLSX.writeFile(wb, "sample.xlsx");
  };

  var initialData = [
    {
      title: "ITEM DESCRIPTION",
      dataIndex: "ItemDescription",
      type: "Text",
      SerialNo: 1,
    },
    {
      title: "PO",
      dataIndex: "Po",
      type: "Text",
      SerialNo: 2,
    },
    {
      title: "STYLE",
      dataIndex: "Style",
      type: "Text",
      SerialNo: 3,
    },
    {
      title: "COLOR",
      dataIndex: "Color",
      type: "Text",
      SerialNo: 4,
    },
    {
      title: "CTN QTY*",
      dataIndex: "CntQty",
      type: "Number",
      SerialNo: 5,
    },
    {
      title: "PCS QTY*",
      dataIndex: "PcsQty",
      type: "Number",
      SerialNo: 6,
    },
    {
      title: "CBM",
      dataIndex: "Cbm",
      type: "Number",
      SerialNo: 7,
    },
    {
      title: "DESTINATION",
      dataIndex: "Destination",
      type: "Text",
      SerialNo: 8,
    },
    {
      title: "REMARKS",
      dataIndex: "Remarks",
      type: "Text",
      SerialNo: 9,
    },
  ];

  const loadExlHeader = async (value) => {
    setExceletableData([]);
    var tableData = initialData;
    if (tableData === null) {
      setExceletableData(tableData);
      return;
    } else {
      var xlxsData = [];
      tableData.forEach((element) => {
        var x = element.title;
        var a = {};
        a[x] = "";
        xlxsData.push(a);
      });
      setXlxsHeaderData(xlxsData);
      setExceletableData(tableData);
      setcolumn(tableData);
    }
  };

  //File Upload
  const fileHandler = (fileList) => {
    let fileObj = fileList;
    $(".ant-upload-list-item-card-actions-btn").trigger("click");
    if (!fileObj) {
      this.setState({
        errorMessage: "No file uploaded!",
      });
      return false;
    }

    if (
      !(
        fileObj.type === "application/vnd.ms-excel" ||
        fileObj.type ===
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      )
    ) {
      this.setState({
        errorMessage: "Unknown file format. Only Excel files are uploaded!",
      });
      return false;
    }

    //just pass the fileObj as parameter
    ExcelRenderer(fileObj, (err, resp) => {
      if (err) {
        console.log(err);
      } else {
        let newRows = [];
        let textVar = "[";

        var headerInfo = resp.rows[0];

        resp.rows.slice(1).map((row, index) => {
          if (row && row.length > 0) {
            var rowValue = [];
            headerInfo.map((e, eidnx) => {
              let rowCell = row[eidnx];

              rowCell = rowCell == undefined ? "" : rowCell;
              rowValue.push({ Name: e, Value: rowCell });
            });

            var check = [];
            rowValue.forEach((element) => {
              if (element.Value !== "") {
                check.push(element);
              }
            });
            if (check.length > 0) {
              textVar += (index > 0 ? "," : "") + '{"key":' + index;

              column.map((e, eidnx) => {
                if (e.type == "Date") {
                  let stringToDate =
                    '"' +
                    (rowValue.filter((f) => f.Name == e.title)[0].Value == ""
                      ? ""
                      : moment(
                          ExcelDateToJSDate(
                            rowValue.filter((f) => f.Name == e.title)[0].Value
                          )
                        ).format("DD-MM-yyyy")) +
                    '"';

                  textVar += ',"' + e.dataIndex + '":' + stringToDate;
                } else if (e.type == "Text") {
                  textVar +=
                    ',"' +
                    e.dataIndex +
                    '":' +
                    '"' +
                    rowValue.filter((f) => f.Name == e.title)[0].Value +
                    '"';
                } else {
                  textVar +=
                    ',"' +
                    e.dataIndex +
                    '":' +
                    '"' +
                    rowValue.filter((f) => f.Name == e.title)[0].Value +
                    '"';
                }
              });

              textVar += "}";
            }
          }
        });
        textVar += "]";

        newRows = JSON.parse(textVar);

        if (newRows.length === 0) {
          toast.error("No data found");
          return false;
        } else {
          var FinalData = [];
          var vTotalQty = 0;
          var vTotalPcsQty = 0;
          var vTotalCbm = 0;

          newRows.map((e) => {
            if (parseInt(e.PcsQty) > 0) {
              e.Id = 0;
              vTotalQty =
                parseInt(vTotalQty) + parseInt(e.CntQty ? e.CntQty : 0);
              vTotalPcsQty =
                parseInt(vTotalPcsQty) + parseInt(e.PcsQty ? e.PcsQty : 0);
              vTotalCbm = parseFloat(vTotalCbm) + parseFloat(e.Cbm ? e.Cbm : 0);
              FinalData.push(e);
            }
          });

          setData([...data, ...FinalData]);

          setTotalQty(parseInt(TotalQty) + parseInt(vTotalQty));
          setTotalPcsQty(parseInt(TotalPcsQty) + parseInt(vTotalPcsQty));
          setTotalCbm(
            (
              parseFloat(TotalCbm ? TotalCbm : 0) + parseFloat(vTotalCbm)
            ).toFixed(3)
          );

          seterrorMessage([]);

          toast.warning("Data loaded");
        }
      }
    });
    return false;
  };

  const postAllData = () => {
    debugger;
    var masterData = {};

    if (
      ManualChallanNo &&
      date &&
      selectedCompany.value &&
      selectedBuyer.value
    ) {
      if (data.length > 0) {
        masterData.id = masterId;
        masterData.depoId = selectedDepo.value ? selectedDepo.value : 0;
        masterData.depoAddres = selectedDepo.depoAddress
          ? selectedDepo.depoAddress
          : "";
        masterData.cnfNameId = selectedCnf.value ? selectedCnf.value : 0;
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
        masterData.challanNo = ManualChallanNo;
        masterData.deliveryBy = transportType;
        masterData.challanInfoCheckBox = challanInfoCheckBox
          ? challanInfoCheckBox
          : 0;
        masterData.companyId = selectedCompany.value;
        masterData.salesContact = selectedSalesContact;
        masterData.brand = brand;
        masterData.buyerid = selectedBuyer.value;
        masterData.beChangeCheckBox = beChangeCheckBox ? beChangeCheckBox : 0;

        const master = { ...masterData, ...globalValue };

        instance
          .post("ManualChallan/CreateUpdateMaster", JSON.stringify(master))
          .then((res) => {
            var vMasterId = res.data.res;

            if (parseInt(vMasterId) > 0) {
              data.forEach((data) => {
                instance
                  .post(
                    "ManualChallan/CreateUpdateChallanDetails",
                    JSON.stringify({
                      id: data.Id ? data.Id : 0,
                      challanmasterid: parseInt(vMasterId),
                      itemdescription: data.ItemDescription
                        ? data.ItemDescription
                        : "",
                      po: data.Po ? data.Po : "",
                      stylename: data.Style ? data.Style : "",
                      colorname: data.Color ? data.Color : "",
                      deliverycartonqty: data.CntQty
                        ? parseInt(data.CntQty)
                        : 0,
                      deliverypcsqty: data.PcsQty ? parseInt(data.PcsQty) : 0,
                      deliverycbm: data.Cbm
                        ? parseFloat(data.Cbm).toFixed(3)
                        : 0.0,
                      destination: data.Destination ? data.Destination : "",
                      active: 1,
                      ssogno: 0,
                      comments: data.Remarks,
                      userid: globalValue.userid,
                      adloginid: globalValue.adloginid,
                    })
                  )
                  .then((res) => {
                    // toast.success(`Successfully Saved Details!!!`);
                  });
              });
              debugger;

              instance
                .post(
                  "ManualChallan/CreateUpdateChallanSample",
                  JSON.stringify({
                    id: sampleId ? sampleId : 0,
                    challanMasterId: vMasterId,
                    sampleStyle: selectedCustomSampleStyle.label
                      ? selectedCustomSampleStyle.label
                      : "",
                    sampleColor: selectedCustomSampleColor.label
                      ? selectedCustomSampleColor.label
                      : "",
                    sampleSize: selectedCustomSampleSize.label
                      ? selectedCustomSampleSize.label
                      : "",
                    samplePcs: customSamplePcs ? customSamplePcs : 0,
                    gps: customGPS ? customGPS : "",
                    sampleDetails: document.getElementById("textarea").value
                      ? document.getElementById("textarea").value
                      : "",
                    comments: "",
                    userid: globalValue.userid,
                    adloginid: globalValue.adloginid,
                  })
                )
                .then((res) => {
                  // toast.success(`Successfully Saved Sample!!!`);
                });

              toast.success(`Update Successfully`);

              setTimeout(function () {
                // resetForm();
                pageReload();
              }, 1000);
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

  const deleteCustomSample = () => {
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
                    "ManualChallan/DeleteChallanSample",
                    JSON.stringify({
                      id: sampleId,
                      challanMasterId: 0,
                      sampleStyle: "",
                      sampleColor: "",
                      sampleSize: "",
                      samplePcs: 0,
                      gps: "",
                      sampleDetails: "",
                      comments: "",
                      userid: globalValue.userid,
                      adloginid: globalValue.adloginid,
                    })
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) > 0) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        pageReload();
                      }, 800);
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

  return (
    <div className="container-fluid m-0 col-md-12">
      <ToastLoad />
      <div className="card">
        <div className="card-body">
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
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
                    <label className="control-label">Cover Van No:</label>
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
                      style={{ borderRadius: "5px" }}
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
                        // onChange={(e) => {
                        //   setDriverName(e.target.value);
                        // }}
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
                            // setSeasonOption([]);
                            // setSelectedSeason({ label: "", value: "" });

                            // handleChangeBuyer(e.value);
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
                    <label className="control-label">CNF Contact No:</label>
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
                    style={{
                      paddingLeft: "0px",
                      marginLeft: "-15PX",
                    }}
                    className="col-lg-2"
                  >
                    <button
                      style={{ borderRadius: "5px" }}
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
                    <label className="control-label">Security Lock:</label>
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
                        debugger;
                        setDate(e.target.value);
                      }}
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
                        // defaultValue={shipDate}
                        value={selectedDriver.mobile}
                        // onChange={(e) => {
                        //   setMobileNo(e.target.value);
                        // }}
                        // ref={register({ required: true })}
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
                          options={transporterOption ? transporterOption : []}
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              // setColorOption([]),
                              // setSelectedColor({ label: "", value: "" }),

                              //handleChangePo(val.label),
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
                          // onInputChange={(e, value) => {
                          //   if (value !== "") {
                          //     loadPo(e);
                          //   }
                          // }}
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
            </div>
            <div className="form-row">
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
                    <label className="control-label">Load Date-Time:</label>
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
                    <label className="control-label">Unload Date-Time:</label>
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
            <div className="form-row">
              <div className="form-group col-md-3 mt-3">
                <div className="row form-group">
                  <label className="col-md-3  control-label p-0">
                    Be Change?
                  </label>
                  <div className="col-lg-4">
                    <input
                      style={{ height: "20px", width: "20px" }}
                      type="checkbox"
                      id="beChange"
                      checked={beChangeCheckBox === 1 ? "checked" : ""}
                      onChange={handelBeChangeCheckBox}
                    />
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
            className={sampleId ? "" : "collapse"}
            // className="collapse show"
            // className="collapse"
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
                    <div className="form-group col-md-6">
                      <div className="row form-group">
                        {allCustomInfoList.map((data) => {
                          console.log(
                            "CustomInfoList",
                            data,
                            "checked",
                            checkedValue[0]
                          );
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
                                  debugger;
                                  // var value = data.label;
                                  // getCheckedValue(e, value);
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
                    <div className="form-group col-md-6">
                      <div className="form-row">
                        <div className="form-group col-md-3">
                          <div className="row">
                            <div className="col-lg-12">
                              <label for="exampleInputEmail1">
                                Custom Sample Style
                              </label>
                            </div>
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
                            <div className="col-lg-12">
                              <label
                                for="exampleInputEmail1"
                                style={{ margin: "auto" }}
                              >
                                Custom Sample Color
                              </label>
                            </div>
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
                              Custom Sample Size:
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
                              Custom Sample Pcs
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
                                disabled={
                                  selectedTransporter.label == "SNOWTEX"
                                    ? true
                                    : false
                                }
                              />
                            </div>
                          </div>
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
                                rows="4"
                                style={{ width: "100%" }}
                                value={customSample}
                                onChange={(e) => {
                                  setSetCustomSample(e.target.value);
                                }}
                                // defaultValue={
                                //   checkedValue
                                //     ? checkedValue.map((data) => {
                                //         return `${data}`;
                                //       })
                                //     : ""
                                // }
                              ></textarea>
                            </div>
                          </div>
                        </div>
                        <div className="form-group col-md-2">
                          <div className="row">
                            <div className="col-lg-3 ">
                              <Button
                                variant="danger"
                                onClick={deleteCustomSample}
                                style={{
                                  width: "122px",
                                  padding: "0px",
                                  margin: "0px",
                                  height: "36px",
                                  borderRadius: "5px",
                                }}
                              >
                                <i className="fa fa-trash "></i>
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
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right pl-1">
                    <label className="control-label">Item Description: </label>
                  </div>
                  <div className="col-md-8">
                    <Autocomplete
                      // readOnly={isReadOnly}
                      id={"combo-box-demo"}
                      freeSolo
                      autoComplete
                      includeInputInList
                      value={{
                        value: selectedItemDesc.value
                          ? selectedItemDesc.value
                          : "",
                        label: selectedItemDesc.label
                          ? selectedItemDesc.label
                          : "",
                      }}
                      options={ItemDescOption ? ItemDescOption : []}
                      getOptionLabel={(option) =>
                        option
                          ? option.label === undefined
                            ? ""
                            : option.label
                          : ""
                      }
                      onChange={(e, value) => {
                        debugger;
                        if (e) {
                          e.preventDefault();
                          var dddd =
                            e.target.value === 0
                              ? e.target.innerText
                              : e.target.value;

                          setSelectedItemDesc({
                            label: dddd,
                            value: dddd,
                          });
                          setPo();
                          setStyle();
                          setColor();
                        }
                      }}
                      onInputChange={(e, value) => {
                        if (value !== "") {
                          setSelectedItemDesc({
                            label: value,
                            value: value,
                          });
                          setPo();
                          setStyle();
                          setColor();
                        }
                      }}
                      style={{
                        // width: auto,
                        background: "white",
                        color: "black",
                        // fontWeight: 300,
                      }}
                      renderInput={(params) => (
                        <TextField {...params} variant="standard" />
                      )}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Po:</label>
                    <div className="col-md-8 ">
                      <input
                        readOnly={selectedItemDesc.label ? true : false}
                        // hidden={selectedItemDesc.label ? true : false}
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="mobileno"
                        id="mobileno"
                        value={Po || ""}
                        onChange={(e) => {
                          setPo(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Style:</label>
                    <div className="col-md-8 ">
                      <input
                        readOnly={selectedItemDesc.label ? true : false}
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="mobileno"
                        id="mobileno"
                        value={Style || ""}
                        onChange={(e) => {
                          setStyle(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Color:</label>
                    <div className="col-md-8 ">
                      <input
                        readOnly={selectedItemDesc.label ? true : false}
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="mobileno"
                        id="mobileno"
                        value={Color || ""}
                        onChange={(e) => {
                          setColor(e.target.value);
                        }}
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
                    <label className="col-md-4 control-label">Ctn Qty:</label>
                    <div className="col-md-8 ">
                      <input
                        autocomplete="off"
                        type="number"
                        style={inputStyle}
                        name="mobileno"
                        id="mobileno"
                        value={CntQty || ""}
                        onChange={(e) => {
                          setCntQty(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Pcs Qty:
                    </label>
                    <div className="col-md-8 ">
                      <input
                        autocomplete="off"
                        type="number"
                        style={inputStyle}
                        name="mobileno"
                        id="mobileno"
                        value={PcsQty || ""}
                        onChange={(e) => {
                          setPcsQty(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">CBM:</label>
                    <div className="col-md-8 ">
                      <input
                        autocomplete="off"
                        type="number"
                        style={inputStyle}
                        name="mobileno"
                        id="mobileno"
                        value={Cbm || ""}
                        onChange={(e) => {
                          setCbm(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Destination:
                    </label>
                    <div className="col-md-8 ">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="mobileno"
                        id="mobileno"
                        value={Destination || ""}
                        onChange={(e) => {
                          setDestination(e.target.value);
                        }}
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
                    <label className="col-md-4  control-label">Remarks:</label>
                    <div className="col-md-8 ">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="mobileno"
                        id="mobileno"
                        value={Remarks || ""}
                        onChange={(e) => {
                          setRemarks(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6">
                <div className="pull-left">
                  <ul className="list-inline m-0">
                    <>
                      <li
                        className="list-inline-item"
                        style={{ height: "40px" }}
                      >
                        <button
                          style={{ height: "38px", borderRadius: "5px" }}
                          id="btnAddNew"
                          className="btn bg-info text-white"
                          type="button"
                          onClick={AddToList}
                        >
                          <i className="fa fa-plus-circle"></i>Add List
                        </button>
                      </li>
                      <li className="list-inline-item">
                        <Button
                          onClick={(e) => {
                            downloadxls(e);
                          }}
                          className="btn btn-success"
                          style={{ height: "38px", borderRadius: "5px" }}
                        >
                          sample file
                          <i
                            className="fa fa-download"
                            aria-hidden="true"
                          ></i>{" "}
                        </Button>
                      </li>
                      <li
                        className="list-inline-item"
                        style={{ height: "40px" }}
                      >
                        <Upload
                          style={{ height: "80px" }}
                          name="file"
                          beforeUpload={fileHandler}
                          onRemove={() => {
                            setrows([]);
                          }}
                          showUploadList={false}
                          multiple={false}
                        >
                          <Button
                            style={{ height: "38px", borderRadius: "5px" }}
                            type="upload"
                          >
                            Upload File
                            <i
                              className="fa fa-upload pl-2"
                              aria-hidden="true"
                            ></i>{" "}
                          </Button>
                        </Upload>
                      </li>
                    </>
                  </ul>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      style={{ height: "38px", borderRadius: "5px" }}
                      className="btn btn-warning"
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                    <button
                      style={{
                        height: "38px",
                        borderRadius: "5px",
                        fontSize: "11px",
                      }}
                      className="btn btn-danger"
                      onClick={backToList}
                    >
                      <i className="fa fa-close "> </i> exit
                    </button>
                  </div>
                </div>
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
                columns={columns}
                title="CHALLAN DETAILS"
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
                  // onRowAdd: (newData) =>
                  //   new Promise((resolve, reject) => {
                  //     setTimeout(() => {
                  //       //handleRowAdd(newData, resolve);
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
                      setTimeout(() => {
                        handleRowDelete(deleteData, resolve);
                        resolve();
                      }, 700);
                    }),
                }}
              />
            </Grid>
          </Grid>
          <div
            className="form-row bg-info pt-3 mb-0"
            style={{ borderRadius: "5px", marginTop: "7px" }}
          >
            <div className="form-group col-md-2">
              <div className="row" style={{ color: "black" }}>
                <div className="col-lg-4 text-right">
                  <label className="control-label">Ship Mode:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    type="radio"
                    value="Sea"
                    checked={transportType === "Sea"}
                    onChange={handleTransportTypeChange}
                  />{" "}
                  Sea
                  <input
                    style={{ marginLeft: "20px" }}
                    type="radio"
                    value="Air"
                    checked={transportType === "Air"}
                    onChange={handleTransportTypeChange}
                  />{" "}
                  Air
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-8 text-right">
                  <label
                    className="control-label"
                    style={{ color: "black", fontSize: "15px" }}
                  >
                    Challan No
                  </label>
                  <label
                    className="control-label"
                    style={{ color: "yellow", fontSize: "15px" }}
                  >
                    *Already Deliverd:{parseInt(ManualChallanNo) - 1}:
                  </label>
                </div>
                <div className="col-lg-4">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={ManualChallanNo}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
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
            <div className="form-group col-md-1">
              <div className="form-row justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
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
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
export default ManualChallanEntryEdit;
