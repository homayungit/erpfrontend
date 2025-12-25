import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  RoundValueFn,
  BulkDataToStringFnCustom,
} from "src/CommonFunction";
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
import { Hidden } from "@material-ui/core";
import $ from "jquery";
import { forEach } from "lodash";

function WashReceiveSummaryCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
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

  const globalValue = useContext(GlobalValue);
  const [fromdate, setFromDate] = useState(null);
  // first part

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [factoryOption, setFactoryOption] = useState();
  const [selectedFactory, setSelectedFactory] = useState({ value: 0, label: '', address: '', contactperson: '', contactno:'', email:'' });

  const [departmentOption, setDepartmentOption] = useState();
  const [selectedDepartment, setSelectedDepartment] = useState({ label: "", value: 0 });

  
  const [refPersonOption, setRefPersonOption] = useState();
  const [selectedRefPerson, setSelectedRefPerson] = useState({ label: "", value: 0 });


  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");

  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("0");


  const [washOption, setWashOption] = useState([]);
  const [selectedWash, setSelectedWash] = useState([]);
  const [bulkWash, setBulkWash] = useState("0");
  const [bulkWashLabel, setBulkWashLabel] = useState("0");

  const [itemOption, setItemOption] = useState(null);
  const [selectedItemOption, setSelectedItemOption] = useState({ label: "", value: 0 });



  const [finalData, setFinalData] = useState([]);
  const [selectedFinalList, setSelectedFinalList] = useState([]);

  //second part

  const [itemCategoryData, setItemCategoryData] = useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({
    label: "",
    value: 0,
  });


  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });


  const [itemData, setItemData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    label: "",
    value: 0,
    stcode: "",
    hscode: "",
    bitemcode: "",
    itemname: "",
    remarks: "",
  });

  const [itemColorData, setItemColorData] = useState([]);
  const [selectedItemColor, setSelectedItemColor] = useState({
    label: "",
    value: 0,
  });

  const [itemGMTData, setItemGMTData] = useState(0);
  const [selectedItemGMT, setSelectedItemGMT] = useState({
    label: "",
    value: 0,
  });

  const [totalBalance, setTotalBalance] = useState(0);
  const [orderQty, setOrderQty] = useState(null);
  const [cuttingQty, setCuttingQty] = useState(null);
  const [totalCuttingQty, setTotalCuttingQty] = useState(null);
  const [totalCuttingQtyCal, setTotalCuttingQtyCal] = useState(null);
  const [balanceQty, setBalanceQty] = useState(null);
  const [requisiNo, setRequisiNo] = useState(null);
  const [manRequisiNo, setManRequisiNo] = useState(null);
  const [consignmentNo, setConsignmentNo] = useState(null);
  const [washReceiveNo, setWshReceiveNo] = useState(null);
  const [challanNo, setChallanNo] = useState(null);
  const [through, setThrough] = useState(null);
  
  // patternNo setPatternNo
  const [checkValidated, setCheckValidated] = useState(false);
  const [totalSendToWash, setTotalSendToWash] = useState(0);
  const [alreadySentToWash, setAlreadySentToWash] = useState(0);
  const [totalDisplay, setTotalDisplay] = useState(false);

  const [data, setData] = useState([]);

  useEffect(() => {
    loadBuyerNominatedFactory();
   
  
    // initialLoadOptions();
    onChangeValidateFn();
    getDate();
    loadCompany();
    loadDepartment();
  }, []);
 
  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${
        encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadItem = (value)=>{
    
    debugger
    var styleid = value;
    instance
      .post(`SendToWash/get_style_item/${encodeURIComponent(styleid)}`)
      .then((res) => {
        setItemOption(res.data.res)
        setSelectedItemOption({label:res.data.res[0].label, value:res.data.res[0].value})
      } );
  }


  const loadDepartment = () => {
  
    instance
      .post(`SendToWash/get_all_departments`)
      .then((res) => {
        setDepartmentOption(res.data.res);
        setSelectedDepartment({label:res.data.res[36].label, value:res.data.res[36].value});
        loadRefPerson(res.data.res[36].value);
      });
  };

  const loadRefPerson = (departmentid) => {
    setRefPersonOption([]);
    setSelectedRefPerson({label:'', value:0});

    instance
      .post(`SendToWash/get_all_user_by_department/${
        encodeURIComponent(departmentid)}`)
      .then((res) => setRefPersonOption(res.data.res));
  };


  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDate(today);

  };


  const handleSelectChange = (row) => {
    var totalQty = 0;
    row.forEach((element) => {
      debugger;
      if (element.tableData.checked == true) {
        totalQty += parseInt(element.receiveQty?element.receiveQty:0);
        //   + (parseInt(element.unplanned) / 100) * parseInt(percent);
      }
    });
    setTotalSendToWash(Math.ceil(totalQty));
   
  };


  
  const loadBuyerNominatedFactory = (buyer) => {
  debugger
    setFactoryOption([]);
    setSelectedFactory({ value: 0, label: '', address: '', contactperson: '', contactno:'', email:'' });
    instance
      .post(
        `SendToWash/get_all_BuyerNominated_factory/${
          encodeURIComponent("0")}`)
      .then((res) => setFactoryOption(res.data.res));
  };



  const handleChangeOrderPo = (styleValue, ordergroupValue, poVal) => {
    debugger;
    setSelectedModel([]);
    setBulkModel("0");
    instance
      .post(
        `Grn/get_gmt_size_for_model/${
          encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(styleValue)}/${
            ordergroupValue == "" ? 
            encodeURIComponent("0") :
            encodeURIComponent( ordergroupValue)}/${
              poVal == "" ?
              encodeURIComponent("0") : 
              encodeURIComponent(poVal)}/${
               encodeURIComponent("0")}`
  )
      .then((res) => setModelOption(res.data.res));
  };


  const totalDisplayShowHide = () => {
    var e = 0;
    if (e == 0) {
      setTotalDisplay(true);
    } else {
      setTotalDisplay(false);
    }
  };


  const getPoList = () => {
    debugger;
    // if (checkMasterData()) {
      var companyid = selectedCompany.value;
      var buyer = selectedBuyer.value;
      var season = selectedSeason.value;
      var style = selectedStyle.value;
      var factoryId = selectedFactory.value;
     
if(companyid && buyer && season && style && factoryId){
  return instance
        .post(
          `SendToWash/get_ppc_washReceiveSummary/${
            encodeURIComponent(companyid)}/${
              encodeURIComponent(buyer)}/${
                encodeURIComponent(season)}/${
                  encodeURIComponent(style)}/${
                    encodeURIComponent(factoryId)}`
        )
        .then((res) => {
         
          setCheckValidated(false);
          var result = JSON.parse(res.data.res);
          if (result) {
            setData(result);
            setWshReceiveNo(result[0].washReceiveNo);
            setAlreadySentToWash(result[0].totalPreviousReceived);
            totalDisplayShowHide();
          } else {
            toast.error("No Data Found!!!");
          }
        });
}
    
     else {
      toast.warn("Please select all the required fields");
    }
  };




  const handleChangeOrderGMT = (style, po, color, buydate, operation) => {
    debugger;



if(operation =='' || operation == undefined){
   toast.error("Please select an Operation")
}else{
  instance
      .post(
        `Grn/get_orderqty_for_requisition/${
         
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(style)}/${
            encodeURIComponent(po)}/${
              encodeURIComponent(color)}/${
                encodeURIComponent(buydate)}/${
                  encodeURIComponent(operation)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setOrderQty(result[0].orderQty == null ? 0 : result[0].orderQty);
        //  setCuttingQty(res.data.res== null?0:result[0].orderQty);
        setCuttingQty(0);
        setTotalCuttingQty(res.data.res == null ? null : result[0].totalCut);
        setTotalCuttingQtyCal(res.data.res == null ? null : result[0].totalCut);
        setBalanceQty(
          (result[0].orderQty == null ? 0 : result[0].orderQty) -
            result[0].totalCut
        );
      });
}

  
  };

  const loadBuyerOptions = (factoryid) => {
    var companyid = selectedCompany.value
    if(companyid){
      instance
      .post(`SendToWash/get_wsh_buyer_byFactory/${
        encodeURIComponent(companyid)}/${
          encodeURIComponent(factoryid)}`)
      .then((res) => setBuyerOption(res.data.res));
    }else{
      toast.error("Please select a Company")
    }
    
  };

  const loadWashType = (value) => {
    debugger
    var washCompanyId = value;
    instance
      .post(`SendToWash/get_washType_by_WashCompany/${
        encodeURIComponent(washCompanyId)}`)
      .then((res) => setWashOption(res.data.res));

  };


  const handleChangeBuyer = (buyerid) => {
    var companyid = selectedCompany.value;
    var factoryid = selectedFactory.value;
    instance
      .post(`SendToWash/get_wsh_season_byFactory_buyer/${
        encodeURIComponent(companyid)}/${
          encodeURIComponent(factoryid)}/${
            encodeURIComponent(buyerid)}`)
      .then((res) => setSeasonOption(res.data.res));

    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption(null);
  
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle([]);
    var companyid = selectedCompany.value;
    var factoryid = selectedFactory.value;
    var buyer = selectedBuyer.value;
    var season = season;
    instance
      .post(`SendToWash/get_wsh_style_byFactory_buyer_season/${
        encodeURIComponent(companyid)}/${
          encodeURIComponent(factoryid)}/${
            encodeURIComponent(buyer)}/${
              encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
   
      var buyerid = selectedBuyer.value;
      var seasonid = selectedSeason.value;
      var styleid = value;
  
      instance
        .post(
          `Common/get_po_operation_by_buyer_season_style/${
            encodeURIComponent(buyerid)}/${
              encodeURIComponent(seasonid)}/${
                encodeURIComponent(styleid)}`
        )
        // .then((res) => setOperationValue(res.data.res));

  };

  const handleChangeOrderGroup = (styleValue, ordergroupValue) => {
    debugger;
    instance
      .post(
        `Common/GetDropDownPOByStore/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(selectedSeason.value)}/${
            encodeURIComponent(styleValue)}/${
              encodeURIComponent(ordergroupValue)}/${
                encodeURIComponent("0")}`
      )
      .then((res) => setPOOption(res.data.res));
  };

  const handleChangeOrderQty = (seasonid, styleIdGrp, orderGpGrp, poValue) => {
    // instance
    //   .post(
    //     `Common/GetDropDownOrderQuantityByStore/${selectedBuyer.value}/${seasonid}/${styleIdGrp}/${orderGpGrp}/${poValue}`
    //   )
    //   .then((res) => setOrderQty(res.data));
    // instance
    //   .post(
    //     `Common/GetDropDownGMTSizeByStore/${selectedBuyer.value}/${seasonid}/${styleIdGrp}/${orderGpGrp}/${poValue}`
    //   )
    //   .then((res) => setItemGMTData(res.data.res));
    // setSelectedItemGMT({ label: "", value: 0 });
  };



  const loadItemCategoryOptions = (e) => {
    instance.post(`Common/GetDropDownItemCategory/${encodeURIComponent(e)}`).then((res) => {
      setItemCategoryData(res.data.res);
    });
    setItemData([]);
    setSelectedItemCategory({ label: "", value: 0 });
    setSelectedItem({
      label: "",
      value: 0,
      stcode: "",
      hscode: "",
      bitemcode: "",
      itemname: "",
      remarks: "",
    });
  };
  const loadItemOptions = (e) => {
    instance
      .post(`Common/GetDropDownItemForStore/${encodeURIComponent(e)}`)
      .then((res) => setItemData(res.data.res));
    setSelectedItem({
      label: "",
      value: 0,
      stcode: "",
      hscode: "",
      bitemcode: "",
      itemname: "",
      remarks: "",
    });
  };

  // const initialLoadOptions = () => {
  //   instance
  //     .post("Common/GetDropDownLayCutFabricColor")
  //     .then((res) => setItemColorData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemSupplier")
  //     .then((res) => setSupplierData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemUOM")
  //     .then((res) => setItemUOMData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemBrand")
  //     .then((res) => setItemBrandData(res.data.res));
  // };

  var columns = [
    {
      title: "Wash Status",
      field: "washstatus",
    },
    {
      title: "Po",
      field: "Po",
    },
    {
      title: "Color",
      field: "Color",
    },   
    {
      title: "Sent To Wash",
      field: "SendQty",
    },
    {
      title: "Total Received",
      field: "totalReceived",
    },
    {
      title: "Total Killed",
      field: "totalKillQty",
    },
    {
      title: "Total Missing",
      field: "totalMissingQty",
    },
    {
      title: "Available",
      field: "AvailableToReceive",
    },
   


    {
      title: "Receive Qty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
             min="0"
            style={inputStyle}
            defaultValue={props.receiveQty}
            value={props.receiveQty}
            onChange={(e) => {
              var checkBalance = props.AvailableToReceive;
               
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = (parseInt(props.receiveQty?props.receiveQty:0) + parseInt(props.missingQty?props.missingQty:0) + parseInt(props.killedQty?props.killedQty:0));
              debugger
              if (
                   parseFloat(value)> (  parseInt(props.AvailableToReceive?props.AvailableToReceive:0))
              ) {
                setTotalSendToWash((totalSendToWash) - parseInt(props.receiveQty== null?0:props.receiveQty));
                props.receiveQty = 0;
                e.target.value = 0;
                props.bundlesize = 0;
                props.totalbundle = 0;
                props.loosepcs = 0;
                setData((data) => [...data]);

                toast.error(
                  "Receive Qty  cannot be greater than available yds"
                );
              } else { 
                if(props.tableData.checked == true){
                  setTotalSendToWash((totalSendToWash + parseInt(e.target.value==''|| e.target.value == null?0:e.target.value)) - parseInt(props.receiveQty?props.receiveQty:0));
                  props.receiveQty = parseInt(e.target.value);
                  // props.bundlesize = 0;
                  props.totalbundle = Math.floor(e.target.value / parseInt(props.bundlesize));
                  props.loosepcs = (Math.floor(e.target.value) % parseInt(props.bundlesize));
                  setData((data) => [...data]);
                }else{
                  props.receiveQty = 0;
                  setData((data) => [...data]);
                  toast.error(
                    "Please select the row"
                  );
                }
                
              }

             
            }}
          />
        );
      },
    },
    {
      title: "Bundle Pcs",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            key={props.sl}
            style={inputStyle}
          
             defaultValue={props.bundlesize}
             value={props.bundlesize}
            onChange={(e) => {
              debugger
              //var totalissueQty = 0;
              // debugger;
              var checkBalance = props.available;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              if (
                parseFloat(value) > parseFloat(props.receiveQty) 
                // || parseInt(value) < 0
              ) {
                

                toast.error(
                  "Issue yds cannot be greater than available yds"
                );
              } else { 
                // setTotalSendToWash((totalSendToWash + parseInt(e.target.value==''|| e.target.value == null?0:e.target.value)) - parseInt(props.SendToWash?props.SendToWash:0));
                props.bundlesize = parseInt(e.target.value);
                props.totalbundle = Math.floor(props.receiveQty / parseInt(e.target.value));
                props.loosepcs = (Math.floor(props.receiveQty) % parseInt(e.target.value));
                setData((data) => [...data]);
              }

             
            }}
          />
        );
      },
    },


    {
      title: "Total Bundle",
      field: "totalbundle",
    },
    {
      title: "Loose Pcs",
      field: "loosepcs",
    },
    {
      title: "Missing Qty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.missingQty}
            onChange={(e) => {
              var checkBalance = props.missingQty;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              if (
                parseFloat(value)> (  parseInt(props.AvailableToReceive?props.AvailableToReceive:0))
              ) {
                // setTotalSendToWash((totalSendToWash + parseInt(props.available)) - parseInt(props.SendToWash== null?0:props.SendToWash));
                props.missingQty = 0;
                e.target.value = parseFloat(checkBalance);
                setData((data) => [...data]);

                toast.error(
                  "Missing Qty cannot be  greater than available yds"
                );
              } else { 
                // setTotalSendToWash((totalSendToWash + parseInt(e.target.value==''|| e.target.value == null?0:e.target.value)) - parseInt(props.SendToWash?props.SendToWash:0));
                props.missingQty = parseInt(e.target.value);
                setData((data) => [...data]);
              }

             
            }}
          />
        );
      },
    },
    {
      title: "Killed Qty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.killedQty}
            onChange={(e) => {
              var checkBalance = props.available;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              if (
                parseFloat(value)> (  parseInt(props.AvailableToReceive?props.AvailableToReceive:0))
              ) {
                // setTotalSendToWash((totalSendToWash + parseInt(props.available)) - parseInt(props.SendToWash== null?0:props.SendToWash));
                props.killedQty = 0;
                e.target.value = parseFloat(checkBalance);
                setData((data) => [...data]);

                toast.error(
                  "Killed Qty cannot be  greater than available yds"
                );
              } else { 
                // setTotalSendToWash((totalSendToWash + parseInt(e.target.value==''|| e.target.value == null?0:e.target.value)) - parseInt(props.SendToWash?props.SendToWash:0));
                props.killedQty = parseInt(e.target.value);
                setData((data) => [...data]);
              }

             
            }}
          />
        );
      },
    },
    {
      title: "Comments",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            key={props.sl}
            style={inputStyle}
            onChange={(e) => {
              props.comments = e.target.value;
             
            }}
          />
        );
      },
    },
    
  ];

  const resetForm = () => {
    setData([]);
    setManRequisiNo("");
    setConsignmentNo("");
    setWshReceiveNo("");
    setChallanNo("");
    setRequisiNo("");
    setSelectedCompany({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption(null);
    setSelectedSeason({ label: "", value: 0 });
    setSelectedFactory({ value: 0, label: '', address: '', contactperson: '', contactno:'', email:'' })
    setSelectedDepartment({ label: "", value: 0 });
    setSelectedRefPerson({ label: "", value: 0 });
    setWashOption([]);
    setSelectedWash([]);
    setTotalSendToWash(0);
    setThrough('');
    setSelectedStyle({ label: "", value: 0 });
    setSelectedStyle([]);

    setPOOption([]);
    setSelectedPO(null);
    setModelOption([]);
    setBulkModel("0");
    setSelectedModel([]);

   

    setFromDate(null);

  
    setOrderQty(0);
    setCuttingQty(0);
    setTotalCuttingQty(0);
    setBalanceQty(0);

    // setCheckValidated(false);
  };
  const addItemFn = () => {
    debugger;
    var Sizelist = [];
    data.forEach((element) => {
      if (element.tableData.checked == true) {
        Sizelist.push(element);
      }
    });

    setSelectedFinalList(Sizelist);
    // setGmtSizeModalSetup(false);

    if (Sizelist.length > 0) {
      var listItem = [];
      Sizelist.forEach((element) => {
        if (element.consumption > 0)
          finalData.push({
            id: data.length + 1,
            RequirementSheetDetailId: element.RequirementSheetDetailId,
            itemid: element.ItemId,
            itemname: element.itemname,
            pdmcode: element.pdmcode,
            itemdescription: selectedItem.remarks,
            itemcolorname: element.itemcolorname,
            remarks: "",
            cuttingQty: element.cuttingQty,
            consumption: element.consumption,
            requiredQty: element.requiredQty,
            active: 1,
            comments: "",
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
      });

      listItem = [];
      setSelectedFinalList([]);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...finalData];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setFinalData([...dataDelete]);
    resolve();
  };

  const onChangeValidateFn = (
    buyerVal,
    seasonVal,
    itemGroupVal,
    itemCategoryVal,
    itemVal,
    itemColorVal,
    supplierVal,
    itemUOMVal,
    consumptionVal
  ) => {

    if (
      buyerVal > 0 &&
      seasonVal > 0 &&
      itemGroupVal > 0 &&
      itemCategoryVal > 0 &&
      itemVal > 0 &&
      itemColorVal > 0 &&
      supplierVal > 0 &&
      itemUOMVal > 0 &&
      orderQty > 0 &&
      consumptionVal > 0
    ) {
      setCheckValidated(true);
    } else {
      setCheckValidated(false);
    }
  };

  const postSaveFn = (masterData) => {
    debugger;
    if (selectedCompany.value && selectedFactory.value && challanNo )  {
      var DetailArray = [];

      if (data.length > 0) {
        data.forEach((element) => {
          if (
            parseInt(element.receiveQty)  > 0  && element.tableData.checked == true && element.tableData.checked == true && parseInt(element.bundlesize) > 0
          ) {
            DetailArray.push({
              id : 0,
              washstatus:  element.washstatus,
              pono: element.Po,
              color:  element.Color,
              sampletype : element.sampletype,
              bundlesize : element.bundlesize,
              loosepcs : element.loosepcs,
              totalbundle : element.totalbundle,
              receivedqty: element.receiveQty?element.receiveQty:0,
              killqty:element.killedQty?element.killedQty:0,
              missingqty: element.missingQty?element.missingQty:0,
              receivedate: fromdate,
              active: 1,
              comments: '0',
              isclosed :'0',
              comments: '0',
              userid : globalValue.userid,
              adloginid : globalValue.adloginid,
            });
          }
        });
      }

      const masterData = {};
      masterData.id = 0;
      masterData.WashReceiveNo = washReceiveNo;
      masterData.invoiceno = challanNo;
      masterData.washfactoryid = selectedFactory.value;
      masterData.companyid = selectedCompany.value;
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.itemid = selectedItemOption.value;
      masterData.receivedate = fromdate;
      masterData.isclosed = 0;
      masterData.active = 1;
      masterData.detaildata = DetailArray;

      const master = { ...masterData, ...globalValue };

      instance
        .post("SendToWash/CreateUpdateWashReceiveSummary", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);

          if (parseInt(vMasterId)) {
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              setData([]);
              setTotalSendToWash(0);
              // resetForm();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      // setSubmitBtnEnDis(false);
      toast.error(`Data Not Saved, Please select all the required fields and input Qty`);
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
                    <label className="control-label">Receive Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      defaultValue={fromdate}
                      // value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
                        
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Company:</label>
                </div>
                <div className="col-md-8">
                <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                          
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                           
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
            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label"> Wash Receive No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="washReceiveNo"
                    value={washReceiveNo}
                    ref={register}
                    onChange={(e) => {
                      setWshReceiveNo(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div> */}

<div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Wash Company:</label>
                  </div>
                  <div className="col-lg-8">
                  <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={factoryOption}
                          onChange={(e) => {
                            loadWashType(e.value);
                            loadBuyerOptions(e.value);
                            setSelectedFactory({
                              value: e.value,
                              label: e.label,
                              address: e.address,
                              contactperson: e.contactperson,
                              contactno: e.contactno,
                              email: e.email,
                            });
                           
                          }}
                          value={{
                            value: selectedFactory.value,
                            label: selectedFactory.label,
                          }}
                         
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

            
           

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          // loadBuyerNominatedFactory(e.value);
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                         
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={data.length > 0 && true}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>


           
          </div>
       
          <div className="form-row pt-2">
           
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Season:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeSeason(e.value);
                          
                            handleChangeOrderQty(e.value, "0", "0", "0");
                            onChangeValidateFn(
                              selectedBuyer.value,
                              e.value,
                              0,
                              selectedItemCategory.value,
                              selectedItem.value,
                              selectedItemColor.value
                            );
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled={data.length > 0 && true}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            loadItem(e.value);
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeStyle(
                              e.value
                            );
                    
                            // handleChangeOrderGMT(e.value, "0", "0", "0");
                            handleChangeOrderGroup(e.value, "0");
                            handleChangeOrderPo(e.value, "0", "0");
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          // isDisabled={data.length>0 && true}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                   Item:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={itemOption}
                          onChange={(e) => {
                          
                            setSelectedItemOption({
                              label: e.label,
                              value: e.value,
                            });
                           
                    
                          }}
                          value={{
                            value: selectedItemOption.value,
                            label: selectedItemOption.label,
                          }}
                          // isDisabled={data.length>0 && true}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Invoice No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="challanNo"
                    value={challanNo}
                    ref={register}
                    onChange={(e) => {
                      setChallanNo(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-row pt-2">
           
          <div className="form-group col-md-3" style={{paddingTop: "7px", backgroundColor: "#e1bb66e0",color: "WHITE",  fontWeight: "bolder", fontSize: "15px"}}>
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label">Already Received :</label>
                </div>
                <div className="col-md-6 ">
                  {alreadySentToWash}
                 
                </div>
              </div>
            </div>

            <div className="form-group col-md-3" style={{paddingTop: "7px", backgroundColor: "#e1bb66e0",color: "WHITE",  fontWeight: "bolder", fontSize: "15px"}}>
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label">Receiving Today :</label>
                </div>
                <div className="col-md-6 ">
                  {totalSendToWash}
                 
                </div>
              </div>
            </div>

            <div className="form-group col-md-6">
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                  // disabled={data && data.length > 0}
                  style={{ height: "30px", paddingTop: "5px" }}
                   onClick={getPoList}
                >
                  <i className="fa fa-search"> </i> Find
                </button>

                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>

                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>

          {/* <div className="form-group col-md-6">
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                
                  style={{ height: "30px", paddingTop: "5px" }}
                   onClick={getPoList}
                >
                  <i className="fa fa-search"> </i> Find
                </button>

                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>

                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div> */}
            
          </div>
        </div>
      </div>
      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={"Wash Sent List to Receive"}
                 onSelectionChange={handleSelectChange}
                icons={tableIcons}
                data={data}
                // style={{
                //   boxShadow: "none",
                //   whiteSpace: "pre",
                //   overflowY: "auto",
                //   textOverflow: "ellipsis",
                //   overflow: "hidden",
                // }}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: true,
                  filtering: false,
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

                  maxBodyHeight: 500,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
                // editable={{

                //   onRowDelete: (deleteData) =>
                //     new Promise((resolve, reject) => {
                //       setTimeout(() => {
                //         // handleRowDelete(deleteData, resolve);
                //         resolve();
                //       }, 700);
                //     }),
                // }}
              />
            </Grid>
          </Grid>

          <div className="card">
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postSaveFn}
                      disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

     
    </>
  );
}
export default WashReceiveSummaryCreate;
