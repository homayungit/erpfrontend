import React, { useState, useEffect, useContext, useRef } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import Alert from "@material-ui/lab/Alert";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import AsyncSelect from "react-select/async";
import Select from "react-select";
import { Modal, Container, Row, Col } from "react-bootstrap";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { useHistory } from "react-router";
// import Autocomplete from "src/reusable/Autocomplete";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import tableIcons from "src/views/table_mui/TableMui";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import { Table, Button, Upload } from "antd";
import XLSX from "xlsx";
import $ from "jquery";
import { ExcelRenderer } from "react-excel-renderer";
import moment from "moment-timezone";
import { constant } from "lodash";
import ImageBaseURL from "src/axios/ImageUrl";

require("./styles.css");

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

function CreateprocessBulletin() {
  //////////////////////////////////Master//////////////////////////////////////////////////
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const defaultImageSrc = "/img/Blank.jpg";
  const initValue = {
    id: 0,
    styleId: 0,
    styleName: "",
    frontImageName: "",
    frontImageSrc: defaultImageSrc,
    frontImageFile: null,
    backImageName: "",
    backImageSrc: defaultImageSrc,
    backImageFile: null,
  };
  const [values, setValues] = useState(initValue);
  // ----------
  //const [frontImageFile, setfrontImageFile] = useState("");

  // -----------------------------------

  const showFrontPreview = (e) => {
    debugger;
    if (e.target.files && e.target.files[0]) {
      let frontImageFile = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (x) => {
        setValues({
          ...values,
          frontImageFile,
          frontImageSrc: x.target.result,
        });
      };
      reader.readAsDataURL(frontImageFile);
    }
  };

  const showBackPreview = (e) => {
    if (e.target.files && e.target.files[0]) {
      let backImageFile = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (x) => {
        setValues({
          ...values,
          backImageFile,
          backImageSrc: x.target.result,
        });
      };
      reader.readAsDataURL(backImageFile);
    }
  };

  const globalValue = useContext(GlobalValue);
  const [masterId, setmasterId] = useState(0); //table data
  const [buttonText, setButtonText] = useState("Save");
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();

  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState();

  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });
  const [machineData, setmachineData] = useState([]);
  const [updateSMV, setUpdateSMV] = useState(0);
  const [totalProcessSMV, setTotalProcessSMV] = useState(0);
  const [ProcessSMV, setProcessSMV] = useState(0);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation2, setSelectedOperation2] = useState({
    label: "",
    value: "",
  });
  const [operationValue2, setOperationValue2] = useState(null);

  const [selectedItem2, setSelectedItem2] = useState({ label: "", value: "" });
  const [criticalProcessData, setcriticalProcessData] = useState([
    { label: "Yes", value: 1 },
    { label: "No", value: 2 },
  ]);
  const [selectedStyle2, setSelectedStyle2] = useState({
    label: "",
    value: "",
  });
  const [selectedAmendment, setSelectedAmendment] = useState({
    label: "",
    value: "",
  });

  const [copyMasterId, setCopyMasterId] = useState(0);

  // File Upload
  const [xlxsHeaderData, setXlxsHeaderData] = useState([]);
  const [columnExcel, setcolumnExcel] = useState([]);
  const [cols, setcols] = useState([]);
  const [showUploadOptions, setshowUploadOptions] = useState(0);
  //Size
  // const [sizeBystyle, setSizeBystyle] = useState([]);
  const [sizeBystyle, setSizeBystyle] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });

  // Bulletin  Size List by StyleID
  const [sizeBystyle2, setSizeBystyle2] = useState([]);
  const [selectedSize2, setSelectedSize2] = useState({ label: "", value: "" });
  // Modle
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  //Modle Validation
  const [allocatedManVal, setAllocatedManVal] = useState(false);
  const [allocatedHourVal, setAllocatedHourVal] = useState(false);
  const [updateTarget1, setupdateTarget1] = useState(0);
  const [updateTarget2, setupdateTarget2] = useState(0);
  const [updateTarget3, setupdateTarget3] = useState(0);
  const [updateTarget4, setupdateTarget4] = useState(0);
  const [updateTarget5, setupdateTarget5] = useState(0);
  // const [rows, setrows] = useState([]);
  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);
  const [ExceletableData, setExceletableData] = useState([]);

  const [operData, setoperData] = useState([]);

  const [versionOption, setVersionOption] = useState(null);
  const [selectedVersion, setSelectedVersion] = useState({
    label: "",
    value: "",
  });

  const handleShow = () => {
    setShow(true);
  };
  ///-----Dropdown Loadd
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeasonOptions = (buyerId) => {
    return instance
      .post(`Common/get_season_by_buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  useEffect(() => {
    const loadMachine = () => {
      return instance.post("Common/GetDropDownMachine").then((res) => {
        var ParseData = res.data.res;
        setmachineData(ParseData);
      });
    };

    loadMachine();

    // ----------------

    // -------------------
    var xlxsData = [];

    xlxsData.push([
      {
        title: "Part Number",
        dataIndex: "partcode",
        type: "Text",
        SerialNo: 1,
      },
      {
        title: "Part Name",
        // "title":  <div style={{ background: "#01bcd4"  }}>"Part Name"</div>, width: 100,
        dataIndex: "partname",
        type: "Text",
        SerialNo: 2,
      },
      {
        title: "ProcessIndex",
        //"title":  <div style={{ background: "#01bcd4"  }}>"ProcessIndex"</div>, width: 100,
        dataIndex: "process_index",
        type: "decimal",
        SerialNo: 3,
      },
      {
        title: "Stitch Class",
        dataIndex: "stitch_class",
        type: "Text",
        SerialNo: 3,
      },
      {
        title: "Seam Class",
        dataIndex: "class_name",
        type: "Text",
        SerialNo: 3,
      },
      {
        title: "ISO Number",
        dataIndex: "iso_number",
        type: "Text",
        SerialNo: 3,
      },
      {
        title: "Operation",
        dataIndex: "operation",
        type: "Text",
        SerialNo: 5,
      },
      {
        title: "Machine",
        dataIndex: "machineName",
        type: "Text",
        SerialNo: 6,
      },

      {
        title: "F-SMV",
        //"title":  <div style={{ background: "#01bcd4"  }}>"F-SMV"</div>, width: 100,
        dataIndex: "smv",
        type: "decimal",
        SerialNo: 4,
      },

      {
        title: "Critical Process",
        dataIndex: "criticalProcess",
        type: "Text",
        SerialNo: 4,
      },

      {
        title: "Pressure Feet",
        // "title":  <div style={{ background: "#01bcd4"  }}>"FootPresser"</div>, width: 100,
        dataIndex: "footPresser",
        type: "Text",
        SerialNo: 7,
      },
      {
        title: "Technical Attachment",
        //"title":  <div style={{ background: "#01bcd4"  }}>"FolderGauge"</div>, width: 100,
        dataIndex: "technicalAttachment",
        type: "Text",
        SerialNo: 8,
      },

      {
        title: "Measurement",
        dataIndex: "measurement",
        type: "Text",
        SerialNo: 9,
      },

      {
        title: "NeedleNumber",
        dataIndex: "needleNumber",
        type: "Text",
        SerialNo: 9,
      },

      {
        title: "Remarks",
        dataIndex: "remarks",
        type: "Text",
        SerialNo: 9,
      },
    ]);
    //  var tableData = xlxsData;
    setcolumnExcel(xlxsData[0]);
    setExceletableData(xlxsData[0]);

    var xlxsDataHead = [];
    xlxsData[0].forEach((element) => {
      var x = element.title;
      var a = {};
      a[x] = "";
      xlxsDataHead.push(a);
    });

    // console.log( "Hit confirm"+ JSON.stringify(xlxsData));
    setXlxsHeaderData(xlxsDataHead);
  }, []);

  const loadVersion = (Size) => {
    debugger;
    var BuyerId = selectedBuyer.value;
    var StyleId = selectedStyle.value;
    var ItemId = selectedItem.value;
    var OperationId = selectedOperation.value;

    instance
      .post(
        `Common/get_style_bulletin_version/${encodeURIComponent(BuyerId)}/${encodeURIComponent(StyleId)}/${encodeURIComponent(ItemId)}/${encodeURIComponent(OperationId)}/${encodeURIComponent(Size)}`
      )
      .then((res) => {
        setVersionOption(res.data.res);
      });
  };

  const loadOperation = (value) => {
    debugger;
    return instance.post(`Common/GetDropDownOperation/${encodeURIComponent(value)}`).then((res) => {
      var ParseData = res.data.res;
      setoperData(ParseData);
    });
  };

  const handleChangeBuyer = (value) => {
    // console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setItemValue(null);
    setUpdateSMV(0);
    setSelectedItem({ label: "", value: "" });
    setSelectedSize([{ label: "", value: "" }]);
    setSelectedSize2([{ label: "", value: "" }]);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setSelectedOperation2({ label: "", value: "" });
    setOperationValue2(null);

    seteditdata({ ...editdata, ["smv"]: 0 });

    setSizeBystyle([]);
    setSizeBystyle2([]);

    // var id = value;
    var id = selectedBuyer.value;
    var seasonId = value;
    instance
      .post(`Common/GetIeStyleBuyerSeason/${id}/${encodeURIComponent(seasonId)}`)
      .then((res) => setStyleValue(res.data.res));
    //console.log(styleValue);

    setSelectedStyle2({ label: "", value: "" });
    setStyleValue2(null);
    setSelectedItem2({ label: "", value: "" });
    setItemValue2(null);
    setSelectedAmendment({ label: "", value: "" });
    setAmendmentValue(null);
    instance
      .post(`Common/GetIeStyleBuyerSeason/${id}/${encodeURIComponent(seasonId)}`)
      .then((res) => setStyleValue2(res.data.res));
  };

  debugger;
  const handleChangeStyle = (value) => {
    // console.log(value);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setUpdateSMV(0);
    setSelectedSize({ label: "", value: "" });
    setSizeBystyle([]);
    seteditdata({ ...editdata, ["smv"]: 0 });

    reset({ sizeddl: null });

    var styleid = value;
    instance.post(`Common/GetDropDownItemByStyleId/${encodeURIComponent(styleid)}`).then((res) => {
      setItemValue(res.data.res);
    });

    // await
    instance
      .post(`ProductionOrder/PpSizeByStyleId/${encodeURIComponent(styleid)}`)
      .then((res) => {
        var Styledata = res.data.res;
        Styledata.forEach((element) => {
          element.value = element.stylesizeid;
          element.label = element.sizename;
        });
        //debugger;
        setSizeBystyle(Styledata);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleChangeItem = (value) => {
    seteditdata({ ...editdata, ["smv"]: 0 });

    var styleid = selectedStyle.value;
    var itemid = value;
    return instance
      .post(`Common/get_operation_List_by_Style_Item/${encodeURIComponent(styleid)}/${encodeURIComponent(itemid)}`)
      .then((res) => {
        var operationList = res.data.res;
        setOperationValue(operationList);
      });
  };

  // const handleChangeItem = (value) => {

  //   return instance.post(`Common/GetDropDownOperation/${value}`).then((res) => {
  //     var ParseData = res.data.res;
  //     setoperData(ParseData);
  //   });
  // };

  const handleChangeStyle2 = (value) => {
    // console.log(value);
    setSelectedItem2({ label: "", value: "" });
    setSelectedSize2([{ label: "", value: "" }]);
    setSizeBystyle2(null);
    setSelectedOperation2([{ label: "", value: "" }]);
    setOperationValue2(null);
    setItemValue2(null);
    setSelectedAmendment({ label: "", value: "" });
    setAmendmentValue(null);
    var id = value;
    instance
      .post(`Common/GetDropDownItemByStyleIdCopy/${encodeURIComponent(id)}`)
      .then((res) => setItemValue2(res.data.res));

    //  --------------- Bulleting size list by StyleID -----------
    // instance
    //   .post(`ProductionOrder/BulletinSizeByStyleId/${id}`)
    //   .then((res) => {
    //     var Styledata2 = res.data.res;
    //     Styledata2.forEach((element) => {
    //       element.value = element.stylesizeid;
    //       element.label = element.sizename;
    //     });
    //     //debugger;
    //     setSizeBystyle2(Styledata2);
    //   })

    //   .catch((err) => {
    //     console.log(err);
    //   });
  };
  const handleChangeItem2 = (value) => {
    // console.log(value);
    setSelectedAmendment({ label: "", value: "" });
    setAmendmentValue(null);
    var item = selectedItem2.value;
    var buyer = selectedBuyer.value;
    var style2 = selectedStyle2.value;
    var operation = value;
    instance
      .post(
        `Common/GetDropDownAmendmentByBuyerIdStyleIdItemIdCopy/${encodeURIComponent(buyer)}/${encodeURIComponent(style2)}/${encodeURIComponent(item)}/${encodeURIComponent(operation)}`
      )
      // .then((res) => setAmendmentValue(res.data.res));
      .then((res) => setSizeBystyle2(res.data.res));
  };

  const handleChangeForOperation2 = (value) => {
    var item = value;
    var buyer = selectedBuyer.value;
    var style2 = selectedStyle2.value;
    instance
      .post(
        `Common/get_operation_by_buyerid_style_item_copy/${encodeURIComponent(buyer)}/${encodeURIComponent(style2)}/${encodeURIComponent(item)}`
      )
      .then((res) => setOperationValue2(res.data.res));
  };

  const [editdata, seteditdata] = useState([]);
  const [copyDetailsdata, setCopyDetailsdata] = useState([]);

  const [styleValue, setStyleValue] = useState(null);
  const [itemValue, setItemValue] = useState(null);
  const [styleValue2, setStyleValue2] = useState(null);
  const [itemValue2, setItemValue2] = useState(null);
  const [amendmentValue, setAmendmentValue] = useState(null);
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    //   console.log(editdata);
  };

  // cost loadItemOperation = (e)=>{

  // }

  const ontarget5 = (e) => {
    var newSMV = editdata.smv === undefined ? updateSMV : editdata.smv;

    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    setupdateTarget5(
      (
        (parseFloat(editdata.allocatedman) *
          parseFloat(editdata.workingmin) *
          (parseFloat(e.target.value) / 100)) /
        parseFloat(newSMV)
      ).toFixed(0)
    );

    // console.log(editdata);
  };
  const ontarget1 = (e) => {
    var newSMV = editdata.smv === undefined ? updateSMV : editdata.smv;

    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    setupdateTarget1(
      (
        (parseFloat(editdata.allocatedman) *
          parseFloat(editdata.workingmin) *
          (parseFloat(e.target.value) / 100)) /
        parseFloat(newSMV)
      ).toFixed(0)
    );

    // console.log(editdata);
  };

  const ontarget2 = (e) => {
    var newSMV = editdata.smv === undefined ? updateSMV : editdata.smv;

    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    setupdateTarget2(
      (
        (parseFloat(editdata.allocatedman) *
          parseFloat(editdata.workingmin) *
          (parseFloat(e.target.value) / 100)) /
        parseFloat(newSMV)
      ).toFixed(0)
    );

    // console.log(editdata);
  };

  const ontarget3 = (e) => {
    var newSMV = editdata.smv === undefined ? updateSMV : editdata.smv;

    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    setupdateTarget3(
      (
        (parseFloat(editdata.allocatedman) *
          parseFloat(editdata.workingmin) *
          (parseFloat(e.target.value) / 100)) /
        parseFloat(newSMV)
      ).toFixed(0)
    );

    //  console.log(editdata);
  };

  const ontarget4 = (e) => {
    var newSMV = editdata.smv === undefined ? updateSMV : editdata.smv;

    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    setupdateTarget4(
      (
        (parseFloat(editdata.allocatedman) *
          parseFloat(editdata.workingmin) *
          (parseFloat(e.target.value) / 100)) /
        parseFloat(newSMV)
      ).toFixed(0)
    );

    //console.log(editdata);
  };

  const {
    register,
    control,
    handleSubmit,
    errors,
    reset,
    getValues,
    setValue,
  } = useForm({
    mode: "onTouched",
  });
  function resetForm(e) {
    e.preventDefault();
    $(".ant-upload-list-item-card-actions-btn").trigger("click");
    setButtonText("Save");
    setCopyDetailsdata([]);
    setSelectedBuyer({ label: "", value: "" });
    setSizeBystyle({ label: "", value: "" });
    setSizeBystyle2({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedItem({ label: "", value: "" });
    setSelectedOperation({ label: "", value: "" });
    setSelectedSize({ label: "", value: "" });
    setSelectedSize2({ label: "", value: "" });
    setSizeBystyle([]);
    setSizeBystyle2([]);
    setItemValue(null);
    setOperationValue(null);
    setmasterId(null);
    setUpdateSMV(0);
    seteditdata([]);
    setSelectedStyle2({ label: "", value: "" });
    setSelectedItem2({ label: "", value: "" });
    setSelectedAmendment({ label: "", value: "" });
    setSelectedVersion({ label: "", value: "" });
    setVersionOption([]);
    setSelectedSeason({ label: "", value: "" });
    setSeasonOption([]);
    setStyleValue2([]);
    setItemValue2([]);
    setAmendmentValue([]);
    setTotalProcessSMV(0);
    reset({
      buyerId: "",
      styleId: "",
      itemId: "",
      styleId2: "",
      itemId2: "",
      amnd: "",
      allocatedOP: "",
      smv: "",
      sam: "",
      efficiency: "",
      standerdTGT: "",
      sizeddl: "",
      smv: "",
    });
    setDataGrid([]);
    setValues({});
  }

  const copy = async () => {
    var data = getValues();
    if (masterId) {
      if (
        data.buyerId !== "" &&
        data.styleId !== "" &&
        data.itemId !== "" &&
        data.itemId2 !== "" &&
        data.standerdTGT !== null &&
        data.styleId2 !== "" &&
        data.amnd !== ""
      ) {
        var array = [];

        copyDetailsdata.forEach((element) => {
          if (element.tableData.checked == true) {
            element.active = 1;
            array.push({ ...element, process_bulletin_id: masterId });
          }
        });

        setTotalProcessSMV(
          parseFloat(
            array.reduce((total, array) => total + Number(array.smv), 0)
          ).toFixed(2)
        );

        data.id = masterId;

        data.buyerId = selectedBuyer.value;
        data.styleId = selectedStyle.value;
        data.itemId = selectedItem.value;
        data.referenceId = copyMasterId;
        data.allocatedman = parseInt(data.allocatedman);
        data.identityNumber = 0;
        data.refStyleId =
          selectedStyle2.label +
          "/" +
          selectedItem2.label +
          "/" +
          selectedAmendment.value;
        data.amnd = selectedAmendment.value;
        data.id = masterId;
        data.target1 =
          updateTarget1 === undefined ? null : parseInt(updateTarget1);
        data.target2 =
          updateTarget2 === undefined ? null : parseInt(updateTarget2);
        data.target3 =
          updateTarget3 === undefined ? null : parseInt(updateTarget3);
        data.target4 =
          updateTarget4 === undefined ? null : parseInt(updateTarget4);
        data.target5 =
          updateTarget5 === undefined ? null : parseInt(updateTarget5);
        data.eff1 =
          editdata.eff1 === undefined ? null : parseInt(editdata.eff1);
        data.eff2 =
          editdata.eff2 === undefined ? null : parseInt(editdata.eff2);
        data.eff3 =
          editdata.eff3 === undefined ? null : parseInt(editdata.eff3);
        data.eff4 =
          editdata.eff4 === undefined ? null : parseInt(editdata.eff4);
        data.eff5 =
          editdata.eff5 === undefined ? null : parseInt(editdata.eff5);
        data.sizeName = selectedSize.label;

        data.styleSizeId = parseInt(selectedSize.value);
        data.WMin = parseInt(data.workingmin);
        data.perDayWorkingHours =
          data.workinghour === undefined ? null : parseInt(data.workinghour);
        data.sample = data.sample;
        data.frontImageURL = "url";
        data.backImageURL = "url";
        data.buyerId = parseInt(selectedBuyer.value);
        data.styleId = parseInt(selectedStyle.value);
        data.itemId = parseInt(selectedItem.value);
        data.amnd = data.amnd === undefined ? null : parseInt(data.amnd);
        data.styleId2 =
          data.styleId2 === undefined ? null : parseInt(data.styleId2);
        data.itemId2 =
          data.itemId2 === undefined ? null : parseInt(data.itemId2);
        data.ischeck = 1;

        var fdata = { ...data, processdetails: array, ...globalValue };
        //debugger;
        await instance
          .post("ProcessBulletIn/ProcessBulletInCopy", JSON.stringify(fdata))
          .then((res) => {
            if (res.data.res > 0) {
              toast.success("Copied");
              //
              history.push("/ie/stylebulletin/stylebulletin-list");
              window.location.reload();

              console.clear();
            }
          })
          .catch((error) => {
            console.log(error);
          });
      } else {
        toast.error("Please select all required field");
      }
    } else {
      toast.error("Insert Master Information First");
    }

    //console.log(data);
  };
  // console.log(selectedBuyer);

  const [showDetails, setshowDetails] = useState(false);
  const [showCopy, setshowCopy] = useState(false);
  const [rowSelectValue, setrowSelectValue] = useState();

  const customStyles = {
    rows: {
      style: {
        minHeight: "30px", // override the row height
      },
    },
    headCells: {
      style: {
        // fontSize: "10px",
        fontSize: "12px",
        fontWeight: "300",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "10px",
        //paddingLeft: '0 8px',
      },
    },
  };

  var columnsCopy = [
    {
      title: "extraid",
      field: "extraid",
      hidden: true,
    },
    {
      title: "Part number",
      field: "partcode",
      // sortable: true,
    },
    {
      title: "Part Name",
      field: "partname",
    },
    {
      title: "Process Index",
      field: "process_index",
    },

    {
      title: "Stitch Class",
      field: "stitch_class",
    },
    {
      title: "Seam Class",
      field: "class_name",
    },
    {
      title: "ISO Number",
      field: "iso_number",
    },
    {
      title: "Operation",
      field: "operation",
      cellStyle: {
        width: 250,
        minWidth: 250,
      },
      headerStyle: {
        width: 250,
        minWidth: 250,
      },
    },

    {
      title: "Machine Name",
      field: "machineName",
    },
    {
      title: "F-SVM",
      field: "smv",
    },

    {
      title: "Critical Process",
      field: "criticalProcess",
    },
    {
      title: "Pressure Feet",
      field: "footPresser",
    },
    {
      title: "Technical Attachment",
      field: "technicalAttachment",
    },
    {
      title: "Measurement",
      field: "measurement",
    },
    {
      title: "NeedleNumber",
      field: "needleNumber",
    },
    {
      title: "Remarks",
      field: "remarks",
    },
  ];

  const Search = (e) => {
    if (masterId === 0 || masterId === undefined || masterId === "undefined") {
      toast.error("Insert Master Information First");
    } else {
      var param1 =
        selectedBuyer.value === undefined ||
          selectedBuyer.value === "" ||
          selectedBuyer.value === null
          ? null
          : selectedBuyer.value;
      var param2 =
        selectedStyle2.value === undefined ||
          selectedStyle2.value === "" ||
          selectedStyle2.value === null
          ? null
          : selectedStyle2.value;
      var param3 =
        selectedItem2.value === undefined ||
          selectedItem2.value === "" ||
          selectedItem2.value === null
          ? null
          : selectedItem2.value;

      var param4 =
        selectedSize2.value === undefined ||
          selectedSize2.value === "" ||
          selectedSize2.value === null
          ? null
          : selectedSize2.value;

      e.preventDefault();

      instance
        .post(
          `ProcessBulletIn/ProcessBulletDetailsSearchForCopy/${encodeURIComponent(param1)}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}/${encodeURIComponent(param4)}`
        )
        .then((res) => {
          //setmenus(res.data.res);
          var data = res.data.res;
          setCopyDetailsdata(res.data.res);
          setshowCopy(true);
          setshowDetails(false);
        })
        .catch((err) => {
          //setmenus({});
        });
    }
  };

  const handleSetTotalSMV = (e) => {
    // setProcessSMV(e)
  };

  //debugger;
  const onSubmit = async (data) => {
    const formData = new FormData();
    var userid = globalValue.userid;
    var adloginid = globalValue.adloginid;
    formData.append("id", values.id);
    formData.append("styleId", selectedStyle.value);
    formData.append("styleName", selectedStyle.label);
    formData.append("frontImageName", values.frontImageName);
    formData.append("frontImageSrc", values.frontImageSrc);
    formData.append("frontImageFile", values.frontImageFile);
    formData.append("backImageName", values.backImageName);
    formData.append("backImageSrc", values.backImageSrc);
    formData.append("backImageFile", values.backImageFile);

    formData.append("userid", userid);
    formData.append("adloginid", adloginid);
    data.id = masterId;
    data.target1 = updateTarget1 === undefined ? null : parseInt(updateTarget1);
    data.target2 = updateTarget2 === undefined ? null : parseInt(updateTarget2);
    data.target3 = updateTarget3 === undefined ? null : parseInt(updateTarget3);
    data.target4 = updateTarget4 === undefined ? null : parseInt(updateTarget4);
    data.target5 = updateTarget5 === undefined ? null : parseInt(updateTarget5);
    data.eff1 = editdata.eff1 === undefined ? null : parseInt(editdata.eff1);
    data.eff2 = editdata.eff2 === undefined ? null : parseInt(editdata.eff2);
    data.eff3 = editdata.eff3 === undefined ? null : parseInt(editdata.eff3);
    data.eff4 = editdata.eff4 === undefined ? null : parseInt(editdata.eff4);
    data.eff5 = editdata.eff5 === undefined ? null : parseInt(editdata.eff5);
    data.sizeName = selectedSize.label;
    data.allocatedman = parseInt(data.allocatedman);
    data.styleSizeId = parseInt(selectedSize.value);
    data.WMin = parseInt(data.workingmin);
    data.perDayWorkingHours =
      data.workinghour === undefined ? null : parseInt(data.workinghour);
    data.sample = data.sample;
    data.frontImageURL = "url";
    data.backImageURL = "url";
    data.buyerId = parseInt(selectedBuyer.value);
    data.styleId = parseInt(selectedStyle.value);
    data.itemId = parseInt(selectedItem.value);
    data.operationId = parseInt(selectedOperation.value);
    data.amnd = data.amnd === undefined ? null : parseInt(data.amnd);
    data.styleId2 =
      data.styleId2 === undefined ? null : parseInt(data.styleId2);
    data.itemId2 = data.itemId2 === undefined ? null : parseInt(data.itemId2);

    data.ischeck = 1;
    data.version = selectedVersion.label ? selectedVersion.label : 0;
    data.seasonid = selectedSeason.value ? selectedSeason.value : 0;

    // console.log(data);
    var fdata = { ...data, ...globalValue };
    // console.log(fdata);
    var responsemasterId;
    await instance
      // "ProcessBulletIn/CreateUpdateMaster"
      .post("ProcessBulletIn/CreateUpdateMaster", JSON.stringify(fdata))

      .then((res) => {
        debugger;
        responsemasterId = res.data.res;
        if (responsemasterId === "Already Exist") {
          toast.error(responsemasterId);
          setButtonText("Save");
          setshowDetails(false);
          setshowCopy(false);
          setmasterId(0);
        } else {
          toast.success("Saved");
          setButtonText("Update");
          setshowDetails(true);
          setshowCopy(false);
          setmasterId(responsemasterId);

          debugger;
          //  if (masterId > 0) {
          instance
            // "ProcessBulletIn/CreateUpdateMaster"
            .post("ProcessBulletIn/CreateUpdateImage", formData)
            .then((res) => {
              debugger;
              console.log(res.data.res);
              setValues({
                id: res.data.res[0].id,
                styleId: res.data.res[0].styleId,
                styleName: res.data.res[0].styleName,

                frontImageSrc: ImageBaseURL + res.data.res[0].frontImageSrc,

                backImageSrc: ImageBaseURL + res.data.res[0].backImageSrc,
              });
            })
            .catch((err) => {
              //setmenus({});
            });
          // }
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  ///////////////////////////////////////////////////////////////////////////////
  const [dataGrid, setDataGrid] = useState([]); //table data

  var columns = [
    { title: "id", field: "id", hidden: true },
    // {title: "Avatar", render: rowData => <Avatar maxInitials={1} size={40} round={true} name={rowData === undefined ? " " : rowData.first_name} />  },
    {
      title: "Part Number",
      field: "partcode",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={
              props.rowData.partcode ? props.rowData.partcode : props.partcode
            }
            onChange={(e) => {
              props.onChange(e.target.value);
              var Sdata = { ...props.rowData };
              var newArr = [];
              dataGrid.map((c) => {
                if (c.partcode === e.target.value) {
                  newArr.push(c);
                }
                return 0;
              });
              Sdata.partcode = e.target.value;
              Sdata.partname = newArr[0] ? newArr[0].partname : "";
              var index = newArr.length + 1;
              Sdata.process_index =
                e.target.value + "." + (index > 9 ? index : "0" + index);
              props.onRowDataChange(Sdata);
              console.clear();
            }}
            readOnly={props.rowData.partcode}
          />
        );
      },
    },
    {
      title: "Part Name",
      field: "partname",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.partname ? props.rowData.partname : props.partname
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "ProcessIndex",
      field: "process_index",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={
              props.rowData.process_index
                ? props.rowData.process_index
                : props.process_index
            }
            onChange={(e) => props.onChange(e.target.value)}
            readOnly
          />
        );
      },
    },
    {
      title: "Stitch Class",
      field: "stitch_class",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.stitch_class
                ? props.rowData.stitch_class
                : props.stitch_class
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Seam Class",
      field: "class_name",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.class_name
                ? props.rowData.class_name
                : props.class_name
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "ISO Number",
      field: "iso_number",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.iso_number
                ? props.rowData.iso_number
                : props.iso_number
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Operation",
      field: "operation",
      cellStyle: {
        width: 250,
        minWidth: 250,
      },
      headerStyle: {
        width: 250,
        minWidth: 250,
      },
      editComponent: (props) => {
        return (
          <Autocomplete
            id={"combo-box-demo"}
            freeSolo
            autoComplete
            includeInputInList
            value={{
              value: 0,
              label: props.rowData.operation ? props.rowData.operation : "",
            }}
            options={operData}
            getOptionLabel={(option) =>
              option ? (option.label === undefined ? "" : option.label) : ""
            }
            onChange={(e, value) => {
              if (e) {
                e.preventDefault();
                debugger;
                props.onChange(e.target.value === 0 ? e.target.innerText : e.target.value);
                var Sdata = { ...props.rowData };
                var operation = e.target.value === 0 ? e.target.innerText : e.target.value;
                Sdata.operation = operation === undefined ? null : operation;
                props.onRowDataChange(Sdata);
              }
              // console.clear();
            }}
            onInputChange={(e, value) => {
              var Sdata = { ...props.rowData };
              var oper = value;
              props.rowData.operation = oper;
              // console.log(value);
            }}
            style={{ width: 230 }}
            renderInput={(params) => (
              <TextField {...params} variant="standard" size="small" />
            )}
          />
        );
      },
    },
    {
      title: "Machine",
      field: "machineName",
      editComponent: (props) => {
        return (
          <Autocomplete
            id={"combo-box-demo"}
            freeSolo
            autoComplete
            includeInputInList
            value={{
              value: props.rowData.machineId ? props.rowData.machineId : "",
              label: props.rowData.machineName ? props.rowData.machineName : "",
            }}
            options={machineData}
            getOptionLabel={(option) =>
              option ? (option.label === undefined ? "" : option.label) : ""
            }
            onChange={(e, value) => {
              if (e) {
                e.preventDefault();
                debugger;
                var Sdata = { ...props.rowData };
                if (value) {
                  Sdata.machineId =
                    value.value === undefined ? null : value.value;
                  Sdata.machineName =
                    value.label === undefined ? null : value.label;
                } else {
                  Sdata.machineId = null;
                  Sdata.machineName = null;
                }
                props.onRowDataChange(Sdata);
              }
              console.clear();
            }}

            style={{ width: 130 }}
            renderInput={(params) => (
              <TextField {...params} variant="standard" size="small" />
            )}
          />
        );
      },
    },
    {
      title: "F-SMV",
      field: "smv",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            name="smv"
            defaultValue={props.rowData.smv ? props.rowData.smv : props.smv}
            onChange={(e) => {
              props.onChange(e.target.value);
            }}
          />
        );
      },
    },

    {
      title: "Critical Process",
      field: "criticalProcess",
      editComponent: (props) => {
        return (
          <Autocomplete
            id={"combo-box-demo"}
            freeSolo
            autoComplete
            includeInputInList
            //debugger
            defaultValue={{
              // value: props.rowData.value ? props.rowData.value : "",
              value: 1,
              label: props.rowData.label ? props.rowData.label : "",
            }}
            value={{
              // value: props.rowData.value ? props.rowData.value : "",
              value: 1,
              label: props.rowData.label ? props.rowData.label : "",
            }}
            options={criticalProcessData}
            getOptionLabel={(option) => (option ? option.label : "")}
            onChange={(e, value) => {
              if (e) {
                e.preventDefault();

                var Sdata = { ...props.rowData };
                if (value) {
                  Sdata.value = value.value === undefined ? null : value.value;
                  Sdata.label = value.label === undefined ? null : value.label;
                } else {
                  Sdata.riticalProcess = null;
                  Sdata.value = null;
                }
                props.onRowDataChange(Sdata);
              }
              console.clear();
            }}
            // onInputChange={(e, value) => {
            //   var Sdata = { ...props.rowData };
            //   var oper = value;
            //   props.rowData.operation = oper;
            //   console.log(value);
            // }}
            style={{ width: 130 }}
            renderInput={(params) => (
              <TextField {...params} variant="standard" size="small" />
            )}
          />
        );
      },
    },

    {
      title: "Pressure Feet",
      field: "footPresser",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.footPresser
                ? props.rowData.footPresser
                : props.footPresser
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },

    {
      title: "Technical Attachment",
      field: "technicalAttachment",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.technicalAttachment
                ? props.rowData.technicalAttachment
                : props.technicalAttachment
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },

    {
      title: "Measurement",
      field: "measurement",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.measurement
                ? props.rowData.measurement
                : props.measurement
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },

    {
      title: "NeedleNumber",
      field: "needleNumber",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.needleNumber
                ? props.rowData.needleNumber
                : props.needleNumber
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Remarks",
      field: "remarks",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.remarks ? props.rowData.remarks : props.remarks
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
  ];

  //for error handling
  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);

  const handleRowUpdate = (newData, oldData, resolve) => {
    let errorList = [];
    if (newData.partcode === "") {
      errorList.push("Please Enter Part Code");
    }
    if (newData.partname === "") {
      errorList.push("Please Enter Part name");
    }
    if (newData.process_index === "") {
      errorList.push("Please Enter Process Index");
    }

    if (newData.smv === "") {
      errorList.push("Please Enter Factory SMV");
    }

    if (errorList.length < 1) {
      newData.id = oldData.id;
      newData.ischeck = 1;
      var Udata = { ...newData, ...globalValue };
      //console.log(Udata);
      instance
        .post("ProcessBulletIn/CreateUpdateDetails", Udata)
        .then((res) => {
          setTotalProcessSMV(
            parseFloat(totalProcessSMV) +
            parseFloat(newData.smv) -
            parseFloat(oldData.smv)
          );
          const dataUpdate = [...dataGrid];
          const index = oldData.tableData.id;
          dataUpdate[index] = Udata;
          setDataGrid([...dataUpdate]);
          //console.log(dataGrid);
          loadOperation(itemValue.itemId);
          console.clear();
          resolve();
          setIserror(false);
          setErrorMessages([]);
        })
        .catch((error) => {
          setErrorMessages(["Update failed! Server error"]);
          setIserror(true);
          resolve();
        });
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      resolve();
    }
  };
  debugger;
  const handleRowAdd = (newData, resolve) => {
    //validation
    // setTotalProcessSMV(totalProcessSMV + ProcessSMV)
    let errorList = [];
    if (
      newData.partcode === "" ||
      newData.partcode === "undefined" ||
      newData.partcode === undefined
    ) {
      errorList.push("Please Enter Part Code");
    }
    if (
      newData.partname === "" ||
      newData.partname === "undefined" ||
      newData.partname === undefined
    ) {
      errorList.push("Please Enter Part name");
    }
    if (
      newData.process_index === "" ||
      newData.process_index === "undefined" ||
      newData.process_index === undefined
    ) {
      errorList.push("Please Enter Process Index");
    }
    if (
      newData.smv === "" ||
      newData.smv === "undefined" ||
      newData.smv === undefined
    ) {
      errorList.push("Please Enter Factory SMV");
    }

    if (errorList.length < 1) {
      if (
        masterId === 0 ||
        masterId === undefined ||
        masterId === "undefined"
      ) {
        setErrorMessages(["Insert Master Information First"]);
        setIserror(true);
        resolve();
      } else {
        newData.process_bulletin_id = masterId;
        // setTotalProcessSMV(newData.smv)

        newData.id = 0;
        newData.ischeck = 1;
        var Ddata = { ...newData, ...globalValue };

        instance
          .post("ProcessBulletIn/CreateUpdateDetails", Ddata)
          .then((res) => {
            setTotalProcessSMV(
              parseFloat(totalProcessSMV) + parseFloat(newData.smv)
            );
            let dataToAdd = [...dataGrid];
            newData.id = res.data.res;
            dataToAdd.push(newData);
            setDataGrid(dataToAdd);
            console.clear();
            // loadOperation(itemValue.itemId);
            loadOperation(1);

            setoperData(...operData, { label: Ddata.operation });

            resolve();
            setErrorMessages([]);
            setIserror(false);
          })
          .catch((error) => {
            setErrorMessages(["Cannot add data. Server error!"]);
            setIserror(true);
            resolve();
          });
      }
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      resolve();
    }
  };

  const handleRowDelete = (oldData, resolve) => {
    oldData.ischeck = 0;
    var DDdata = { ...oldData, ...globalValue };
    instance
      .post("ProcessBulletIn/CreateUpdateDetails", DDdata)
      .then((res) => {
        const dataDelete = [...dataGrid];
        const index = oldData.tableData.id;
        dataDelete.splice(index, 1);
        setTotalProcessSMV(
          parseFloat(totalProcessSMV) - parseFloat(oldData.smv)
        );

        var newArr = [];
        dataDelete.map((c) => {
          if (c.partcode === oldData.partcode) {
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
                .then((res) => {
                  // console.log(idata);
                });
            }
            return 0;
          });
          return 0;
        });
        ///console.log("array", dataDelete)
        setDataGrid(dataDelete);
        console.clear();
        resolve();
      })
      .catch((error) => {
        setErrorMessages(["Delete failed! Server error"]);
        setIserror(true);
        resolve();
      });
  };

  const handleSubmitPO = (e) => {
    e.preventDefault();

    var counter = 0;
    if (masterId === null || masterId === 0 || masterId == undefined) {
      {
        setErrorMessages(["Insert Master Information First"]);
        setIserror(true);
        setshowUploadOptions(0);
        // resolve();
      }
    } else {
      var process_bulletin_id = masterId;
      const newArray = rows.map((item) => ({
        ...item,
        ...globalValue, process_bulletin_id
      }));
      debugger
      instance
        // "ProcessBulletIn/CreateUpdateDetails",
        .post(
          "ProcessBulletIn/CreateUpdateDetailsXML",
          JSON.stringify(newArray)
        )
        .then((res) => {
          if (res.data.res === "Success") {
            toast.success("Uploaded Successfully...!!!");
            setshowUploadOptions(0);
            $(".ant-upload-list-item-card-actions-btn").trigger("click");
            setButtonText("Save");
            setCopyDetailsdata([]);
            setSelectedBuyer({ label: "", value: "" });
            setSizeBystyle({ label: "", value: "" });
            setSelectedStyle({ label: "", value: "" });
            setStyleValue(null);
            setSelectedItem({ label: "", value: "" });
            setSelectedSize({ label: "", value: "" });
            setSizeBystyle([]);
            setItemValue(null);
            setmasterId(null);
            setUpdateSMV(0);
            seteditdata([]);
            setSelectedStyle2({ label: "", value: "" });
            setSelectedItem2({ label: "", value: "" });
            setSelectedAmendment({ label: "", value: "" });
            setSelectedVersion({ label: "", value: "" });
            setVersionOption([]);

            setSelectedSeason({ label: "", value: "" });
            setSeasonOption([]);

            setStyleValue2([]);
            setItemValue2([]);
            setAmendmentValue([]);
            reset({
              buyerId: "",
              styleId: "",
              itemId: "",
              styleId2: "",
              itemId2: "",
              amnd: "",
              allocatedOP: "",
              smv: "",
              sam: "",
              efficiency: "",
              standerdTGT: "",
              sizeddl: "",
              smv: "",
            });
            setTotalProcessSMV(0);
            setDataGrid([]);
            setrows([]);

            $(".ant-upload-list-item-card-actions-btn").trigger("click");
          }
        })
        .catch((error) => console.log(error));
    }


  };

  const downloadxls = (e) => {
    e.preventDefault();
    const ws = XLSX.utils.json_to_sheet(xlxsHeaderData);
    // xlxsHeaderData
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "SheetJS");
    // /* generate XLSX file and send to client */
    XLSX.writeFile(wb, "Process_List.xlsx");
    // console.log(xlxsHeaderData);
  };

  // ---------- Upload Excel ----------
  // //debugger;
  const fileHandler = (fileList) => {
    setshowDetails(false);
    if (masterId === null || masterId === 0 || masterId == undefined) {
      {
        // setErrorMessages(["Insert Master Information First"]);
        toast.error("Insert Master Information First");
        // setIserror(true);
        setshowUploadOptions(0);
        return;
        // resolve();
      }
    } else {
      setshowUploadOptions(1);
      //debugger;
      //console.log("fileList", fileList);
      let fileObj = fileList;
      $(".ant-upload-list-item-card-actions-btn").trigger("click");
      if (!fileObj) {
        this.setState({
          errorMessage: "No file uploaded!",
        });
        return false;
      }
      //console.log("fileObj.type:", fileObj.type);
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

              textVar += (index > 0 ? "," : "") + '{"key":' + index;
              columnExcel.map((e, eidnx) => {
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
                } else if (e.type == "decimal") {
                  let stringTodecimal =
                    '"' +
                    (rowValue.filter((f) => f.Name == e.title)[0].Value == ""
                      ? ""
                      : parseFloat(
                        rowValue.filter((f) => f.Name == e.title)[0].Value
                      ).toFixed(2)) +
                    '"';
                  textVar += ',"' + e.dataIndex + '":' + stringTodecimal;
                } else {
                  textVar +=
                    ',"' +
                    e.dataIndex +
                    '":' +
                    rowValue.filter((f) => f.Name == e.title)[0].Value;
                }
              });
              textVar += "}";
            }
          });
          textVar += "]";

          newRows = JSON.parse(textVar);

          if (newRows.length === 0) {
            toast.error("No data found");
            return false;
          } else {
            setcols(resp.cols);

            setTotalProcessSMV(
              parseFloat(
                newRows.reduce(
                  (totalCalories, newRow) => totalCalories + Number(newRow.smv),
                  0
                )
              ).toFixed(2)
            );

            setrows(newRows);

            seterrorMessage([]);
          }
        }
      });
      return false;
    }
  };

  const components = {
    body: {},
  };

  const handleSave = (row) => {
    const newData = [...this.state.rows];
    const index = newData.findIndex((item) => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    this.setState({ rows: newData });
  };

  const columns2 = columnExcel.map((col) => {
    // if (!col.editable) {
    //   return col;
    // }

    return {
      ...col,
      onCell: (record) => ({
        record,
        // editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave: handleSave,
      }),
    };
  });

  // setrows([]);
  // setcols([]);

  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div
          style={{ backgroundColor: "rgb(90 179 97 / 92%)" }}
          className="row form-group"
        >
          <div className="col-lg-3 pt-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5  control-label required">
                  F-SMV:
                </label>
                <div className="col-md-7">
                  <input
                    type="number"
                    style={inputStyle}
                    name="smv"
                    min="0"
                    step="0.01"
                    // value={updateSMV}
                    value={editdata.smv}
                    onChange={onInputChange}
                    ref={register({ required: true })}
                  // readOnly
                  />
                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage
                      errors={errors}
                      name="smv"
                      message="This is required"
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-3 pt-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5  control-label">Sample:</label>
                <div className="col-md-7">
                  <input
                    type="text"
                    style={inputStyle}
                    name="sample"
                    // min="0"
                    // step="0.01"
                    // value={updateSMV}
                    onChange={onInputChange}
                    ref={register}
                  // readOnly
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-3 pt-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5  control-label">
                  Total Process SMV:
                </label>
                <div className="col-md-7">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="sample"
                    // min="0"
                    // step="0.01"
                    value={totalProcessSMV}
                    // onChange={onInputChange}
                    ref={register}
                  // readOnly
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-3 pt-2">
            <ul className="list-inline m-0 pull-right">
              <li className="list-inline-item">
                <button
                  type="submit"
                  className="btn btn-primary"
                  id="submit"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                >
                  <i className="fa fa-floppy-o"></i> {buttonText}
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="row ">
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5  control-label required">
                  Buyer :
                </label>
                <div className="col-md-7 ">
                  <Controller
                    control={control}
                    name="buyerId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          // Fixes the overlapping problem of the component
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={buyerOption ? buyerOption : ""}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            // handleChangeBuyer(val.value),
                            loadSeasonOptions(val.value),
                            setSelectedBuyer({
                              label: val.label,
                              value: val.value,
                            }),
                            setSeasonOption([]),
                            setSelectedSeason({
                              label: "",
                              value: "",
                            })
                          )
                        }
                        value={{
                          label: selectedBuyer.label,
                          value: selectedBuyer.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="buyerId" />
                  </span>
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-5 control-label required">
                  Operation:
                </label>
                <div className="col-md-7 ">
                  <Controller
                    control={control}
                    name="operationddl"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          // Fixes the overlapping problem of the component
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={operationValue ? operationValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            setUpdateSMV(val.smv),
                            seteditdata({ ...editdata, ["smv"]: val.smv }),

                            setSelectedOperation({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedOperation.label,
                          value: selectedOperation.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="operationddl" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5 control-label required">
                  Season:
                </label>
                <div className="col-md-7 ">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          // Fixes the overlapping problem of the component
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={seasonOption ? seasonOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            handleChangeStyle(val.value),
                            setSelectedSeason({
                              label: val.label,
                              value: val.value,
                            }),
                            handleChangeBuyer(val.value)
                          )
                        }
                        value={{
                          label: selectedSeason.label,
                          value: selectedSeason.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="styleId" />
                  </span>
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-5  control-label required">
                  {" "}
                  Allocated Man:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="number"
                    style={inputStyle}
                    name="allocatedman"
                    min="0"
                    step="0.01"
                    placeholder="Enter  Allocated Man"
                    onChange={onInputChange}
                    ref={register({ required: true })}

                  //rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage
                      errors={errors}
                      name="allocatedman"
                      message="This is required"
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5 control-label required">
                  Style:
                </label>
                <div className="col-md-7 ">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          // Fixes the overlapping problem of the component
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={styleValue ? styleValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            handleChangeStyle(val.value),
                            setSelectedStyle({
                              label: val.label,
                              value: val.value,
                            })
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

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="styleId" />
                  </span>
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-5 control-label required">
                  Working Min:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="number"
                    style={inputStyle}
                    name="workingmin"
                    min="0"
                    step="0.01"
                    placeholder="Enter W.min."
                    onChange={onInputChange}
                    ref={register({ required: true })}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage
                      errors={errors}
                      name="workingmin"
                      message="This is required"
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5 control-label required">
                  GMT. Type:
                </label>
                <div className="col-md-7 ">
                  <Controller
                    control={control}
                    name="itemId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          // Fixes the overlapping problem of the component
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={itemValue ? itemValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label, val.smv),
                            handleChangeItem(val.itemId),
                            // setUpdateSMV(val.smv),
                            // seteditdata({ ...editdata, ["smv"]: val.smv }),

                            loadOperation(val.itemId),
                            setSelectedItem({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedItem.label,
                          value: selectedItem.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage errors={errors} name="itemId" />
                  </span>
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-5  control-label">Working Hour:</label>
                <div className="col-md-7 ">
                  <input
                    type="number"
                    style={inputStyle}
                    name="workinghour"
                    min="0"
                    step="0.01"
                    placeholder="Enter working hour"
                    onChange={onInputChange}
                    ref={register}
                  />

                  <span style={{ color: "hotpink" }}>
                    <ErrorMessage
                      errors={errors}
                      name="workinghour"
                      message="This is required"
                    />
                  </span>
                </div>
              </div>

              {/* <div className="row form-group">
                <label className="col-md-5 control-label"></label>
                <div className="col-md-5 pull-right">
                  <button
                    // disabled={
                    //   editdata.allocatedman && editdata.workingmin
                    //     ? false
                    //     : true
                    // }
                    onClick={() => handleShow()}
                    type="button"
                    className="btn btn-primary"
                  >
                    Tgt & Eff
                  </button>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-md-5 control-label required">Size:</label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="sizeddl"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={sizeBystyle ? sizeBystyle : []}
                      onChange={(val) =>
                        onChange(
                          (val.label, val.value),
                          setSelectedSize({
                            label: val.label,
                            value: val.value,
                          }),
                          setSelectedVersion({
                            label: val.label,
                            value: val.value,
                          }),
                          loadVersion(val.value)
                        )
                      }
                      value={{
                        label: selectedSize.label,
                        value: selectedSize.value,
                      }}
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="sizeddl" />
                </span>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-md-5 control-label required">
                Version:
              </label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="sizeddl"
                  render={({ onChange, value, label, name, ref }) => (
                    <Autocomplete
                      id={"combo-box-demo"}
                      freeSolo
                      autoComplete
                      includeInputInList
                      value={{
                        value: selectedVersion.value
                          ? selectedVersion.value
                          : "",
                        label: selectedVersion.label
                          ? selectedVersion.label
                          : "",
                      }}
                      options={versionOption ? versionOption : []}
                      getOptionLabel={(option) =>
                        option
                          ? option.label === undefined
                            ? ""
                            : option.label
                          : ""
                      }
                      onChange={(e, val) => {
                        if (val) {
                          setSelectedVersion({
                            label: val.label,
                            value: val.value,
                          });
                        }
                      }}
                      onInputChange={(e, value) => {
                        setSelectedVersion({ label: value, value: value });
                      }}
                      style={{
                        background: "white",
                        color: "black",
                        borderRadius: "4px",
                      }}
                      renderInput={(params) => (
                        <TextField
                          type="number"
                          {...params}
                          inputProps={{
                            ...params.inputProps,
                            style: { fontSize: 14 },
                          }}
                          variant="standard"
                        />
                      )}
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />

                {/* <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="sizeddl" />
                </span> */}
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-md-5 control-label"></label>
              <div className="col-md-5 pull-left">
                <button
                  // disabled={
                  //   editdata.allocatedman && editdata.workingmin
                  //     ? false
                  //     : true
                  // }
                  onClick={() => handleShow()}
                  type="button"
                  className="btn btn-primary"
                >
                  Tgt & Eff
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>

      <div
        className="row  justify-content-right shadow-sm pt-3 pb-3 mb-4 border border-warning rounded form-row"
        style={{ boxShadow: " #000000", background: "#A32EFF" }}
      >
        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-md-auto text-white">
                <label className="mt-2 required ml-2 col-md-5">Style:</label>
              </div>
              <div className="col-md-7">
                <Controller
                  control={control}
                  name="styleId2"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={styleValue2 ? styleValue2 : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          handleChangeStyle2(val.value),
                          setSelectedStyle2({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedStyle2.label,
                        value: selectedStyle2.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-md-auto text-white">
                <label className="mt-2 required">GMT. Type:</label>
              </div>
              <div className="col-md-7">
                <Controller
                  control={control}
                  name="itemId2"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={itemValue2 ? itemValue2 : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          handleChangeForOperation2(val.value),
                          setSelectedItem2({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedItem2.label,
                        value: selectedItem2.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-md-auto text-white">
                <label className="mt-2 required">Operation:</label>
              </div>
              <div className="col-md-7">
                <Controller
                  control={control}
                  name="itemId2"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={operationValue2 ? operationValue2 : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          handleChangeItem2(val.value),
                          setSelectedOperation2({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedOperation2.label,
                        value: selectedOperation2.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-md-auto text-white">
                <label className=" mt-2 required">Size:</label>
              </div>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="sizeddl"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={sizeBystyle2 ? sizeBystyle2 : []}
                      onChange={(val) =>
                        onChange(
                          (val.label, val.value),
                          setSelectedSize2({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedSize2.label,
                        value: selectedSize2.value,
                      }}
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="itemId" />
                </span>
              </div>
            </div>

            <div className="row form-group">
              <ul className="list-inline m-0">
                <li className="list-inline-item">
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={Search}
                    data-toggle="tooltip"
                    data-placement="Search"
                    title="Search"
                    disabled={
                      selectedStyle2.value &&
                        selectedItem2.value &&
                        selectedOperation2.value &&
                        selectedSize2.value
                        ? ""
                        : "disabled"
                    }
                  >
                    <i className="fa fa-search"></i>
                  </button>
                </li>
                <li className="list-inline-item">
                  <button
                    type="button"
                    className="btn btn-warning"
                    onClick={copy}
                    data-toggle="tooltip"
                    data-placement="Copy"
                    title="Copy"
                    disabled={copyDetailsdata.length > 0 ? "" : "disabled"}
                  >
                    <i className="fa fa-copy"></i>
                    Copy
                  </button>
                </li>
                <li className="list-inline-item">
                  <button
                    onClick={(e) => {
                      downloadxls(e);
                    }}
                    className="btn btn-success"
                    style={{ height: "40px" }}
                  >
                    Export
                  </button>
                </li>

                <li className="list-inline-item">
                  <Upload
                    name="file"
                    beforeUpload={fileHandler}
                    onRemove={() => setrows([])}
                    multiple={false}
                  >
                    <button
                      className="btn btn-info"
                      style={{ height: "40px" }}
                      type="upload"
                      disabled={masterId != 0 ? "" : "disabled"}
                    >
                      Upload
                    </button>
                  </Upload>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* <div className="col-md-3">
   <div className="form-horizontal">
    <div className="row form-group">
	 </div>
    </div>
  </div> */}
      </div>

      {/*      
      <div
    className="row form-group justify-content-right shadow-sm pt-3 pb-3 mb-4 border border-warning rounded form-row" 
    
        style={{ boxShadow: " #000000", background: "#A32EFF" }}
      >
      
        <div className="form-group col-xl-3">
          <div className="row">
            <div className="col-md-auto text-white">
              <label className="mt-2 required ml-2">Style:</label>
            </div>
            <div className="col-md-7">
              <Controller
                control={control}
                name="styleId2"
                render={({ onChange, value, label, name, ref }) => (
                  <Select
                    cacheOptions
                    defaultOptions
                    styles={{
                    
                      menu: (provided) => ({ ...provided, zIndex: 9999 }),
                    }}
                    getOptionLabel={(e) => e.label}
                    getOptionValue={(e) => e.value}
                    options={styleValue2 ? styleValue2 : []}
                    onChange={(val) =>
                      onChange(
                        (val.value, val.label),
                        handleChangeStyle2(val.value),
                        setSelectedStyle2({
                          label: val.label,
                          value: val.value,
                        })
                      )
                    }
                    value={{
                      label: selectedStyle2.label,
                      value: selectedStyle2.value,
                    }}
                  />
                )}
              />
            </div>
          </div>
        </div>


        <div className="form-group col-xl-3">
          <div className="row">
            <div className="col-md-auto text-white">
              <label className="mt-2 required">GMT. Type:</label>
            </div>
            <div className="col-md-7">
              <Controller
                control={control}
                name="itemId2"
                render={({ onChange, value, label, name, ref }) => (
                  <Select
                    cacheOptions
                    defaultOptions
                    styles={{
                     
                      menu: (provided) => ({ ...provided, zIndex: 9999 }),
                    }}
                    getOptionLabel={(e) => e.label}
                    getOptionValue={(e) => e.value}
                    options={itemValue2 ? itemValue2 : []}
                    onChange={(val) =>
                      onChange(
                        (val.value, val.label),
                      
                        handleChangeForOperation2(val.value),
                        setSelectedItem2({
                          label: val.label,
                          value: val.value,
                        })
                      )
                    }
                    value={{
                      label: selectedItem2.label,
                      value: selectedItem2.value,
                    }}
                  />
                )}
              />
            </div>
          </div>
        </div>

        <div className="form-group col-xl-3">
          <div className="row">
            <div className="col-md-auto text-white">
              <label className="mt-2 required">Operation:</label>
            </div>
            <div className="col-md-7">
              <Controller
                control={control}
                name="itemId2"
                render={({ onChange, value, label, name, ref }) => (
                  <Select
                    cacheOptions
                    defaultOptions
                    styles={{
                   
                      menu: (provided) => ({ ...provided, zIndex: 9999 }),
                    }}
                    getOptionLabel={(e) => e.label}
                    getOptionValue={(e) => e.value}
                    options={operationValue2 ? operationValue2 : []}
                    onChange={(val) =>
                      onChange(
                        (val.value, val.label),
                      
                        handleChangeItem2(val.value),
                        setSelectedOperation2({
                          label: val.label,
                          value: val.value,
                        })
                      )
                    }
                    value={{
                      label: selectedOperation2.label,
                      value: selectedOperation2.value,
                    }}
                  />
                )}
              />
            </div>
          </div>
        </div>

        <div className="form-group col-md-3">
          <div className="row">
          
            <div className="col-md-auto text-white">
              <label className=" mt-2 required">Size:</label>
            </div>
            <div className="col-md-7 ">
              <Controller
                control={control}
                name="sizeddl"
                render={({ onChange, value, label, name, ref }) => (
                  <Select
                    classNamePrefix="select"
                    cacheOptions
                    defaultOptions
                    styles={{
                     
                      menu: (provided) => ({ ...provided, zIndex: 9999 }),
                    }}
                    getOptionLabel={(e) => e.label}
                    getOptionValue={(e) => e.value}
                    options={sizeBystyle2 ? sizeBystyle2 : []}
                    onChange={(val) =>
                      onChange(
                        (val.label, val.value),
                        setSelectedSize2({
                          label: val.label,
                          value: val.value,
                        })
                      )
                    }
                    value={{
                      label: selectedSize2.label,
                      value: selectedSize2.value,
                    }}
                  />
                )}
                rules={{ required: "Please Select" }}
              />

              <span style={{ color: "hotpink" }}>
                <ErrorMessage errors={errors} name="itemId" />
              </span>
            </div>
            
          </div>
        </div>        
      </div> */}

      {/* <div className="container pull-right" >

       
        <div className="row">

       
      <div  className="pull-right">
         
          <ul className="list-inline m-0">
         
            <li className="list-inline-item">
              <button
                type="button"
                className="btn btn-info"
                onClick={Search}
                data-toggle="tooltip"
                data-placement="Search"
                title="Search"
              >
                <i className="fa fa-search"></i>
              </button>
            </li>
            <li className="list-inline-item">
              <button
                type="button"
                className="btn btn-warning"
                onClick={copy}
                data-toggle="tooltip"
                data-placement="Copy"
                title="Copy"
              >
                <i className="fa fa-copy"></i>
                Copy
              </button>
            </li>
            <li className="list-inline-item">
              <button
                onClick={(e) => {
                  downloadxls(e);
                }}
                className="btn btn-success"
                style={{ height: "40px" }}
              >
               
                Export
              </button>
            </li>

            <li className="list-inline-item">
              <Upload
                name="file"
                beforeUpload={fileHandler}
                onRemove={() => setrows([])}
                multiple={false}
              >
                <button
                  className="btn btn-info"
                  style={{ height: "40px" }}
                  type="upload"
                >
               
                  Upload
                
                </button>
              </Upload>
            </li>
          </ul>
        </div>
        </div>
        </div> */}

      {showUploadOptions === 1 &&
        ExceletableData &&
        ExceletableData.length > 0 ? (
        <>
          <div
            className="row form-group"
            style={{ marginTop: 20, overflowX: "scroll" }}
          >
            <Table
              style={{
                whiteSpace: "pre",
                overflowY: "auto",
                textOverflow: "ellipsis",
                width: "100%",
              }}
              // className={tableCSS}
              pagination={false}
              components={components}
              // rowClassName={() => "editable-row"}
              dataSource={rows}
              columns={columns2}
              bordered
            //size="middle"
            // scroll={{ x: "calc(800px + 50%)", y: 240 }}
            />
          </div>
          {/* {rows} */}
          <br />
          <div className="row">
            <div className="col-md-6"></div>
            <div className="col-md-6">
              {rows.length > 0 && (
                <div className="row form-group">
                  <div className="col-lg-10 offset-sm-8">
                    <ul className="list-inline m-0">
                      <li className="list-inline-item"> </li>
                      <li className="list-inline-item"> </li>
                      <li className="list-inline-item">
                        <button
                          type="submit"
                          className="btn btn-primary"
                          data-toggle="tooltip"
                          data-placement="top"
                          title="Save"
                          onClick={handleSubmitPO}
                        >
                          <i className="fa fa-floppy-o"></i> Submit
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <div
          style={{
            top: "50%",
            left: "40%",
            width: "auto",
            height: "50px",
            color: "white",
            position: "absolute",
            textAlign: "center",
            margin: "auto",
          }}
        >
          {/* <h1 style={{ margin: "auto" }}>Please Create Template First</h1> */}
        </div>
      )}

      <div className="col-md-12 ">
        {showCopy && selectedBuyer.label && selectedStyle.label ? (
          <span
            style={{
              color: "white",
              padding: "8px",
              fontFamily: "Arial",
              backgroundColor: "rgb(117 28 57)",
              textAlign: "right",
            }}
          >
            <u>
              {selectedBuyer.label} / {selectedStyle.label}
            </u>
          </span>
        ) : (
          ""
        )}
        {showCopy ? (
          <div className="bg-white pb-2">
            {copyDetailsdata ? (
              <MaterialTable
                title="Process List"
                columns={columnsCopy}
                data={copyDetailsdata}
                icons={tableIcons}
                options={{
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    fontSize: "10px",
                  },
                  maxBodyHeight: "500px",

                  selection: true,
                }}
              />
            ) : null}
          </div>
        ) : // <LoaderBar />
          null}
      </div>

      <Grid container spacing={1}>
        <Grid item xs={12}>
          {showDetails && selectedBuyer.label && selectedStyle.label ? (
            <span
              style={{
                color: "white",
                padding: "8px",
                fontFamily: "Arial",
                backgroundColor: "rgb(117 28 57)",
                textAlign: "right",
              }}
            >
              <u>
                {selectedBuyer.label} / {selectedStyle.label}
              </u>
            </span>
          ) : (
            ""
          )}

          <div>
            {iserror && (
              <Alert severity="error">
                {errorMessages.map((msg, i) => {
                  return <div key={i}>{msg}</div>;
                })}
              </Alert>
            )}
          </div>
          {showDetails ? (
            <MaterialTable
              title="Process Bulletin Details"
              columns={columns}
              style={{
                whiteSpace: "pre",
                overflowY: "auto",
                textOverflow: "ellipsis",
              }}
              data={dataGrid}
              icons={tableIcons}
              options={{
                paging: false,
                headerStyle: {
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#3c8dbc",
                },
                maxBodyHeight: "500px",
                actionsColumnIndex: -1,
                addRowPosition: "first",
                overflowY: "inherit",
              }}
              editable={{
                onRowUpdate: (newData, oldData) =>
                  new Promise((resolve) => {
                    handleRowUpdate(newData, oldData, resolve);
                    console.clear();
                  }),
                onRowAdd: masterId
                  ? (newData) =>
                    new Promise((resolve) => {
                      handleRowAdd(newData, resolve);
                      console.clear();
                    })
                  : null,
                onRowDelete: (oldData) =>
                  new Promise((resolve) => {
                    handleRowDelete(oldData, resolve);
                    console.clear();
                  }),
              }}
            />
          ) : null}
        </Grid>
        {/* <Grid item xs={3}></Grid> */}
      </Grid>

      {/* className="col-lg-3" */}
      <Modal
        className="row form-group"
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header
          closeButton
          style={{ backgroundColor: "rgb(90 179 97 / 92%)" }}
        >
          <Modal.Title>
            Effeciency and Target
            {/* {ModalData.workstationpostionno} */}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Container>
            <Row>
              <Col xs={6} md={6} xl={6}>
                <table
                //  className="col-lg-6"
                >
                  <tr>
                    <th>Target</th>
                    <th>Effeciency(%)</th>
                  </tr>
                  <tr className="tblStyleModal">
                    <td>
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="target1"
                        min="0"
                        step="0.01"
                        //  onChange={onInputChange}
                        value={updateTarget1}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={inputStyle}
                        name="eff1"
                        min="0"
                        step="0.01"
                        defaultValue={editdata.eff1}
                        onChange={ontarget1}
                      />
                    </td>
                  </tr>
                  <tr className="tblStyleModal">
                    <td>
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="target2"
                        min="0"
                        step="0.01"
                        //  onChange={onInputChange}
                        value={updateTarget2}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={inputStyle}
                        name="eff2"
                        min="0"
                        step="0.01"
                        onChange={ontarget2}
                        defaultValue={editdata.eff2}
                      />
                    </td>
                  </tr>
                  <tr className="tblStyleModal">
                    <td>
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="target3"
                        min="0"
                        step="0.01"
                        //  onChange={onInputChange}
                        value={updateTarget3}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={inputStyle}
                        name="eff3"
                        min="0"
                        step="0.01"
                        onChange={ontarget3}
                        defaultValue={editdata.eff3}
                      />
                    </td>
                  </tr>
                  <tr className="tblStyleModal">
                    <td>
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="target4"
                        min="0"
                        step="0.01"
                        //  onChange={onInputChange}
                        value={updateTarget4}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={inputStyle}
                        name="eff4"
                        min="0"
                        step="0.01"
                        onChange={ontarget4}
                        defaultValue={editdata.eff4}
                      />
                    </td>
                  </tr>
                  <tr className="tblStyleModal">
                    <td>
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="target5"
                        //  value="target5"
                        value={updateTarget5}
                        min="0"
                        step="0.01"
                      //  onChange={onInputChange}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={inputStyle}
                        name="eff5"
                        min="0"
                        step="0.01"
                        //  value={editdata.eff5?editdata.eff5:0}
                        onChange={ontarget5}
                        defaultValue={editdata.eff5}
                      />
                    </td>
                  </tr>
                </table>
              </Col>
              <Col xs={6} md={6} xl={6}>
                <table>
                  <tr>
                    <th colSpan={2}>Upload Image</th>
                  </tr>
                  <tr style={{ height: "150px", width: "250px" }}>
                    <td
                      style={{
                        backgroundColor: "white !important",
                        width: "75px",
                      }}
                    >
                      <h4> Front Part </h4>
                      <input
                        type="file"
                        accept="image/*"
                        className="form-control-file"
                        onChange={showFrontPreview}
                        id="frontImg"
                      />
                    </td>
                    <td
                      style={{
                        backgroundColor: "white !important",
                        width: "75px",
                      }}
                    >
                      <img
                        src={values.frontImageSrc}
                        className="card-img-top"
                      />
                    </td>
                  </tr>
                  <tr style={{ height: "150px", width: "250px" }}>
                    <td
                      style={{
                        backgroundColor: "white !important",
                        width: "75px",
                      }}
                    >
                      <h4> Back Part </h4>
                      <input
                        type="file"
                        accept="image/*"
                        className="form-control-file"
                        onChange={showBackPreview}
                        id="backImg"
                      />
                    </td>
                    <td
                      style={{
                        backgroundColor: "white !important",
                        width: "75px",
                      }}
                    >
                      <img src={values.backImageSrc} className="card-img-top" />
                    </td>
                  </tr>
                </table>
              </Col>
            </Row>
          </Container>
        </Modal.Body>

        {/* ----------------------------- */}

        <Modal.Footer>
          <Button
            style={{ backgroundColor: "#4285f4", color: "white" }}
            onClick={handleClose}
            variant="primary"
          // onClick={handleSaveLineData}
          >
            Add
          </Button>
          <Button
            style={{ backgroundColor: "#ff3547", color: "white" }}
            variant="danger"
            onClick={handleClose}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default CreateprocessBulletin;
