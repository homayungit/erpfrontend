import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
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


function WashReceiveSummaryEdit() {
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
  const { Id } = useParams();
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


  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");

  const [orderGroupOption, setOrderGroupOption] = useState(null);
  const [selectedOrderGroup, setSelectedOrderGroup] = useState([]);
  const [bulkOrderGroup, setBulkOrderGroup] = useState("0");

  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("0");

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [itemOption, setItemOption] = useState(null);
  const [selectedItemOption, setSelectedItemOption] = useState({ label: "", value: 0 });



  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });

  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");

    const [finalData, setFinalData] = useState([]);
    const [selectedFinalList, setSelectedFinalList] = useState([]);

    const [alreadySentToWash, setAlreadySentToWash] = useState(0);

  //second part
  const [totalSendToWash, setTotalSendToWash] = useState(0);
  const [itemCategoryData, setItemCategoryData] = useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({
    label: "",
    value: 0,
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

  

  const [orderQty, setOrderQty] = useState(null);
  const [operation, setOperation] = useState('');
  const [cuttingQty, setCuttingQty] = useState(null);
  const [totalCuttingQty, setTotalCuttingQty] = useState(null);
  const [totalCuttingQtyCal, setTotalCuttingQtyCal] = useState(null);
  const [balanceQty, setBalanceQty] = useState(null);
  const [requisiNo, setRequisiNo] = useState(null);
  const [manRequisiNo, setManRequisiNo] = useState(null);
  
  const [checkValidated, setCheckValidated] = useState(false);
  const [consignmentNo, setConsignmentNo] = useState(null);
  const [patternNo, setPatternNo] = useState(null);

  // -------------
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [departmentOption, setDepartmentOption] = useState();
  const [selectedDepartment, setSelectedDepartment] = useState({ label: "", value: 0 });

  const [refPersonOption, setRefPersonOption] = useState();
  const [selectedRefPerson, setSelectedRefPerson] = useState({ label: "", value: 0 });

  const [washOption, setWashOption] = useState([]);
  const [selectedWash, setSelectedWash] = useState([]);
  const [bulkWash, setBulkWash] = useState("0");
  const [bulkWashLabel, setBulkWashLabel] = useState("0");

  const [factoryOption, setFactoryOption] = useState();
  const [selectedFactory, setSelectedFactory] = useState({ value: 0, label: '', address: '', contactperson: '', contactno:'', email:'' });

  const [challanNo, setChallanNo] = useState(null);
  const [item, setItem] = useState(null);
  const [through, setThrough] = useState(null);
  const [gatePassNo, setGatePassNo] = useState(null);
  // ---------------

  const [data, setData] = useState([]);

  useEffect(() => {
    GetByID();
    loadBuyerOptions();
    loadItemGroupOptions();

    onChangeValidateFn();
    loadFloorId();
    loadCompany();
    loadDepartment();
  }, []);


  const handleSelectChange = (row) => {
    debugger
    var totalQty = 0;
   if( row.length>0){
      row.forEach((element) => {
        debugger;
        // if (element.tableData.checked == true) {
          totalQty = ((totalSendToWash + parseInt(element.receiveQty?element.receiveQty:0)) - parseInt(element.qty));
          // totalQty += parseInt(element.SendToWash);
        // }
      });
      setTotalSendToWash(Math.ceil(totalQty));
    }else{
      setTotalSendToWash(totalSendToWash);
    }
   
   
  };


  const loadDepartment = () => {
    
    instance
      .post(`SendToWash/get_all_departments`)
      .then((res) => {
        setDepartmentOption(res.data.res);
        // setSelectedDepartment({label:res.data.res[36].label, value:res.data.res[36].value});
        // loadRefPerson(res.data.res[36].value);
      });
  };

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${
        encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadBuyerNominatedFactory = (buyer) => {
    // debugger
    //   setFactoryOption([]);
    //   setSelectedFactory({ value: 0, label: '', address: '', contactperson: '', contactno:'', email:'' });
      instance
        .post(
          `SendToWash/get_all_BuyerNominated_factory/${
            encodeURIComponent(buyer)}`)
        .then((res) => setFactoryOption(res.data.res));
    };
    const loadWashType = (value) => {
      debugger
      var washCompanyId = value;
      instance
        .post(`SendToWash/get_washType_by_WashCompany/${
          encodeURIComponent(washCompanyId)}`)
        .then((res) => setWashOption(res.data.res));
  
    };
    
    
  const loadRefPerson = (departmentid) => {
   

    instance
      .post(`SendToWash/get_all_user_by_department/${
        encodeURIComponent(departmentid)}`)
      .then((res) => setRefPersonOption(res.data.res));
  };


  const GetByID = async () => {
    debugger
  if(Id>0){ 
     instance.post(`SendToWash/get_washreceive_by_id/${
      encodeURIComponent(Id)}`).then((rlt)=>{
        var result = JSON.parse(rlt.data.res);
        setData(result)
        setAlreadySentToWash(result[0].totalPreviousReceived);
        setOperation(result[0].operation)
        setSelectedBuyer({label: result[0].buyer, value:result[0].buyerid});
        setSelectedSeason({label: result[0].season, value:result[0].seasonid});
        setSelectedStyle({label: result[0].style, value:result[0].styleid});
        setSelectedFactory({label: result[0].WashCompany, value:result[0].WashCompanyId});
        setSelectedDepartment({label: result[0].DepartmentName, value:result[0].RefDepartment});
        setSelectedRefPerson({label: result[0].refUser, value:result[0].RefPersonId});
        setThrough(result[0].Through)
        setBulkWashLabel(result[0].WashType)
        setGatePassNo(result[0].gatepassno)
        setSelectedCompany({label: result[0].companyname, value:result[0].CompanyId});
        setChallanNo(result[0].invoiceno);
        setItem(result[0].item);
        setFromDate(result[0].receivedate);
        loadBuyerNominatedFactory(result[0].buyerid);
        loadRefPerson(result[0].RefDepartment);
        // setTotalSendToWash(result[0].total)

        // setTotalSendToWash(result[0].TotalSent)
      
        var total=0
        result.map((a)=>{
          if(a.detailsid>0){
            total = total+ a.total;
          }
         
        })
        setTotalSendToWash(total)
  
      });
  }
  else{backToList();}
};


  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };


  const getinventorydata = ()=>{
    setData([]);
   
   

    debugger
    if(selectedBuyer.value && selectedSeason.value && selectedStyle.label && selectedFloorId.value && orderQty>0 && bulkPO !="0" && bulkModel !="0" ){
      get_cutfabric_reqNo();

      instance
      .post(`Grn/get_inventory_for_requisition/${
        encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(selectedSeason.value)}/${
               encodeURIComponent(selectedStyle.label)}/${
                encodeURIComponent(bulkPO)}/${
                 encodeURIComponent(bulkModel)}/${
                   encodeURIComponent(bulkBuyDateLabel)}/${
             selectedFloorId.value == "" ? 
                    encodeURIComponent("0") : 
                     encodeURIComponent(selectedFloorId.value)
           }`
         )

        .then((res) => {
          var result = JSON.parse(res.data.res);
          if(result){
            setData(result);
          }else{
            toast.warn("No Data Found")
          }
         
         
         
          // if (result != null) {
          //   result.forEach(function(item, i) 
          //   {        
          //       result[i].cuttingQty = orderQty; 
               
          //   });
          //   setData(result);
          
          // }else{
          //   toast.warning("No Data Found")
          // }

         
        });
    }else{
      toast.warning("Please Enter all the required fields")
      setSelectedItemGroup({ label : "", value: ""});
    }
    
  }

  const getBuyDate = (season, style) => {

    setBuyDateOption([]);
    setSelectedBuyDate([]);
  
    instance.post(`Grn/get_buydate/${
    encodeURIComponent(selectedBuyer.value)}/${
      encodeURIComponent(season)}/${
        encodeURIComponent(style)}`)
        .then((res) => setBuyDateOption(res.data.res));
  
    setData([]);
  };

  const handleChangeOrderPo = (styleValue,ordergroupValue,poVal) => { 
    debugger
  
    setSelectedModel([]);
    setBulkModel("0");

    

    instance.post(`Grn/get_gmt_size_for_model/${
      encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(selectedSeason.value)}/${
            encodeURIComponent(styleValue)}/${
              ordergroupValue == "" ? 
              encodeURIComponent("0") :
              encodeURIComponent( ordergroupValue)}/${
                poVal == "" ?
                encodeURIComponent("0") : 
                encodeURIComponent(poVal)}`
          ).then((res) => setModelOption(res.data.res));

};


  const handleChangeOrderGMT = (style,po, color,buydate) => {
debugger
   
    // setBuyDateOption(null);

    instance.post(`Grn/get_orderqty_for_requisition/${
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(style)}/${
            encodeURIComponent(po)}/${
              encodeURIComponent(color)}/${
                encodeURIComponent(buydate)}/${
                  encodeURIComponent('0')}`)
        .then((res) => 
    {
      var result  = JSON.parse(res.data.res)
       setOrderQty(res.data.res== null?0: result[0].orderQty);
      //  setCuttingQty(res.data.res== null?0:result[0].orderQty);
       setCuttingQty(null);
       setTotalCuttingQty(res.data.res== null?null:result[0].totalCut);
       setTotalCuttingQtyCal(res.data.res== null?null:result[0].totalCut);
       setBalanceQty(res.data.res== null?null: (result[0].orderQty - result[0].totalCut));
      });
   
};

const get_cutfabric_reqNo = ()=>{
 debugger
  if(selectedBuyer.value && selectedSeason.value && selectedStyle.label){
    instance
    .post(`Grn/get_cutfabric_reqNo/${
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(selectedStyle.label)}/${
            encodeURIComponent(bulkPO)}/${
              encodeURIComponent(bulkModel)}/${
                encodeURIComponent(bulkBuyDateLabel)}/${
             selectedFloorId.value == "" ? 
                 encodeURIComponent("0") : 
                  encodeURIComponent(selectedFloorId.value)}`
     ).then((res) => {
        var result = res.data.res[0].label;
         setRequisiNo(result)
        
      });
  }
  
}

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedSeason({label:"", value:0});
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo('');
    setManRequisiNo('');
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);
    
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
     setSelectedStyle([]);
    // setStyleOption(null);
    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo('');
    setManRequisiNo('');
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);

    var buyer = selectedBuyer.value;
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedPO([]);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo('');
    setManRequisiNo('');
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(`Common/GetDropDownOrderGroup/${
        encodeURIComponent(buyerid)}/${
        encodeURIComponent(seasonid)}/${
          encodeURIComponent(styleid)}`)
      .then((res) => setOrderGroupOption(res.data.res));
  };

  const handleChangeOrderGroup = (styleValue, ordergroupValue) => {
    debugger
    instance
      .post(
        `Common/GetDropDownPOByStore/${
            encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(selectedSeason.value)}/${
                encodeURIComponent(styleValue)}/${
                  encodeURIComponent(ordergroupValue)}`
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

  const loadItemGroupOptions = () => {
    instance
      .post("Common/GetDropDownItemGroup")
      .then((res) => setItemGroupData(res.data.res));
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
      field: "prvReceiveTotal",
    },
    {
      title: "Total Killed",
      field: "prvKillTotal",
    },
    {
      title: "Total Missing",
      field: "prvMissingTotal",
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
                // setTotalSendToWash((totalSendToWash) - parseInt(props.receiveQty== null?0:props.receiveQty));
                setTotalSendToWash((totalSendToWash + 0) - parseInt(props.receiveQty== null?0:props.receiveQty));
                props.receiveQty =0;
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
               
                props.bundlesize = 0;
                props.totalbundle = 0;
                props.loosepcs = 0;
                props.receiveQty = parseInt(e.target.value);
                setData((data) => [...data]);
              }else{
                props.receiveQty = 0;
                e.target.value = 0;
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
                setTotalSendToWash((totalSendToWash) - parseInt(props.missingQty== null?0:props.missingQty));
                props.missingQty = 0;
                e.target.value = parseFloat(checkBalance);
                setData((data) => [...data]);

                toast.error(
                  "Missing Qty cannot be  greater than available yds"
                );
              } else { 
                setTotalSendToWash((totalSendToWash + parseInt(e.target.value==''|| e.target.value == null?0:e.target.value)) - parseInt(props.missingQty?props.missingQty:0));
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
                setTotalSendToWash((totalSendToWash) - parseInt(props.killedQty== null?0:props.killedQty));
                props.killedQty = 0;
                e.target.value = parseFloat(checkBalance);
                setData((data) => [...data]);

                toast.error(
                  "Killed Qty cannot be  greater than available yds"
                );
              } else { 
                setTotalSendToWash((totalSendToWash + parseInt(e.target.value==''|| e.target.value == null?0:e.target.value)) - parseInt(props.killedQty?props.killedQty:0));
                props.killedQty = parseInt(e.target.value);
                setData((data) => [...data]);
              }

             
            }}
          />
        );
      },
    },
    
  ];



  const resetForm = () => {
    setData([]);
    setManRequisiNo('');
    setRequisiNo('');
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption(null);
    setSelectedSeason({ label: "", value: 0 });

    setSelectedStyle({ label: "", value: 0 });
    setSelectedStyle([]);

    setPOOption([]);
    setSelectedPO(null);
    setModelOption([]);
    setBulkModel("0");
    setSelectedModel([]);
    setBuyDateOption([]);
    setBulkBuyDate("0");
    setSelectedBuyDate([]);
    setSelectedFloorId({ label: "", value: 0 });
    setFromDate(null);

    setSelectedItemGroup({ label: "", value: 0 });
    setOrderQty(0);
    setCuttingQty(0);
    setTotalCuttingQty(0);
    setBalanceQty(0);
  
    // setCheckValidated(false);
  };
  const addItemFn = () => {
debugger
    var Sizelist = []
    data.forEach((element) => {
       
          if (element.tableData.checked == true) {
            Sizelist.push(element);
           
          }
        });

        setSelectedFinalList(Sizelist);
        // setGmtSizeModalSetup(false);

        if (Sizelist.length>0){
          var listItem = []
          Sizelist.forEach((element)=>{
             if(element.consumption>0)
              finalData.push({                  
                      id:data.length+1,                     
                      RequirementSheetDetailId:element.RequirementSheetDetailId,                    
                      itemid:element.ItemId,
                      itemname:element.itemname,
                      pdmcode:element.pdmcode,
                      itemdescription:selectedItem.remarks,                     
                      itemcolorname: element.itemcolorname,                   
                      remarks:'',
                      cuttingQty: element.cuttingQty,
                      consumption: element.consumption,                          
                      requiredQty: element.requiredQty,                
                      active:1,
                      comments: '',
                      ssogno:0,
                      userid: globalValue.userid,
                      adloginid: globalValue.adloginid,
                   })
              
          })
      
          listItem = [];    
           setSelectedFinalList([]);
      
      
      
      };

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
    //console.log(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
    //selectedSupplier.value,selectedItemUOM.value,orderQty,consumption)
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
            parseInt(element.receiveQty)  > 0 && element.tableData.checked == true
          ) {
            DetailArray.push({
              id : element.detailsid,
              sendtomasterid: element.id,
              pono: element.Po,
              color:  element.Color,
              receivedqty: element.receiveQty?element.receiveQty:0,
              sampletype : element.sampletype,
              bundlesize : element.bundlesize,
              loosepcs : element.loosepcs,
              totalbundle : element.totalbundle,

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
      masterData.id = Id;
      masterData.WashReceiveNo = gatePassNo;
      masterData.invoiceno = challanNo;
      masterData.washfactoryid = selectedFactory.value;
      masterData.companyid = selectedCompany.value;
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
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
              backToList();
              resetForm();
            }, 1500);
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
                    name="gatePassNo"
                    value={gatePassNo}
                    ref={register}
                    onChange={(e) => {
                      setGatePassNo(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div> */}
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Invoice No:</label>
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
                   Item:
                  </label>
                  <div className="col-md-8 ">
                  <input
                  readOnly
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="item"
                    value={item}
                    ref={register}
                   
                  />
                  </div>
                </div>
              </div>
            </div>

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


           
          </div>

          {selectedFactory.address  && (
          <div className="form-row pt-2">
          <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Company Address:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                   readOnly
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="orderqty"
                    min="0"
                    step="1"
                    value={selectedFactory.address}
                    ref={register}
                    
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">
                    Contact Person:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    // autocomplete="off"
                    type="number"
                    style={inputStyle}
                    // name="cuttingQty"
                    // min="0"
                    // step="1"
                    value={selectedFactory.contactperson}
                    // defaultValue={cuttingQty}
                    // ref={register}
                    //  onWheel={(e) => e.target.blur()}
                    onChange={(e) => {
                      
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Mobile:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="totalCuttingQty"
                    min="0"
                    step="1"
                    value={selectedFactory.contactno}
                    ref={register}
                    
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Email:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="balanceQty"
                    min="0"
                    step="1"
                    value={selectedFactory.email}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            
           

          </div>
          )}
        
          <div className="form-row pt-2">
         

          {/* <div className="form-group col-md-3" style={{paddingTop: "7px", backgroundColor: "#e1bb66e0",color: "WHITE",  fontWeight: "bolder", fontSize: "15px"}}>
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label">Already Received :</label>
                </div>
                <div className="col-md-6 ">
                  {alreadySentToWash}
                 
                </div>
              </div>
            </div> */}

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

          <div className="form-group col-md-9">
              <div className="pull-right">
                {/* <button
                  className="btn btn-primary"
                  disabled={data && data.length > 0}
                  style={{ height: "30px", paddingTop: "5px" }}
                    onClick={getPoList}
                >
                  <i className="fa fa-search"> </i> Find
                </button> */}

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

                {/* <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button> */}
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
                columns={columns}
                title={"Wash Sent List"}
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
export default WashReceiveSummaryEdit;
