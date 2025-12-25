import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { toast } from "react-toastify";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import { data } from "jquery";
import ImageBaseURL from "src/axios/ImageUrl";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
require("./MerchantReqStyle.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function MaterialReceiveCreate() {
  const { Id } = useParams();
  const [PatternId, setPatternId] = useState(null);

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "40px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);

  const theme = useTheme();
  // first part

  const [materialDate, setMaterialDate] = useState(null);
  const [merchantReqNo, setMerchantReqNo] = useState(null);
  const [r3CodeOption, setR3CodeOption] = useState([]);
  const [selectedR3Code, setSelectedR3Code] = useState({
    label: "",
    value: 0,
  });
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [requisitionData, setRequisitionData] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });
  const [materialStatusData, setMaterialStatusData] = useState([{label: "Actual",value: 1},{label: "Available",value: 2},{label: "Other Buyer",value: 3},{label: "New",value: 4}]);
 
  const [selectedMaterialStatus, setSelectedMaterialStatus] = useState({
    label: "Actual",
    value: 1,
  });

const [buyerOption, setBuyerOption] = useState();
const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
const [seasonOption, setSeasonOption] = useState([]);
const [selectedSeason, setSelectedSeason] = useState({  label: "", value: 0});
const [styleOption, setStyleOption] = useState([]);
const [selectedStyle, setSelectedStyle] = useState({  label: "", value: 0});

const [buyerOptionOther, setBuyerOptionOther] = useState();
const [selectedBuyerOther, setSelectedBuyerOther] = useState({ label: "", value: 0 });
const [seasonOptionOther, setSeasonOptionOther] = useState([]);
const [selectedSeasonOther, setSelectedSeasonOther] = useState({  label: "", value: 0});
const [styleOptionOther, setStyleOptionOther] = useState([]);
const [selectedStyleOther, setSelectedStyleOther] = useState({  label: "", value: 0});
const [itemOption, setItemOption] = useState([]);
const [selectedItem, setSelectedItem] = useState({  label: "", value: 0});

const [itemColorData, setItemColorData] = useState([]);
const [selectedItemColor, setSelectedItemColor] = useState({
  label: "",
  value: 0,
});
const [itemDescriptionOption, setItemDescriptionOption] = useState();
const [selectedItemDescription, setSelectedItemDescription] = useState({ label: "", value: 0 });
const [withItemDescription, setWithItemDescription] = useState(1);
const [withOthers, setWithOthers] = useState(0);
  //**************************** Fabric Requisition
  const [itemgroupName, setItemgroupName] = useState('');
  const [materialCollectionnDetailsId, setMaterialCollectionDetailsId] = useState(0);
  const [qty, setQty] = useState(0);
  const [consumption, setConsumption] = useState(0);
  const [fabricData, setFabricData] = useState([]);
  const [uniqueData, setUniqueData] = useState([]);
  const [requisitionDetailsId, setRequisitionDetailsId] = useState([]);
  const [othersBuyerModal, setOthersBuyerModal] = useState(false);

  const [itemSizeList, setItemSizeList] = useState([]);
  const [selectedItemSize, setSelectedItemSize] = useState({
    label: "",
    value: "",
    meter: 1,
  });
  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  //**************************** Image

  useEffect(() => {
    loadBuyerOptions();
    handleChangeStyle('0','0','0','0','0');
    loadItemSize();
  }, []);

  const loadavailableitem = ( search) => {
    debugger
    var requiredQty = (qty * consumption);
    return instance
      .post(`MaterialsReceive/get_itemdescription/${encodeURIComponent(search)}/${encodeURIComponent(requiredQty)}`)
      .then((res) => {
        var result = res.data.res
         if(result){
          setItemDescriptionOption(res.data.res);
         }
        

      });
  };

  const loadItemSize = () => {
    return instance.post(`Grn/get_item_Size`).then((res) => {
      var result = res.data.res;

      result.unshift({ value: 0, label: "--Size--" });

      setItemSizeList(result);
    });
  };
  const loadColor = (buyer, season,style,color) => {
    var itemgroup = itemgroupName;
    instance
      .post(`MaterialsReceive/get_requirementsheet_item_color/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(color)}/${encodeURIComponent(itemgroup)}`)
      .then((res) => setItemColorData(res.data.res));

    setSelectedItemColor({ label: "", value: 0 });
  };

  const handleSelectChange = (row) => {
    console.log(row);
    var len = (row.length)-1
    var totaldata = itemOption
    if(row.length>0){
      setRequisitionDetailsId(row[0]);
    }
    debugger
    if(row && row.length==0){
      totaldata.forEach((element) => {
        if (element.id == (row[len]?row[len].id:0)) {
         
          element.tableData.checked = true
        }else{
          element.tableData.checked = false
        }
      });
    }else{
      totaldata.forEach((element) => {
       
          element.tableData.checked = false
        
      });
    }
   setItemOption(totaldata)
  };

  // const handleSelectChangeAllItem = (row) => {
  //   console.log(row);
  //   var len = (row.length)-1
  //   var totaldata = itemOption
  //   if(row.length>0){
  //     setRequisitionDetailsId(row[0]);
  //   }
  //   debugger
  //   if(row && row.length==0){
  //     totaldata.forEach((element) => {
  //       if (element.id == (row[len]?row[len].id:0)) {
         
  //         element.tableData.checked = true
  //       }else{
  //         element.tableData.checked = false
  //       }
  //     });
  //   }else{
  //     totaldata.forEach((element) => {
       
  //         element.tableData.checked = false
        
  //     });
  //   }
  //  setItemOption(totaldata)
  // };


  const addOtherbuyerItemToList = () => {
    debugger
       if(requisitionDetailsId.id){
        
        const objIndex = fabricData.findIndex((el => el.materialcollectiondetailsid == materialCollectionnDetailsId));
            console.log(objIndex);
            fabricData[objIndex].materialreqdetailsid = requisitionDetailsId.id
            fabricData[objIndex].otherbuyeritem = requisitionDetailsId.pdm
              console.log(fabricData);
        setOthersBuyerModal(false)
       }else{
         toast.error("Please Select an Item")
       }
       
  }

  const loadBuyerOptionsOther = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOptionOther(res.data.res));
  };

  const handleChangeBuyerOther = (val) => {
    setSelectedSeasonOther({ label: "", value: 0 });
    setSelectedStyleOther({ label: "", value: 0 });
    setStyleOptionOther([]);
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(val)}`)
      .then((res) => setSeasonOptionOther(res.data.res));
  };

  const handleChangeSeasonOther = (season) => {
    setSelectedStyleOther({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(selectedBuyerOther.value)}/${
          encodeURIComponent(season)}`)
      .then((res) => {
        setStyleOptionOther(res.data.res);
      });
  };

  const loadStoreItem = (buyer, season, style, itemcolor) => {
    setItemOption([]);
    debugger
   var itemgroup = itemgroupName;
   var requiredQty = (qty * consumption);

   if(withItemDescription ==1){
    if(selectedItemDescription.label){
      return instance
      .post(`MaterialsReceive/get_available_stock_by_itemdescription/${encodeURIComponent(selectedItemDescription.label)}/${encodeURIComponent(requiredQty)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res)
         if(result){
          setItemOption(result);
         }
        

      });
    }else{
      toast.error("Please enter some text in description")
    }

   }else{
    if(buyer && season && style){
      instance
      .post(`MaterialsReceive/get_available_stock_otherbuyers/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(itemgroup)}/${
                encodeURIComponent(requiredQty)}/${
                encodeURIComponent(itemcolor)}`)
      .then((res) => {
         var result = JSON.parse(res.data.res)
         if(result){
          setItemOption(result)
         }else{
          toast.error("No available stock in this style")
         }
        
  
      }
      );
     }
    else{
      toast.error("Please select all the required fields")
    }
   } 
  };


  const handleChangeStyle = (buyer,season, style, r3code, color) => {
 

    instance.post(`MaterialsReceive/get_req_list_by_buyer_season_style/${
      encodeURIComponent(buyer)}/${
        encodeURIComponent(season)}/${
          encodeURIComponent(style)}/${
          encodeURIComponent(r3code)}/${
          encodeURIComponent(color)}`)
          .then((res) => setRequisitionData(res.data.res));

  };

  const handleChangeBuyer = (value) => {
     setSelectedSeason({ label: "", value: 0 });
     setRequisitionData([]);
     setSelectedRequisition({ label: "",value: 0,});
     setSelectedStyle({ value: 0, label: "" });
     setStyleOption([]);
     setSelectedR3Code({ value: 0, label: "" });
     setR3CodeOption([]);
     setSelectedGmtColor({ value: 0, label: "" });
     setGmtColorOption([]);


    var buyer = value;
    instance.post(`MaterialsReceive/get_req_season/${
      encodeURIComponent(buyer)}`).then((res) => setSeasonOption(res.data.res));

  };

  const handleChangeSeason = (season) => {
    debugger
 
     setSelectedStyle({ value: 0, label: "" });
     setStyleOption([]);
     setRequisitionData([]);
     setSelectedRequisition({ label: "",value: 0,});
     setSelectedR3Code({ value: 0, label: "" });
     setR3CodeOption([]);
     setSelectedGmtColor({ value: 0, label: "" });
     setGmtColorOption([]);


     var buyer = selectedBuyer.value;
     var ssn = season;
  
 
     instance
     .post(`MaterialsReceive/get_sample_bom_style/${
      encodeURIComponent(buyer)}/${
        encodeURIComponent(ssn)}`)
     .then((res) => {
 
       setStyleOption(res.data.res);
     });
 
   };

  const loadBuyerOptions = () => {
   // setRequisitionData([]);
   setSelectedRequisition({ label: "",value: 0,});
    instance.post("MaterialsReceive/get_req_buyer").then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  
 };

  const loadMerchantReqNo = (req, color) => {
 
   

    instance
      .post(`MaterialsReceive/get_merchantReqNo/${
        encodeURIComponent(req)}/${
          encodeURIComponent(color)}`)
      .then((res) => {
        debugger;
        var result = res.data.res[0];
        setMerchantReqNo(result.label);
      });
  };

  const getbuyerseasonstyle = (reqid) => { 

    instance
      .post(`MaterialsReceive/get_buyer_season_style/${
        encodeURIComponent(reqid)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if(result){
          if(!selectedBuyer.value){
            setSelectedBuyer({label:result[0].buyer, value: result[0].buyerid})
         }
         if(!selectedSeason.value){
          setSelectedSeason({label:result[0].season, value: result[0].seasonid})
         }
         if(!selectedStyle.value){
          setSelectedStyle({label:result[0].style, value: result[0].styleid})
         } 
         if(!selectedR3Code.value){
          setSelectedR3Code({label:result[0].r3code, value: result[0].id})
         } 
         if(!selectedGmtColor.value){
          setSelectedGmtColor({label:result[0].color, value: result[0].colorid})
         } 
        }
       
       
        
      });
  }

  const loadR3Code = (reqid) => {
    setSelectedGmtColor({label:'',value:0});
    setGmtColorOption([]);
    setSelectedR3Code({ value: 0, label: "" });

    instance
      .post(`MaterialsReceive/get_r3code_by_req/${
        encodeURIComponent(reqid)}`)
      .then((res) => {
        var r3code = res.data.res;
        setR3CodeOption(r3code);
        
      });
  };

  const loadGarmentsColor = (reqid, r3code) => {
    setSelectedGmtColor({ value: 0, label: "" });
    // var r3 = encodeURIComponent(r3code)
   instance
      .post(`MaterialsReceive/get_sample_bom_color/${
      encodeURIComponent(reqid)}/${
        encodeURIComponent(r3code)}`)
      .then((res) => {
        var color = res.data.res;
        setGmtColorOption(color);
        
      });
  };


  const postSaveFn = () => {
    debugger
var data = [];
var notToSave = 0 
    if(fabricData.length > 0 ){
      fabricData.forEach((element)=>{
        if(element.tableData.checked == true && element.reqconsumption >0){
          if(element.itemstatus || element.available ){
            data.push(element);
          }else{
            notToSave = 1
          }
         
        }
      })
    }

    // console.log(data);

    if (notToSave == 0 && data.length > 0) {
      var masterData = {};
      masterData.id = fabricData[0].ReqMasterId;
      masterData.merchantreqno = merchantReqNo;
      masterData.requisitionid = selectedRequisition.value;
      masterData.model = selectedR3Code.label;
      masterData.colorid = selectedGmtColor.value;
      masterData.reqdate = materialDate;

      masterData.detailsData = data;

      const master = { ...masterData, ...globalValue };

      instance
        .post("MaterialsReceive/Smp_Merchant_Req", JSON.stringify(master))
        .then((res) => {
          var delayInMilliseconds = 1000;
          toast.success("Successfully Saved");
          setTimeout(function () {
            backToList();
          }, delayInMilliseconds);
        })
        .catch((error) => {
          setIsSubmitDisabled(false);
        });
    } else {
      toast.error("Please select a item and enter consumption");
      setIsSubmitDisabled(false);
    }

  };

 

  const GetByID = async (buyer,season,style,req, r3code, color) => {

    debugger;
    if(buyer,season,style,req, r3code, color){
      return instance
      .post(`MaterialsReceive/get_material_list_by_req_colorid/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(req)}/${
                encodeURIComponent(r3code)}/${
                  encodeURIComponent(color)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
         if(result){
          loadMerchantReqNo(req,color);

          var detailsData = result;

          const unique = detailsData.filter((elem, index) => detailsData.findIndex(obj => obj.itemname == elem.itemname) == index);
          var sortData = unique.sort((a, b) => a.itemid - b.itemid);

          // const unique = detailsData.filter((elem, index)=>detailsData.findIndex(obj=>obj.itemcategoryname == elem.itemcategoryname)==index);
          // var sortData   = unique.sort((a, b) => a.itemcategoryid - b.itemcategoryid);
          setUniqueData([...sortData])

          setFabricData(result);

         }else{
          toast.error("No Data Found")
         }
       
      });
    }else{
      toast.error("Please Select All the Required Fields")
    }
    
  };

  // ********************Accessorise
  var ColumnsItem = [
   
    {
      title: "Item Name",
      width: "100px",
      centre: true,
      field: "itemname",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      }
    },
    {
      title: "Fabric Model",
      width: "100px",
      centre: true,
      field: "fabricmodel",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      }
    },

    {
      title: "Item/PDM Code",
      width: "100px",
      centre: true,
      field: "pdm",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      }
    },
    {
      title: "Item Color",
      width: "100px",
      centre: true,
      field: "colorname",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      }
    },
    {
      title: "Item Description",
      width: "200px",
      centre: true,
      field: "itemdetails",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      }
    },
    {
      title: "UOM",
      width: "100px",
       centre: true,
    
      field: "uom",
      // cellStyle: {
      //    paddingLeft: "15px",
      //   textAlign: "centre"
      // },
      // headerStyle: {
      //    paddingLeft: "15px",
      //   textAlign: "centre"
      // },
      
    },
    {
      title: "Available Qty",
      width: "100px",
      centre: true,
      field: "usedquantity",
      filtering: false,
      // cellStyle: {
      //    paddingLeft: "15px",
      //   textAlign: "right"
      // },
      // headerStyle: {
      //    paddingLeft: "15px",
      //   textAlign: "right"
      // },
      
    },

 

  ];

  var Columns = [
    
    {
      title: "Item Status",
      cellStyle: {
        minWidth: 100,
      },
      headerStyle: {
        minWidth: 100,
      },
       width: "130px",
      render: (props, olddata) => {
        return (
          
          <Controller
          render={() => (
            <Select
              styles={{
                menu: (provided) => ({
                  ...provided,
                  zIndex: 9999,
                }),
              }}
              options={materialStatusData}
              onChange={(e) => {
                props.itemstatus = e.label;
                props.itemstatusid = e.value;
                 setFabricData((fabricData)=>[...fabricData])
              }}
              defaultValue={{
                value:  props.itemstatusid,
                label:  props.itemstatus,
              }}
              isDisabled={props.available> (props.Qty * props.reqconsumption) }
            />
          )}
          name="buyerid"
          control={control}
          ref={register({ required: true })}
        />
          

        );
      },
    },

    {
      title: "Actual Stock",
      width: "50px",
      centre: true,
      field: "actual",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      }
    },


    {
      title: "Available Stock",
      width: "50px",
      centre: true,
      field: "available",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      }
    },

    
    {
      title: "Others Stock",
      width: "70px",
      centre: true,
      field: "available",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      },
     
      render: (props, olddata) => {
        return (
          <button
           disabled = {props.itemstatus=='Other Buyer'?false:true}
            className="btn btn-info"
            onClick={(e) => {
              setItemgroupName(props.itemcategoryname);
              setMaterialCollectionDetailsId(props.materialcollectiondetailsid);
              setQty(props.Qty);
              setConsumption(props.reqconsumption);
              setOthersBuyerModal(true);
              loadBuyerOptionsOther();
              setItemOption([]);
              setSelectedBuyerOther({label:'',value:0});
              setSelectedSeasonOther({label:'',value:0});
              setSeasonOptionOther([]);
              setSelectedStyleOther({label:'',value:0});
              setStyleOptionOther([]);
              setItemColorData([]);
              setSelectedItemColor({label:'',value:0});
              // setModulValue(props.itemDetails);
            }}
          >
            {" "}
            <i className="fa fa-plus"></i>
          </button>
        );
      },
    },

    {
      title: "Pre SF/ST Code",
      width: "140px",
      centre: true,
      field: "stcode",
    },
    {
      title: "Item Category",
      field: "itemcategoryname",
      width: "150px",
      paddingLeft: "5px"
    },
    {
      title: "Item Type",
      field: "itemtype",
      width: "100px",
      paddingLeft: "5px"
    },
    {
      title: "Placement /Part",
      field: "placement_partname",
      width: "100px",
    },
    {
      title: "DSM Code",
      field: "dsmcode",
      width: 150,
    },
    {
      title: "Fabric/Model/ PDM",
      field: "fabric_model_pdm_sundrisecode",
      width: 100,
    },
    {
      title: "Item/Color/Panton Code",
      field: "fabitem_color_pantoncode",
      width: "100px",
      paddingLeft: "5px"
    },
    {
      title: "Fab. GridValue /ColorName",
      field: "fabgridvalue_colorname",
      width: 150,
    },
    {
      title: "Component / Description",
      field: "component_description",
      width: 150,
    },
    {
      title: "Item Size",
      cellStyle: {
        minWidth: 130,
      },
      headerStyle: {
        minWidth: 130,
      },
       width: "160px",
      render: (props, olddata) => {
        return (
          
          <Controller
          render={() => (
            <Select
              styles={{
                menu: (provided) => ({
                  ...provided,
                  zIndex: 9999,
                }),
              }}
              options={itemSizeList}
              onChange={(e) => {
                props.itemsize = e.label;
                props.itemsizeid = e.value;
                 setFabricData((fabricData)=>[...fabricData])
              }}
              defaultValue={{
                value:  props.itemsizeid,
                label:  props.itemsize,
              }}
              
            />
          )}
          name="buyerid"
          control={control}
          ref={register({ required: true })}
        />
          

        );
      },
    },
    {
      title: "Gmt Size",
      field: "sizelist",
      width: 150,
     
    },
    {
      title: "Cutting Cons",
      field: "reqconsumption",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.reqconsumption}
            min="0"
            step="1"
            onChange={(e) => {
       
                    props.reqconsumption = parseFloat(
                      e.target.value == "" ? null : e.target.value
                    );
                    // props.reqqty =
                    //   parseFloat(e.target.value == "" ? 0 : e.target.value) * parseFloat(props.Qty) + ((parseFloat(e.target.value == "" ? 0 : e.target.value) * parseFloat(props.Qty))/100 * parseFloat(props.wastage ? props.wastage : 0)) ;
                     
            
                  setFabricData((fabricData) => [...fabricData]);
                }}
           
          />
        );
      },
    },
    {
      title: "Wastage %",
      field: "wastage",
      width: 70,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.wastage}
            min="0"
            step="1"
            onChange={(e) => {
       debugger
                    props.wastage = parseFloat(
                      e.target.value == "" ? null : e.target.value
                    );
                    // props.reqqty =
                    //   ((parseFloat(props.reqconsumption ? props.reqconsumption : 0) * parseFloat(props.Qty)) + ((parseFloat(e.target.value == "" ? 0 : e.target.value) * parseFloat(props.Qty))/100 * parseFloat(e.target.value == "" ? 0 : e.target.value))) ;
                      
                 
                  setFabricData((fabricData) => [...fabricData]);
                }}
           
          />
        );
      },
    },
    {
      title: "Qty",
      field: "Qty",
      width: 50,
    },

   

    {
      title: "Requ. Qty",
      field: "reqqty",
      width: 100,
    
      render: (props, olddata) => {
        return (
        <div>
          {  props.reqqty =  ((parseFloat(props.reqconsumption?props.reqconsumption:0) * parseFloat(props.Qty?props.Qty:0)) + ((parseFloat(props.wastage ? props.wastage : 0) * parseFloat(props.Qty))/100 * parseFloat(props.wastage ? props.wastage : 0))).toFixed(3)}
        
        </div>
        );
      },
    },
    {
      title: "UOM",
      field: "uom",
      width: 100,
     
    },
 
    {
      title: "Remarks",
      field: "comments",
      width: "150px",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.comments}
            onChange={(e) => {
       
                    props.comments = e.target.value;
            
                  setFabricData((fabricData) => [...fabricData]);
                }}
           
          />
        );
      },
    },
    {
      title: "Other Buyer Item",
      field: "otherbuyeritem",
      width: 150,
     
    },
    
  ];

  const backToList = () => {
    history.goBack();
    reset();
  };

  const resetForm = (e) => {
    handleChangeStyle('0','0','0','0','0');
   // setRequisitionData([]);
    setSelectedBuyer({ value: 0, label: "" });
    setSelectedSeason({ value: 0, label: "" });
    setSeasonOption([]);
    setSelectedStyle({ value: 0, label: "" });
    setStyleOption([]);
    setSelectedRequisition({ value: 0, label: "" });
    setFabricData([]);
    setUniqueData([]);
    setSelectedGmtColor({ value: 0, label: "" });
    setGmtColorOption([]);
    setR3CodeOption([]);
    setSelectedR3Code({ value: 0, label: "" });
    setMaterialDate(null);
    setMaterialDate('');
    setMaterialDate(null);
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  /********************Image Upload***********************/

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">
           

          <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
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
                        getOptionValue={(e) => e.label}
                        options={buyerOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            setFabricData([]),
                            setUniqueData([]),
                            handleChangeBuyer(val.value),
                            handleChangeStyle(val.value, '0', '0', '0', '0'),
                            setSelectedBuyer({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedBuyer.label,
                          value: selectedBuyer.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Season:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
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
                        getOptionValue={(e) => e.label}
                        options={seasonOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            handleChangeSeason(val.value),
                            handleChangeStyle(selectedBuyer.value, val.value, '0', '0', '0'),
                            setFabricData([]),
                            setUniqueData([]),
                            setSelectedSeason({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedSeason.label,
                          value: selectedSeason.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Style:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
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
                        getOptionValue={(e) => e.label}
                        options={styleOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            setFabricData([]),
                            setUniqueData([]),
                            handleChangeStyle(selectedBuyer.value, selectedSeason.value, val.value, '0', '0'),
                            loadR3Code(val.value),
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
                  />
                </div>
              </div>
            </div>

           


            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">R3/Model/Color Code:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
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
                        getOptionValue={(e) => e.label}
                        options={r3CodeOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            setFabricData([]),
                            setUniqueData([]),
                            handleChangeStyle(selectedBuyer.value, selectedSeason.value, selectedStyle.value, val.label, '0'),
                            loadGarmentsColor(selectedStyle.value, val.label),
                            setSelectedR3Code({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedR3Code.label,
                          value: selectedR3Code.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">GMT Color:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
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
                        getOptionValue={(e) => e.label}
                        options={gmtColorOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            handleChangeStyle(selectedBuyer.value, selectedSeason.value, selectedStyle.value, selectedR3Code.label,  val.value),
                            setFabricData([]),
                            setUniqueData([]),
                            
                            setSelectedGmtColor({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedGmtColor.label,
                          value: selectedGmtColor.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Req No:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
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
                        getOptionValue={(e) => e.label}
                        options={requisitionData}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            // GetByID(val.value,0),
                           
                            getbuyerseasonstyle(val.value),
                            setFabricData([]),
                            setUniqueData([]),
                            setSelectedRequisition({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedRequisition.label,
                          value: selectedRequisition.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Requisition Date:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="datetime-local"
                    style={inputStyle}
                    name="materialDate"
                    // value={requisitionDate}
                    defaultValue={materialDate}
                    onChange={(e) => {
                      setMaterialDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div> */}

           
            {fabricData.length>0 &&(
           <div className="form-group col-md-3">
           <div className="row">
             <div className="col-md-4 text-right">
               <label className="control-label">
               Sample Type:
               </label>
             </div>
             <div className="col-md-8 ">
               <input
                 readOnly
                 type="text"
                 style={inputStyle}
                 name="merchantReqNo"
                 value={fabricData[0].SampleType}
                 ref={register({ required: true })}
               />
             </div>
           </div>
         </div>
          )}
 {fabricData.length>0 &&(
          <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                   Style Status:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={fabricData[0].StyleStatus}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
  )}
          </div>

          {fabricData.length>0 &&(
           <div className="form-row pt-1">
          
            

             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                   Buyer Delivery:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={fabricData[0].BuyerTentativeDate}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                   Trim Card H/O:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={fabricData[0].TrimCardDate}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                   Materials H/O:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={fabricData[0].MaterialDate}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>

             <div className="form-group col-md-3 border border-danger">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">
                    Material Requisition No:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={merchantReqNo}
                    defaultValue={merchantReqNo}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            
           </div>
        )}
         

          <div className="form-row pt-1">
            <div className="form-group col-md-12">
              <div className="pull-right">
  
              <button
                  type="button"


                  onClick={() => {
                    GetByID(selectedBuyer.value, selectedSeason.value, selectedStyle.value, selectedRequisition.value, selectedR3Code.label, selectedGmtColor.value)
                  }}

                  className="btn btn-primary pull-left"
                  // style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-search"> </i> Find{" "}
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

          
        </div>

       

{uniqueData.length > 0 ? (
//  data={gridDetailData.filter((c) => c.itemname == element.itemname)}

uniqueData.map((element, idx, arr) => {
  return (

    <div className="form-group col-md-12" style={{ borderTop: "5px solid black", paddingTop: "10px" }}>

      <h2>{element.itemname}</h2>
      <div>
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable
                // onSelectionChange={handleSelectChangeAllItem}
               icons={tableIcons}
              columns={Columns}
              data={fabricData.filter((c) => c.itemname == element.itemname)}
              options={{
                columnsButton: true,
                filtering: false,
                selection: true,
                search: false,
                toolbar: false,
                paging: false,

                headerStyle: {
                  padding:"0px",
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#3c8dbc",
                  color: "#fff",
                  height: 10,

                  fontSize: "12px",
                  textAlign: "center",
                },
                cellStyle: {
                  position: "sticky",
                  color: "#000000",
                  height: 15,
                  textAlign: "center",
                  fontWeight: "boalder",
                },
                rowStyle: {
                  height: 15,
                  padding: 2,
                },

                width: "600px",
                minBodyHeight : "250px",
                 maxBodyHeight: "600px",
                overflowY: "inherit",
                overflowX: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
                tableLayout: 'fixed'
              }}
       
            />
          </Grid>
        </Grid>
      </div>
 

    </div>
  )
})

) : (
""
)}



<div className="form-group col-md-12">
              <div className="pull-right">

                {uniqueData.length > 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      setIsSubmitDisabled(true);
                      postSaveFn();
                    }}
                    disabled={isSubmitDisabled}
                    className="btn btn-success pull-right"
                    style={{ height: "30px", paddingTop: "5px" , width:"115px", borderRadius:"6px",fontWeight:"bolder", fontSize:"12px" }}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    {" "}
                    <i className="fa fa-save"> </i> Submit{" "}
                  </button>
                )}



              </div>
            </div>
      </div>
      <React.Fragment>
        <Modal
          show={othersBuyerModal}
          // onHide={handleCloseMeasurement}
          backdrop="static"
          keyboard={false}
          size="xl"
         
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setOthersBuyerModal(false)}
            closeButton
          >
            <Modal.Title></Modal.Title>
          </Modal.Header>
          <Modal.Body>
          <div className="card-body" style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}>
                    <div className="form-row pt-2">
                    <div className="form-group col-md-6" hidden={withItemDescription==1?false:true} >
                            <div className="row">
                                <div className="col-md-2 text-right">
                                    <label className="control-label">Description:</label>
                                </div>
                                <div className="col-md-10">
                                <Autocomplete
                            id={"combo-box-demo"}
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedItemDescription.value ? selectedItemDescription.value : "", label: selectedItemDescription.label ? selectedItemDescription.label : "",

                            }}
                            defaultValue={{
                              value: selectedItemDescription.value ? selectedItemDescription.value : "",
                              label: selectedItemDescription.label ? selectedItemDescription.label : "",
                            }}
                            options={itemDescriptionOption ? itemDescriptionOption : []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, val) => {
                              if (val) {
                               
                                setSelectedItemDescription({
                                  label:
                                    val.value === 0
                                      ? e.target.innerText
                                      : val.label,
                                  value: val.value ? val.value : 0,
                                });
                               
                               
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (value) {
                                loadavailableitem(value,'0')

                                setSelectedItemDescription({
                                  label: value,
                                  value: 0,
                                });
                              } else {
                                loadavailableitem('0', '0')
                                setSelectedItemDescription({ label: "", value: 0 });
                              }
                            }}
                            style={{
                              background: "white",
                              color: "black",
                              borderRadius: "4px",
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

                    <div className="form-group col-md-3"  hidden={withOthers==1?false:true}>
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Buyer:</label>
                                </div>
                                <div className="col-md-8">
                                    <Controller 
                                        render={()=> (
                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={buyerOptionOther}
                                                    onChange={(e) => {
                                                               
                                                                 handleChangeBuyerOther(e.value);
                                                                setSelectedBuyerOther({  label: e.label, value: e.value  });
                                                             
                                                            }}
                                                    value={{ value: selectedBuyerOther.value, label: selectedBuyerOther.label}}
                                              
                                                />
                                                
                                            )}
                                        name="buyerid"
                                        control={control}
                                        ref={register({ required: true })}
                                       
                                     />
                                </div>
                            </div>
                        </div>
                      
                        <div className="form-group col-md-3" hidden={withOthers==1?false:true}>
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-4  control-label required">
                                        Season:
                                    </label>
                                    <div className="col-md-8 ">
                                        <Controller 
                                            control={control}
                                            name="seasonid"
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={seasonOptionOther}
                                                        onChange={(e) =>  {
                                                                    handleChangeSeasonOther(e.value);
                                                                    setSelectedSeasonOther({ label: e.label,  value: e.value });
                                                                  
                                                                    
                                                                }}
                                                        value={{ value: selectedSeasonOther.value, label: selectedSeasonOther.label }}
                                                       
                                                    />

                                                )}
                                            ref={register}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="form-group col-md-3" hidden={withOthers==1?false:true}>
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">Style:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOptionOther}
                            onChange={(e) => {
                              loadColor(selectedBuyerOther.value, selectedSeasonOther.value, e.label, '0')
                              setSelectedStyleOther({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedStyleOther.value,
                              label: selectedStyleOther.label,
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

              <div className="form-group col-md-3" hidden={withOthers==1?false:true}>
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Item Color:</label>
                    <div className="col-md-8 ">
                    <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={[{ value: '0', label: 'Select a Color...' },...itemColorData]}
                        onChange={(e) => {
                         
                          setSelectedItemColor({
                            label: e.label,
                            value: e.value,
                          });
                          
                        }}
                        value={{
                          value: selectedItemColor.value,
                          label: selectedItemColor.label,
                        }}
                      />
                    )}
                    name="itemcolorid"
                    control={control}
                    ref={register({ required: true })}
                  />
                    </div>
                  </div>
                </div>
              </div>

            
            <div className= {withItemDescription==1?"form-group col-md-6":"form-group col-md-12"}>
                <div className="form-horizontal">
                  <div className="row form-group">
                    {/* <label className="col-md-4  control-label">Item Color:</label> */}
                    <div className= {withItemDescription==1?"col-md-4":"col-md-10"}>
                    <div className= {withItemDescription==1?"pull-left":"pull-right"} >
                    <div className="form-check">
              <input className="form-check-input"
               type="radio" name="flexRadioDefault" id="flexRadioDefault1"
               onChange={(e)=>{
                 setWithItemDescription(1);
                 setWithOthers(0)
               }}
               checked = {withItemDescription==1?true:false}
               />
              <label className="form-check-label" for="flexRadioDefault1">
              &nbsp; Item Description
              </label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault2" 
               onChange={(e)=>{
                setWithItemDescription(0);
                setWithOthers(1)
              }}
              checked = {withOthers==1?true:false}
              />
              <label className="form-check-label" for="flexRadioDefault2">
              &nbsp; Buyer/Season/Style
              </label>
            </div>
            </div>
                    </div>

                    <div className= {withItemDescription==1?"col-md-8":"col-md-2"}>
                    <div className= {withItemDescription==1?"pull-left":"pull-right"}  style={{ marginRight: "1.5em" }}>
                       
                        <button className="btn btn-primary"
                        onClick={ (e)=>{loadStoreItem(selectedBuyerOther.value, selectedSeasonOther.value, selectedStyleOther.label, selectedItemColor.value?selectedItemColor.value:'0')}}
                        >
                            <i className="fa fa-search"> </i> Find
                          </button>

                        </div>
                    </div>
                  </div>
                </div>
              </div>
                        
                       
                    </div>
                    {itemOption.length>0 &&(
                      <div className="form-row pt-2">
                    <div className="form-group col-md-12">

          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                 onSelectionChange={handleSelectChange}
             
                  icons={tableIcons}
                  columns={ColumnsItem}
                  data={itemOption}
                  options={{
                    columnsButton: true,
                    filtering: false,
                    selection: true,
                    search: false,
                    toolbar: false,
                    paging: false,

                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      height: 10,

                      fontSize: "12px",
                      textAlign: "center",
                    },
                    cellStyle: {
                      position: "sticky",
                      color: "#000000",
                      height: 15,
                      textAlign: "center",
                      fontWeight: "boalder",
                    },
                    rowStyle: {
                      height: 15,
                      padding: 2,
                    },

                    width: "600px",
                    minBodyHeight : "250px",
                    maxBodyHeight: "600px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                    tableLayout: 'fixed'
                  }}
          
                />
              </Grid>
            </Grid>
          </div>


</div>
                    </div>
                    )}     
                    
                </div>
          </Modal.Body>
          <Modal.Footer>
          <Button
              variant="primary"
              onClick={(e) => {addOtherbuyerItemToList()} }
            >
              Add
            </Button>
            <Button
              variant="danger"
              onClick={(e) => setOthersBuyerModal(false)}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

    </>
  );
}
export default MaterialReceiveCreate;
