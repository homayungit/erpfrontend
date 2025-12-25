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

function LinePaperLayoutView() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
  const { Id } = useParams();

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
  const { register, control, handleSubmit, errors, reset, getValues } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const globalValue = useContext(GlobalValue);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [employeelist, setEmployee] = useState();

  const [machinelist, setMachine] = useState();
  const [lineResponsiblePersoNShow, setlineResponsiblePersoNShow] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState({ label: "", value: "", otid: 0 });


  const [workStationOption, setworkStationOption] = useState();
  const [selectedWorkStation, setSelectedWorkStation] = useState({ label: "", value: "" });

  const [styleValue, setStyleValue] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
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
    setShowOperator(false)
    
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
  const [selectedInputSupervisor, setSelectedInputSupervisor] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });
  const [selectedOutputSupervisor, setSelectedOutputSupervisor] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });
  const [selectedLineChef, setSelectedLineChef] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });  
  const [selectedPO, setSelectedPO] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedPM, setSelectedPM] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedAGM, setSelectedAGM] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedCutManager, setSelectedCutManager] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedPatternMaster, setSelectedPatternMaster] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedInputQI, setSelectedInputQI] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedInsideQI, setSelectedInsideQI] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedTopSideQI, setSelectedTopSideQI] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedQualitySupervisor, setSelectedQualitySupervisor] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedQualityIncharge, setSelectedQualityIncharge] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedQualityManager, setSelectedQualityManager] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedTechnologist, setSelectedTechnologist] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedIEExecutive, setSelectedIEExecutive] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedLineMechanics, setSelectedLineMechanics] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [selectedMaintManager, setSelectedMaintManager] = useState({ label: "", value: "", company: "", designation: "", department: "", floor: "", line: "", companyshortname: "", employeename: "" });

  const [cotid, setOTID] = useState(null);
  const [OperatorID, setOperatorID] = useState(0);

  //  ------ work station ----

  const columnMachine = [
    { title: "Id", field: "id", hidden: true },
    {
      title: "Select",
      field: "active",
      hidden: true,
     isDisabled: true,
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
    }


  ];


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
      title: "Machine Name",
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
      title: "Measurementt",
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

  const handleShow = (e) => {



     setModalData([]);
    wsnData[e].processlist.forEach((element) => {
      if (element.active == 1) {
        element.tableData = { checked: true };
      }
    });
   
    setModalData(wsnData[e]);
    setShow(true);

  };


  const handleShowOperator = (e) => {
    // setModalData([]);

    loadEmployee('0');
    setWSNProcessID(wsnData[e].id)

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



    setShowOperator(true);

    

    if (wsnData[e].employeename != "") {
      setSelectedEmployee({ label: wsnData[e].employeename, value: wsnData[e].cardno, otid: wsnData[e].otid, company: wsnData[e].company, designation: wsnData[e].designation, department: wsnData[e].department });

    } else if (wsnData[e].employeename == "" && selectedEmployee.cardno != "") {
      setSelectedEmployee({ label: "", value: "" });
    }


    setOTID(wsnData[e].otid)
    SethandleOptionChange(wsnData[e].optype === 2 ? "IEOP" : "OP")


  };





  const handelDateChange = (e) => {
    if(fromdate != e.target.value){
      setButtonName("Update")
    }
    setFromDate(e.target.value)
  }
  const handelCloseDateChange = (e) => {
    if(closedate != e.target.value){
      setButtonName("Update")
    }
    setToDate(e.target.value)
  }

  const handelChangeProductionComplete = (e) => {
    if(styleclose != e.target.checked && LineMasterID !=0){
      setButtonName("Update")
    }
   
    if(e.target.checked == true){
      setStyleclose(1)
    }else{
      setStyleclose(0)
    }
    
  
  }
  const handelChangeReadyForProduction = (e) => {
    if(readyProd != e.target.checked && LineMasterID !=0){
      setButtonName("Update")
    }

    if(e.target.checked == true){
      setReadyProd(1)
    }else{
      setReadyProd(0)
    }
    
  
  }

  

  useEffect(() => {
   
    loadCompany();
    // loadLine();
    // loadWorkStationOptions();

    loadMachine();
    GetWSNData(Id,4)



  },[Id]);



  const loadEmployee = (search) => {
    var company = selectedCompany.label;
    var floor = '';
    var line = ''; //selectedLine.label;
    var department = 'production';
    var designation = '0'

    return instance
      .post(`MasterLineInfo/GetEmployeeListByCompanyFloorLineDepartment/${
        encodeURIComponent(company)}/${
          encodeURIComponent(department)}/${
            encodeURIComponent(designation)}/${
              encodeURIComponent(search)}`)
      .then((res) => setEmployee(res.data.res));

  };


  const employeeLoadByType = (e) => {

    SethandleOptionChange(e.target.value)
    setSelectedEmployee({label:"", value:""});

    if (handleOptionChange === "OP") {
      var company = selectedCompany.label;

      var line = '';
      var department = 'Production';
      var floor = 'Operator';

      return instance
        .post(`MasterLineInfo/GetEmployeeListByCompanyFloor/${
          encodeURIComponent(company)}/${
            encodeURIComponent(department)}/${
              encodeURIComponent(floor)}`)
        .then((res) => setEmployee(res.data.res));

    }
    else if (handleOptionChange == "IEOP") {

      var company = selectedCompany.label;

      var line = '';
      var department = 'Industrial';
      var floor = 'Operator';

      return instance
        .post(`MasterLineInfo/GetEmployeeListByCompanyFloor/${
          encodeURIComponent(company)}/${
            encodeURIComponent(department)}/${
              encodeURIComponent(floor)}`)
        .then((res) => setEmployee(res.data.res));


    }



  }



  const loadMachine = () => {

    return instance
      .post(`MasterLineInfo/GetMachineList`)
      .then((res) => setMachine(res.data.res));
  };







  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };


  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", floor: "" });
    setSelectedLine({label:"", label:"" });
    setLineValue(null);
    return instance
      .post(`Common/GetCompanyWiseFloow/${
        encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };


  const loadLine = (floorID) => {
     setSelectedLine({label:"", label:"" });

    var companyid = selectedCompany.value;
    return instance
      .post(`MasterLineInfo/get_line_by_floor_company_cascade/${
        encodeURIComponent(companyid)}/${
          encodeURIComponent(floorID)}`
    )
      .then((res) => setLineValue(res.data.res));

  
    };





  const handleChangeBuyer = (value) => {
    setButtonName("Save")
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    // setWSNData([]);
    setIsShow(false);

    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);
    var id = value;
    instance
      .post(`Common/GetDropDownStyleApprovedList/${
        encodeURIComponent(id)}`)
      .then((res) => setStyleValue(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setButtonName("Save")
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


  const handleChangeItem = (value) => {
    setButtonName("Save")
    // //console.log(value);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setworkStationOption({ label: "", value: "" });
    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);
    setTotalWSValue(null);
    // setWSNData([]);
    setIsShow(false);
    var item = value;
    var buyer = selectedBuyer.value;
    var style = selectedStyle.value;
    instance
      .post(
        `Common/GetDropDownApprovedSizeByBuyerIdStyleIdItemIdCopy/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(item)}`
      )
      .then((res) => setSizeValue(res.data.res));
  };


  const handelChangeWorkStation = (value) => {
    
    setworkStationOption({ label: "", value: "" });
    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);
    setTotalWSValue(null);
    // setWSNData([]);
    setIsShow(false);
    var buyerid = selectedBuyer.value;
    var Styleid = selectedStyle.value;
    var itemid = selectedItem.value;
    var sizedi = value;
    instance
      .post(`Common/GetDropDownApprovedWorkStationByBuyerIdStyleIdItemId/${
        encodeURIComponent(buyerid)}/${
            encodeURIComponent(Styleid)}/${
              encodeURIComponent(itemid)}/${
                encodeURIComponent(sizedi)}`
    )
      .then((res) => setworkStationOption(res.data.res));

  };


  const handleChangAmendment = (value) => {

  };


  const LineEmployeeData = (Id) => {


    var Lineresult = ''
    instance.post(`MasterLineInfo/get_line_reponsible_person_in_By_LineMasterID/${
      encodeURIComponent(Id)}`)
      .then((res) => {
        // setworkStationOption(res.data.res)
        Lineresult = res.data.res;

        if (Lineresult !== '') {
          setLineResponsibleMasterID(Lineresult[0].id);
          setSelectedInputSupervisor({ label: Lineresult[0].inputemployeename, value: Lineresult[0].inputemployeecardno });
          setSelectedOutputSupervisor({ label: Lineresult[0].outputemployeename, value: Lineresult[0].outputemployeecardno });
          setSelectedLineChef({ label: Lineresult[0].linechifemployeename, value: Lineresult[0].linechifemployeecardno });
          setSelectedPO({ label: Lineresult[0].poemployeename, value: Lineresult[0].poemployeecardno });
          setSelectedPM({ label: Lineresult[0].pmemployeename, value: Lineresult[0].pmemployeecardno });
          setSelectedAGM({ label: Lineresult[0].agmemployeename, value: Lineresult[0].agmemployeecardno });
          setSelectedCutManager({ label: Lineresult[0].cuttmanaemployeename, value: Lineresult[0].cuttmanaemployeecardno });
          setSelectedPatternMaster({ label: Lineresult[0].patternmasteremployeename, value: Lineresult[0].patternmasteremployeecardno });
          setSelectedInputQI({ label: Lineresult[0].inputqiemployeename, value: Lineresult[0].inputqiemployeecardno });
          setSelectedInsideQI({ label: Lineresult[0].insideqiemployeenname, value: Lineresult[0].insideqiemployeecardno });
          setSelectedTopSideQI({ label: Lineresult[0].topsideqiemployeename, value: Lineresult[0].topsideqiemployeecardno });
          setSelectedQualitySupervisor({ label: Lineresult[0].qsupervisoremployeename, value: Lineresult[0].qsupervisoremployeecardno });
          setSelectedQualityIncharge({ label: Lineresult[0].qinchargeemployeename, value: Lineresult[0].qinchargeemployeecardno });
          setSelectedQualityManager({ label: Lineresult[0].quamanageremployeename, value: Lineresult[0].quamanageremployeecardno });
          setSelectedTechnologist({ label: Lineresult[0].technologistemployeename, value: Lineresult[0].technologistemployeecardno });
          setSelectedIEExecutive({ label: Lineresult[0].iemtemployeename, value: Lineresult[0].iemtemployeecardno });
          setSelectedLineMechanics({ label: Lineresult[0].linemechaemployeename, value: Lineresult[0].linemechaemployeecardno });
          setSelectedMaintManager({ label: Lineresult[0].mainmanageremployeename, value: Lineresult[0].mainmanageremployeecardno });



        }

      }


      ).catch((error) => {
        console.log(error);
      });
    console.log(Lineresult);







  }


  const FindMasterPaperLayoutExist = (companyid, floorid, lineid,buyerid, styleid, itemid, sizeid, totalwsn) => {

    var resultMaster;
    instance
      .post(`MasterLineInfo/GetLineMasterIDByBuyerStyleItemSizeWSN/${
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
        if (resultMaster) {
          setFromDate(resultMaster.stylestartdate);
          setLineMasterID(resultMaster.id)
          setToDate(resultMaster.styleclosedate);
          setStyleclose(resultMaster.styleclose)
          // GetWSNData(resultMaster.id, resultMaster.processBulletinid)
          setButtonName("Find");
          setTotalWSN(res.data.res.totalWorkstation);
          setPaperMasterId(res.data.res.id);
          setReadyProd(resultMaster.styleclose)
          // loadEmployee('0');
        }
      });
  };






  const GetLineResponsiblePerson = (lineMasterID) => {

    var resultMaster;
    instance
      .post(`MasterLineInfo/GetApprovedWsnByBuyerStyleItemSizeWS/${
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




  const GetWSNData = (Id, bulletingid) => {
    //debugger;
    LineEmployeeData(Id);
    instance
      .post(`MasterLineInfo/get_view_line_infodetails_for_approval/${
        encodeURIComponent(Id)}/${
          encodeURIComponent(bulletingid)}`)
      .then((res) => {
        var existArray = [];
        var result = JSON.parse(res.data.res);       
        setWSNData(result);
        setSelecteCompany({label: result[0].company, value:result[0].company})
        setSelecteFloor({label: result[0].floor, value:result[0].floor})
        setSelectedLine({label: result[0].line, value:result[0].line})
        setSelectedBuyer({label: result[0].buyer, value:result[0].buyer})
        setSelectedStyle({label: result[0].style, value:result[0].style})
        setSelectedItem({label: result[0].item, value:result[0].item})
        setSelectedSize({label: result[0].size, value: result[0].size})
        setFromDate(result[0].stylestartdate)
        setToDate(result[0].styleclosedate)
        setStyleclose(result[0].styleclose)
        setReadyProd(result[0].readyforproduction)
        setSelectedWorkStation({label: result[0].workstation, value:result[0].workstation})
        result.forEach((el) => {
          el.processlist.forEach((element) => {
            if (element.active === 1) {
              existArray.push(element);
            }
          });
        });



        setMachine(result[0].machinelist)
        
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


  const handleApprove = (row) => {
    // row.ischeck = 1;
    // row.id = parseInt(Id);
    var finaldata = {...globalValue };
    finaldata.ischeck = 1;
    finaldata.id = parseInt(Id);

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Approve this record?</p>

            <div className="row form-group">
              <label className="col-md-auto text-dark">Remarks: </label>
              <div className="col-md-9">
                <textarea
                  type="text"
                  // style={inputStyle}
                  name="comments"
                  placeholder="Enter Remarks"
                  rows="4"
                  cols="40"
                  id="comments"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-4"></div>
              <div className="col-7">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    debugger;
                    finaldata.comments = $("#comments").val();
                    instance
                      .post(
                        "MasterLineInfo/IE_Line_Paper_Layout_Master_Approval",
                        finaldata
                      )
                      .then((res) => backToList()
                      )
                      .catch((error) => console.log(error))
                      .finally(toast.success("Approved"));
                    onClose();
                  }}
                >
                  Yes, Approve it!
                </button>
              </div>
            </div>
          </div>
        );
      },
    });
  };
  




  const backToList = () => {
    history.goBack();
    reset();
  };


  return (
    <>
      <ToastLoad />
      {/* <form onSubmit={handleSubmit(AddMaster)} autoComplete="off"> */}
      <div id="accordion">
        <div className="card">
          <div className="card-header" id="headingOne">
            <h5 className="mb-0">
              <button className="btn btn-link" data-toggle="collapse" data-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                Master
              </button>
            </h5>
          </div>

          <div id="collapseOne" className="collapse show" aria-labelledby="headingOne" data-parent="#accordion">
            <div className="card-body">
              <div style={{backgroundColor: "#006880", paddingTop:"5px", color:"White"}} className="form-row">

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label" >Production Start Date: </label>
                    </div>
                    <div  className="col-lg-5">
                      <input
                          readOnly
                          type="date"
                         style={inputStyle}
                         name="fromdate"
                         id="fromdate"
                       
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
                      <label className="control-label">Production Close Date: </label>
                    </div>
                    <div className="col-lg-5">
                      <input
                      readOnly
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
                    <input disabled type="checkbox" id="styleclose"  checked={styleclose===1 ? 'checked' : ''}  onChange={handelChangeProductionComplete} />
                    </div>

                    <div className="col-lg-10 text-left">
                      <label disabled htmlFor="styleclose" className="control-label">&nbsp;&nbsp;&nbsp;&nbsp; Is Production Complete </label>
                    </div>
                   

                  </div>
                </div>

                <div className="form-group col-md-2">
                  <div className="row">
                  <div className="col-lg-2">
                  <input disabled type="checkbox" id="readyProd"  checked={readyProd===1 ? 'checked' : ''}  onChange={handelChangeReadyForProduction} />
                    </div>

                    <div className="col-lg-10 text-left">
                      <label  disabled htmlFor="readyProd" className="control-label">&nbsp;&nbsp;&nbsp;&nbsp; Ready For Production </label>
                    </div>
                   
                  </div>
                </div>

               
                </div>



                <div style={{background:"#b6e2b6", paddingTop:"5px"}}   className="form-row">
                <div  className="form-group col-md-4">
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
                         
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),

                                setSelecteCompany({
                                  label: val.label,
                                  value: val.value,
                                }),

                                

                              )
                            }
                            value={{
                              label: selectedCompany.label,
                              value: selectedCompany.value,
                            }}
                            isDisabled={true}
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
                          
                            onChange={(val) =>{

                           
                             
                              onChange(
                                loadLine(val.value),
                                (val.value, val.label),

                                setSelecteFloor({
                                  label: val.label,
                                  value: val.value,
                                }),


                              ) }
                            }
                            value={{
                              label: selectedFloor.label,
                              value: selectedFloor.value,
                            }}
                            isDisabled={ true}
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
                            classNamePrefix='select'
                            cacheOptions
                            defaultOptions
                            styles={{

                              menu: (provided) => ({ ...provided, zIndex: 9999 }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                          
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),

                                setSelectedLine({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedLine.label,
                              value: selectedLine.value,
                            }}
                            isDisabled={  true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                </div>
 
              <div style={{background:"#b6e2b6", paddingTop:"5px"}} className="form-row">
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            // options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              // handleChangeBuyer(e.value);
                              // reset({season=""});
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              //how to access label here?
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                            
                            isDisabled={  true}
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
                            isDisabled={  true}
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
                            isDisabled={  true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>







              </div>


              <div style={{background:"#b6e2b6", paddingTop:"5px"}} className="form-row">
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
                         
                            onChange={(value) => {
                              ////debugger;
                              onChange(
                                (value.value, value.label, value.masterid),
                                handelChangeWorkStation(value.value),
                                setSelectedSize({
                                  label: value.label,
                                  value: value.value,
                                }),
                                // FindMasterPaperLayout(value.masterid)
                                setMasterBulletinId(value.masterid)
                              );
                            }}
                            value={{
                              label: selectedSize.label,
                              value: selectedSize.value,
                            }}
                            isDisabled={  true}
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
                      <label className="control-label required">Total Workstations:</label>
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
                         
                            onChange={(value) => {
                              ////debugger;
                              onChange(
                                (value.value, value.label, value.masterid),
                                handleChangAmendment(value.masterid),
                                FindMasterPaperLayoutExist(selectedCompany.value, selectedFloor.value, selectedLine.value, selectedBuyer.value, selectedStyle.value,selectedItem.value, selectedSize.value,value.label ),

                                setSelectedWorkStation({
                                  label: value.label,
                                  value: value.value,
                                  masterpaperlayoutid: value.masterpaperlayoutid,
                                  processbulletinid: value.processbulletinid,
                                  masterlineid: value.masterlineid
                                }),
                                //FindMasterPaperLayout(value.masterid),
                                setMasterBulletinId(value.masterid),

                                // value.masterlineid === null ? setButtonName("Save") : setButtonName("Find"),
                              );
                            }}
                            value={{
                              label: selectedWorkStation.label,
                              value: selectedWorkStation.value,
                            }}
                            isDisabled={  true}
                          />
                          
                        )}
                        rules={{ required: "Please Select" }}
                       
                      />
                    </div>
                  </div>
                </div>


                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4">
                    </div>
                    <div className="col-lg-5">
                      <button
                        // disabled={LineMasterID === 0 ? true : false}
                        type="button" className="btn btn-dark"
                        onClick={(e) => setlineResponsiblePersoNShow(true)}
                      >
                        Line Responsible Person
                      </button>
                    </div>
                  </div>

                </div>


               


              </div>

              <div className="form-row">
                <div className=" form-group offset-lg-8 col-lg-4">
                  <ul className="list-inline mb-1 pull-right">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        className="btn btn-success"
                         onClick={handleApprove}
                        data-placement="top"
                        title="Approve"
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <i className="fas fa-check"></i>
                        Approve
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

            </div>
          </div>
        </div>
      </div>
      {isShow ? (
        <div className="card">
          <div className="m-1">
            <div className="card-body row">
              <div className="col-lg-12">
                
                <div className="row ml-0 mr-1">
                  <div className="col-lg-12">
                    <div className="row" style={{ backgroundColor: "#9CC3D5FF" }}>
                      <div className="col-lg-12">
                        <h1
                          className="text-center pt-3 pb-3 pr-5 text-uppercase"
                          style={{ color: "#9CC3D5FF", backgroundColor: "#0063B2FF" }}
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
                                style={{ border: "2px solid #c71635", BorderLeft: "5px solid #c71635" }}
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
                                            color: "#ea0aea",
                                          }}

                                        >
                                          Input
                                        </u>
                                      ) : (
                                        <u

                                          style={{
                                            cursor: "pointer",
                                            fontSize: "10px",
                                            fontFamily: "cursive",
                                            fontWeight: "bold",
                                            color: "#ea0aea",
                                          }}
                                        >
                                          {" "}
                                          {a.feeding}
                                        </u>
                                      )}
                                    </div>
                                  </div>
                                </div>


                                <div className="col-2"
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
                                      <label>{a.workstationpostionno
                                        ? "WSN-" + a.workstationpostionno
                                        : "WSN-" + a.slno}</label>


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
                                        {a.partname === null || a.partname === "" ? (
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

                                      <label>{a.mergewsn
                                        ? "WSN-" + a.mergewsn
                                        : ""}</label>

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
                                        {a.employeename === null || a.employeename === "" ? (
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
                           

                          </React.Fragment>
                        ) : (
                          <div className="form-group col-6 ml-6" key={a.slno}>
                            <div
                              className="row pt-3"
                              style={{ border: "2px solid #c71635", BorderRight: "5px solid #c71635" }}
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
                                          color: "#ea0aea",
                                        }}

                                      >
                                        Input
                                      </u>
                                    ) : (
                                      <u

                                        style={{
                                          cursor: "pointer",
                                          fontSize: "10px",
                                          fontFamily: "cursive",
                                          fontWeight: "bold",
                                          color: "#ea0aea",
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
                                    <label>{a.workstationpostionno
                                      ? "WSN-" + a.workstationpostionno
                                      : "WSN-" + a.slno}</label>

                                    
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
                                      {a.partname === null || a.partname === "" ? (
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
                                          style={{ cursor: "pointer", color: "white" }}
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
                                    <label>{a.mergewsn
                                      ? "WSN-" + a.mergewsn
                                      : ""}</label>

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
                                      {a.employeename === null || a.employeename === "" ? (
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
                          style={{ color: "#9CC3D5FF", backgroundColor: "#0063B2FF" }}
                        >
                          End
                        </h1>
                      </div>
                    </div>
                  </div>
                </div>
               


              </div>

            </div>
          </div>


        </div>
      ) : (
        <div></div>
      )}
    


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
                  //fontSize: "10px", shahir
                  fontSize: "12px",
                },
                maxBodyHeight: "300px",
                width: "600px",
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
            <Button variant="primary" >
            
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
        <Modal.Header onClick={e => setShowOperator(false)} closeButton>
          <Modal.Title>
            Operator Tag
          </Modal.Title>
        </Modal.Header>
        <Modal.Body  >
          <div style={{ overflow: "hidden" }} className="form-row" >

            <div className="col-md-4">
              <div className="form-horizontal">

                <div className="radio" >

                  <label className="col-md-2" for="flexRadioDefault1">
                    OP
                  </label>
                  <input className="col-md-2" type="radio" onChange={employeeLoadByType} value="OP" checked={handleOptionChange === "OP"} />

                </div>


                <div className="radio">

                  <label className="col-md-2" for="flexRadioDefault2">
                    IEOP
                  </label>
                  <input className="col-md-2" type="radio" onChange={employeeLoadByType} value="IEOP" checked={handleOptionChange === "IEOP"} />
                </div>
                <br />

                <div className="form-group">
                  <div className="row">
                    <div className="col-lg-4 text-left">
                      <label className="control-label required"> Operator: </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix='select'
                            cacheOptions
                            defaultOptions

                            defaultValue={{
                              label: selectedEmployee.label,
                              value: selectedEmployee.value,
                            }}
                            styles={{

                              menu: (provided) => ({ ...provided, zIndex: 9999 }),
                            }}
                            getOptionLabel={(e) => e.label + ' ' + e.value}
                            getOptionValue={(e) => e.value}
                          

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
                          
                            value={{
                              label: selectedEmployee.label,
                              value: selectedEmployee.value,
                            }}
                            isDisabled={true}
                          />
                          
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>

                  </div>

                </div>
                <br />

                <div style={{ backgroundColor: "#efd4a3", marginLeft: "2px", marginRight: "2px", height: "50px" }} className="row form-group">

                  <label style={{ paddingTop: "6px", fontSize: "15px" }} className="col-md-12">
                    <span > {selectedEmployee.label}  {selectedEmployee.company}  {selectedEmployee.designation}  {selectedEmployee.department} {selectedEmployee.floor} {selectedEmployee.line}</span>
                  </label>

                </div>




              </div>
            </div>

            <div className="col-md-8"  >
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
                  height: "500px"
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
         
          {/* <Button variant="primary" onClick={handleSaveLineData}>

            Save
          </Button> */}
        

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
          <Modal.Header  style = {{backgroundColor: "rgb(5 140 17)"}} onClick={e => setlineResponsiblePersoNShow(false)} closeButton>
            <Modal.Title >
            <h1 style={{color: "white", fontWeight: "bold"}}
    className="text-center p-0"><u>Line Responsible Person</u></h1>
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + ' ' + e.value}
                        getOptionValue={(e) => e.value}

                        defaultValue={{
                          label: selectedInputSupervisor.label,
                          value: selectedInputSupervisor.value,
                          company: selectedInputSupervisor.company,
                          designation: selectedInputSupervisor.designation,
                          department: selectedInputSupervisor.department,
                          floor: selectedInputSupervisor.floor,
                          line: selectedInputSupervisor.line,
                          companyshortname: selectedInputSupervisor.companyshortname,
                          employeename: selectedInputSupervisor.employeename,
                          cardno: selectedInputSupervisor.cardno,
                        }}

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                           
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
                       


                        value={{
                          label: selectedInputSupervisor.label,
                          value: selectedInputSupervisor.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label + ' ' + e.value}
                        getOptionValue={(e) => e.value}
                     
                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                          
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
                       

                        value={{
                          label: selectedOutputSupervisor.label,
                          value: selectedOutputSupervisor.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                    

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                          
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
                      

                        value={{
                          label: selectedLineChef.label,
                          value: selectedLineChef.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                    

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                           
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
                      
                        value={{
                          label: selectedPO.label,
                          value: selectedPO.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                    

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                          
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
                      

                        value={{
                          label: selectedPM.label,
                          value: selectedPM.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                     

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                           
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
                     

                        value={{
                          label: selectedAGM.label,
                          value: selectedAGM.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                      

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                      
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
                      

                        value={{
                          label: selectedCutManager.label,
                          value: selectedCutManager.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                      

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                          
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
                      

                        value={{
                          label: selectedPatternMaster.label,
                          value: selectedPatternMaster.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                    

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                           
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
                      

                        value={{
                          label: selectedInputQI.label,
                          value: selectedInputQI.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                     

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                          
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
                      

                        value={{
                          label: selectedInsideQI.label,
                          value: selectedInsideQI.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                    

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                           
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
                      
                        value={{
                          label: selectedTopSideQI.label,
                          value: selectedTopSideQI.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                     

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                           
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
                     
                        value={{
                          label: selectedQualitySupervisor.label,
                          value: selectedQualitySupervisor.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                     

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                           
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
                     
                        value={{
                          label: selectedQualityIncharge.label,
                          value: selectedQualityIncharge.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                     
                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                          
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
                    
                        value={{
                          label: selectedQualityManager.label,
                          value: selectedQualityManager.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                      

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                           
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
                    
                        value={{
                          label: selectedTechnologist.label,
                          value: selectedTechnologist.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                     

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                           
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
                    
                        value={{
                          label: selectedIEExecutive.label,
                          value: selectedIEExecutive.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                     

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                          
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
                     
                        value={{
                          label: selectedLineMechanics.label,
                          value: selectedLineMechanics.value,
                        }}
                        isDisabled={true}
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
                        classNamePrefix='select'
                        cacheOptions
                        defaultOptions
                        styles={{

                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label+ ' ' + e.value}
                        getOptionValue={(e) => e.value}
                     

                        onChange={(val) =>

                          onChange(

                            (val.value, val.label),

                          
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

                     
                        value={{
                          label: selectedMaintManager.label,
                          value: selectedMaintManager.value,
                        }}
                        isDisabled={true}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>

              


              </div>
              {/* </div> */}


            </div>
          </Modal.Body>
          <Modal.Footer>

            {/* <Button variant="primary" onClick={handleSaveLineEmployeeInfo}>
              Save
            </Button> */}

            <Button variant="danger" onClick={e => setlineResponsiblePersoNShow(false)}>
              Close
            </Button>

            {/* <Button variant="danger" onClick={resetModalForm}>
              Reset
            </Button> */}
          </Modal.Footer>
        </Modal>
      </React.Fragment>



    </>
  )

}
export default LinePaperLayoutView;