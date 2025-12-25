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
import { confirmAlert } from "react-confirm-alert";
import ImageBaseURL from "src/axios/ImageUrl";
import { TextField } from "@material-ui/core";
import Autocomplete from "@material-ui/lab/Autocomplete";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleGrnIssueCreate() {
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
   const [isChecked, setIsChecked] = useState(false);
  // first part
  const [materialDate, setMaterialDate] = useState(null);
  const [merchantReqNo, setMerchantReqNo] = useState(null);
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });
  const [selectedR3Code, setSelectedR3Code] = useState({
    label: "",
    value: 0,
  });
const [itemDescriptionOption, setItemDescriptionOption] = useState();
const [selectedItemDescription, setSelectedItemDescription] = useState({ label: "", value: 0 });
const [itemNameOption, setItemNameOption] = useState();
const [selectedItemName, setSelectedItemName] = useState({ label: "", value: 0 });

  // const [requisitionData, setRequisitionData] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });
  const [othersBuyerModal, setOthersBuyerModal] = useState(false);

  const [materialStatusData, setMaterialStatusData] = useState([{label: "Actual",value: 1},{label: "Available",value: 2},{label: "Other Buyer",value: 3},{label: "New",value: 4}]);
 
  const [selectedMaterialStatus, setSelectedMaterialStatus] = useState({
    label: "",
    value: 0,
  });

  const [itemSizeList, setItemSizeList] = useState([]);
  const [selectedItemSize, setSelectedItemSize] = useState({
    label: "",
    value: "",
    meter: 1,
  });
  const [qty, setQty] = useState(0);
  const [consumption, setConsumption] = useState(0);
  const [itemOption, setItemOption] = useState([]);
  const [requisitionDetailsId, setRequisitionDetailsId] = useState([]);
  const [materialCollectionnDetailsId, setMaterialCollectionDetailsId] = useState(0);
  //**************************** Fabric Requisition
  const [fabricData, setFabricData] = useState([]);
  const [data, setData] = useState([]);
  const [uniqueData, setUniqueData] = useState([]);
  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  //**************************** Image


  useEffect(() => {

    // loadRequisition();
    GetByID();

  }, []);


  const loadavailableitemDescription = ( search) => {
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

  const loadavailableitem = ( search) => {
    debugger
    var requiredQty = (qty * consumption);
    return instance
      .post(`MaterialsReceive/get_available_item/${encodeURIComponent(search)}/${encodeURIComponent(requiredQty)}`)
      .then((res) => {
        var result = res.data.res
         if(result){
          setItemNameOption(res.data.res);
         }
        
      });
  };

   const loadStoreItem = () => {
    debugger
      setItemOption([]);
     var requiredQty = (qty * consumption);
     var itemDescription = selectedItemDescription.label?selectedItemDescription.label:'0';
     var item = selectedItemName.label?selectedItemName.label:'0';
     var buyer = !isChecked? fabricData[0].buyerid:'0'
      if(itemDescription || item){
        return instance
        .post(`MaterialsReceive/get_available_stock_by_itemdescription/${encodeURIComponent(itemDescription)}/${encodeURIComponent(requiredQty)}/${encodeURIComponent(item)}/${encodeURIComponent(buyer)}`)
        .then((res) => {
          var result = JSON.parse(res.data.res)
           if(result){
            setItemOption(result);
           }else{
            toast.error("No Data Found")
           }
          
  
        });
      }else{
        toast.error("Please enter some text in description or item")
      }
  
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

      const addOtherbuyerItemToList = () => {
        debugger
           if(requisitionDetailsId.id){
            
            const objIndex = fabricData.findIndex((el => el.materialcollectiondetailsid == materialCollectionnDetailsId));
                console.log(objIndex);
                fabricData[objIndex].requirementsheetdetailsid = requisitionDetailsId.id
                fabricData[objIndex].otherbuyeritem = requisitionDetailsId.pdm?requisitionDetailsId.pdm:requisitionDetailsId.itemname
                  console.log(fabricData);
             setOthersBuyerModal(false)
           }else{
             toast.error("Please Select an Item")
           }
           
      }


  const postSaveFn = () => {
debugger
    var data2 = [];
var notToSave = 0 


    if(fabricData.length > 0 ){
      fabricData.forEach((element)=>{
          if(element.qty > 0 && element.tableData.checked ==true){
            data2.push(element);
          }
         
      })
    }

     if (data2.length > 0)  {
      var masterData = {};
      masterData.id = 0;
      masterData.transferreqno = data[0].merchantreqno;
      masterData.samplerequisitionid = data[0].requisitionid;
      masterData.materialreqmasterid  =data[0].materialreqmasterid;
      masterData.detailsData = data2;

      const master = { ...masterData, ...globalValue };

   
      instance
        .post("transfer/Str_SampleMaterialTransferReq", JSON.stringify(master))
        .then((res) => {
          // backToList();
          // toast.success("Successfully Saved");
          var delayInMilliseconds = 1000; 
          toast.success("Successfully Saved");
          setTimeout(function () {
            backToList();
            // resetForm();
          }, delayInMilliseconds);

        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select a data to update");
    }
  };


  const postDeleteFn = () => {

    var data = [];
// var notToSave = 0 
    if(fabricData.length > 0 ){
      fabricData.forEach((element)=>{
        if(element.tableData.checked == true){
          // if(element.reqconsumption > 0){
            data.push({
              id: element.id,
              reqmasterid:  element.ReqMasterId,
              materialcollectiondetailsid:  element.materialcollectiondetailsid,
              reqconsumption:  element.reqconsumption,
              reqqty:  element.requiredQty,
              active: 2,
            });
          // }else{
          //   notToSave = 1
          // }
         
        }
      })
    }

   
     if (data.length > 0)  {
      var masterData = {};
      masterData.id = fabricData[0].ReqMasterId;
      masterData.merchantreqno = merchantReqNo;
      masterData.requisitionid = selectedRequisition.value;
      masterData.colorid  = selectedGmtColor.value;
      masterData.reqdate  =  materialDate;
     
      masterData.detailsData = data;

      const master = { ...masterData, ...globalValue };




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
                  .post("MaterialsReceive/Smp_Merchant_Req", JSON.stringify(master))
                    .then((res) => {
                      if (res) {
                        var delayInMilliseconds = 1000; 
                        toast.success("Successfully Deleted");
                        setTimeout(function () {
                          backToList();
                        }, delayInMilliseconds);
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

    } else {
      toast.error("Please select a data to delete");
    }
  };




  const GetByID = async () => {
    debugger;
    return instance
      .post(`MaterialsReceive/get_sample_material_transfer_req/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res); 
        if(result){

          var detailsData = result[0].fabricDetails;
          const unique = detailsData.filter((elem, index) => detailsData.findIndex(obj => obj.itemname == elem.itemname) == index);
          var sortData = unique.sort((a, b) => a.itemid - b.itemid);
          // const unique = detailsData.filter((elem, index)=>detailsData.findIndex(obj=>obj.itemcategoryname == elem.itemcategoryname)==index);
          // var sortData   = unique.sort((a, b) => a.itemcategoryid - b.itemcategoryid);

          setUniqueData([...sortData])
          setData(result);
          setSelectedRequisition({label: result[0].requisitionno ,value: result[0].requisitionid});
          setSelectedR3Code({label: result[0].model ,value: result[0].requisitionid});
          setSelectedGmtColor({label: result[0].colorname ,value: result[0].colorid});
          setMaterialDate(result[0].reqdate);
          setMerchantReqNo(result[0].merchantreqno);
          setFabricData(result[0].fabricDetails);

          if (result[0].DocumentUrl != "" || result[0].DocumentUrl != null) {
            debugger;
  
            let imgform = new FormData();
            imgform.append("id", parseInt(result[0].requisitionid));
            imgform.append("imageurl", result[0].DocumentUrl);
            imgform.append("userid", globalValue.userid);
            imgform.append("adloginid", globalValue.adloginid);
            instance
              .post(
                `sample/DownloadImageFromFtpServer/${
                  encodeURIComponent(result[0].requisitionid)}/${
                    encodeURIComponent(result[0].DocumentUrl)}`,
                imgform
              )
              .then((response) => {});
          }

        }else{
          toast.error("No Data Found")
        }
        
      });
  };

  // ********************Accessorise

  var ColumnsItem = [

    {
      title: "Buyer",
      width: "100px",
      centre: true,
      field: "buyer",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      }
    },

    {
      title: "Season",
      width: "100px",
      centre: true,
      field: "season",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      }
    },

    {
      title: "Style",
      width: "100px",
      centre: true,
      field: "Style",
      cellStyle: {
        padding: "5px"
      },
      headerStyle: {
        padding: "5px",
      }
    },
   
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
    },
    {
      title: "Available Qty",
      width: "100px",
      centre: true,
      field: "usedquantity",
      filtering: false,
    },

 

  ];

  var Columns = [
    
    // {
    //   title: "Item Status",
    //   cellStyle: {
    //     minWidth: 130,
    //   },
    //   headerStyle: {
    //     minWidth: 130,
    //   },
    //    width: "160px",
    //   render: (props, olddata) => {
    //     return (
          
    //                    <Controller
    //                     render={() => (
    //                       <Select
    //                         styles={{
    //                           menu: (provided) => ({
    //                             ...provided,
    //                             zIndex: 9999,
    //                           }),
    //                         }}
    //                         options={materialStatusData}
    //                         onChange={(e) => {
    //                           props.itemstatus = e.label;
    //                           props.itemstatusid = e.value;
    //                            setFabricData((fabricData)=>[...fabricData])
    //                         }}
    //                         value={{
    //                           value:  props.itemstatusid,
    //                           label:  props.itemstatus,
    //                         }}
    //                         isDisabled={props.available>0}
    //                       />
    //                     )}
    //                     name="buyerid"
    //                     control={control}
    //                     ref={register({ required: true })}
    //                   />

    //     );
    //   },
    // },

    // {
    //   title: "Available Stock",
    //   width: "140px",
    //   centre: true,
    //   field: "available",
    // },

 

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
           hidden = {props.available > (parseFloat(props.reqconsumption) * parseFloat(props.Qty)).toFixed(3)?true:false}
            className="btn btn-info"
            onClick={(e) => {
               debugger
              // setItemgroupName(props.itemcategoryname);
               setMaterialCollectionDetailsId(props.materialcollectiondetailsid);
              setQty(props.Qty);
              setConsumption(props.reqconsumption);
              setOthersBuyerModal(true);
              setItemOption([]);
              setSelectedItemDescription({label:'',value:''});
              setSelectedItemName({label:'',value:''});
              setIsChecked(false);
            }}
          >
            {" "}
            <i className="fa fa-plus"></i>
          </button>
        );
      },
    },

    {
      title: "Item Status",
      width: "120px",
      centre: true,
      field: "itemstatus",
    },


    // {
    //   title: "SF/ST Code",
    //   width: "140px",
    //   centre: true,
    //   field: "stcode",
    // },

    {
      title: "Item Category",
      field: "itemcategoryname",
      width: "100px",
    },
    {
      title: "Fab. GridValue /ColorName",
      field: "fabgridvalue_colorname",
      width: 150,
    },

    {
      title: "DSM Code",
      field: "dsmcode",
      width: 100,
    },

    {
      title: "Fabric/Model/PDM/ Sundrise Code",
      field: "fabric_model_pdm_sundrisecode",
      width: 120,
    },

    {
      title: "Component / Description",
      field: "component_description",
      width: 150,
    },


    {
      title: "Qty",
      field: "Qty",
      width: 60,
    },

    {
      title: "Consumption",
      field: "reqconsumption",
      width: 80,
   
    },

    {
      title: "Required Qty",
      field: "reqqty",
      width: 80,
      render: (props, olddata) => {
        return (
        <div>
          {  props.reqqty = (parseFloat(props.reqconsumption) * parseFloat(props.Qty)).toFixed(3)}
        
        </div>
        );
      },
    },
    {
      title: "Sample Stock",
      field: "available",
      width: 70,
 
    },
    {
      title: "Bulk Stock",
      field: "bulkstock",
      width: 100,
 
    },
     {
      title: "Transfer Qty",
      field: "issue",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.qty}
  
            onChange={(e) => {
       
                    props.qty = e.target.value;
                  setFabricData((fabricData) => [...fabricData]);
                }}
           
          />
        );
      },
    },

    {
      title: "UOM",
      field: "uom",
      width: 150,
    },
    
    // {
    //   title: "Size List",
    //   field: "sizelist",
    //   width: 150,
    // },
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
        
          setSelectedRequisition({value:0, label:""});
        
          setMaterialDate(null);
  }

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
                   <label className="control-label">
                     Buyer:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={fabricData.length>0? fabricData[0].buyer:''}
                     
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>

            
        
           
             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                     Season:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={fabricData.length>0? fabricData[0].season:''}
                     
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                     Style:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={fabricData.length>0?fabricData[0].style:''}
                     ref={register({ required: true })}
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
                <input
                  readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    // value={requisitionDate}
                    defaultValue={selectedRequisition.label}
                
                    ref={register}
                    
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
                <input
                  readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    defaultValue={selectedR3Code.label}
                
                    ref={register}
                    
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
                <input
                  readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    defaultValue={selectedGmtColor.label}
                
                    ref={register}
                    
                  />
                 
                </div>
              </div>
            </div>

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
                     value={data.length>0? data[0].SampleType:''}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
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
                     value={data.length>0?  data[0].StyleStatus:''}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Requisition Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                  readOnly
                    type="datetime-local"
                    style={inputStyle}
                    name="materialDate"
                    defaultValue={materialDate}
                    onChange={(e) => {
                      setMaterialDate(e.target.value);
                    }}
                    ref={register}
                    
                  />
                </div>
              </div>
            </div> */}
           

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
                     value={data[0].BuyerTentativeDate}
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
                     value={data[0].TrimCardDate}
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
                     value={data[0].MaterialDate}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
             <div className="form-group col-md-3 border border-danger">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Material Requisition No:</label>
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

uniqueData.map((element, idx, arr) => {
  return (

    <div className="form-group col-md-12" style={{ borderTop: "5px solid black", paddingTop: "10px" }}>

      <h2>{element.itemname}</h2>
      <div>
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable

              icons={tableIcons}
              columns={Columns}
              data={fabricData.filter((c) => c.itemname == element.itemname)}
              options={{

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
                  height: 5,

                  fontSize: "11px",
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
              

                {uniqueData.length > 0 && (
                  <div className="pull-right">
                 
                 <button
                  style={{ height: "30px", paddingTop: "5px" , width:"115px", borderRadius:"6px",fontWeight:"bolder", fontSize:"12px" }}
                   className="btn btn-primary"
                    onClick={postSaveFn}
                 >
                   {" "}
                   <i className="fa fa-floppy-o "></i>
                  Submit
                 </button>  
                 </div>
                )}

            </div>
 
      </div>

      <React.Fragment>
        <Modal
          show={othersBuyerModal}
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
                    <div className="form-group col-md-3" >
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Item:</label>
                                </div>
                                <div className="col-md-8">
                                <Autocomplete
                            id={"combo-box-demo"}
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedItemName.value ? selectedItemName.value : "", label: selectedItemName.label ? selectedItemName.label : "",
                            }}
                            defaultValue={{
                              value: selectedItemName.value ? selectedItemName.value : "",
                              label: selectedItemName.label ? selectedItemName.label : "",
                            }}
                            options={itemNameOption ? itemNameOption : []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, val) => {
                              if (val) {
                               
                                setSelectedItemName({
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

                                setSelectedItemName({
                                  label: value,
                                  value: 0,
                                });
                              } else {
                                loadavailableitem('0', '0')
                                setSelectedItemName({ label: "", value: 0 });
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
                        <div className="form-group col-md-3" >
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Description:</label>
                                </div>
                                <div className="col-md-8">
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
                                loadavailableitemDescription(value,'0')

                                setSelectedItemDescription({
                                  label: value,
                                  value: 0,
                                });
                              } else {
                                loadavailableitemDescription('0', '0')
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
                        <div className="form-group col-md-2">
              <div className="row form-group pt-3">
                <label className="col-md-8 control-label p-0">
                  All Buyer (Y/N)?
                </label>
                <div className="col-lg-4">
                  <input
                    style={{ height: "25px", width: "25px", marginTop:"-3px" }}
                    type="checkbox"
                    id="exampleCheckbox"
                    checked={isChecked}
                    onChange={(e)=>{
                      setIsChecked(e.target.checked);
                    }}
                  />
                </div>
              </div>
            </div>

            
            <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <div className= "col-md-8">
                    <div className= "pull-left"  style={{ marginRight: "1.5em", marginTop:"-1px" }}>
                       
                        <button className="btn btn-primary"
                        onClick={ (e)=>{loadStoreItem()}}
                        >
                            <i className="fa fa-search"> </i> Find
                          </button>

                        </div>
                    </div>
                  </div>
                </div>
              </div>
                        
                       
                    </div>
                    {itemOption.length>0?(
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
                    ):(
                      <ToastLoad />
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
export default SampleGrnIssueCreate;
