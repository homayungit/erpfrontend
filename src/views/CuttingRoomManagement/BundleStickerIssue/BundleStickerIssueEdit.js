import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
//import { useHistory } from "react-router";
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
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";

function BundleStickerIssueEdit() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const classes = useStyles();
  const theme = useTheme();
  const history = useHistory();
  const { Id } = useParams();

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
    backgroundColor: "#a1cfcd47",
  };
  const schema = Yup.object().shape({
    id: Yup.string(),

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

  const animatedComponents = makeAnimated();

  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [value, setValue] = React.useState(0);

  const [iserror, setIserror] = useState(false);
  const [detailsData, setdetailsData] = useState(false);
  const [checkRatioData, setCheckRatioData] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [masterId, setMasterId] = useState(null);
  const [patternNumber, setPatternNumber] = useState("");
  const [cutDate, setCutDate] = useState(null);
  const globalValue = useContext(GlobalValue);
  const [data, setData] = useState([]);

  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({ label: "", value: "" });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [cutno, setCutNo] = useState(0);
  const [cutdate, setdate] = useState(null);
  const [tableNo, settableNo] = useState(null);
  const [cutBy, setCutBy] = useState(null);
  const [width, setWidth] = useState(null);
  const [length, setLength] = useState(null);
  const [sizeOption, setSizeOption] = useState(null);
  const [markerNo, setMarkerNo] = useState(null);
  const [markerDate, setMarkerDate] = useState(null);
  const [markerBy, setmMrkerBy] = useState(null);
  const [efficiency, setEfficiency] = useState(null);
  const [markerNote, setMarkerNote] = useState(null);
  const [layQty, setLayQty] = useState(null);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [cuttingNo, setcuttingNo] = useState(null);
  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [fabricItemOption, fabricItemValue] = useState(null);
  const [selectedfabricItem, setSelectefabricItem] = useState({
    label: "",
    value: "",
  });
  const [fabricColorOption, fabricColorValue] = useState(null);
  const [selectedfabricColor, setSelectefabricColor] = useState({
    label: "",
    value: "",
  });
  const [selectedfabricColorList, setSelectedfabricColorList] = useState(null);
  const [selectedfabricColorNameList, setSelectedfabricColorNameList] =
    useState(null);
  const [total, setTotal] = useState(0);
  const [yearValue, setYearValue] = useState(null);
  const [selectedYear, setSelecteYear] = useState({ label: "", value: "" });

  const [partName, setPartName] = useState(null);
  const [partNameAdditional, setPartNameAdditional] = useState("");
  const [partNameOption, partNameValue] = useState(null);
  const [selectedPartName, setSelectePartName] = useState({
    label: "",
    value: "",
  });
  const [selectedPartNameAdditional, setSelectePartNameAdditional] = useState({
    label: "",
    value: "",
  });
  const [lineResponsiblePersoNShow, setlineResponsiblePersoNShow] =
    useState(false);
  const [
    lineResponsiblePersoNShowAdditionla,
    setlineResponsiblePersoNShowAdditionla,
  ] = useState(false);
  const handleClose = () => setShow(false);
  const [show, setShow] = useState(false);
  const [partTableData, setpartTableData] = useState([]);

  const [partTableDataAdditional, setpartTableDataAdditional] = useState([]);
  const [duplicatePartTableData, setDuplicatePartTableData] = useState([]);
  const [
    duplicatePartTableDataAdditional,
    setDuplicatePartTableDataAdditional,
  ] = useState([]);

  const [partNewTableData, setpartNewTableData] = useState([]);
  const [partNewTableDataAdditional, setpartNewTableDataAdditional] = useState(
    []
  );
  const [tableRowNo, settableRowNo] = useState(0);
  const [tableRowNoAddition, settableRowNoAddition] = useState(0);

  const [shadeColorOption, setShadeColorOption] = useState(null);
  const [selectedShadeColor, setSelectedShadeColor] = useState({
    label: "",
    value: "",
  });
  const [selectedShadeColorAdditional, setSelectedShadeColorAdditional] =
    useState({
      label: "",
      value: "",
    });
  const [shadeOption, setShadeOption] = useState(null);
  const [shadeOptionAdditional, setShadeOptionAdditional] = useState(null);
  //const [selectedShade, setSelectedShade] = useState({ label: "", value: 0, fromSl:0, toSl:0 });
  const [selectedShade, setSelectedShade] = useState({ label: "", value: 0 });
  const [selectedShadeAdditional, setSelectedShadeAdditional] = useState({
    label: "",
    value: 0,
  });
  const [selectedfromSl, setSelectedfromSl] = useState({ fromSl: 0 });
  const [selectedtoSl, setSelectedtoSl] = useState({ toSl: 0 });
  const [shadeTableData, setshadeTableData] = useState([]);
  const [shadeTableDataAdditional, setshadeTableDataAdditional] = useState([]);

  const [duplicateShadeTableData, setDuplicateShadeTableData] = useState([]);
  const [
    duplicateShadeTableDataAdditional,
    setDuplicateShadeTableDataAdditional,
  ] = useState([]);

  const [shadeNewTableData, setshadeNewTableData] = useState([]);
  const [shadeNewTableDataAdditional, setshadeNewTableDataAdditional] =
    useState([]);
  const [shadetableRowNo, setshadetableRowNo] = useState(0);
  const [shadetableRowNoAdditional, setshadetableRowNoAdditional] = useState(0);

  const [detailData, setDetailData] = useState([]);

  const [selectedFromIntake, setSelectedFromIntake] = useState({
    fromIntake: "",
  });
  const [selectedToIntake, setSelectedToIntake] = useState({ toIntake: "" });
  const [selectedNeedIntake, setSelectedNeedIntacke] = useState({
    needIntake: "",
  });
  const [intakeFormTable, setIntakeFormTable] = useState(false);
  const [selectedFromIntakeAdditional, setSelectedFromIntakeAdditional] =
    useState({ fromIntake: "" });
  const [selectedToIntakeAdditional, setSelectedToIntakeAdditional] = useState({
    toIntake: "",
  });
  const [selectedNeedIntakeAdditional, setSelectedNeedIntackeAdditional] =
    useState({ needIntake: "" });
  const [selectedfromSlAdditional, setSelectedfromSlAdditional] = useState({
    fromSl: 0,
  });
  const [selectedtoSlAdditional, setSelectedtoSlAdditional] = useState({
    toSl: 0,
  });
  const [intakeFormTableAdditional, setIntakeFormTableAdditional] =
    useState(false);

  const [allSubmitShow, setAllSubmitShow] = useState(false);
  const [allSubmitShowAdditional, setAllSubmitShowAdditional] = useState(false);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  useEffect(() => {
    GetMasterByID();
    loadPart();
    loadFabricColor();
    //loadShade();
  }, [Id]);

  const intakeFormShowHide = (value) => {
    if (value == "Intake") {
      setIntakeFormTable(true);
      selectedFromIntake.fromIntake = "";
      selectedToIntake.toIntake = "";
      selectedNeedIntake.needIntake = "";
    } else {
      setIntakeFormTable(false);
    }
  };
  const intakeFormShowHideAdditional = (value) => {
    if (value == "Intake") {
      setIntakeFormTableAdditional(true);
      selectedFromIntakeAdditional.fromIntake = "";
      selectedToIntakeAdditional.toIntake = "";
      selectedNeedIntakeAdditional.needIntake = "";
    } else {
      setIntakeFormTableAdditional(false);
    }
  };

  const postPartName = () => {
    const masterData = {};
    masterData.id = 0;
    masterData.partName = value === 0 ? partName : partNameAdditional;
    const master = { ...masterData, ...globalValue };
    instance
      .post("CutBundlePart/CreateUpdate", JSON.stringify(master))
      .then((response) => {
        var resl = response.data.res;
        if (resl) {
          if (parseInt(resl)) {
            setPartName(null);
            partNameValue(null);
            loadPart();
            selectedPartName.label = masterData.partName;
            selectedPartName.value = parseInt(resl);
            resetPartNameForm();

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

  const loadPart = () => {
    return instance
      .post(`CutBundleStickerIssue/get_cut_bundle_part`)
      .then((res) => {
        partNameValue(res.data.res);
      });
  };

  const loadFabricColor = () => {
    return instance
      .post(
        `CutBundleStickerIssue/get_cut_bundle_fabric_color/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        setShadeColorOption(res.data.res);
      });
  };

  const loadShade = (val) => {
    // setSelectedShade(null);
    // setSelectedShade({ label: "", value: "" });

    return instance
      .post(
        `CutBundleStickerIssue/get_lay_cut_shade/${encodeURIComponent(
          Id
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => setShadeOption(res.data.res));
  };

  const loadShadeAdditional = (val) => {
    return instance
      .post(
        `CutBundleStickerIssue/get_lay_cut_shade/${encodeURIComponent(
          Id
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => setShadeOptionAdditional(res.data.res));
  };

  const resetPartNameForm = () => {
    $("#partName").val("");
  };

  const resetPartNameFormAdditional = () => {
    setPartNameAdditional("");
  };

  const handleRowAdd = () => {
    let errorList = [];
    var checkStatus = 0;
    setpartNewTableData([]);
    const tableRowData = {};

    if (
      selectedPartName.value === "" ||
      selectedPartName.value === "undefined" ||
      selectedPartName.value === undefined
    ) {
      errorList.push("Please Enter Part Name");
    }

    if (errorList.length < 1) {
      if (partTableData.length > 0) {
        for (var i = 0; i < partTableData.length; i++) {
          if (partTableData[i].partname === selectedPartName.label) {
            checkStatus = 1;
          }
        }

        for (var i = 0; i < duplicatePartTableData.length; i++) {
          if (duplicatePartTableData[i].partname === selectedPartName.label) {
            checkStatus = 1;
          }
        }

        if (checkStatus === 0) {
          var slNo = tableRowNo + 1;
          settableRowNo(slNo);

          tableRowData.id = 0;
          tableRowData.sl = slNo;
          tableRowData.partid = selectedPartName.value;
          tableRowData.partname = selectedPartName.label;

          tableRowData.fromIntake = selectedFromIntake.fromIntake;
          tableRowData.toIntake = selectedToIntake.toIntake;
          tableRowData.needIntake = selectedNeedIntake.needIntake;

          partNewTableData.push(tableRowData);

          setpartTableData([...partTableData, ...partNewTableData]);

          selectedPartName.value = "";
          selectedPartName.label = "";

          selectedFromIntake.fromIntake = "";
          selectedToIntake.toIntake = "";
          selectedNeedIntake.needIntake = "";

          setIntakeFormTable(false);
        } else {
          toast.error(`Part Name already added!!!`);
        }
      } else {
        for (var i = 0; i < duplicatePartTableData.length; i++) {
          if (duplicatePartTableData[i].partname === selectedPartName.label) {
            checkStatus = 1;
          }
        }

        if (checkStatus === 0) {
          var slNo = tableRowNo + 1;
          settableRowNo(slNo);

          tableRowData.id = 0;
          tableRowData.sl = slNo;
          tableRowData.partid = selectedPartName.value;
          tableRowData.partname = selectedPartName.label;

          tableRowData.fromIntake = selectedFromIntake.fromIntake;
          tableRowData.toIntake = selectedToIntake.toIntake;
          tableRowData.needIntake = selectedNeedIntake.needIntake;

          partNewTableData.push(tableRowData);

          setpartTableData([...partTableData, ...partNewTableData]);

          selectedPartName.value = "";
          selectedPartName.label = "";

          selectedFromIntake.fromIntake = "";
          selectedToIntake.toIntake = "";
          selectedNeedIntake.needIntake = "";

          setIntakeFormTable(false);
        } else {
          toast.error(`Part Name already added!!!`);
        }
      }
    } else {
      toast.error(`Please Enter Part Name`);
    }
  };

  const handleRowAddAdditional = () => {
    let errorList = [];
    var checkStatus = 0;
    setpartNewTableDataAdditional([]);
    const tableRowData = {};

    if (!selectedPartNameAdditional.value) {
      errorList.push("Please Enter Part Name");
    }

    if (errorList.length < 1) {
      if (partTableDataAdditional.length > 0) {
        for (var i = 0; i < partTableDataAdditional.length; i++) {
          if (
            partTableDataAdditional[i].partname ===
            selectedPartNameAdditional.label
          ) {
            checkStatus = 1;
          }
        }
        for (var i = 0; i < duplicatePartTableDataAdditional.length; i++) {
          if (
            duplicatePartTableDataAdditional[i].partname ===
            selectedPartNameAdditional.label
          ) {
            checkStatus = 1;
          }
        }
        if (checkStatus === 0) {
          var slNo = tableRowNoAddition + 1;
          settableRowNoAddition(slNo);
          tableRowData.id = 0;
          tableRowData.sl = slNo;
          tableRowData.partid = selectedPartNameAdditional.value;
          tableRowData.partname = selectedPartNameAdditional.label;
          tableRowData.fromIntake = selectedFromIntakeAdditional.fromIntake;
          tableRowData.toIntake = selectedToIntakeAdditional.toIntake;
          tableRowData.needIntake = selectedNeedIntakeAdditional.needIntake;
          partNewTableDataAdditional.push(tableRowData);
          setpartTableDataAdditional([
            ...partTableDataAdditional,
            ...partNewTableDataAdditional,
          ]);
          selectedPartNameAdditional.value = "";
          selectedPartNameAdditional.label = "";
          selectedFromIntakeAdditional.fromIntake = "";
          selectedToIntakeAdditional.toIntake = "";
          selectedNeedIntakeAdditional.needIntake = "";
          setIntakeFormTableAdditional(false);
        } else {
          toast.error(`Part Name already added!!!`);
        }
      } else {
        for (var i = 0; i < duplicatePartTableDataAdditional.length; i++) {
          if (
            duplicatePartTableDataAdditional[i].partname ===
            selectedPartNameAdditional.label
          ) {
            checkStatus = 1;
          }
        }

        if (checkStatus === 0) {
          var slNo = tableRowNoAddition + 1;
          settableRowNoAddition(slNo);
          tableRowData.id = 0;
          tableRowData.sl = slNo;
          tableRowData.partid = selectedPartNameAdditional.value;
          tableRowData.partname = selectedPartNameAdditional.label;
          tableRowData.fromIntake = selectedFromIntakeAdditional.fromIntake;
          tableRowData.toIntake = selectedToIntakeAdditional.toIntake;
          tableRowData.needIntake = selectedNeedIntakeAdditional.needIntake;
          partNewTableDataAdditional.push(tableRowData);
          setpartTableDataAdditional([
            ...partTableDataAdditional,
            ...partNewTableDataAdditional,
          ]);
          selectedPartNameAdditional.value = "";
          selectedPartNameAdditional.label = "";
          selectedFromIntakeAdditional.fromIntake = "";
          selectedToIntakeAdditional.toIntake = "";
          selectedNeedIntakeAdditional.needIntake = "";

          setIntakeFormTableAdditional(false);
        } else {
          toast.error(`Part Name already added!!!`);
        }
      }
    } else {
      toast.error(`Please Enter Part Name`);
    }
  };

  var columns = [
    {
      title: "ID",
      field: "id",
      hidden: true,
    },
    {
      title: "PART ID",
      field: "partid",
      hidden: true,
    },
    {
      title: "SL",
      field: "sl", //,width: "50px",
    },
    {
      title: "PART NAME",
      field: "partname", //,width: "150px",
    },
    {
      title: "FROM",
      field: "fromIntake",
      hidden: true,
    },
    {
      title: "TO",
      field: "toIntake",
      hidden: true,
    },
    {
      title: "NEED",
      field: "needIntake", //,hidden:true
    },
  ];

  const handleRowAdd2 = () => {
    let errorList = [];
    var checkStatus = 0;
    setshadeNewTableData([]);
    const tableRowData = {};

    if (
      selectedShadeColor.label === "" ||
      selectedShadeColor.label === "undefined" ||
      selectedShadeColor.label === undefined
    ) {
      errorList.push("Please Enter Fabric Color");
    }

    if (
      selectedShade.label === "" ||
      selectedShade.label === "undefined" ||
      selectedShade.label === undefined
    ) {
      errorList.push("Please Enter Shade");
    }

    if (parseInt(selectedfromSl.fromSl) < 1) {
      errorList.push("Please Enter From SL");
    }

    if (parseInt(selectedtoSl.toSl) < 1) {
      errorList.push("Please Enter To SL");
    }

    if (errorList.length < 1) {
      if (shadeTableData.length > 0) {
        for (var i = 0; i < shadeTableData.length; i++) {
          if (
            shadeTableData[i].color === selectedShadeColor.label &&
            shadeTableData[i].shade === selectedShade.label &&
            parseInt(shadeTableData[i].fromSl) ===
              parseInt(selectedfromSl.fromSl) &&
            parseInt(shadeTableData[i].toSl) === parseInt(selectedtoSl.toSl)
          ) {
            checkStatus = 1;
          }
        }

        for (var i = 0; i < duplicateShadeTableData.length; i++) {
          if (
            duplicateShadeTableData[i].color === selectedShadeColor.label &&
            duplicateShadeTableData[i].shade === selectedShade.label &&
            parseInt(duplicateShadeTableData[i].fromSl) ===
              parseInt(selectedfromSl.fromSl) &&
            parseInt(duplicateShadeTableData[i].toSl) ===
              parseInt(selectedtoSl.toSl)
          ) {
            checkStatus = 1;
          }
        }

        if (checkStatus === 0) {
          var slNo = shadetableRowNo + 1;

          setshadetableRowNo(slNo);

          tableRowData.id = 0;
          tableRowData.sl = slNo;
          tableRowData.color = selectedShadeColor.label;
          tableRowData.shade = selectedShade.label;
          tableRowData.fromSl = selectedfromSl.fromSl;
          tableRowData.toSl = selectedtoSl.toSl;
          tableRowData.total =
            parseInt(selectedtoSl.toSl) - parseInt(selectedfromSl.fromSl) + 1;
          tableRowData.totalLayQty = selectedShade.value;

          shadeNewTableData.push(tableRowData);

          setshadeTableData([...shadeTableData, ...shadeNewTableData]);

          selectedfromSl.fromSl = 0;
          selectedtoSl.toSl = 0;
        } else {
          toast.error(`Shade data already added!!!`);
        }
      } else {
        for (var i = 0; i < duplicateShadeTableData.length; i++) {
          if (
            duplicateShadeTableData[i].color === selectedShadeColor.label &&
            duplicateShadeTableData[i].shade === selectedShade.label &&
            parseInt(duplicateShadeTableData[i].fromSl) ===
              parseInt(selectedfromSl.fromSl) &&
            parseInt(duplicateShadeTableData[i].toSl) ===
              parseInt(selectedtoSl.toSl)
          ) {
            checkStatus = 1;
          }
        }

        if (checkStatus === 0) {
          var slNo = shadetableRowNo + 1;

          setshadetableRowNo(slNo);

          tableRowData.id = 0;
          tableRowData.sl = slNo;
          tableRowData.color = selectedShadeColor.label;
          tableRowData.shade = selectedShade.label;
          tableRowData.fromSl = parseInt(selectedfromSl.fromSl);
          tableRowData.toSl = parseInt(selectedtoSl.toSl);
          tableRowData.total =
            parseInt(selectedtoSl.toSl) - parseInt(selectedfromSl.fromSl) + 1;
          tableRowData.totalLayQty = parseInt(selectedShade.value);

          shadeNewTableData.push(tableRowData);

          setshadeTableData([...shadeTableData, ...shadeNewTableData]);

          selectedfromSl.fromSl = 0;
          selectedtoSl.toSl = 0;
        } else {
          toast.error(`Shade data already added!!!`);
        }
      }
    } else {
      toast.error(`Please Enter Required Fields`);
    }
  };

  const handleRowAddAdditional2 = () => {
    let errorList = [];
    var checkStatus = 0;
    setshadeNewTableDataAdditional([]);
    const tableRowData = {};
    if (!selectedShadeColorAdditional.label)
      errorList.push("Please Enter Fabric Color");
    if (!selectedShadeAdditional.label) errorList.push("Please Enter Shade");
    if (parseInt(selectedfromSlAdditional.fromSl) < 1)
      errorList.push("Please Enter From SL");
    if (parseInt(selectedtoSlAdditional.toSl) < 1)
      errorList.push("Please Enter To SL");
    if (errorList.length < 1) {
      if (shadeTableDataAdditional.length > 0) {
        for (var i = 0; i < shadeTableDataAdditional.length; i++) {
          if (
            shadeTableDataAdditional[i].color ===
              selectedShadeColorAdditional.label &&
            shadeTableDataAdditional[i].shade ===
              selectedShadeAdditional.label &&
            parseInt(shadeTableDataAdditional[i].fromSl) ===
              parseInt(selectedfromSlAdditional.fromSl) &&
            parseInt(shadeTableDataAdditional[i].toSl) ===
              parseInt(selectedtoSlAdditional.toSl)
          ) {
            checkStatus = 1;
          }
        }

        for (var i = 0; i < duplicateShadeTableDataAdditional.length; i++) {
          if (
            duplicateShadeTableDataAdditional[i].color ===
              selectedShadeColorAdditional.label &&
            duplicateShadeTableDataAdditional[i].shade ===
              selectedShadeAdditional.label &&
            parseInt(duplicateShadeTableDataAdditional[i].fromSl) ===
              parseInt(selectedfromSlAdditional.fromSl) &&
            parseInt(duplicateShadeTableDataAdditional[i].toSl) ===
              parseInt(selectedtoSlAdditional.toSl)
          ) {
            checkStatus = 1;
          }
        }

        if (checkStatus === 0) {
          var slNo = shadetableRowNoAdditional + 1;

          setshadetableRowNoAdditional(slNo);

          tableRowData.id = 0;
          tableRowData.sl = slNo;
          tableRowData.color = selectedShadeColorAdditional.label;
          tableRowData.shade = selectedShadeAdditional.label;
          tableRowData.fromSl = selectedfromSlAdditional.fromSl;
          tableRowData.toSl = selectedtoSlAdditional.toSl;
          tableRowData.total =
            parseInt(selectedtoSlAdditional.toSl) -
            parseInt(selectedfromSlAdditional.fromSl) +
            1;
          tableRowData.totalLayQty = selectedShadeAdditional.value;

          shadeNewTableDataAdditional.push(tableRowData);

          setshadeTableDataAdditional([
            ...shadeTableDataAdditional,
            ...shadeNewTableDataAdditional,
          ]);

          selectedfromSlAdditional.fromSl = 0;
          selectedtoSlAdditional.toSl = 0;
        } else {
          toast.error(`Shade data already added!!!`);
        }
      } else {
        for (var i = 0; i < duplicateShadeTableDataAdditional.length; i++) {
          if (
            duplicateShadeTableDataAdditional[i].color ===
              selectedShadeColorAdditional.label &&
            duplicateShadeTableDataAdditional[i].shade ===
              selectedShadeAdditional.label &&
            parseInt(duplicateShadeTableDataAdditional[i].fromSl) ===
              parseInt(selectedfromSlAdditional.fromSl) &&
            parseInt(duplicateShadeTableDataAdditional[i].toSl) ===
              parseInt(selectedtoSlAdditional.toSl)
          ) {
            checkStatus = 1;
          }
        }

        if (checkStatus === 0) {
          var slNo = shadetableRowNoAdditional + 1;

          setshadetableRowNoAdditional(slNo);

          tableRowData.id = 0;
          tableRowData.sl = slNo;
          tableRowData.color = selectedShadeColorAdditional.label;
          tableRowData.shade = selectedShadeAdditional.label;
          tableRowData.fromSl = parseInt(selectedfromSlAdditional.fromSl);
          tableRowData.toSl = parseInt(selectedtoSlAdditional.toSl);
          tableRowData.total =
            parseInt(selectedtoSlAdditional.toSl) -
            parseInt(selectedfromSlAdditional.fromSl) +
            1;
          tableRowData.totalLayQty = parseInt(selectedShadeAdditional.value);

          shadeNewTableDataAdditional.push(tableRowData);

          setshadeTableDataAdditional([
            ...shadeTableDataAdditional,
            ...shadeNewTableDataAdditional,
          ]);

          selectedfromSlAdditional.fromSl = 0;
          selectedtoSlAdditional.toSl = 0;
        } else {
          toast.error(`Shade data already added!!!`);
        }
      }
    } else {
      toast.error(`Please Enter Required Fields`);
    }
  };

  var columns2 = [
    {
      title: "ID",
      field: "id",
      hidden: true,
    },
    {
      title: "SL",
      field: "sl",
      width: "50px",
    },
    {
      title: "COLOR",
      field: "color",
      width: "150px",
    },
    {
      title: "SHADE",
      field: "shade",
    },
    {
      title: "FROM SL",
      field: "fromSl",
    },
    {
      title: "TO SL",
      field: "toSl",
    },
    {
      title: "TOTAL",
      field: "total",
    },
    {
      title: "TOTAL LAY QTY",
      field: "totalLayQty",
    },
  ];

  const resetForm = () => {
    var array = [];
    partTableData.forEach((element) => {
      if (element.id != 0) {
        array.push(element);
      }
    });
    setDuplicatePartTableData(array);

    var array1 = [];
    shadeTableData.forEach((element) => {
      if (element.id != 0) {
        array1.push(element);
      }
    });
    setDuplicateShadeTableData(array1);
    setIntakeFormTable(false);
    selectedPartName.value = "";
    selectedPartName.label = "";
    setpartTableData([]);
    settableRowNo(0);
    selectedShadeColor.value = "";
    selectedShadeColor.label = "";
    selectedShade.value = "";
    selectedShade.label = "";
    selectedfromSl.fromSl = 0;
    selectedtoSl.toSl = 0;
    setshadeTableData([]);
    setshadetableRowNo(0);
  };

  const resetFormAdditional = () => {
    var array = [];
    partTableDataAdditional.forEach((element) => {
      if (element.id != 0) {
        array.push(element);
      }
    });
    setDuplicatePartTableDataAdditional(array);
    var array1 = [];
    shadeTableDataAdditional.forEach((element) => {
      if (element.id != 0) {
        array1.push(element);
      }
    });
    setDuplicateShadeTableDataAdditional(array1);
    setIntakeFormTableAdditional(false);
    selectedPartNameAdditional.value = "";
    selectedPartNameAdditional.label = "";
    setpartTableDataAdditional([]);
    settableRowNoAddition(0);
    selectedShadeColorAdditional.value = "";
    selectedShadeColorAdditional.label = "";
    selectedShadeAdditional.value = "";
    selectedShadeAdditional.label = "";
    selectedfromSlAdditional.fromSl = 0;
    selectedtoSlAdditional.toSl = 0;
    setshadeTableDataAdditional([]);
    setshadetableRowNoAdditional(0);
  };

  // const resetShade = () => {

  //     selectedfromSl.fromSl = 0;
  //     selectedtoSl.toSl = 0;
  //     setshadeTableData([]);
  //     setshadetableRowNo(0);
  // };

  const postAllData = () => {
    var partSaveCnt = 0;
    var shadeSaveCnt = 0;
    if (partTableData.length > 0 && shadeTableData.length > 0) {
      partTableData.forEach((d) => {
        instance
          .post(
            "CutBundleStickerIssue/Cut_Bundle_Item_Past_Insert",
            JSON.stringify({
              id: d.id,
              layprodmasterid: Id,
              partid: d.partid,
              fromintake:
                d.fromIntake == "" ? (d.fromIntake = 0) : d.fromIntake,
              tointake:
                d.toIntake == "" ? (d.toIntake = 0) : (d.toIntake = d.toIntake),
              needintake:
                d.needIntake == ""
                  ? (d.needIntake = 0)
                  : (d.needIntake = d.needIntake),
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            })
          )
          .then((res) => {
            partSaveCnt = partSaveCnt + 1;
          });
      });

      shadeTableData.forEach((d) => {
        instance
          .post(
            "CutBundleStickerIssue/Cut_Bundle_Sticker_Forma_Insert",
            JSON.stringify({
              id: d.id,
              layprodmasterid: Id,
              //itempartsid: d.itempartsid,
              fabriccolor: d.color,
              shadeno: d.shade,
              totallayqty: parseInt(d.totalLayQty),
              fromsl: parseInt(d.fromSl),
              tosl: parseInt(d.toSl),
              total: parseInt(d.total),
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            })
          )
          .then((res) => {
            shadeSaveCnt = shadeSaveCnt + 1;
          });
      });

      if (partTableData.length > 0 && shadeTableData.length > 0) {
        toast.success(`Successfully Saved`);
        resetForm();
        setTimeout(function () {
          instance
            .post(
              `CutBundleStickerIssue/Cut_Bundle_Sticker_Process/${encodeURIComponent(
                Id
              )}`
            )
            .then((res) => {
              backToList();
            });
        }, 1200);
      }

      // if ((partTableData.length===partSaveCnt) && (shadeTableData.length===shadeSaveCnt)) {
      //     toast.success(`Successfully Saved`);
      // };
    } else {
      toast.error(`Part or Shade data not found!!!`);
    }
  };

  const postAllDataAdditional = () => {
    var partSaveCnt = 0;
    var shadeSaveCnt = 0;
    if (
      partTableDataAdditional.length > 0 &&
      shadeTableDataAdditional.length > 0
    ) {
      partTableDataAdditional.forEach((d) => {
        instance
          .post(
            "CutBundleStickerIssue/Cut_Bundle_Item_Past_Insert_Additional",
            JSON.stringify({
              id: d.id,
              layprodmasterid: Id,
              partid: d.partid,
              fromintake:
                d.fromIntake == "" ? (d.fromIntake = 0) : d.fromIntake,
              tointake:
                d.toIntake == "" ? (d.toIntake = 0) : (d.toIntake = d.toIntake),
              needintake:
                d.needIntake == ""
                  ? (d.needIntake = 0)
                  : (d.needIntake = d.needIntake),
              isCheck: 1,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            })
          )
          .then((res) => {
            partSaveCnt = partSaveCnt + 1;
          });
      });

      shadeTableDataAdditional.forEach((d) => {
        instance
          .post(
            "CutBundleStickerIssue/Cut_Bundle_Sticker_Forma_Insert_Additional",
            JSON.stringify({
              id: d.id,
              layprodmasterid: Id,
              //itempartsid: d.itempartsid,
              fabriccolor: d.color,
              shadeno: d.shade,
              totallayqty: parseInt(d.totalLayQty),
              fromsl: parseInt(d.fromSl),
              tosl: parseInt(d.toSl),
              total: parseInt(d.total),
              isCheck: 1,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            })
          )
          .then((res) => {
            shadeSaveCnt = shadeSaveCnt + 1;
          });
      });

      if (
        partTableDataAdditional.length > 0 &&
        shadeTableDataAdditional.length > 0
      ) {
        toast.success(`Successfully Saved`);
        resetForm();
        setTimeout(function () {
          instance
            .post(
              `CutBundleStickerIssue/Cut_Bundle_Sticker_Process_Additional/${encodeURIComponent(
                Id
              )}`
            )
            .then((res) => {
              backToList();
            });
        }, 1200);
      }

      // if ((partTableData.length===partSaveCnt) && (shadeTableData.length===shadeSaveCnt)) {
      //     toast.success(`Successfully Saved`);
      // };
    } else {
      toast.error(`Part or Shade data not found!!!`);
    }
  };

  const checkDetailsData = () => {
    if (data.length > 0) {
      data.forEach((data) => {
        if (data.partid && data.totalquantity && data.remarks) {
          setdetailsData(true);
        } else {
          setdetailsData(false);
        }
      });
    } else {
      setdetailsData(false);
    }
  };

  /*Master Data*/
  const GetMasterByID = async () => {
    instance
      .post(
        //`CutBundleStickerIssue/get_Cut_Lay_Prod_Size_Ratio_by_masterid/${Id}/${Color}`
        `CutBundleStickerIssue/get_Cut_Lay_Prod_Size_Ratio_by_masterid/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setMasterId(result[0].id);
        setCutNo(result[0].cutno);
        setdate(result[0].cutdate);
        settableNo(result[0].tableno);
        setCutBy(result[0].cutBy);
        setWidth(result[0].width);
        setLength(result[0].length);
        setLayQty(result[0].layqty);
        setcuttingNo(result[0].cuttingNo);

        setSelecteCompany({
          label: result[0].companyName,
          value: result[0].companyid,
        });
        setSelecteFloor({
          label: result[0].floorName,
          value: result[0].floorid,
        });
        setSelecteYear({ label: result[0].yearname, value: result[0].year });
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedSeason({
          label: result[0].seasonName,
          value: result[0].seasonid,
        });
        setSelectedStyle({
          label: result[0].styleName,
          value: result[0].styleid,
        });
        setPatternNumber(result[0].patternNumber);
        setCutDate(result[0].cutdate);
        setSelectedOperation({
          label: result[0].operation,
          value: result[0].operation,
        });

        setSelectedPo({ label: result[0].po, value: result[0].po });
        setSelectedColor({ label: result[0].color, value: result[0].color });
        setSelectefabricItem({
          label: result[0].fabricItem,
          value: result[0].fabricItem,
        });
        setSelectefabricColor({
          label: result[0].fabricColor,
          value: result[0].fabricColor,
        });

        setData(result[0].details);
        setSizeOption(result[0].ratio);
        var tt = 0;
        result[0].ratio.map(function (e) {
          tt += parseInt(e.ratio);
        });
        setTotal(tt);

        setpartTableData(result[0].partList);
        debugger;
        settableRowNo(result[0].partList.length);
        setshadeTableData(result[0].shadeList);
        setshadetableRowNo(result[0].shadeList.length);

        setpartTableDataAdditional(result[0].partListAdditional);
        settableRowNoAddition(result[0].partListAdditional.length);
        setshadeTableDataAdditional(result[0].shadeListAdditional);
        setshadetableRowNoAdditional(result[0].shadeListAdditional.length);
        if (
          result &&
          Array.isArray(result) &&
          result[0] &&
          Array.isArray(result[0].shadeList) &&
          result[0].shadeList.length > 0 &&
          result[0].shadeList[0] &&
          result[0].shadeList[0].id > 0
        ) {
          setAllSubmitShow(true);
        }

        if (
          result &&
          Array.isArray(result) &&
          result[0] &&
          Array.isArray(result[0].shadeListAdditional) &&
          result[0].shadeListAdditional.length > 0 &&
          result[0].shadeListAdditional[0] &&
          result[0].shadeListAdditional[0].id > 0
        ) {
          setAllSubmitShowAdditional(true);
        }
        // setAllSubmitShow(true);
        // setAllSubmitShowAdditional(true);

        // instance.post("Common/GetYear").then((res) => {
        //   setYearValue(res.data.res);
        // });

        // instance
        //   .post(`Common/GetDropDownBuyer`)
        //   .then((res) => setBuyerOption(res.data.res));

        // instance
        //   .post(`Common/GetDropDownCompany`)
        //   .then((res) => setCompanyValue(res.data.res));

        // instance
        //   .post(
        //     `Common/getFloorByCompany/${encodeURIComponent(
        //       result[0].companyid
        //     )}`
        //   )
        //   .then((res) => setFloor(res.data.res));

        // instance
        //   .post(
        //     `Common/buyerwiseseason/${encodeURIComponent(result[0].buyerid)}`
        //   )
        //   .then((res) => setSeason(res.data.res));

        // instance
        //   .post(
        //     `Common/getStyleBuyerSeason/${encodeURIComponent(
        //       result[0].buyerid
        //     )}/${encodeURIComponent(result[0].seasonid)}`
        //   )
        //   .then((res) => setStyleOption(res.data.res));

        // instance
        //   .post(
        //     `Common/PObyBuyerSeasonStyle/${encodeURIComponent(
        //       result[0].buyerid
        //     )}/${encodeURIComponent(result[0].seasonid)}/${encodeURIComponent(
        //       result[0].styleid
        //     )}`
        //   )
        //   .then((res) => {
        //     setPoOption(res.data.res);
        //   });

        // instance
        //   .post(
        //     `Laycutting/get_color_by_po/${encodeURIComponent(result[0].po)}`
        //   )
        //   .then((res) => {
        //     setColorOption(res.data.res);
        //   });
      });
  };

  const getColor = (val) => {
    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(`Laycutting/get_color_by_po/${encodeURIComponent(val)}`)
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const getSizeList = (val) => {
    setSizeOption(null);
    return instance.post(`Laycutting/get_size_by_po/${val}`).then((res) => {
      setSizeOption(res.data.res);
    });
  };

  const loadPoOptions = (val) => {
    return instance
      .post(
        `Common/PObyBuyerSeasonStyle/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          val
        )}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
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

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });

    return instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const onInputChange = (name, data, e) => {
    sizeOption.forEach((element) => {
      if (element.size == data.size) {
        setTotal(
          parseInt(total) -
            parseInt(
              data.ratio == undefined || data.ratio == "" ? 0 : data.ratio
            ) +
            parseInt(e.target.value == "" ? 0 : e.target.value)
        );
        element[name] = e.target.value;
      }
      setSizeOption(sizeOption);
    });
  };

  const handleRowDelete = (deletedData, resolve) => {
    const masterData = {};
    masterData.id = masterId;

    instance
      .post(
        "CutBundleStickerIssue/DeleteShadePart",
        JSON.stringify({
          id: deletedData.id,
          layprodmasterid: Id,
          //itempartsid: d.itempartsid,
          fabriccolor: deletedData.color,
          shadeno: deletedData.shade,
          totallayqty: deletedData.totalLayQty,
          fromsl: deletedData.fromSl,
          tosl: deletedData.toSl,
          total: deletedData.total,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        })
      )
      .then((res) => {
        setTimeout(function () {
          instance
            .post(
              `CutBundleStickerIssue/Cut_Bundle_Sticker_Process/${encodeURIComponent(
                Id
              )}`
            )
            .then((res) => {
              //backToList()
              //toast.success("Sticker Generate Success")
            });
        }, 1200);

        const dataDelete = [...shadeTableData];
        const index = deletedData.tableData.id;
        dataDelete.splice(index, 1);
        toast.success("Successfully Deleted");
        setshadeTableData(dataDelete);

        resolve();
      });
  };

  const handleRowDeleteAdditional = (deletedData, resolve) => {
    const masterData = {};
    masterData.id = masterId;
    instance
      .post(
        "CutBundleStickerIssue/Cut_Bundle_Sticker_Forma_Insert_Additional",
        JSON.stringify({
          id: deletedData.id,
          layprodmasterid: Id,
          fabriccolor: deletedData.color,
          shadeno: deletedData.shade,
          totallayqty: deletedData.totalLayQty,
          fromsl: deletedData.fromSl,
          tosl: deletedData.toSl,
          total: deletedData.total,
          isCheck: 0,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        })
      )
      .then((res) => {
        setTimeout(function () {
          instance.post(
            `CutBundleStickerIssue/Cut_Bundle_Sticker_Process_Additional/${encodeURIComponent(
              Id
            )}`
          );
        }, 1200);

        const dataDelete = [...shadeTableDataAdditional];
        const index = deletedData.tableData.id;
        dataDelete.splice(index, 1);
        toast.success("Successfully Deleted");
        setshadeTableDataAdditional(dataDelete);
        resolve();
      });
  };

  const handlePartTblRowDelete = (deletedData, resolve) => {
    const masterData = {};
    masterData.id = masterId;

    const master = { ...masterData, ...globalValue };
    const details = { ...deletedData, ...globalValue };

    instance
      .post(
        "CutBundleStickerIssue/Cut_Bundle_Item_Part_Delete",
        JSON.stringify({
          id: deletedData.id,
          layprodmasterid: Id,
          partid: deletedData.partid,
          fromintake: 0,
          tointake: 0,
          needintake: 0,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        })
      )
      .then((res) => {
        setTimeout(function () {
          instance
            .post(
              `CutBundleStickerIssue/Cut_Bundle_Sticker_Process/${encodeURIComponent(
                Id
              )}`
            )
            .then((res) => {
              //backToList()
              //toast.success("Sticker Generate Success")
            });
        }, 1200);

        const dataDelete = [...partTableData];
        const index = deletedData.tableData.id;
        dataDelete.splice(index, 1);
        toast.success("Successfully Deleted");
        setpartTableData(dataDelete);

        resolve();
      });
  };

  const handlePartTblRowDeleteAdditional = (deletedData, resolve) => {
    const masterData = {};
    masterData.id = masterId;
    instance
      .post(
        "CutBundleStickerIssue/Cut_Bundle_Item_Past_Insert_Additional",
        JSON.stringify({
          id: deletedData.id,
          layprodmasterid: Id,
          partid: deletedData.partid,
          fromintake: 0,
          tointake: 0,
          needintake: 0,
          isCheck: 0,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        })
      )
      .then((res) => {
        setTimeout(function () {
          instance.post(
            `CutBundleStickerIssue/Cut_Bundle_Sticker_Process_Additional/${encodeURIComponent(
              Id
            )}`
          );
        }, 1200);
        const dataDelete = [...partTableDataAdditional];
        const index = deletedData.tableData.id;
        dataDelete.splice(index, 1);
        toast.success("Successfully Deleted");
        setpartTableDataAdditional(dataDelete);
        resolve();
      });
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
                    <label className="control-label"> Company: </label>
                  </div>
                  <div className="col-lg-7">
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

                              loadFloor(val.value),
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
                          isDisabled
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
                    <label className="control-label"> Floor: </label>
                  </div>
                  <div className="col-lg-7">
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
                          isDisabled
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
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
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
                            handleChangeBuyer(e.value);
                            setSizeOption(null);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedPo([]);
                            setPoOption(null);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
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
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-7 ">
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
                              setSelectedPo([]);
                              setPoOption(null);
                              setSizeOption(null);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            isDisabled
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
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-7">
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
                              setSelectedPo([]),
                              setPoOption(null),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              setSizeOption(null)
                            )
                          }
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                          isDisabled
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
                    <label className="control-label">Operation:</label>
                  </div>
                  <div className="col-lg-7">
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
                          isDisabled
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
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.value,
                              }),
                              loadPoOptions(val.label),
                              setSelectedPo([]),
                              setPoOption(null),
                              setSizeOption(null)
                            )
                          }
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.value : "",
                          }}
                          isDisabled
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
                    <label className="control-label">PO No:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.label,
                              }),

                              getColor(val.label),
                              getSizeList(val.label)
                            )
                          }
                          value={{
                            label: selectedPo ? selectedPo.label : "",
                            value: selectedPo ? selectedPo.label : "",
                          }}
                          isDisabled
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
                    <label className="col-md-4 control-label ">
                      Width (Inch):
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={width}
                        onChange={(e) => {
                          setWidth(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Lay QTY:</label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="layQty"
                        min="0"
                        step="0.01"
                        value={layQty}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setLayQty(e.target.value);
                        }}
                        disabled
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
                    <div className="col-md-7">
                      <input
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
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">By:</label>
                    <div className="col-md-7">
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
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Fabric Item: </label>
                  </div>
                  <div className="col-lg-7">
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
                              })
                            )
                          }
                          value={{
                            label: selectedfabricItem.label,
                            value: selectedfabricItem.value,
                          }}
                          isDisabled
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
                    <label className="col-md-4  control-label">
                      Fabric Color:
                    </label>
                    <div className="col-md-7">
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
                            }}
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={fabricColorOption ? fabricColorOption : []}
                            value={selectedfabricColor}
                            components={animatedComponents}
                            //styles={{ clearIndicator: ClearIndicatorStyles }}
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
                              }
                            }}
                            isDisabled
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
                    <label className="col-md-4 control-label">Table No:</label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="tableNo"
                        min="0"
                        step="0.01"
                        value={tableNo}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          settableNo(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Pattern Number:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="layQty"
                        min="0"
                        step="0.01"
                        value={patternNumber ? patternNumber : ""}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setLayQty(e.target.value);
                        }}
                        disabled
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
                    <label className="control-label">Cutting Date:</label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      readOnly
                      type="date"
                      style={inputStyle}
                      name="cutDate"
                      id="cutDate"
                      value={cutDate ? cutDate : ""}
                      onChange={(e) => {
                        setCutDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {sizeOption && (
        <div
          className="card-body"
          style={{
            backgroundColor: "rgb(149 148 142 / 45%)",
            paddingTop: "10px",
          }}
        >
          <div style={{ width: "80%", height: "100%", overflow: "auto" }}>
            <table className="table table-bordered table-hover">
              <thead>
                <tr style={{ textAlign: "center" }}>
                  <td
                    style={{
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
                        <h5>
                          {" "}
                          <b>{element.size}</b>
                        </h5>
                      </th>
                    ))}
                  <td
                    style={{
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
                <tr style={{ textAlign: "center" }}>
                  <td
                    style={{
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
                        <td
                          key={idx + 9}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          <input
                            style={inputStyle}
                            name="serial"
                            type="number"
                            defaultValue={element.serial}
                            onChange={(e) =>
                              onInputChange("serial", element, e)
                            }
                            disabled
                          />
                        </td>
                      </>
                    ))}
                  <span
                    style={{
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    {""}
                  </span>
                </tr>
                <tr style={{ textAlign: "center" }}>
                  <td
                    style={{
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
                        <td
                          key={idx + 9}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          <input
                            style={inputStyle}
                            name="ratio"
                            type="number"
                            defaultValue={element.ratio}
                            onChange={(e) => onInputChange("ratio", element, e)}
                            disabled
                          />
                        </td>
                      </>
                    ))}
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {total}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div>
        <br></br>

        <div className={classes.root}>
          <AppBar position="static" color="default">
            <Tabs
              value={value}
              onChange={handleChange}
              indicatorColor="primary"
              textColor="primary"
              // variant="fullWidth"
              aria-label="full width tabs example"
            >
              <Tab label="All" {...a11yProps(0)} />
              <Tab label="Additional" {...a11yProps(1)} />
            </Tabs>
          </AppBar>
          <TabPanel
            overflowY="hidden"
            value={value}
            index={0}
            dir={theme.direction}
          >
            <Grid overflowY="hidden" container spacing={1}>
              <Grid item xs={12}>
                <Grid container spacing={1}>
                  <Grid style={{ paddingRight: "18px" }} item xs={5}>
                    <div className="form-row">
                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="col-lg-3 text-right">
                            <label className="control-label required">
                              {" "}
                              Part Name:{" "}
                            </label>
                          </div>
                          <div className="col-lg-4">
                            <Controller
                              control={control}
                              name="partName"
                              render={({
                                onChange,
                                value,
                                label,
                                name,
                                ref,
                              }) => (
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
                                  options={partNameOption ? partNameOption : []}
                                  onChange={(val) =>
                                    onChange(
                                      (val.value, val.label),
                                      setSelectePartName({
                                        label: val.label,
                                        value: val.value,
                                      }),
                                      intakeFormShowHide(val.label)
                                    )
                                  }
                                  value={{
                                    label: selectedPartName.label,
                                    value: selectedPartName.value,
                                  }}
                                />
                              )}
                              rules={{ required: "Please Select" }}
                            />
                          </div>

                          <div className="col-lg-2 text-center">
                            <button
                              className="btn btn-secondary"
                              onClick={(e) => {
                                setlineResponsiblePersoNShow(true);
                              }}
                            >
                              {" "}
                              <i className="fa fa-plus"></i>
                            </button>
                          </div>
                          {/* <div className="col-lg-3 text-center">
                                    <button id="btnAddNew" className="btn btn-info" style={{ padding: "8px" }} type="button" onClick={handleRowAdd}>
                                    <i className="fa fa-plus-circle">
                                    </i>Add Part</button>
                                    </div> */}
                        </div>
                      </div>
                    </div>

                    {intakeFormTable && (
                      <div className="form-row bg-info pt-5 text-white">
                        {/* <div className="form-group col-md-4">
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-4 control-label">From Intake:</label>
                                    <div className="col-md-7">
                                        <input
                                            type="number"
                                            style={inputStyle}
                                            name="fromIntake"
                                            min="0"
                                            step="1"
                                            placeholder="0"
                                            value={selectedFromIntake.fromIntake}
                                            ref={register({ required: true })}

                                            onChange={(e) => {

                                                setSelectedFromIntake({
                                                    fromIntake: e.target.value,
                                                })

                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="form-group col-md-4">
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-4 control-label">To Intake:</label>
                                    <div className="col-md-7">
                                        <input
                                            type="number"
                                            style={inputStyle}
                                            name="toIntake"
                                            min="0"
                                            step="1"
                                            placeholder="0"
                                            value={selectedToIntake.toIntake}
                                            ref={register({ required: true })}

                                            onChange={(e) => {
                                                setSelectedToIntake({
                                                    toIntake: e.target.value,
                                                })

                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div> */}
                        <div className="form-group col-md-6">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4 control-label">
                                Need Intake:
                              </label>
                              <div className="col-md-7">
                                <input
                                  type="number"
                                  style={inputStyle}
                                  name="needIntake"
                                  min="0"
                                  step="1"
                                  placeholder="0"
                                  value={selectedNeedIntake.needIntake}
                                  ref={register({ required: true })}
                                  onChange={(e) => {
                                    setSelectedNeedIntacke({
                                      needIntake: e.target.value,
                                    });
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="form-row">
                      <div className="form-group col-md-10">
                        <div className="col-md-12 d-md-flex justify-content-md-end">
                          <button
                            id="btnAddNew"
                            className="btn bg-primary text-white"
                            style={{ padding: "8px", marginRight: "53px" }}
                            type="button"
                            onClick={handleRowAdd}
                          >
                            <i className="fa fa-plus-circle"></i>Add Part
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="form-row">
                      <Grid item xs={12}>
                        <MaterialTable
                          title="Part List"
                          columns={columns}
                          data={partTableData}
                          icons={tableIcons}
                          // options={{
                          //     paging: false,
                          //     headerStyle: {
                          //         position: "sticky",
                          //         top: "0",
                          //         backgroundColor: "#066791",
                          //         color: "#fff",
                          //         fontSize: "10px",
                          //     },
                          //     maxBodyHeight: "600px",

                          //     // selection: true,
                          // }}

                          options={{
                            exportButton: true,
                            exportAllData: true,
                            paging: false,
                            headerStyle: {
                              position: "sticky",
                              top: "0",
                              backgroundColor: "#3c8dbc",
                              fontSize: "12px",
                              textTransform: "uppercase",
                            },
                            maxBodyHeight: 400,
                            actionsColumnIndex: -1,
                            addRowPosition: "last",
                            overflowY: "scroll",
                          }}
                          editable={{
                            // onRowDelete: (oldData) =>
                            //   new Promise((resolve, reject) => {
                            //     setTimeout(() => {
                            //       //
                            //       const dataDelete = [...shadeTableData];
                            //       const index = oldData.tableData.id;
                            //       dataDelete[index].active = 2;
                            //       setDetailData([...dataDelete]);
                            //       // dataDelete.splice(index,1,  dataDelete[index].active = 2);
                            //       dataDelete.splice(index, 1);
                            //       setshadeTableData([...dataDelete]);

                            //       resolve();
                            //     }, 1000);
                            //   }),

                            onRowDelete: (deleteData) =>
                              new Promise((resolve, reject) => {
                                setTimeout(() => {
                                  handlePartTblRowDelete(deleteData, resolve);
                                  resolve();
                                }, 10);
                              }),
                          }}
                        />
                      </Grid>
                    </div>
                  </Grid>

                  <Grid /*style={{"paddingLeft": "18px"}}*/ item xs={7}>
                    <div className="form-row">
                      <div className="form-group col-md-4">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label required">
                              Fabric Color:
                            </label>
                          </div>
                          <div className="col-lg-7">
                            <Controller
                              control={control}
                              name="shadeColor"
                              render={({
                                onChange,
                                value,
                                label,
                                name,
                                ref,
                              }) => (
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
                                  options={shadeColorOption || []}
                                  onChange={(val) =>
                                    onChange(
                                      (val.value, val.label),
                                      // resetShade(),

                                      setSelectedShade({
                                        label: "",
                                        value: "",
                                      }),
                                      loadShade(val.label),

                                      setSelectedShadeColor({
                                        label: val.label,
                                        value: val.value,
                                      })
                                    )
                                  }
                                  value={{
                                    label: selectedShadeColor.label,
                                    value: selectedShadeColor.value,
                                  }}
                                />
                              )}
                              // {partTableData.length > 0? isDisabled :null}
                              //disabled={selectedShadeColor.value}
                              rules={{ required: "Please Select" }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-4">
                        <div className="row">
                          <div className="col-lg-3 text-right">
                            <label className="control-label required">
                              Shade:
                            </label>
                          </div>
                          <div className="col-lg-7">
                            <Controller
                              control={control}
                              name="shade"
                              render={({
                                onChange,
                                value,
                                label,
                                name,
                                ref,
                              }) => (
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
                                  options={shadeOption ? shadeOption : []}
                                  onChange={(val) =>
                                    onChange(
                                      (val.value, val.label),
                                      setSelectedShade({
                                        label: val.label,
                                        value: val.value,
                                      })
                                    )
                                  }
                                  value={{
                                    label: selectedShade.label,
                                    value: selectedShade.value,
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
                            <label className="col-md-6 control-label required">
                              Total Lay QTY:
                            </label>
                            <div className="col-md-6">
                              <input
                                type="number"
                                style={inputStyle1}
                                name="toalLayQty"
                                min="0"
                                //step="0.01"
                                value={selectedShade.value}
                                ref={register({ required: true })}
                                disabled
                                // onChange={(e) => {
                                //     setLayQty(e.target.value)
                                // }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group col-md-4">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label required">
                              From SL:
                            </label>
                            <div className="col-md-7">
                              <input
                                type="number"
                                style={inputStyle}
                                name="fromSl"
                                min="0"
                                step="1"
                                placeholder="0"
                                value={selectedfromSl.fromSl}
                                ref={register({ required: true })}
                                onChange={(e) => {
                                  //setLayQty(e.target.value)
                                  // fromSl=e.target.value;

                                  setSelectedfromSl({
                                    fromSl: e.target.value,
                                  });
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-4">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-3 control-label required">
                              To SL:
                            </label>
                            <div className="col-md-7">
                              <input
                                type="number"
                                style={inputStyle}
                                name="toSl"
                                min="0"
                                step="1"
                                placeholder="0"
                                value={selectedtoSl.toSl}
                                ref={register({ required: true })}
                                onChange={(e) => {
                                  setSelectedtoSl({
                                    toSl: e.target.value,
                                  });
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-md-2">
                        <button
                          id="btnAddNew"
                          className="btn btn-info"
                          style={{ padding: "8px" }}
                          type="button"
                          onClick={handleRowAdd2}
                        >
                          <i className="fa fa-plus-circle"></i>Add Shade
                        </button>
                      </div>
                    </div>

                    {/* <div className="form-row">
                            <div className="col-md-2">
                                <button id="btnAddNew" className="btn btn-info" style={{padding: "8px"}} type="button" onClick={handleRowAdd}>
                                    <i className="fa fa-plus-circle">
                                    </i>Add Shade</button>
                            </div>
                        </div> */}
                    <div className="form-row">
                      <Grid item xs={12}>
                        <MaterialTable
                          title="Shade List"
                          columns={columns2}
                          data={shadeTableData}
                          icons={tableIcons}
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
                              fontSize: "12px",
                              textTransform: "uppercase",
                            },
                            maxBodyHeight: 400,
                            actionsColumnIndex: -1,
                            addRowPosition: "last",
                            overflowY: "scroll",
                          }}
                          // editable={{
                          //   // onRowDelete: (oldData) =>
                          //   //   new Promise((resolve, reject) => {
                          //   //     setTimeout(() => {
                          //   //       //
                          //   //       const dataDelete = [...shadeTableData];
                          //   //       const index = oldData.tableData.id;
                          //   //       dataDelete[index].active = 2;
                          //   //       setDetailData([...dataDelete]);
                          //   //       // dataDelete.splice(index,1,  dataDelete[index].active = 2);
                          //   //       dataDelete.splice(index, 1);
                          //   //       setshadeTableData([...dataDelete]);

                          //   //       resolve();
                          //   //     }, 1000);
                          //   //   }),

                          //   onRowDelete: (deleteData) =>
                          //     new Promise((resolve, reject) => {
                          //       setTimeout(() => {
                          //         handleRowDelete(deleteData, resolve);
                          //         resolve();
                          //       }, 10);
                          //     }),
                          // }}
                          editable={
                            !allSubmitShow
                              ? {
                                  onRowDelete: (deleteData) =>
                                    new Promise((resolve, reject) => {
                                      setTimeout(() => {
                                        handleRowDelete(deleteData, resolve);
                                        resolve();
                                      }, 10);
                                    }),
                                }
                              : undefined
                          }
                        />
                      </Grid>
                    </div>
                  </Grid>
                </Grid>

                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={postAllData}
                        disabled={allSubmitShow}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        Submit
                      </button>
                      <button className="btn btn-danger" onClick={resetForm}>
                        <i className="fa fa-repeat"> </i> Reset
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
              </Grid>
            </Grid>
          </TabPanel>
          {/* --------------------------------------------------------Additional-------------------------------------------------- */}
          <TabPanel
            overflowY="hidden"
            value={value}
            index={1}
            dir={theme.direction}
          >
            <Grid overflowY="hidden" container spacing={1}>
              <Grid item xs={12}>
                <Grid container spacing={1}>
                  <Grid style={{ paddingRight: "18px" }} item xs={5}>
                    <div className="form-row">
                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="col-lg-3 text-right">
                            <label className="control-label required">
                              Part Name:
                            </label>
                          </div>
                          <div className="col-lg-4">
                            <Controller
                              control={control}
                              name="partName"
                              render={({ onChange }) => (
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
                                  options={partNameOption ? partNameOption : []}
                                  onChange={(val) =>
                                    onChange(
                                      (val.value, val.label),
                                      setSelectePartNameAdditional({
                                        label: val.label,
                                        value: val.value,
                                      }),
                                      intakeFormShowHideAdditional(val.label)
                                    )
                                  }
                                  value={{
                                    label: selectedPartNameAdditional.label,
                                    value: selectedPartNameAdditional.value,
                                  }}
                                />
                              )}
                              rules={{ required: "Please Select" }}
                            />
                          </div>

                          <div className="col-lg-2 text-center">
                            <button
                              className="btn btn-secondary"
                              onClick={(e) => {
                                setlineResponsiblePersoNShowAdditionla(true);
                              }}
                            >
                              <i className="fa fa-plus"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {intakeFormTableAdditional && (
                      <div className="form-row bg-info pt-5 text-white">
                        <div className="form-group col-md-6">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4 control-label">
                                Need Intake:
                              </label>
                              <div className="col-md-7">
                                <input
                                  type="number"
                                  style={inputStyle}
                                  name="needIntake"
                                  min="0"
                                  step="1"
                                  placeholder="0"
                                  value={
                                    selectedNeedIntakeAdditional.needIntake
                                  }
                                  ref={register({ required: true })}
                                  onChange={(e) => {
                                    setSelectedNeedIntackeAdditional({
                                      needIntake: e.target.value,
                                    });
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="form-row">
                      <div className="form-group col-md-10">
                        <div className="col-md-12 d-md-flex justify-content-md-end">
                          <button
                            id="btnAddNew"
                            className="btn bg-primary text-white"
                            style={{ padding: "8px", marginRight: "53px" }}
                            type="button"
                            onClick={handleRowAddAdditional}
                          >
                            <i className="fa fa-plus-circle"></i>Add Part
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="form-row">
                      <Grid item xs={12}>
                        <MaterialTable
                          title="Part List"
                          columns={columns}
                          data={partTableDataAdditional}
                          icons={tableIcons}
                          options={{
                            exportButton: true,
                            exportAllData: true,
                            paging: false,
                            headerStyle: {
                              position: "sticky",
                              top: "0",
                              backgroundColor: "#3c8dbc",
                              fontSize: "12px",
                              textTransform: "uppercase",
                            },
                            maxBodyHeight: 400,
                            actionsColumnIndex: -1,
                            addRowPosition: "last",
                            overflowY: "scroll",
                          }}
                          editable={{
                            onRowDelete: (deleteData) =>
                              new Promise((resolve, reject) => {
                                setTimeout(() => {
                                  handlePartTblRowDeleteAdditional(
                                    deleteData,
                                    resolve
                                  );
                                  resolve();
                                }, 10);
                              }),
                          }}
                        />
                      </Grid>
                    </div>
                  </Grid>

                  <Grid item xs={7}>
                    <div className="form-row">
                      <div className="form-group col-md-4">
                        <div className="row">
                          <div className="col-lg-4 text-right">
                            <label className="control-label required">
                              Fabric Color:
                            </label>
                          </div>
                          <div className="col-lg-7">
                            <Controller
                              control={control}
                              name="shadeColor"
                              render={({ onChange }) => (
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
                                    shadeColorOption ? shadeColorOption : []
                                  }
                                  onChange={(val) =>
                                    onChange(
                                      (val.value, val.label),
                                      setSelectedShadeAdditional({
                                        label: "",
                                        value: "",
                                      }),
                                      loadShadeAdditional(val.label),
                                      setSelectedShadeColorAdditional({
                                        label: val.label,
                                        value: val.value,
                                      })
                                    )
                                  }
                                  value={{
                                    label: selectedShadeColorAdditional.label,
                                    value: selectedShadeColorAdditional.value,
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
                          <div className="col-lg-3 text-right">
                            <label className="control-label required">
                              Shade:
                            </label>
                          </div>
                          <div className="col-lg-7">
                            <Controller
                              control={control}
                              name="shade"
                              render={({
                                onChange,
                                value,
                                label,
                                name,
                                ref,
                              }) => (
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
                                  options={shadeOptionAdditional || []}
                                  onChange={(val) =>
                                    onChange(
                                      (val.value, val.label),
                                      setSelectedShadeAdditional({
                                        label: val.label,
                                        value: val.value,
                                      })
                                    )
                                  }
                                  value={{
                                    label: selectedShadeAdditional.label,
                                    value: selectedShadeAdditional.value,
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
                            <label className="col-md-6 control-label required">
                              Total Lay QTY:
                            </label>
                            <div className="col-md-6">
                              <input
                                type="number"
                                style={inputStyle1}
                                name="toalLayQty"
                                min="0"
                                value={selectedShadeAdditional.value}
                                ref={register({ required: true })}
                                disabled
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group col-md-4">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-4 control-label required">
                              From SL:
                            </label>
                            <div className="col-md-7">
                              <input
                                type="number"
                                style={inputStyle}
                                name="fromSl"
                                min="0"
                                step="1"
                                placeholder="0"
                                value={selectedfromSlAdditional.fromSl}
                                ref={register({ required: true })}
                                onChange={(e) => {
                                  setSelectedfromSlAdditional({
                                    fromSl: e.target.value,
                                  });
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-4">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-3 control-label required">
                              To SL:
                            </label>
                            <div className="col-md-7">
                              <input
                                type="number"
                                style={inputStyle}
                                name="toSl"
                                min="0"
                                step="1"
                                placeholder="0"
                                value={selectedtoSlAdditional.toSl}
                                ref={register({ required: true })}
                                onChange={(e) => {
                                  setSelectedtoSlAdditional({
                                    toSl: e.target.value,
                                  });
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-md-2">
                        <button
                          id="btnAddNew"
                          className="btn btn-info"
                          style={{ padding: "8px" }}
                          type="button"
                          onClick={handleRowAddAdditional2}
                        >
                          <i className="fa fa-plus-circle"></i>Add Shade
                        </button>
                      </div>
                    </div>

                    <div className="form-row">
                      <Grid item xs={12}>
                        <MaterialTable
                          title="Shade List"
                          columns={columns2}
                          data={shadeTableDataAdditional}
                          icons={tableIcons}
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
                              fontSize: "12px",
                              textTransform: "uppercase",
                            },
                            maxBodyHeight: 400,
                            actionsColumnIndex: -1,
                            addRowPosition: "last",
                            overflowY: "scroll",
                          }}
                          // editable={{
                          //   onRowDelete: (deleteData) =>
                          //     new Promise((resolve, reject) => {
                          //       setTimeout(() => {
                          //         handleRowDeleteAdditional(
                          //           deleteData,
                          //           resolve
                          //         );
                          //         resolve();
                          //       }, 10);
                          //     }),
                          // }}
                          editable={
                            !allSubmitShowAdditional
                              ? {
                                  onRowDelete: (deleteData) =>
                                    new Promise((resolve, reject) => {
                                      setTimeout(() => {
                                        handleRowDeleteAdditional(
                                          deleteData,
                                          resolve
                                        );
                                        resolve();
                                      }, 10);
                                    }),
                                }
                              : undefined
                          }
                        />
                      </Grid>
                    </div>
                  </Grid>
                </Grid>

                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={postAllDataAdditional}
                        disabled={allSubmitShowAdditional}
                      >
                        <i className="fa fa-floppy-o "></i>
                        Submit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={resetFormAdditional}
                      >
                        <i className="fa fa-repeat"> </i> Reset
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
              </Grid>
            </Grid>
          </TabPanel>
        </div>
      </div>

      {/* -------   LINE RESPONSIBLE PART ITEM   ------------   */}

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
                <u>Bundle Part Create</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Part Name:
                      </label>
                      <div className="col-md-8 ">
                        <input
                          type="text"
                          style={inputStyle}
                          id="partName"
                          name="partName"
                          placeholder="Enter Fabric Item"
                          value={partName}
                          //ref={register}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setPartName(e.target.value);
                          }}
                        />
                        {errors.partName && (
                          <span style={{ color: "hotpink" }}>
                            {errors.partName.message}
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
            <Button variant="primary" onClick={postPartName}>
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setlineResponsiblePersoNShow(false)}
            >
              Close
            </Button>

            <Button variant="danger" onClick={resetPartNameForm}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      {/* ----------   LINE RESPONSIBLE PART ITEM ADDITIONAL   ------------ */}

      <React.Fragment>
        <Modal
          show={lineResponsiblePersoNShowAdditionla}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setlineResponsiblePersoNShowAdditionla(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Bundle Part Create</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Part Name:
                      </label>
                      <div className="col-md-8 ">
                        <input
                          type="text"
                          style={inputStyle}
                          id="partName"
                          name="partName"
                          placeholder="Enter Fabric Item"
                          value={partNameAdditional}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setPartNameAdditional(e.target.value);
                          }}
                        />
                        {errors.partName && (
                          <span style={{ color: "hotpink" }}>
                            {errors.partName.message}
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
            <Button variant="primary" onClick={postPartName}>
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setlineResponsiblePersoNShowAdditionla(false)}
            >
              Close
            </Button>

            <Button variant="danger" onClick={resetPartNameFormAdditional}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default BundleStickerIssueEdit;
