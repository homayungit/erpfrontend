import React, { useState, useEffect, useContext } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import Alert from "@material-ui/lab/Alert";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import AsyncSelect from "react-select/async";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { confirmAlert } from "react-confirm-alert";
import tableIcons from "src/views/table_mui/TableMui";
import * as Yup from "yup";
import { Button, Modal } from "react-bootstrap";
import { forEach } from "lodash";
import { BorderLeft, BorderRight } from "@material-ui/icons";
import { cibBlackberry } from "@coreui/icons";
import $ from "jquery";
require("../Processbulletin/styles.css");

function CreateOperatorProcessTag() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    // todate: Yup.string().required("Please Select"),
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

  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
  });

  const [versionOption, setVersionOption] = useState(null);
  const [selectedVersion, setSelectedVersion] = useState({
    label: "",
    value: "",
  });
  const [employeelist, setEmployee] = useState();
  const [MSpaperResult, setMSpaperResult] = useState();
  const [machinelist, setMachine] = useState();
  const [lineResponsiblePersoNShow, setlineResponsiblePersoNShow] =
    useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState({
    label: "",
    value: "",
    otid: 0,
  });

  const [workStationOption, setworkStationOption] = useState();
  const [selectedWorkStation, setSelectedWorkStation] = useState({
    label: "",
    value: "",
  });

  const [wsnNo, setWsnNo] = useState(null);

  const [Lineresult, setLineresult] = useState(null);
  const [styleValue, setStyleValue] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);

  const [operator, setOperator] = useState(null);
  const [helper, setHelper] = useState(null);
  const [wsnId, setWsnId] = useState();
  var setInitHelper = null;

  const [sizeValue, setSizeValue] = useState(null);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });

  const [lineValue, setLineValue] = useState(null);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
  });

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });

  const [masterBulletinId, setMasterBulletinId] = useState(0);
  const [itemValue, setItemValue] = useState(null);
  const [totalWSValue, setTotalWSValue] = useState(null);

  const [isShow, setIsShow] = useState(false);
  const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });
  const [selectedTotalWS, setSelectedTotalWS] = useState({
    label: "",
    value: "",
  });
  const [buttonName, setButtonName] = useState("Save");
  const [totalWSN, setTotalWSN] = useState(0);
  const [paperMasterId, setPaperMasterId] = useState();
  const [fromdate, setFromDate] = useState(null);
  const [closedate, setToDate] = useState(null);

  const [styleclose, setStyleclose] = useState(0);
  const [readyProd, setReadyProd] = useState(0);
  // ------ Modal -------

  const [handleOptionChange, SethandleOptionChange] = useState("OP");

  const handleClose = () => setShow(false);

  const handleCloseOperator = () => {
    setShowOperator(false);
  };
  const [ModalData, setModalData] = useState([]);

  //  ------ work station ----

  const [wsnDropDownData, setwsnDropDownData] = useState([]);
  const [processApproved, setProcessApproved] = useState(false);
  const [show, setShow] = useState(false);
  const [showOperator, setShowOperator] = useState(false);

  const [wsnData, setWSNData] = useState([]);

  // ------------ Line Information ---------
  const [LineMasterID, setLineMasterID] = useState(0);
  const [LineResponsibleMasterID, setLineResponsibleMasterID] = useState(0);
  const [WSNProcessID, setWSNProcessID] = useState(0);
  const [LineInfoArr, setLineInfoArr] = useState([]);
  const [CheckEmployeeValue, setCheckEmployeeValue] = useState({});
  const [InputSupervisorValue, setInputSupervisorValue] = useState(null);
  const [selectedInputSupervisor, setSelectedInputSupervisor] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllOutputSupervisorValue, setAllOutputSupervisorValue] = useState({});
  const [OutputSupervisorValue, setOutputSupervisorValue] = useState(null);
  const [selectedOutputSupervisor, setSelectedOutputSupervisor] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllLineChefValue, setAllLineChefValue] = useState(null);
  const [LineChefValue, setLineChefValue] = useState(null);
  const [selectedLineChef, setSelectedLineChef] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });
  const [AllPOValue, setAllPOValue] = useState(null);
  const [POValue, setPOValue] = useState(null);
  const [selectedPO, setSelectedPO] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllPMValue, setAllPMValue] = useState(null);
  const [PMValue, setPMValue] = useState(null);
  const [selectedPM, setSelectedPM] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllAGMValue, setAllAGMValue] = useState(null);
  const [AGMValue, setAGMValue] = useState(null);
  const [selectedAGM, setSelectedAGM] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllCutManagerValue, setAllCutManagerValue] = useState(null);
  const [CutManagerValue, setCutManagerValue] = useState(null);
  const [selectedCutManager, setSelectedCutManager] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllPatternMasterValue, setAllPatternMasterValue] = useState(null);
  const [PatternMasterValue, setPatternMasterValue] = useState(null);
  const [selectedPatternMaster, setSelectedPatternMaster] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllInputQIValue, setAllInputQIValue] = useState(null);
  const [InputQIValue, setInputQIValue] = useState(null);
  const [selectedInputQI, setSelectedInputQI] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllInsideQIValue, setAllInsideQIValue] = useState(null);
  const [InsideQIValue, setInsideQIValue] = useState(null);
  const [selectedInsideQI, setSelectedInsideQI] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllTopSideQIValue, setAllTopSideQIValue] = useState(null);
  const [TopSideQIValue, setTopSideQIValue] = useState(null);
  const [selectedTopSideQI, setSelectedTopSideQI] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllQualitySupervisorValue, setAllQualitySupervisorValue] =
    useState(null);
  const [QualitySupervisorValue, setQualitySupervisorValue] = useState(null);
  const [selectedQualitySupervisor, setSelectedQualitySupervisor] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [ALLQualityInchargeValue, setALLQualityInchargeValue] = useState(null);
  const [QualityInchargeValue, setQualityInchargeValue] = useState(null);
  const [selectedQualityIncharge, setSelectedQualityIncharge] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllQualityManagerValue, setAllQualityManagerValue] = useState(null);
  const [QualityManagerValue, setQualityManagerValue] = useState(null);
  const [selectedQualityManager, setSelectedQualityManager] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllTechnologistValue, setAllTechnologistValue] = useState(null);
  const [TechnologistValue, setTechnologistValue] = useState(null);
  const [selectedTechnologist, setSelectedTechnologist] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [AllIEExecutiveValue, setAllIEExecutiveValue] = useState(null);
  const [IEExecutiveValue, setIEExecutiveValue] = useState(null);
  const [selectedIEExecutive, setSelectedIEExecutive] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [AllLineMechanicsValue, setAllLineMechanicsValue] = useState(null);
  const [LineMechanicsValue, setLineMechanicsValue] = useState(null);
  const [selectedLineMechanics, setSelectedLineMechanics] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });
  const [AllMaintManagerValue, setAllMaintManagerValue] = useState(null);
  const [MaintManagerValue, setMaintManagerValue] = useState(null);
  const [selectedMaintManager, setSelectedMaintManager] = useState({
    label: "",
    value: "",
    company: "",
    designation: "",
    department: "",
    floor: "",
    line: "",
    companyshortname: "",
    employeename: "",
  });

  const [cotid, setOTID] = useState(null);
  const [OperatorID, setOperatorID] = useState(0);

  const handleHelperChange = (e) => {
    setHelper(e.target.value);

    // if (Number.isInteger(setInitHelper)) {
    //   setButtonName("Save");
    // } else {
    //   setButtonName("Update");
    // }
  };

  const loadSeasonOptions = (buyerId) => {
    setSelectedSeason({ label: "", value: "" });
    setSeasonOption([]);

    return instance
      .post(`Common/get_season_by_buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleSaveLineData = () => {
    if (selectedEmployee.value !== "") {
      var partnameArray = [];
      ModalData.machinelist.active = 1;

      ModalData.machinelist.forEach((element) => {
        // if(element.tableData != undefined){

        if (element.tableData.checked == true && element.mtid == 0) {
          // && element.mtid !=0
          element.active = 1;
          partnameArray.push(element);
        } else if (element.tableData.checked == false && element.mtid > 0) {
          element.active = 0;
          partnameArray.push(element);
        }
        // }
      });

      const OPTAGdata = {};
      OPTAGdata.id = OperatorID;
      OPTAGdata.ie_master_lineinfo_id = LineMasterID;
      OPTAGdata.companyid = selectedCompany.value;
      OPTAGdata.lineid = selectedLine.value;
      OPTAGdata.mcserialnumber = 1;
      OPTAGdata.opidnumber = handleOptionChange === "OP" ? 1 : 2;
      //OPTAGdata.employeeid     = selectedEmployee.value;
      OPTAGdata.employeecardno = selectedEmployee.value;
      OPTAGdata.wsnid = WSNProcessID;
      OPTAGdata.active = 1;
      OPTAGdata.ischeck = 1;
      OPTAGdata.userid = globalValue.userid;
      OPTAGdata.adloginid = globalValue.adloginid;

      var resultOPTAG;
      instance
        .post("MasterLineInfo/CreateUpdateOPTAG", JSON.stringify(OPTAGdata))
        .then((res) => {
          resultOPTAG = res.data.res;
          if (resultOPTAG > 0) {
            toast.success("Successfully Saved");
            wsnData[wsnId].cardno = selectedEmployee.value;
            wsnData[wsnId].employeename = selectedEmployee.label;
            wsnData[wsnId].company = selectedEmployee.company;
            wsnData[wsnId].designation = selectedEmployee.designation;
            wsnData[wsnId].department = selectedEmployee.department;

            wsnData[wsnId].otid = resultOPTAG;
            wsnData[wsnId].optype = handleOptionChange === "OP" ? 1 : 2;
            setOperatorID(resultOPTAG);
            setShowOperator(false);
            setSelectedEmployee({ label: "", value: "" });

            if (partnameArray.length > 0) {
              // ------------ MC TAG ------
              for (var i = 0; i < partnameArray.length; i++) {
                const data = {};
                data.id = partnameArray[i].mtid;
                data.ie_master_lineinfo_id = parseInt(LineMasterID);
                data.companyid = selectedCompany.value;
                data.lineid = selectedLine.value;
                data.mcserialnumber = 1; //partnameArray[i].codeno;
                data.opidnumber = parseInt(resultOPTAG);
                data.mcidnumber = partnameArray[i].name;
                data.wsnid = WSNProcessID;
                data.active = partnameArray[i].active;
                data.ischeck = 1;
                data.userid = globalValue.userid;
                data.adloginid = globalValue.adloginid;

                var result;
                instance
                  .post(
                    "MasterLineInfo/CreateUpdateMCTAG",
                    JSON.stringify(data)
                  )
                  .then((res) => {
                    result = res.data.res;
                    setShowOperator(false);
                    // setOTID(result)

                    // partnameArray = []
                  })
                  .catch((error) => {
                    console.log(error);
                  });
              }
            }
          } else {
            toast.warn("Operator And Machine Not Saved..!!");
          }
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      toast.error("Please Select an Operator!!!");
    }
  };

  //  ------ work station ----

  const columnMachine = [
    { title: "Id", field: "id", hidden: true },
    {
      title: "Select",
      field: "active",
      hidden: true,
      // isDisabled: true,
    },
    {
      title: "AssetNo",
      field: "codeno",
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
      title: "Name",
      field: "name",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
  ];

  const handleShow = (e) => {
    // setModalData([]);
    // wsnData[e].processlist.forEach((element) => {
    //   if (element.active == 1) {
    //     element.tableData = { checked: true };
    //   }

    //   if (isExistProcessListData.indexOf(element.process_index) !== -1) {
    //     element.assigned = "Y";
    //   } else {
    //     element.assigned = "N";
    //   }
    // });

    // setModalData(wsnData[e]);
    // setDataidx(null);
    // setDataidx(e);

    setModalData([]);
    wsnData[e].processlist.forEach((element) => {
      if (element.active == 1) {
        element.tableData = { checked: true };
      }
    });

    setModalData(wsnData[e]);
    setShow(true);
  };

  const column = [
    { title: "Id", field: "id", hidden: true },
    {
      title: "Select",
      field: "active",
      hidden: true,
    },
    {
      title: "Already Assigned",
      field: "assigned",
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
      title: "Process Index",
      field: "process_index",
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
      title: "Part Name",
      field: "partname",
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
      title: "Process MC",
      field: "machinename",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 10,
      },
    },
    {
      title: "Need Machine",
      field: "needMachine",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 10,
      },
    },
    {
      title: "F-SMV",
      field: "smv",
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
      title: "Assigned SMV",
      field: "takenSMV",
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
      title: "Furniture Name",
      field: "furnitureName",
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
      title: "Critical Process",
      field: "criticalProcess",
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
      title: "Technical Attachment",
      field: "technicalAttachment",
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
      title: "Measurement",
      field: "measurement",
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
      title: "Presser Foot",
      field: "footPresser",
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
      title: "Needle Number",
      field: "needleNumber",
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
      title: "Remarks",
      field: "remarks",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
  ];

  //debugger
  const handleShowOperator = (e) => {
    setWsnId(e);

    // ---------------------

    loadEmployee("0");

    // wsnData[e].employeename = selectedEmployee.label;
    setWSNProcessID(wsnData[e].id);

    setOperatorID(wsnData[e].otid);

    wsnData[e].processlist.forEach((element) => {
      if (element.active == 1) {
        element.tableData = { checked: true };
      }
    });

    wsnData[e].machinelist.forEach((element) => {
      if (element.mcidnumber > 0) {
        element.tableData = { checked: true };
      }
    });

    setModalData(wsnData[e]);
    setWsnNo(
      wsnData[e].workstationpostionno
        ? "WSN-" + wsnData[e].workstationpostionno
        : "WSN-" + wsnData[e].slno
    );

    setShowOperator(true);
    if (wsnData[e].employeename != "") {
      setSelectedEmployee({
        label: wsnData[e].employeename,
        value: wsnData[e].cardno,
        otid: wsnData[e].otid,
        company: wsnData[e].company,
        designation: wsnData[e].designation,
        department: wsnData[e].department,
      });
    } else if (wsnData[e].employeename == "" && selectedEmployee.cardno != "") {
      setSelectedEmployee({ label: "", value: "" });
    }

    // else{
    //   setSelectedEmployee({label: wsnData[e].employeename, value: wsnData[e].cardno, otid:wsnData[e].otid, company:wsnData[e].company, designation:wsnData[e].designation, department:wsnData[e].department });
    // }

    setOTID(wsnData[e].otid);
    SethandleOptionChange(wsnData[e].optype === 2 ? "IEOP" : "OP");
  };


  const handelDateChange = (e) => {
    if (fromdate != e.target.value) {
      if (LineMasterID > 0) {
        setButtonName("Update");
      }
    }
    setFromDate(e.target.value);
  };

  const handelCloseDateChange = (e) => {
    if (closedate != e.target.value) {
      if (LineMasterID > 0) {
        setButtonName("Update");
      }
    }
    setToDate(e.target.value);
  };

  const handelChangeProductionComplete = (e) => {
    if (styleclose != e.target.checked && LineMasterID != 0) {
      if (LineMasterID > 0) {
        setButtonName("Update");
      }
    }

    if (e.target.checked == true) {
      setStyleclose(1);
    } else {
      setStyleclose(0);
    }
  };

  const handelChangeReadyForProduction = (e) => {
    if (readyProd != e.target.checked && LineMasterID != 0) {
      if (LineMasterID > 0) {
        setButtonName("Update");
      }
    }

    if (e.target.checked == true) {
      setReadyProd(1);
    } else {
      setReadyProd(0);
    }
  };

  useEffect(() => {
    loadBuyerOptions();
    loadCompany();
    // loadLine();
    // loadWorkStationOptions();

    loadMachine();
  }, []);

  const loadVersion = (Size) => {
    debugger;
    var BuyerId = selectedBuyer.value;
    var StyleId = selectedStyle.value;
    var ItemId = selectedItem.value;
    var OperationId = selectedOperation.value;

    instance
      .post(
        `Common/get_payper_layout_version/${
          encodeURIComponent(BuyerId)}/${
            encodeURIComponent(StyleId)}/${
              encodeURIComponent(ItemId)}/${
                encodeURIComponent(OperationId)}/${
                  encodeURIComponent(Size)}`
      )
      .then((res) => {
        setVersionOption(res.data.res);
      });
  };

  const handleChangeOperation = (value) => {
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setWSNData([]);
    // setRating();
    setIsShow(false);

    var buyer = selectedBuyer.value;
    var style = selectedStyle.value;
    var item = selectedItem.value;
    var operation = value;
    instance
      .post(
        `Common/get_approved_size_by_buyerid_styleid_itemid_operation/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(item)}/${
                encodeURIComponent(operation)}`
      )
      .then((res) => setSizeValue(res.data.res));
  };

  const loadInputSuperVisor = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
      encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setInputSupervisorValue(res.data.res));
  };

  const loadOutputSuperVisor = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
      encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setOutputSupervisorValue(res.data.res));
  };

  const lodLineChief = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
      encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setLineChefValue(res.data.res));
  };

  const lodPO = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
      encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setPOValue(res.data.res));
  };

  const lodSrPM = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
      encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setPMValue(res.data.res));
    console.log("Dmoe-1--------" + PMValue);
  };

  const lodAGM = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
      encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setAGMValue(res.data.res));
  };

  const lodCuttingManager = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
          encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setCutManagerValue(res.data.res));
  };

  const lodPatternMaster = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
      encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setPatternMasterValue(res.data.res));
  };

  const lodInputQI = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
          encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setInputQIValue(res.data.res));
  };

  const lodInsideQI = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
      encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setInsideQIValue(res.data.res));
  };

  const lodTopSideQI = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
          encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setTopSideQIValue(res.data.res));
  };

  const lodQualitySupervisor = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
         encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setQualitySupervisorValue(res.data.res));
  };

  const lodQualityIncharge = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
          encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setQualityInchargeValue(res.data.res));
  };

  const lodQualityManager = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
        encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setQualityManagerValue(res.data.res));
  };

  const lodTechnologist = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
          encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setTechnologistValue(res.data.res));
  };

  const lodIEExecutive = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
        encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setIEExecutiveValue(res.data.res));
  };

  const lodLineMechanics = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
          encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setLineMechanicsValue(res.data.res));
  };

  const lodMaintManager = (label, search) => {
    var company = label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "Industrial,production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
       encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setMaintManagerValue(res.data.res));
  };

  const loadEmployee = (search) => {
    var company = selectedCompany.label;
    var floor = "";
    var line = ""; //selectedLine.label;
    var department = "production";
    var designation = "0";

    return instance
      .post(
        `MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
       encodeURIComponent(company)}/${
        encodeURIComponent(department)}/${
          encodeURIComponent(designation)}/${
            encodeURIComponent(search)}/${
              encodeURIComponent(selectedFloor.label)}`)
      .then((res) => setEmployee(res.data.res));
  };

  const employeeLoadByType = (e) => {
    SethandleOptionChange(e.target.value);
    setSelectedEmployee({ label: "", value: "" });

    if (handleOptionChange === "OP") {
      var company = selectedCompany.label;

      var line = "";
      var department = "Production";
      var floor = "Operator";

      return instance
        .post(
          `MasterLineInfo/GetEmployeeListByCompanyFloor/${
            encodeURIComponent(company)}/${
              encodeURIComponent(department)}/${
                encodeURIComponent(floor)}`)
        .then((res) => setEmployee(res.data.res));
    } else if (handleOptionChange == "IEOP") {
      var company = selectedCompany.label;

      var line = "";
      var department = "Industrial";
      var floor = "Operator";

      return instance
        .post(
          `MasterLineInfo/GetEmployeeListByCompanyFloor/${
            encodeURIComponent(company)}/${
              encodeURIComponent(department)}/${
                encodeURIComponent(floor)}`)
        .then((res) => setEmployee(res.data.res));
    }
  };

  const loadMachine = () => {
    return instance
      .post(`MasterLineInfo/GetMachineList`)
      .then((res) => setMachine(res.data.res));
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyerApproved")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", floor: "" });
    setSelectedLine({ label: "", label: "" });
    setLineValue(null);
    return instance
      .post(`Common/getFloorByCompany/${
        encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };

  const loadLine = (floorID) => {
    setSelectedLine({ label: "", label: "" });

    var companyid = selectedCompany.value;
    return instance
      .post(`Common/getLineByFloorCompany/${
        encodeURIComponent(companyid)}/${
          encodeURIComponent(floorID)}`)
      .then((res) => setLineValue(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setButtonName("Save");
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    // setWSNData([]);
    setIsShow(false);

    setOperator("");
    setHelper("");

    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);
    var id = selectedBuyer.value;
    var seasonId = value;
    instance
      .post(`Common/GetIeDropDownStyleApprovedList/${
        encodeURIComponent(id)}/${
          encodeURIComponent(seasonId)}`)
      .then((res) => setStyleValue(res.data.res));
  };

  const inputStyle3 = {
    width: "200px",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.30rem",
  };
  const inputStyle4 = {
    width: "200px",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.30rem",
    background: "white",
  };

  const handleChangeStyle = (value) => {
    setButtonName("Save");
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    //setWSNData([]);
    setIsShow(false);

    var buyerid = selectedBuyer.value;
    var styleid = value;
    instance
      .post(`Common/GetDropDownItembyStyleIdApproved/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(styleid)}`)
      .then((res) => setItemValue(res.data.res));
  };

  // const handleChangeItem = (value) => {
  //   setButtonName("Save");
  //   setSelectedSize({ label: "", value: "" });
  //   setSizeValue(null);
  //   setworkStationOption({ label: "", value: "" });
  //   setSelectedWorkStation({ label: "", value: "" });
  //   setworkStationOption(null);
  //   setTotalWSValue(null);

  //   setIsShow(false);
  //   var item = value;
  //   var buyer = selectedBuyer.value;
  //   var style = selectedStyle.value;
  //   instance
  //     .post(
  //       `Common/GetDropDownApprovedSizeByBuyerIdStyleIdItemIdCopy/${buyer}/${style}/${item}`
  //     )
  //     .then((res) => setSizeValue(res.data.res));
  // };

  const handleChangeItem = (value) => {
    setButtonName("Save");
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setworkStationOption({ label: "", value: "" });
    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);
    setTotalWSValue(null);

    var buyerid = selectedBuyer.value;
    var styleid = selectedStyle.value;
    var itemid = value;
    return instance
      .post(
        `Common/get_approved_operation_by_buyerid_styleid_itemid/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(styleid)}/${
              encodeURIComponent(itemid)}`
      )
      .then((res) => {
        var operationList = res.data.res;
        setOperationValue(operationList);
      });
  };

  const loadWorkStation = (value) => {
    setworkStationOption({ label: "", value: "" });
    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);
    setTotalWSValue(null);
    // setWSNData([]);
    setIsShow(false);
    var buyerid = selectedBuyer.value;
    var Styleid = selectedStyle.value;
    var itemid = selectedItem.value;
    var sizedid = value;
    instance
      .post(
        `Common/GetDropDownApprovedWorkStationByBuyerIdStyleIdItemId/${
          encodeURIComponent(selectedCompany.value)}/${
              encodeURIComponent(buyerid)}/${
                encodeURIComponent(Styleid)}/${
                  encodeURIComponent(itemid)}/${
                    encodeURIComponent(sizedid)}/${
                      encodeURIComponent(selectedFloor.value)}/${
                        encodeURIComponent(selectedLine.value)}`
        )
      .then((res) => setworkStationOption(res.data.res));
  };

  const handleChangAmendment = (value) => {
    // setSelectedTotalWS({ label: "", value: "" });
    // setTotalWSValue(null);
    // setWSNData([]);
    // setIsShow(false);
    // var size = value;
    // instance.post(`PaperLayout/GetDropDownTotalWS/${size}`).then((res) => {
    //   setTotalWSValue(res.data.res);
    // });
  };

  const handleSaveLineEmployeeInfo = () => {
    const data = {};
    data.id = LineResponsibleMasterID;
    data.masterlineinfoid = LineMasterID;
    data.inputemployeecardno = selectedInputSupervisor.value;
    data.inputemployeename = selectedInputSupervisor.label;
    data.outputemployeecardno = selectedOutputSupervisor.value;
    data.outputemployeename = selectedOutputSupervisor.label;
    data.linechifemployeecardno = selectedLineChef.value;
    data.linechifemployeename = selectedLineChef.label;
    data.poemployeecardno = selectedPO.value;
    data.poemployeename = selectedPO.label;
    data.pmemployeecardno = selectedPM.value;
    data.pmemployeename = selectedPM.label;
    data.agmemployeecardno = selectedAGM.value;
    data.agmemployeename = selectedAGM.label;
    data.cuttmanaemployeecardno = selectedCutManager.value;
    data.cuttmanaemployeename = selectedCutManager.label;
    data.patternmasteremployeecardno = selectedPatternMaster.value;
    data.patternmasteremployeename = selectedPatternMaster.label;
    data.inputqiemployeecardno = selectedInputQI.value;
    data.inputqiemployeename = selectedInputQI.label;
    data.insideqiemployeecardno = selectedInsideQI.value;
    data.insideqiemployeenname = selectedInsideQI.label;
    data.topsideqiemployeecardno = selectedTopSideQI.value;
    data.topsideqiemployeename = selectedTopSideQI.label;
    data.qsupervisoremployeecardno = selectedQualitySupervisor.value;
    data.qsupervisoremployeename = selectedQualitySupervisor.label;
    data.qinchargeemployeecardno = selectedQualityIncharge.value;
    data.qinchargeemployeename = selectedQualityIncharge.label;
    data.quamanageremployeecardno = selectedQualityManager.value;
    data.quamanageremployeename = selectedQualityManager.label;
    data.technologistemployeecardno = selectedTechnologist.value;
    data.technologistemployeename = selectedTechnologist.label;
    data.iemtemployeecardno = selectedIEExecutive.value;
    data.iemtemployeename = selectedIEExecutive.label;
    data.linemechaemployeecardno = selectedLineMechanics.value;
    data.linemechaemployeename = selectedLineMechanics.label;
    data.mainmanageremployeecardno = selectedMaintManager.value;
    data.mainmanageremployeename = selectedMaintManager.label;
    data.active = 1;
    data.ischeck = 1;
    data.userid = globalValue.userid;
    data.adloginid = globalValue.adloginid;

    var result;
    instance
      .post(
        "MasterLineInfo/CreateUpdateLineResponsiblePersonByLineMaster",
        JSON.stringify(data)
      )
      .then((res) => {
        result = res.data.res;

        toast.success("Successfully Saved.");
        setlineResponsiblePersoNShow(false);
      })
      .catch((error) => {
        console.log(error);
      });

    // }
  };

  const LineEmployeeData = (lineMasterID) => {
    // var Lineresult = "";
    instance
      .post(
        `MasterLineInfo/get_line_reponsible_person_in_By_LineMasterID/${
          encodeURIComponent(lineMasterID)}`
      )
      .then((res) => {
        // Lineresult = res.data.res;
        setLineresult(res.data.res);
        if (Lineresult !== "") {
          setLineResponsibleMasterID(Lineresult[0].id);
          setSelectedInputSupervisor({
            label: Lineresult[0].inputemployeename,
            value: Lineresult[0].inputemployeecardno,
          });
          setSelectedOutputSupervisor({
            label: Lineresult[0].outputemployeename,
            value: Lineresult[0].outputemployeecardno,
          });
          setSelectedLineChef({
            label: Lineresult[0].linechifemployeename,
            value: Lineresult[0].linechifemployeecardno,
          });
          setSelectedPO({
            label: Lineresult[0].poemployeename,
            value: Lineresult[0].poemployeecardno,
          });
          setSelectedPM({
            label: Lineresult[0].pmemployeename,
            value: Lineresult[0].pmemployeecardno,
          });
          setSelectedAGM({
            label: Lineresult[0].agmemployeename,
            value: Lineresult[0].agmemployeecardno,
          });
          setSelectedCutManager({
            label: Lineresult[0].cuttmanaemployeename,
            value: Lineresult[0].cuttmanaemployeecardno,
          });
          setSelectedPatternMaster({
            label: Lineresult[0].patternmasteremployeename,
            value: Lineresult[0].patternmasteremployeecardno,
          });
          setSelectedInputQI({
            label: Lineresult[0].inputqiemployeename,
            value: Lineresult[0].inputqiemployeecardno,
          });
          setSelectedInsideQI({
            label: Lineresult[0].insideqiemployeenname,
            value: Lineresult[0].insideqiemployeecardno,
          });
          setSelectedTopSideQI({
            label: Lineresult[0].topsideqiemployeename,
            value: Lineresult[0].topsideqiemployeecardno,
          });
          setSelectedQualitySupervisor({
            label: Lineresult[0].qsupervisoremployeename,
            value: Lineresult[0].qsupervisoremployeecardno,
          });
          setSelectedQualityIncharge({
            label: Lineresult[0].qinchargeemployeename,
            value: Lineresult[0].qinchargeemployeecardno,
          });
          setSelectedQualityManager({
            label: Lineresult[0].quamanageremployeename,
            value: Lineresult[0].quamanageremployeecardno,
          });
          setSelectedTechnologist({
            label: Lineresult[0].technologistemployeename,
            value: Lineresult[0].technologistemployeecardno,
          });
          setSelectedIEExecutive({
            label: Lineresult[0].iemtemployeename,
            value: Lineresult[0].iemtemployeecardno,
          });
          setSelectedLineMechanics({
            label: Lineresult[0].linemechaemployeename,
            value: Lineresult[0].linemechaemployeecardno,
          });
          setSelectedMaintManager({
            label: Lineresult[0].mainmanageremployeename,
            value: Lineresult[0].mainmanageremployeecardno,
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const AddMaster = () => {
    debugger
    if (buttonName === "Save") {
      if (
        fromdate &&
        // closedate &&
        selectedCompany.label &&
        selectedLine.label &&
        selectedBuyer.label &&
        selectedStyle.label &&
        selectedItem.label &&
        selectedOperation.label &&
        selectedSize.label &&
        helper.toString() &&
        selectedWorkStation.label &&
        selectedVersion.label &&
        selectedSeason.value
      ) {
        var data = {};

        data.companyid = selectedCompany.value;
        data.lineid = selectedLine.value;
        data.floorid = selectedFloor.value;
        data.buyerid = selectedBuyer.value;
        data.buyer = selectedBuyer.label;
        data.styleid = selectedStyle.value;
        data.styleno = selectedStyle.label;
        data.itemid = selectedItem.value;
        data.item = selectedItem.label;
        data.operationid = selectedOperation.value;
        data.operation = selectedOperation.label;

        data.moperator = operator;
        data.helper = helper;

        data.sizeid = selectedSize.value;
        data.size = selectedSize.label;
        data.stylestartdate = fromdate;
        data.styleclosedate = closedate;
        data.workstation = selectedWorkStation.label;
        data.styleclose = styleclose;
        data.readyforproduction = readyProd;

        data.masterpaperlayoutid = selectedWorkStation.masterpaperlayoutid;
        data.processbulletingid = selectedWorkStation.processbulletinid;
        data.version = selectedVersion.label;
        data.seasonid = selectedSeason.value ? selectedSeason.value : 0;

        const fdata = { ...data, ...globalValue };

        console.log(fdata);

        var result;
        instance
          .post("MasterLineInfo/CreateUpdateMaster", JSON.stringify(fdata))
          .then((res) => {
            result = res.data.res;

            if (result === "Already Exist") {
              // GetWSNData(paperMasterId, masterBulletinId);
              FindMasterPaperLayout(
                selectedBuyer.value,
                selectedStyle.value,
                selectedItem.value,

                selectedSize.value,
                selectedWorkStation.label,
                selectedOperation.value
              );
              setIsShow(true);
              // toast.error("Already Exist.");
            } else {
              setLineMasterID(res.data.res);
              FindMasterPaperLayout(
                selectedBuyer.value,
                selectedStyle.value,
                selectedItem.value,
                selectedSize.value,
                selectedWorkStation.label,
                selectedOperation.value
              );
              LineEmployeeData(res.data.res);

              setIsShow(true);
              if (buttonName === "Save") {
                toast.success("Successfully Saved.");
              } else {
                // toast.warning("Already Exist.");
              }
            }
            setButtonName("Find");
          })
          .catch((error) => {
            //console.log(error);
          });
      } else {
        toast.error("Please Select All Required Fields..!!!");
        setButtonName("Save");
      }
    } else if (buttonName === "Update") {
      if (
        fromdate &&
        // closedate &&
        selectedCompany.label &&
        selectedLine.label &&
        selectedBuyer.label &&
        selectedStyle.label &&
        selectedItem.label &&
        selectedOperation.label &&
        selectedSize.label &&
        helper.toString() &&
        selectedWorkStation.label &&
        selectedVersion.label
      ) {
        var data = {};
        debugger
        data.id = LineMasterID;
        data.companyid = selectedCompany.value;
        data.lineid = selectedLine.value;
        data.floorid = selectedFloor.value;
        data.buyerid = selectedBuyer.value;
        data.buyer = selectedBuyer.label;
        data.styleid = selectedStyle.value;
        data.styleno = selectedStyle.label;
        data.itemid = selectedItem.value;
        data.item = selectedItem.label;
        data.sizeid = selectedSize.value;
        data.size = selectedSize.label;
        data.stylestartdate = fromdate;
        data.styleclosedate = closedate;
        data.workstation = selectedWorkStation.label;
        data.styleclose = styleclose;
        data.readyforproduction = readyProd;
        data.ischeck = 1;
        data.operationid = selectedOperation.value;
        data.operation = selectedOperation.label;

        data.moperator = operator;
        data.helper = parseInt(helper);

        data.masterpaperlayoutid = selectedWorkStation.masterpaperlayoutid;
        data.processbulletingid = selectedWorkStation.processbulletinid;
        data.version = selectedVersion.label;
debugger
        const fdata = { ...data, ...globalValue };
        //console.log(fdata);
        var result;
        instance
          .post("MasterLineInfo/CreateUpdateMaster", JSON.stringify(fdata))
          .then((res) => {
            result = res.data.res;

            if (result === "Already Exist") {
              // GetWSNData(paperMasterId, masterBulletinId);
              FindMasterPaperLayout(
                selectedBuyer.value,
                selectedStyle.value,
                selectedItem.value,
                selectedOperation.value,
                selectedSize.value,
                selectedWorkStation.label
              );
              setIsShow(true);
              // toast.error("Already Exist.");
            } else {
              setLineMasterID(res.data.res);
              FindMasterPaperLayout(
                selectedBuyer.value,
                selectedStyle.value,
                selectedItem.value,
                selectedOperation.value,
                selectedSize.value,
                selectedWorkStation.label
              );
              LineEmployeeData(res.data.res);

              setIsShow(true);
              if (buttonName === "Update") {
                toast.success("Successfully Updated.");
              } else {
                toast.warning("Already Exist.");
              }
            }
            setButtonName("Find");
          })
          .catch((error) => {
            //console.log(error);
          });
      } else {
        toast.error("Please Select All Required Fields..!!!");
      }
    } else {
      if (
        selectedCompany.label &&
        selectedLine.label &&
        selectedBuyer.label &&
        selectedStyle.label &&
        selectedItem.label &&
        selectedOperation.label &&
        selectedSize.label &&
        selectedWorkStation.label &&
        selectedVersion.label
      ) {
        const data = {};

        data.companyid = selectedCompany.value;
        data.lineid = selectedLine.value;
        data.floorid = selectedFloor.value;
        data.buyerid = selectedBuyer.value;
        data.buyer = selectedBuyer.label;
        data.styleid = selectedStyle.value;
        data.styleno = selectedStyle.label;
        data.itemid = selectedItem.value;
        data.item = selectedItem.label;
        data.sizeid = selectedSize.value;
        data.size = selectedSize.label;
        data.stylestartdate = fromdate;
        data.styleclosedate = closedate;
        data.workstation = selectedWorkStation.label;
        data.styleclose = styleclose;
        data.readyforproduction = readyProd;
        data.masterpaperlayoutid = selectedWorkStation.masterpaperlayoutid;
        data.processbulletingid = selectedWorkStation.processbulletinid;
        data.operationid = selectedOperation.value;
        data.operation = selectedOperation.label;

        data.moperator = operator;
        data.helper = parseInt(helper);
        data.version = selectedVersion.label;

        const fdata = { ...data, ...globalValue };
        //console.log(fdata);
        var result;
        instance
          .post("MasterLineInfo/CreateUpdateMaster", JSON.stringify(fdata))
          .then((res) => {
            result = res.data.res;

            if (result === "Already Exist") {
              // GetWSNData(paperMasterId, masterBulletinId);
              FindMasterPaperLayout(
                selectedBuyer.value,
                selectedStyle.value,
                selectedItem.value,

                selectedSize.value,
                selectedWorkStation.label,
                selectedOperation.value
              );
              setIsShow(true);
              // toast.error("Already Exist.");
            } else {
              setLineMasterID(res.data.res);
              FindMasterPaperLayout(
                selectedBuyer.value,
                selectedStyle.value,
                selectedItem.value,

                selectedSize.value,
                selectedWorkStation.label,
                selectedOperation.value
              );
              LineEmployeeData(res.data.res);

              setIsShow(true);
              if (buttonName === "Save") {
                toast.success("Successfully Saved.");
              } else {
                // toast.warning("Already Exist.");
              }
            }
            setButtonName("Find");
          })
          .catch((error) => {
            //console.log(error);
          });
      } else {
        toast.error("Please Select All Required Fields..!!!");
      }
    }
  };

  const FindMasterPaperLayoutExist = (
    companyid,
    floorid,
    lineid,
    buyerid,
    styleid,
    itemid,
    sizeid,
    totalwsn
  ) => {
    var resultMaster;

    instance
      .post(
        `MasterLineInfo/GetLineMasterIDByBuyerStyleItemSizeWSN/${
        
      encodeURIComponent(companyid)}/${
        encodeURIComponent(floorid)}/${
          encodeURIComponent(lineid)}/${
            encodeURIComponent(buyerid)}/${
              encodeURIComponent(styleid)}/${
                encodeURIComponent(itemid)}/${
                  encodeURIComponent(sizeid)}/${
                    encodeURIComponent(totalwsn)}`
  )
      .then((res) => {
        resultMaster = res.data.res;

        console.log(resultMaster);
        if (resultMaster) {
          debugger
          setFromDate(resultMaster.stylestartdate);
          setLineMasterID(resultMaster.id);
          setToDate(resultMaster.styleclosedate);
          setStyleclose(resultMaster.styleclose);
          setHelper(resultMaster.helper);
          setInitHelper =
            resultMaster.helper !== null || resultMaster.helper !== undefined
              ? null
              : resultMaster.helper;
          setButtonName("Find");
          setTotalWSN(res.data.res.totalWorkstation);
          setPaperMasterId(res.data.res.id);
          setReadyProd(resultMaster.readyforproduction);
        }
      });
  };

  const FindMasterPaperLayout2 = (masterid, wsnvalue) => {
    var result;
    instance
      .post(`PaperLayout/GetMasterByID/${
        encodeURIComponent(masterid)}/${
          encodeURIComponent(wsnvalue)}`)
      .then((res) => {
        result = res.data.res;
        if (result) {
          setMSpaperResult(res.data.res);
          setOperator(res.data.res.moperator + res.data.res.helper);
        }
      });
  };

  const FindMasterPaperLayout = (
    buyerid,
    styleid,
    itemid,
    sizeid,
    totalwsn,
    operationid
  ) => {
    var resultMaster;
    instance
      .post(
        `MasterLineInfo/GetApprovedWsnByBuyerStyleItemSizeWS/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(styleid)}/${
              encodeURIComponent(itemid)}/${
                encodeURIComponent(sizeid)}/${
                  encodeURIComponent(totalwsn)}/${
                    encodeURIComponent(operationid)}`
      )
      .then((res) => {
        resultMaster = res.data.res;
        if (resultMaster) {
          GetWSNData(resultMaster.id, resultMaster.processBulletinid);
          setButtonName("Find");
          setTotalWSN(res.data.res.totalWorkstation);
          setPaperMasterId(res.data.res.id);
          loadEmployee("0");
        }
      });
  };

  const GetLineResponsiblePerson = (lineMasterID) => {
    var resultMaster;
    instance
      .post(
        `MasterLineInfo/GetApprovedWsnByBuyerStyleItemSizeWS/${
          encodeURIComponent(lineMasterID)}`
      )
      .then((res) => {
        resultMaster = res.data.res;
        // if (resultMaster) {
        //   GetWSNData(resultMaster.id, resultMaster.processBulletinid)
        //   setButtonName("Find");
        //   setTotalWSN(res.data.res.totalWorkstation);
        //   setPaperMasterId(res.data.res.id);
        // }
      });
  };

  const GetWSNData = (paperlayoutid, bulletingid) => {
    instance
      .post(
        `MasterLineInfo/GetApprovedWsnListByPaperlayoutID/${
          encodeURIComponent(paperlayoutid)}/${
            encodeURIComponent(bulletingid)}/${
              encodeURIComponent(LineMasterID)}`
      )
      .then((res) => {
        debugger
        var existArray = [];

        var result = JSON.parse(res.data.res);
        //console.log(result, "WSNData");
        // setWSNData(result);
        setWSNData(result);
        result.forEach((el) => {
          el.processlist.forEach((element) => {
            if (element.active === 1) {
              existArray.push(element);
            }
          });
        });

        setMachine(result[0].machinelist);
        // console.log (machinelist)

        //  console.log(existArray);
        // const uniqueArray = getUniqueListBy(existArray, "process_index").map(
        //   (item) => item.process_index
        // );

        // setIsExistProcessListData(uniqueArray);
        //console.log(" uniqueArray", uniqueArray);
        setIsShow(true);
        // //console.log("WSn data", result);
        var list = [];
        var feedinglist = [];
        for (var i = 1; i <= selectedTotalWS.value; i++) {
          list.push({ label: "WSN-" + i, value: i });
          if (i === 1) {
            feedinglist.push({ label: "Input", value: i - 1 });
          } else {
            feedinglist.push({ label: "WSN-" + (i - 1), value: i - 1 });
          }
        }

        if (result[0].isapproved === 1) {
          setProcessApproved(true);
        } else {
          setProcessApproved(false);
        }

        setwsnDropDownData(list);
        // setFeedingDropDownData(feedinglist);
      });
  };

  const backToList = () => {
    history.goBack();
    reset();
  };
  const resetForm = (e) => {
    e.preventDefault();
    reset({ operator: null, helper: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSeasonOption([]);
    setStyleValue(null);
    setLineValue(null);
    setworkStationOption(null);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setIsShow(false);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setSelecteCompany({ label: "", value: "" });
    setSelectedLine({ label: "", value: "" });
    setSelectedWorkStation({ label: "", value: "" });
    setSelecteFloor({ label: "", value: "" });
    setLineresult(null);
    setFloor(null);
    setFromDate(null);
    setLineresult(null);

    setOperator("");
    setHelper("");

    setStyleclose(0);
    setReadyProd(0);
    setLineMasterID(0);
    setButtonName("Save");
    resetModalForm();
    setToDate(null);
    // addnodeafter: "",
    reset({ buyer: null, fromdate: null, closedate: null });
  };

  const loadAllEmployee = (val) => {
    if (val === "SSL") {
      $.ajax({
        url: "http://192.168.15.20:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
        type: "GET",
        data: {
          numberOfWords: 10,
        },
        dataType: "json",
        success: function (data) {
          // console.log(JSON.stringify(data));
          if (data.length > 0) {
            var finaldata = {
              id: 0,
              cmnpy: "SSL",
              employee: data,
            };
            console.log(finaldata);
            instance
              .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
              .then((res) => {
                console.log(res);
              })
              .catch((error) => console.log(error))
              .finally();
          }
        },
        error: function (request, error) {
          //  alert("Request: "+JSON.stringify(request));
        },
      });
    }
    if (val === "SOL") {
      $.ajax({
        url: "http://192.168.1.31:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
        type: "GET",
        data: {
          numberOfWords: 10,
        },
        dataType: "json",
        success: function (data) {
          if (data.length > 0) {
            var finaldata = {
              id: 0,
              cmnpy: "SOL",
              employee: data,
            };
            console.log(finaldata);
            instance
              .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
              .then((res) => {
                console.log(res);
              })
              .catch((error) => console.log(error))
              .finally();
          }
        },
        error: function (request, error) {
          //alert("Request: "+JSON.stringify(request));
        },
      });
    }
    if (val === "SCO") {
      $.ajax({
        url: "http://192.168.2.212:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
        type: "GET",
        data: {
          numberOfWords: 10,
        },
        dataType: "json",
        success: function (data) {
          if (data.length > 0) {
            var finaldata = {
              id: 0,
              cmnpy: "SCO",
              employee: data,
            };
            console.log(finaldata);
            instance
              .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
              .then((res) => {
                console.log(res);
              })
              .catch((error) => console.log(error))
              .finally();
          }
        },
        error: function (request, error) {
          //alert("Request: "+JSON.stringify(request));
        },
      });
    }
    if (val === "CNS") {
      $.ajax({
        url: "http://192.168.4.11:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
        type: "GET",
        data: {
          numberOfWords: 10,
        },
        dataType: "json",
        success: function (data) {
          if (data.length > 0) {
            var finaldata = {
              id: 0,
              cmnpy: "CNS",
              employee: data,
            };
            console.log(finaldata);
            instance
              .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
              .then((res) => {
                console.log(res);
              })
              .catch((error) => console.log(error))
              .finally();
          }
        },
        error: function (request, error) {
          //alert("Request: "+JSON.stringify(request));
        },
      });
    }
    if (val === "SAL") {
      $.ajax({
        url: "http://192.168.3.130:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
        type: "GET",
        data: {
          numberOfWords: 10,
        },
        dataType: "json",
        success: function (data) {
          if (data.length > 0) {
            var finaldata = {
              id: 0,
              cmnpy: "SAL",
              employee: data,
            };
            console.log(finaldata);
            instance
              .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
              .then((res) => {
                console.log(res);
              })
              .catch((error) => console.log(error))
              .finally();
          }
        },
        error: function (request, error) {
          //alert("Request: "+JSON.stringify(request));
        },
      });
    }
    if (val === "SARA_Production") {
      $.ajax({
        url: "http://192.168.5.2:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
        type: "GET",
        data: {
          numberOfWords: 10,
        },
        dataType: "json",
        success: function (data) {
          if (data.length > 0) {
            var finaldata = {
              id: 0,
              cmnpy: "SARA_Production",
              employee: data,
            };
            console.log(finaldata);
            instance
              .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
              .then((res) => {
                console.log(res);
              })
              .catch((error) => console.log(error))
              .finally();
          }
        },
        error: function (request, error) {
          //alert("Request: "+JSON.stringify(request));
        },
      });
    }
    if (val === "SCO_BUYING") {
      $.ajax({
        url: "http://192.168.2.212:93//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
        type: "GET",
        data: {
          numberOfWords: 10,
        },
        dataType: "json",
        success: function (data) {
          if (data.length > 0) {
            var finaldata = {
              id: 0,
              cmnpy: "SCO_BUYING",
              employee: data,
            };
            console.log(finaldata);
            instance
              .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
              .then((res) => {
                console.log(res);
              })
              .catch((error) => console.log(error))
              .finally();
          }
        },
        error: function (request, error) {
          //alert("Request: "+JSON.stringify(request));
        },
      });
    }
    if (val === "SARA_SCO") {
      $.ajax({
        url: "http://192.168.32.3:991//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
        type: "GET",
        data: {
          numberOfWords: 10,
        },
        dataType: "json",
        success: function (data) {
          if (data.length > 0) {
            var finaldata = {
              id: 0,
              cmnpy: "SARA_SCO",
              employee: data,
            };
            console.log(finaldata);
            instance
              .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
              .then((res) => {
                console.log(res);
              })
              .catch((error) => console.log(error))
              .finally();
          }
        },
        error: function (request, error) {
          //alert("Request: "+JSON.stringify(request));
        },
      });
    }
  };

  const resetModalForm = () => {
    // e.preventDefault();

    setSelectedInputSupervisor({ label: "", value: "" });
    setSelectedOutputSupervisor({ label: "", value: "" });
    setSelectedLineChef({ label: "", value: "" });
    setSelectedPO({ label: "", value: "" });
    setSelectedPM({ label: "", value: "" });
    setSelectedAGM({ label: "", value: "" });
    setSelectedCutManager({ label: "", value: "" });
    setSelectedPatternMaster({ label: "", value: "" });
    setSelectedInputQI({ label: "", value: "" });
    setSelectedInsideQI({ label: "", value: "" });
    setSelectedTopSideQI({ label: "", value: "" });
    setSelectedQualitySupervisor({ label: "", value: "" });
    setSelectedQualityIncharge({ label: "", value: "" });
    setSelectedQualityManager({ label: "", value: "" });
    setSelectedTechnologist({ label: "", value: "" });
    setSelectedIEExecutive({ label: "", value: "" });
    setSelectedLineMechanics({ label: "", value: "" });
    setSelectedMaintManager({ label: "", value: "" });
  };

  return (
    <>
      <ToastLoad />
      {/* <form onSubmit={handleSubmit(AddMaster)} autoComplete="off"> */}
      <div id="accordion">
        <div className="card">
          <div className="card-header" id="headingOne">
            <h5 className="mb-0">
              <button
                className="btn btn-link"
                data-toggle="collapse"
                data-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                Master
              </button>
            </h5>
          </div>

          <div
            id="collapseOne"
            className="collapse show"
            aria-labelledby="headingOne"
            data-parent="#accordion"
          >
            <div className="card-body">
              <div
                style={{
                  backgroundColor: "#006880",
                  paddingTop: "5px",
                  color: "White",
                }}
                className="form-row"
              >
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right required">
                      <label className="control-label">
                        Production Start Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-5">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        //defaultValue={fromdate}
                        value={fromdate}
                        onChange={handelDateChange}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">
                        Production Close Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-5">
                      <input
                        type="date"
                        style={inputStyle}
                        name="closedate"
                        id="closedate"
                        value={closedate}
                        onChange={handelCloseDateChange}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-2">
                      <input
                        type="checkbox"
                        id="styleclose"
                        checked={styleclose === 1 ? "checked" : ""}
                        onChange={handelChangeProductionComplete}
                      />
                    </div>

                    <div className="col-lg-10 text-left">
                      <label htmlFor="styleclose" className="control-label">
                        &nbsp;&nbsp;&nbsp;&nbsp; Is Production Complete{" "}
                      </label>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-2">
                      <input
                        type="checkbox"
                        id="readyProd"
                        checked={readyProd === 1 ? "checked" : ""}
                        onChange={handelChangeReadyForProduction}
                      />
                    </div>

                    <div className="col-lg-10 text-left">
                      <label htmlFor="readyProd" className="control-label">
                        &nbsp;&nbsp;&nbsp;&nbsp; Ready For Production{" "}
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{ background: "#b6e2b6", paddingTop: "5px" }}
                className="form-row"
              >
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        {" "}
                        Company:{" "}
                      </label>
                    </div>
                    <div className="col-lg-5">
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
                                setSelecteCompany({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadAllEmployee(val.label),

                                loadFloor(val.label),

                                // loadEmployee(val.label),
                                loadInputSuperVisor(val.label, "0"),
                                loadOutputSuperVisor(val.label, "0"),
                                lodLineChief(val.label, "0"),
                                lodPO(val.label, "0"),
                                lodSrPM(val.label, "0"),
                                lodAGM(val.label, "0"),
                                lodCuttingManager(val.label, "0"),
                                lodPatternMaster(val.label, "0"),
                                lodInputQI(val.label, "0"),
                                lodInsideQI(val.label, "0"),
                                lodTopSideQI(val.label, "0"),
                                lodQualitySupervisor(val.label, "0"),
                                lodQualityIncharge(val.label, "0"),
                                lodQualityManager(val.label, "0"),
                                lodTechnologist(val.label, "0"),
                                lodIEExecutive(val.label, "0"),
                                lodLineMechanics(val.label, "0"),
                                lodMaintManager(val.label, "0")
                              )
                            }
                            value={{
                              label: selectedCompany.label,
                              value: selectedCompany.value,
                            }}
                            isDisabled={LineMasterID === 0 ? false : true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required"> Floor: </label>
                    </div>
                    <div className="col-lg-5">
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
                                loadLine(val.value),
                                (val.value, val.label),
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
                            isDisabled={LineMasterID === 0 ? false : true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Line:</label>
                    </div>
                    <div className="col-lg-5">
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
                            getOptionLabel={(e) => e.linename}
                            getOptionValue={(e) => e.id}
                            options={lineValue ? lineValue : []}
                            onChange={(val) => {
                              //debugger
                              onChange(
                                (val.id, val.linename),
                                setSelectedLine({
                                  // label: val.label,
                                  // value: val.value,
                                  label: val.linename,
                                  value: val.id,
                                })
                              );
                            }}
                            value={{
                              linename: selectedLine.label,
                              id: selectedLine.value,
                            }}
                            isDisabled={LineMasterID === 0 ? false : true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* <div className="form-row">

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required"> Company: </label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix='select'
                            cacheOptions
                            defaultOptions
                            styles={{

                              menu: (provided) => ({ ...provided, zIndex: 9999 }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={company ? company : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),

                                setSelecteCompany({
                                  label: val.label,
                                  value: val.value,
                                }),

                                loadFloor(val.value),
                              
                                loadInputSuperVisor(val.label),
                                loadOutputSuperVisor(val.label),
                                lodLineChief(val.label),
                                lodPO(val.label),
                                lodSrPM(val.label),
                                lodAGM(val.label),
                                lodCuttingManager(val.label),
                                lodPatternMaster(val.label),
                                lodInputQI(val.label),
                                lodInsideQI(val.label),
                                lodTopSideQI(val.label),
                                lodQualitySupervisor(val.label),
                                lodQualityIncharge(val.label),
                                lodQualityManager(val.label),
                                lodTechnologist(val.label),
                                lodIEExecutive(val.label),
                                lodLineMechanics(val.label),
                                lodMaintManager(val.label),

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



                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required"> Floor: </label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix='select'
                            cacheOptions
                            defaultOptions
                            styles={{

                              menu: (provided) => ({ ...provided, zIndex: 9999 }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={floor ? floor : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),

                                setSelecteFloor({
                                  label: val.label,
                                  value: val.value,
                                }),


                              )
                            }
                            value={{
                              label: selectedFloor.label,
                              value: selectedFloor.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>

                  </div>

                </div>
                </div> */}

              <div
                style={{ background: "#b6e2b6", paddingTop: "5px" }}
                className="form-row"
              >
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              debugger;
                              setSelectedSeason({ label: "", value: "" });
                              setSeasonOption([]);
                              // handleChangeBuyer(e.value);

                              // reset({season=""});
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              loadSeasonOptions(e.value);
                            }}
                            value={{
                              //how to access label here?
                              value: value,
                              label: value,
                            }}
                            defaultValue={{
                              //how to access label here?
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                            isDisabled={LineMasterID === 0 ? false : true}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Season:</label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              handleChangeBuyer(e.value);
                              // reset({season=""});
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            // value={{
                            //   //how to access label here?
                            //   value: value,
                            //   label: value,
                            // }}
                            value={{
                              label: selectedSeason.label,
                              value: selectedSeason.value,
                            }}
                            defaultValue={{
                              //how to access label here?
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            isDisabled={LineMasterID === 0 ? false : true}
                          />
                        )}
                        name="season"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Style:</label>
                    </div>
                    <div className="col-lg-5">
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
                            options={styleValue ? styleValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                handleChangeStyle(val.value),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setOperator("")
                              )
                            }
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
                            }}
                            isDisabled={LineMasterID === 0 ? false : true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{ background: "#b6e2b6", paddingTop: "5px" }}
                className="form-row"
              >
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        GMT.Type:
                      </label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        control={control}
                        name="itemId"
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
                            options={itemValue ? itemValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                handleChangeItem(val.value),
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
                            isDisabled={LineMasterID === 0 ? false : true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Operation:
                      </label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        control={control}
                        name="itemId"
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
                                handleChangeOperation(val.value),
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
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Size:</label>
                    </div>

                    <div className="col-lg-5">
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
                            options={sizeValue ? sizeValue : []}
                            onChange={(value) => {
                              onChange(
                                (value.value, value.label, value.masterid),
                                loadWorkStation(value.value),
                                setSelectedSize({
                                  label: value.label,
                                  value: value.value,
                                }),
                                loadVersion(value.value),
                                // FindMasterPaperLayout(value.masterid)
                                setMasterBulletinId(value.masterid)
                              );
                            }}
                            value={{
                              label: selectedSize.label,
                              value: selectedSize.value,
                            }}
                            isDisabled={LineMasterID === 0 ? false : true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Version:
                    </label>
                    <div className="col-md-5">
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
                              setSelectedVersion({
                                label: value,
                                value: value,
                              });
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
                            disabled={LineMasterID === 0 ? false : true}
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

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Total Workstations:
                      </label>
                    </div>

                    <div className="col-lg-5">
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
                            options={workStationOption ? workStationOption : []}
                            onChange={(value) => {
                              onChange(
                                (value.value, value.label, value.masterid),
                                handleChangAmendment(value.masterid),
                                FindMasterPaperLayoutExist(
                                  selectedCompany.value,
                                  selectedFloor.value,
                                  selectedLine.value,
                                  selectedBuyer.value,
                                  selectedStyle.value,
                                  selectedItem.value,
                                  selectedSize.value,
                                  value.label
                                ),

                                setSelectedWorkStation({
                                  label: value.label,
                                  value: value.value,
                                  masterpaperlayoutid:
                                    value.masterpaperlayoutid,
                                  processbulletinid: value.processbulletinid,
                                  masterlineid: value.masterlineid,
                                }),

                                setMasterBulletinId(value.masterid),
                                FindMasterPaperLayout2(
                                  value.processbulletinid,
                                  value.label
                                )
                              );
                            }}
                            value={{
                              label: selectedWorkStation.label,
                              value: selectedWorkStation.value,
                            }}
                            isDisabled={LineMasterID === 0 ? false : true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Operator :
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        type="number"
                        style={inputStyle4}
                        disabled
                        placeholder="Operator"
                        name="helper"
                        value={operator}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Helper :</label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        type="number"
                        style={inputStyle3}
                        placeholder="Helper"
                        name="helper"
                        onChange={(e) => {
                          handleHelperChange(e);
                        }}
                        value={helper}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4"></div>
                    <div className="col-lg-5">
                      <button
                        disabled={
                          LineMasterID === 0 || wsnData.length <= 0
                            ? true
                            : false
                        }
                        type="button"
                        className="btn btn-dark"
                        onClick={(e) => {
                          setlineResponsiblePersoNShow(true);
                          AddMaster();
                        }}
                      >
                        Line Responsible Person
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className=" col-lg-4 col-md-4"></div>
                <div className=" col-lg-4 col-md-4"></div>
                <div className=" col-lg-4 col-md-4 pull-right">
                  <ul className="list-inline mb-1 pull-right">
                    <li className="list-inline-item">
                      {selectedBuyer.label &&
                      selectedStyle.label &&
                      selectedItem.label &&
                      selectedSize.label &&
                      selectedTotalWS.label ? (
                        <button
                          type="submit"
                          className="btn btn-primary"
                          onClick={AddMaster}
                          data-placement="top"
                          title={buttonName}
                          data-toggle="collapse"
                          data-target="#collapseOne"
                          aria-expanded="true"
                          aria-controls="collapseOne"
                        >
                          {" "}
                          {buttonName === "Save" ? (
                            <i className="fa fa-floppy-o"></i>
                          ) : (
                            <i className="fa fa-search"></i>
                          )}
                          {buttonName}
                        </button>
                      ) : (
                        <button
                          type="submit"
                          className="btn btn-primary"
                          onClick={AddMaster}
                          data-placement="top"
                          title={buttonName}
                        >
                          {" "}
                          {buttonName === "Save" ? (
                            <i className="fa fa-floppy-o"></i>
                          ) : (
                            <i className="fa fa-search"></i>
                          )}
                          {buttonName}
                        </button>
                      )}
                    </li>
                    <li className="list-inline-item">
                      <button
                        // type="reset"
                        // className="btn btn-danger"
                        // onClick={resetForm}
                        // data-toggle="tooltip"
                        // data-placement="Reset"
                        // title="Reset"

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
                        className="btn btn-info"
                        onClick={backToList}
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
            </div>
          </div>
        </div>
      </div>
      {isShow ? (
        <div className="card">
          <div className="m-1">
            <div className="card-body row">
              <div className="col-lg-12">
                {/* <div className="row" style={{ backgroundColor: '#9CC3D5FF' }}>
                                <div className="col-lg-12">
                                    <h1 className="text-center p-3 text-uppercase" style={{ color: '#9CC3D5FF', backgroundColor: '#0063B2FF' }}>Start</h1>
                                </div>
                                <div className="form-group col-5 ml-5">
                                    <div className="row">
                                        <div className="col-6">
                                            <div className="card" style={{ backgroundColor: "#F2EDD7FF", color: '#755139FF' }}>
                                                <div className="card-body">
                                                    <h5 >OPR 1</h5>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="card" style={{ backgroundColor: '#755139FF' }}>
                                                <div className="card-body">
                                                    <h5 className="text-light">Not Selected</h5>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>


                                <div className="col-1" style={{ color: '#0063B2FF', backgroundColor: '#0063B2FF' }}></div>
                                <div className="form-group col-5">
                                    <div className="row">
                                        <div className="col-6">
                                            <div className="card" style={{ backgroundColor: '#755139FF' }}>
                                                <div className="card-body">
                                                    <h5 className="text-light">Not Selected</h5>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="card" style={{ backgroundColor: "#F2EDD7FF", color: '#755139FF' }}>
                                                <div className="card-body">
                                                    <h5 >OPR 2</h5>
                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                </div>

                                <div className="form-group col-5 ml-5">
                                    <div className="row">
                                        <div className="col-6">
                                            <div className="card" style={{ backgroundColor: "#F2EDD7FF", color: '#755139FF' }}>
                                                <div className="card-body">
                                                    <h5 >OPR 1</h5>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="card" style={{ backgroundColor: '#755139FF' }}>
                                                <div className="card-body">
                                                    <h5 className="text-light">Not Selected</h5>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>


                                <div className="col-1" style={{ color: '#0063B2FF', backgroundColor: '#0063B2FF' }}></div>
                                <div className="form-group col-5">
                                    <div className="row">
                                        <div className="col-6">
                                            <div className="card" style={{ backgroundColor: '#755139FF' }}>
                                                <div className="card-body">
                                                    <h5 className="text-light">Not Selected</h5>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="card" style={{ backgroundColor: "#F2EDD7FF", color: '#755139FF' }}>
                                                <div className="card-body">
                                                    <h5 >OPR 2</h5>
                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                </div>

                                <div className="col-lg-12">
                                    <h1 className="text-center p-3 pr-5 text-uppercase" style={{ color: '#9CC3D5FF', backgroundColor: '#0063B2FF' }}>End</h1>
                                </div>
                            </div> */}
                {/* {isShow ? ( */}
                <div className="row ml-0 mr-1">
                  <div className="col-lg-12">
                    <div
                      className="row"
                      style={{ backgroundColor: "#9CC3D5FF" }}
                    >
                      <div className="col-lg-12">
                        <h1
                          className="text-center pt-3 pb-3 pr-5 text-uppercase"
                          style={{
                            color: "#9CC3D5FF",
                            backgroundColor: "#0063B2FF",
                          }}
                        >
                          Start
                        </h1>
                      </div>

                      {wsnData.map((a, idx) => {
                        return a.slno % 2 !== 0 ? (
                          <React.Fragment key={a.slno}>
                            <div className="form-group col-6 ml-6" key={a.slno}>
                              <div
                                className="row pt-3"
                                style={{
                                  border: "2px solid #c71635",
                                  BorderLeft: "5px solid #c71635",
                                }}
                              >
                                <div className="col-2" style={{ right: "0px" }}>
                                  {a.slno === "1" || a.slno === 1 ? (
                                    <label
                                      className="control-label"
                                      style={{
                                        fontSize: "13px",
                                        fontFamily: "cursive",
                                        fontWeight: "bold",
                                        color: "#rgb(71 60 239 / 81%)",
                                      }}
                                    >
                                      Feeding From
                                    </label>
                                  ) : null}
                                  <div
                                    className="card"
                                    style={{
                                      backgroundColor: "#F2EDD7FF",
                                      color: "#755139FF",
                                      fontSize: "12px",
                                    }}
                                  >
                                    <div className="card-body">
                                      {/* <br /> */}
                                      <label
                                        className="control-label"
                                        style={{ cursor: "pointer" }}
                                      ></label>
                                      {a.feeding === "WSN-0" ? (
                                        <u
                                          style={{
                                            cursor: "pointer",
                                            fontSize: "10px",
                                            fontFamily: "cursive",
                                            fontWeight: "bold",
                                            color: "#1890ff",
                                          }}
                                        >
                                          Super Market
                                        </u>
                                      ) : (
                                        <u
                                          style={{
                                            cursor: "pointer",
                                            fontSize: "10px",
                                            fontFamily: "cursive",
                                            fontWeight: "bold",
                                            color: "#1890ff",
                                          }}
                                        >
                                          {" "}
                                          {a.feeding}
                                        </u>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                <div className="col-2" style={{ right: "0px" }}>
                                  {a.slno === "1" || a.slno === 1 ? (
                                    <label
                                      className="control-label"
                                      style={{
                                        fontSize: "13px",
                                        fontFamily: "cursive",
                                        fontWeight: "bold",
                                        color: "#rgb(71 60 239 / 81%)",
                                      }}
                                    >
                                      WSN
                                    </label>
                                  ) : null}
                                  <div
                                    className="card"
                                    style={{
                                      backgroundColor: "#F2EDD7FF",
                                      color: "#755139FF",
                                      fontSize: "12px",
                                    }}
                                  >
                                    <div className="card-body">
                                      <label>
                                        {a.workstationpostionno
                                          ? "WSN-" + a.workstationpostionno
                                          : "WSN-" + a.slno}
                                      </label>
                                    </div>
                                  </div>
                                </div>

                                <div
                                  className="col-3"
                                  onClick={() => handleShow(idx)}
                                  style={{ right: "0px" }}
                                >
                                  {a.slno === "1" || a.slno === 1 ? (
                                    <label
                                      className="control-label"
                                      style={{
                                        fontSize: "13px",
                                        fontFamily: "cursive",
                                        fontWeight: "bold",
                                        color: "#rgb(71 60 239 / 81%)",
                                      }}
                                    >
                                      Process
                                    </label>
                                  ) : null}
                                  <div
                                    className="card"
                                    style={{
                                      backgroundColor: "#755139FF",
                                      height: "63px",
                                    }}
                                  >
                                    <div className="card-body">
                                      <h5 className="text-light context-menu">
                                        {a.partname === null ||
                                        a.partname === "" ? (
                                          <u style={{ cursor: "pointer" }}>
                                            Not Selected
                                          </u>
                                        ) : (
                                          <u style={{ cursor: "pointer" }}>
                                            {a.partname}
                                          </u>
                                        )}
                                      </h5>
                                      <h5 className="text-light context-menu">
                                        {a.totalsmv ? (
                                          <p
                                            style={{
                                              cursor: "pointer",
                                              color: "white",
                                            }}
                                          >
                                            Total SMV :{a.totalsmv}
                                          </p>
                                        ) : (
                                          <p style={{ cursor: "pointer" }}></p>
                                        )}
                                      </h5>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-2">
                                  {a.slno === "1" || a.slno === 1 ? (
                                    <label
                                      className="control-label"
                                      style={{
                                        fontSize: "13px",
                                        fontFamily: "cursive",
                                        fontWeight: "bold",
                                        color: "#rgb(71 60 239 / 81%)",
                                      }}
                                    >
                                      Merge WSN
                                    </label>
                                  ) : null}
                                  <div
                                    className="card"
                                    style={{
                                      backgroundColor: "#F2EDD7FF",
                                      color: "#755139FF",
                                      fontSize: "12px",
                                    }}
                                  >
                                    <div className="card-body">
                                      <label>
                                        {a.mergewsn ? "WSN-" + a.mergewsn : ""}
                                      </label>

                                      {/* <Controller
                                        control={control}
                                        name="wsndropdown"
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
                                              fontSize: "12px",
                                             
                                              menu: (provided) => ({
                                                ...provided,
                                                zIndex: 9999,
                                              }),
                                            }}
                                            getOptionLabel={(e) => e.label}
                                            getOptionValue={(e) => e.value}
                                            options={
                                              wsnDropDownData ? wsnDropDownData : []
                                            }
                                            onChange={(value) => {
                                              
                                              onChange(
                                                (value.value, value.label),
                                                (wsnData[idx].mergewsn = value.value),
                                              
                                                setWSNData(wsnData)
                                               
                                              );
                                            }}
                                            value={{
                                              label: a.mergewsn
                                                ? "WSN-" + a.mergewsn
                                                : "",
                                              value: a.mergewsn ? a.mergewsn : "",
                                            }}
                                            defaultValue={{
                                              label: "",
                                              value: "",
                                            }}
                                            isDisabled={processApproved}
                                          />
                                        )}
                                      /> */}
                                    </div>
                                  </div>
                                </div>

                                <div
                                  className="col-3"
                                  onClick={() => handleShowOperator(idx)}
                                  style={{ right: "0px" }}
                                >
                                  {a.slno === "1" || a.slno === 1 ? (
                                    <label
                                      className="control-label"
                                      style={{
                                        fontSize: "13px",
                                        fontFamily: "cursive",
                                        fontWeight: "bold",
                                        color: "#rgb(71 60 239 / 81%)",
                                      }}
                                    >
                                      Operator
                                    </label>
                                  ) : null}
                                  <div
                                    className="card"
                                    style={{
                                      backgroundColor: "#755139FF",
                                      height: "63px",
                                    }}
                                  >
                                    <div className="card-body">
                                      <h5 className="text-light context-menu">
                                        {a.employeename === null ||
                                        a.employeename === "" ? (
                                          <u style={{ cursor: "pointer" }}>
                                            Not Selected
                                          </u>
                                        ) : (
                                          <u style={{ cursor: "pointer" }}>
                                            {a.employeename}
                                          </u>
                                        )}
                                      </h5>
                                      <h5 className="text-light context-menu">
                                        {a.totalsmv ? (
                                          <p
                                            style={{
                                              cursor: "pointer",
                                              color: "white",
                                            }}
                                          >
                                            {/* {selectedEmployee.label} */}
                                          </p>
                                        ) : (
                                          <p style={{ cursor: "pointer" }}></p>
                                        )}
                                      </h5>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            {/* <div
                              className="colmd-0 ml-3"
                              style={{
                                color: "#0063B2FF",
                                backgroundColor: "#0063B2FF",
                              }}
                            >
                              
                            </div> */}
                          </React.Fragment>
                        ) : (
                          <div className="form-group col-6 ml-6" key={a.slno}>
                            <div
                              className="row pt-3"
                              style={{
                                border: "2px solid #c71635",
                                BorderRight: "5px solid #c71635",
                              }}
                            >
                              <div className="col-2" style={{ right: "0px" }}>
                                {a.slno === "2" || a.slno === 2 ? (
                                  <label
                                    className="control-label"
                                    style={{
                                      fontSize: "13px",
                                      fontFamily: "cursive",
                                      fontWeight: "bold",
                                      color: "#rgb(71 60 239 / 81%)",
                                    }}
                                  >
                                    Feeding From
                                  </label>
                                ) : null}
                                <div
                                  className="card"
                                  style={{
                                    backgroundColor: "#F2EDD7FF",
                                    color: "#755139FF",
                                    fontSize: "12px",
                                  }}
                                >
                                  <div className="card-body">
                                    {/* <br /> */}
                                    <label
                                      className="control-label"
                                      style={{ cursor: "pointer" }}
                                    ></label>
                                    {a.feeding === "WSN-0" ? (
                                      <u
                                        style={{
                                          cursor: "pointer",
                                          fontSize: "10px",
                                          fontFamily: "cursive",
                                          fontWeight: "bold",
                                          color: "#1890ff",
                                        }}
                                      >
                                        Super Market
                                      </u>
                                    ) : (
                                      <u
                                        style={{
                                          cursor: "pointer",
                                          fontSize: "10px",
                                          fontFamily: "cursive",
                                          fontWeight: "bold",
                                          color: "#1890ff",
                                        }}
                                      >
                                        {" "}
                                        {a.feeding}
                                      </u>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="col-2" style={{ right: "0px" }}>
                                {a.slno === "2" || a.slno === 2 ? (
                                  <label
                                    className="control-label"
                                    style={{
                                      fontSize: "13px",
                                      fontFamily: "cursive",
                                      fontWeight: "bold",
                                      color: "#rgb(71 60 239 / 81%)",
                                    }}
                                  >
                                    WSN
                                  </label>
                                ) : null}
                                <div
                                  className="card"
                                  style={{
                                    backgroundColor: "#F2EDD7FF",
                                    color: "#755139FF",
                                    fontSize: "12px",
                                  }}
                                >
                                  <div className="card-body">
                                    <label>
                                      {a.workstationpostionno
                                        ? "WSN-" + a.workstationpostionno
                                        : "WSN-" + a.slno}
                                    </label>

                                    {/* <Controller
                                      control={control}
                                      name="wsndropdown"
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
                                            fontSize: "12px",
                                            
                                            menu: (provided) => ({
                                              ...provided,
                                              zIndex: 9999,
                                            }),
                                          }}
                                          getOptionLabel={(e) => e.label}
                                          getOptionValue={(e) => e.value}
                                          options={
                                            wsnDropDownData ? wsnDropDownData : []
                                          }
                                          onChange={(value) => {
                                           
                                            onChange(
                                              (value.value, value.label),
                                              (wsnData[idx].workstationpostionno =
                                                value.value),
                                              
                                              setWSNData(wsnData)
                                             
                                            );
                                          }}
                                          value={{
                                            label: a.workstationpostionno
                                              ? "WSN-" + a.workstationpostionno
                                              : "WSN-" + a.slno,
                                            value: a.workstationpostionno
                                              ? a.workstationpostionno
                                              : a.slno,
                                          }}
                                          isDisabled={processApproved}
                                        />
                                      )}
                                      rules={{ required: "Please Select" }}
                                    /> */}
                                  </div>
                                </div>
                              </div>
                              <div
                                className="col-3"
                                onClick={() => handleShow(idx)}
                                style={{ right: "0px" }}
                              >
                                {a.slno === "2" || a.slno === 2 ? (
                                  <label
                                    className="control-label"
                                    style={{
                                      fontSize: "13px",
                                      fontFamily: "cursive",
                                      fontWeight: "bold",
                                      color: "#rgb(71 60 239 / 81%)",
                                    }}
                                  >
                                    Process
                                  </label>
                                ) : null}
                                <div
                                  className="card"
                                  style={{
                                    backgroundColor: "#755139FF",
                                    height: "63px",
                                  }}
                                >
                                  <div className="card-body">
                                    <h5 className="text-light context-menu">
                                      {a.partname === null ||
                                      a.partname === "" ? (
                                        <u style={{ cursor: "pointer" }}>
                                          Not Selected
                                        </u>
                                      ) : (
                                        <u style={{ cursor: "pointer" }}>
                                          {a.partname}
                                        </u>
                                      )}
                                    </h5>
                                    <h5 className="text-light context-menu">
                                      {a.totalsmv ? (
                                        <p
                                          style={{
                                            cursor: "pointer",
                                            color: "white",
                                          }}
                                        >
                                          Total SMV :{a.totalsmv}
                                        </p>
                                      ) : (
                                        <p style={{ cursor: "pointer" }}></p>
                                      )}
                                    </h5>
                                  </div>
                                </div>
                              </div>
                              <div className="col-2">
                                {a.slno === "2" || a.slno === 2 ? (
                                  <label
                                    className="control-label"
                                    style={{
                                      fontSize: "13px",
                                      fontFamily: "cursive",
                                      fontWeight: "bold",
                                      color: "#rgb(71 60 239 / 81%)",
                                    }}
                                  >
                                    Merge WSN
                                  </label>
                                ) : null}
                                <div
                                  className="card"
                                  style={{
                                    backgroundColor: "#F2EDD7FF",
                                    color: "#755139FF",
                                    fontSize: "12px",
                                  }}
                                >
                                  <div className="card-body">
                                    <label>
                                      {a.mergewsn ? "WSN-" + a.mergewsn : ""}
                                    </label>

                                    {/* <Controller
                                      control={control}
                                      name="wsndropdown"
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
                                            fontSize: "12px",
                                           
                                            menu: (provided) => ({
                                              ...provided,
                                              zIndex: 9999,
                                            }),
                                          }}
                                          getOptionLabel={(e) => e.label}
                                          getOptionValue={(e) => e.value}
                                          options={
                                            wsnDropDownData ? wsnDropDownData : []
                                          }
                                          onChange={(value) => {
                                          
                                            onChange(
                                              (value.value, value.label),
                                              (wsnData[idx].mergewsn = value.value),
                                              
                                              setWSNData(wsnData)
                                            
                                            );
                                          }}
                                          value={{
                                            label: a.mergewsn
                                              ? "WSN-" + a.mergewsn
                                              : "",
                                            value: a.mergewsn ? a.mergewsn : "",
                                          }}
                                          defaultValue={{
                                            label: "",
                                            value: "",
                                          }}
                                          isDisabled={processApproved}
                                        />
                                      )}
                                    /> */}
                                  </div>
                                </div>
                              </div>

                              <div
                                className="col-3"
                                onClick={() => handleShowOperator(idx)}
                                style={{ right: "0px" }}
                              >
                                {a.slno === "2" || a.slno === 2 ? (
                                  <label
                                    className="control-label"
                                    style={{
                                      fontSize: "13px",
                                      fontFamily: "cursive",
                                      fontWeight: "bold",
                                      color: "#rgb(71 60 239 / 81%)",
                                    }}
                                  >
                                    Operator
                                  </label>
                                ) : null}
                                <div
                                  className="card"
                                  style={{
                                    backgroundColor: "#755139FF",
                                    height: "63px",
                                  }}
                                >
                                  <div className="card-body">
                                    <h5 className="text-light context-menu">
                                      {a.employeename === null ||
                                      a.employeename === "" ? (
                                        <u style={{ cursor: "pointer" }}>
                                          Not Selected
                                        </u>
                                      ) : (
                                        <u style={{ cursor: "pointer" }}>
                                          {a.employeename}
                                        </u>
                                      )}
                                    </h5>
                                    <h5 className="text-light context-menu">
                                      {a.totalsmv ? (
                                        <p
                                          style={{
                                            cursor: "pointer",
                                            color: "white",
                                          }}
                                        >
                                          {/* {selectedEmployee.label} */}
                                        </p>
                                      ) : (
                                        <p style={{ cursor: "pointer" }}></p>
                                      )}
                                    </h5>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      <div className="col-lg-12">
                        <h1
                          className="text-center p-3 pr-5 text-uppercase"
                          style={{
                            color: "#9CC3D5FF",
                            backgroundColor: "#0063B2FF",
                          }}
                        >
                          End
                        </h1>
                      </div>
                    </div>
                  </div>
                </div>
                {/* ) : (
                <div></div>
              )} */}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div></div>
      )}
      {/* </form> */}

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Work Station No : WSN-
            {ModalData.workstationpostionno}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <MaterialTable
              title="Process List"
              columns={column}
              data={ModalData.processlist}
              icons={tableIcons}
              style={{
                whiteSpace: "pre",
                overflowY: "auto",
                textOverflow: "ellipsis",
              }}
              options={{
                paging: false,
                headerStyle: {
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#066791",
                  color: "#fff",

                  fontSize: "12px",
                },
                maxBodyHeight: "600px",
                width: "700px",
                actionsColumnIndex: -1,
                addRowPosition: "first",
                overflowY: "inherit",
                selection: true,
              }}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          {processApproved === true ? (
            <p style={{ color: "red" }}>
              Already Approved this data. For change contact with responsible
              person.
            </p>
          ) : null}
          {processApproved === false ? (
            <Button variant="primary">
              {/* onClick={handleSaveLineData} */}
              Save
            </Button>
          ) : null}

          <Button variant="danger" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal
        show={showOperator}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size="xl"
        centered
      >
        <Modal.Header onClick={(e) => setShowOperator(false)} closeButton>
          <Modal.Title>Operator Tag {wsnNo}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div style={{ overflow: "hidden" }} className="form-row">
            <div className="col-md-4">
              <div className="form-horizontal">
                <div className="radio">
                  <label className="col-md-2" for="flexRadioDefault1">
                    OP
                  </label>
                  <input
                    className="col-md-2"
                    type="radio"
                    onChange={employeeLoadByType}
                    value="OP"
                    checked={handleOptionChange === "OP"}
                  />
                </div>

                <div className="radio">
                  <label className="col-md-2" for="flexRadioDefault2">
                    IEOP
                  </label>
                  <input
                    className="col-md-2"
                    type="radio"
                    onChange={employeeLoadByType}
                    value="IEOP"
                    checked={handleOptionChange === "IEOP"}
                  />
                </div>
                <br />

                <div className="form-group">
                  <div className="row">
                    <div className="col-lg-4 text-left">
                      <label className="control-label required">
                        {" "}
                        Operator:{" "}
                      </label>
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
                            defaultValue={{
                              label: selectedEmployee.label,
                              value: selectedEmployee.value,
                            }}
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label + " " + e.value}
                            getOptionValue={(e) => e.value}
                            options={employeelist ? employeelist : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedEmployee({
                                  label: val.label,
                                  value: val.value,
                                  company: val.company,
                                  designation: val.designation,
                                  department: val.department,
                                  floor: val.floor,
                                  line: val.line,
                                  companyshortname: val.companyshortname,
                                  cardno: val.cardno,
                                  otid: val.otid,
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadEmployee(e);
                              }
                            }}
                            value={{
                              label: selectedEmployee.label,
                              value: selectedEmployee.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <br />

                <div
                  style={{
                    backgroundColor: "#efd4a3",
                    marginLeft: "2px",
                    marginRight: "2px",
                    height: "50px",
                  }}
                  className="row form-group"
                >
                  <label
                    style={{ paddingTop: "6px", fontSize: "15px" }}
                    className="col-md-12"
                  >
                    <span>
                      {" "}
                      {selectedEmployee.label} {selectedEmployee.company}{" "}
                      {selectedEmployee.designation}{" "}
                      {selectedEmployee.department} {selectedEmployee.floor}{" "}
                      {selectedEmployee.line}
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div className="col-md-8">
              <MaterialTable
                title="Process List"
                columns={columnMachine}
                // data={machinelist}
                data={ModalData.machinelist}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                  height: "500px",
                }}
                options={{
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    //fontSize: "10px", shahir
                    fontSize: "12px",
                  },
                  height: "400px",
                  maxBodyHeight: "550px",
                  // maxBodyHeight: "300px",
                  // width: "300px",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  overflowY: "inherit",
                  selection: true,
                }}
              />
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          {/* {processApproved === true ? (
            <p style={{ color: "red" }}>
              Already Approved this data. For change contact with responsible
              person.
            </p>
          ) : null} */}
          {/* {processApproved === false ? ( */}
          <Button variant="primary" onClick={handleSaveLineData}>
            Save
          </Button>
          {/* ) : null} */}

          <Button variant="danger" onClick={handleCloseOperator}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* -------   LINE RESPONSIBLE     ------------   */}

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
                <u>Line Responsible Person</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {/* <div className="modal-dialog modal-dialog-scrollable"> */}

            <div className="col-lg-12">
              <div className="form-group row p-2">
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Input Supervisor:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        defaultValue={{
                          label: selectedInputSupervisor.label,
                          value: selectedInputSupervisor.value,
                          company: selectedInputSupervisor.company,
                          designation: selectedInputSupervisor.designation,
                          department: selectedInputSupervisor.department,
                          floor: selectedInputSupervisor.floor,
                          line: selectedInputSupervisor.line,
                          companyshortname:
                            selectedInputSupervisor.companyshortname,
                          employeename: selectedInputSupervisor.employeename,
                          cardno: selectedInputSupervisor.cardno,
                        }}
                        options={
                          InputSupervisorValue ? InputSupervisorValue : []
                        }
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setCheckEmployeeValue(val),
                            setSelectedInputSupervisor({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadInputSuperVisor(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedInputSupervisor.label,
                          value: selectedInputSupervisor.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>

                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Output Supervisor:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={
                          OutputSupervisorValue ? OutputSupervisorValue : []
                        }
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllOutputSupervisorValue(val),
                            setSelectedOutputSupervisor({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadOutputSuperVisor(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedOutputSupervisor.label,
                          value: selectedOutputSupervisor.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Line Chief:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={LineChefValue ? LineChefValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllLineChefValue(val),
                            setSelectedLineChef({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodLineChief(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedLineChef.label,
                          value: selectedLineChef.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">PO/PM:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={POValue ? POValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllPOValue(val),
                            setSelectedPO({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodPO(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedPO.label,
                          value: selectedPO.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Sr PM:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={PMValue ? PMValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllPMValue(val),
                            setSelectedPM({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodSrPM(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedPM.label,
                          value: selectedPM.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">AGM:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={AGMValue ? AGMValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllAGMValue(val),
                            setSelectedAGM({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodAGM(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedAGM.label,
                          value: selectedAGM.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Cutting Manager:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={CutManagerValue ? CutManagerValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllCutManagerValue(val),
                            setSelectedCutManager({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodCuttingManager(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedCutManager.label,
                          value: selectedCutManager.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Pattern Master:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={PatternMasterValue ? PatternMasterValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllPatternMasterValue(val),
                            setSelectedPatternMaster({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodPatternMaster(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedPatternMaster.label,
                          value: selectedPatternMaster.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Input QI:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={InputQIValue ? InputQIValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllInputQIValue(val),
                            setSelectedInputQI({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodInputQI(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedInputQI.label,
                          value: selectedInputQI.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Inside QI:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={InsideQIValue ? InsideQIValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllInsideQIValue(val),
                            setSelectedInsideQI({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodInsideQI(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedInsideQI.label,
                          value: selectedInsideQI.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Top Side QI:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={TopSideQIValue ? TopSideQIValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllTopSideQIValue(val),
                            setSelectedTopSideQI({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodTopSideQI(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedTopSideQI.label,
                          value: selectedTopSideQI.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Quality Supervisor:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={
                          QualitySupervisorValue ? QualitySupervisorValue : []
                        }
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllQualitySupervisorValue(val),
                            setSelectedQualitySupervisor({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodQualitySupervisor(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedQualitySupervisor.label,
                          value: selectedQualitySupervisor.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Quality Incharge:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={
                          QualityInchargeValue ? QualityInchargeValue : []
                        }
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setALLQualityInchargeValue(val),
                            setSelectedQualityIncharge({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodQualityIncharge(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedQualityIncharge.label,
                          value: selectedQualityIncharge.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Quality Manager:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={QualityManagerValue ? QualityManagerValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllQualityManagerValue(val),
                            setSelectedQualityManager({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodQualityManager(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedQualityManager.label,
                          value: selectedQualityManager.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Technologist:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={TechnologistValue ? TechnologistValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllTechnologistValue(val),
                            setSelectedTechnologist({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodTechnologist(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedTechnologist.label,
                          value: selectedTechnologist.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">IE MT/Executive:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={IEExecutiveValue ? IEExecutiveValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllIEExecutiveValue(val),
                            setSelectedIEExecutive({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodIEExecutive(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedIEExecutive.label,
                          value: selectedIEExecutive.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Line Mechanics:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={LineMechanicsValue ? LineMechanicsValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllLineMechanicsValue(val),
                            setSelectedLineMechanics({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodLineMechanics(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedLineMechanics.label,
                          value: selectedLineMechanics.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>

                <div className="col-md-4 text-right">
                  <label htmlFor="Student">Maint. Inch/Manager:</label>
                </div>
                <div className="col-md-7 pb-2">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + " " + e.value}
                        getOptionValue={(e) => e.value}
                        options={MaintManagerValue ? MaintManagerValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setAllMaintManagerValue(val),
                            setSelectedMaintManager({
                              label: val.label,
                              value: val.value,
                              company: val.company,
                              designation: val.designation,
                              department: val.department,
                              floor: val.floor,
                              line: val.line,
                              companyshortname: val.companyshortname,
                              employeename: val.employeename,
                              cardno: val.cardno,
                            })
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            lodMaintManager(selectedCompany.label, e);
                          }
                        }}
                        value={{
                          label: selectedMaintManager.label,
                          value: selectedMaintManager.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>

                {/* <div className="col-md-12 pt-3">
                  <button type="button" className="btn btn-primary btn-lg btn-block" onClick={handleSaveLineEmployeeInfo} style={{ fontSize: "1.0rem" }}>Submit</button>
                </div> */}
              </div>
              {/* </div> */}
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={handleSaveLineEmployeeInfo}>
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setlineResponsiblePersoNShow(false)}
            >
              Close
            </Button>

            <Button variant="danger" onClick={resetModalForm}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default CreateOperatorProcessTag;
