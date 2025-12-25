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

  // const useStyles = makeStyles((theme) => ({
  //   root: {
  //     backgroundColor: theme.palette.background.paper,
  //     width: "1080",
  //   },
  // }));

    const useStyles = makeStyles((theme) => ({
      root: {
        backgroundColor: theme.palette.background.paper,
        width: "1080",
      },
      expandButton: {
        minWidth: "auto",
        padding: "2px",
        marginLeft: "5px",
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "14px",
        textDecoration: 'none',
        '&:hover': {
          textDecoration: 'none',
        },
      },
      descriptionCell: {
        whiteSpace: "normal",
        wordWrap: "break-word",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between", // Align text left & button to the right
        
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
const [itemDescriptionOption, setItemDescriptionOption] = useState([]);
const [selectedItemDescription, setSelectedItemDescription] = useState({ label: "", value: 0 });
const [itemNameOption, setItemNameOption] = useState([]);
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
  const [data2, setData2] = useState([]);
  const [uniqueData, setUniqueData] = useState([]);
    const [filters, setFilters] = useState({});
  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  const [selectedRowId, setSelectedRowId] = useState(null);

  //**************************** Image


  useEffect(() => {

    // loadRequisition();
    GetByID();

  }, []);


  const loadavailableitemDescription = ( search) => {
    debugger
    var requiredQty = (qty * consumption);
     var buyer = isChecked? fabricData[0].buyerid:'0'
    return instance
      .post(`MaterialsReceive/get_store_itemdescription/${encodeURIComponent(search)}/${encodeURIComponent(requiredQty)}/${encodeURIComponent(buyer)}`)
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
    var buyer = isChecked? fabricData[0].buyerid:'0'
    return instance
      .post(`MaterialsReceive/get_store_available_item/${encodeURIComponent(search)}/${encodeURIComponent(requiredQty)}/${encodeURIComponent(buyer)}`)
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
     var buyer = isChecked? fabricData[0].buyerid:'0'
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
  

    const [lastSelectedRecord, setLastSelectedRecord] = useState(null);
const handleSelectChange = (selectedRows) => {
  let selectedRow = null;

  // Get the new row that wasn't selected before
  if (selectedRows.length === 1) {
    selectedRow = selectedRows[0];
  } else if (selectedRows.length > 1) {
    // Remove previously selected row
    selectedRow = selectedRows.find(row => row.id !== (lastSelectedRecord?.id ?? null));
  }

  // Fallback if something goes wrong
  if (!selectedRow && selectedRows.length > 0) {
    selectedRow = selectedRows[selectedRows.length - 1];
  }

  // Update all rows, selecting only the new one
  const updatedData = itemOption.map(item => ({
    ...item,
    tableData: {
      ...item.tableData,
      checked: selectedRow ? item.id === selectedRow.id : false
    }
  }));

  setItemOption(updatedData);
  setLastSelectedRecord(selectedRow || null);
  setRequisitionDetailsId(selectedRow || null);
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
          const unique = detailsData.filter((elem, index) => detailsData.findIndex(obj => obj.itemgroup == elem.itemgroup) == index);
          var sortData = unique.sort((a, b) => a.itemid - b.itemid);
          // const unique = detailsData.filter((elem, index)=>detailsData.findIndex(obj=>obj.itemcategoryname == elem.itemcategoryname)==index);
          // var sortData   = unique.sort((a, b) => a.itemcategoryid - b.itemcategoryid);
          setData2(result[0].fabricDetails);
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

  // var Columns = [
    
   
 

  //   {
  //     title: "Others Stock",
  //     width: "70px",
  //     centre: true,
  //     field: "available",
  //     cellStyle: {
  //       padding: "5px"
  //     },
  //     headerStyle: {
  //       padding: "5px",
  //     },
     
  //     render: (props, olddata) => {
  //       return (
  //         <button
  //          hidden = {props.available > (parseFloat(props.reqconsumption) * parseFloat(props.Qty)).toFixed(3)?true:false}
  //           className="btn btn-info"
  //           onClick={(e) => {
  //              debugger
  //             // setItemgroupName(props.itemcategoryname);
  //              setMaterialCollectionDetailsId(props.materialcollectiondetailsid);
  //             setQty(props.Qty);
  //             setConsumption(props.reqconsumption);
  //             setOthersBuyerModal(true);
  //             setItemOption([]);
  //             setSelectedItemDescription({label:'',value:''});
  //             setSelectedItemName({label:'',value:''});
  //             setIsChecked(false);
  //           }}
  //         >
  //           {" "}
  //           <i className="fa fa-plus"></i>
  //         </button>
  //       );
  //     },
  //   },

  //   {
  //     title: "Item Status",
  //     width: "120px",
  //     centre: true,
  //     field: "itemstatus",
  //   },


  //   // {
  //   //   title: "SF/ST Code",
  //   //   width: "140px",
  //   //   centre: true,
  //   //   field: "stcode",
  //   // },

  //   {
  //     title: "Item Category",
  //     field: "itemcategoryname",
  //     width: "100px",
  //   },
  //   {
  //     title: "Fab. GridValue /ColorName",
  //     field: "fabgridvalue_colorname",
  //     width: 150,
  //   },

  //   {
  //     title: "DSM Code",
  //     field: "dsmcode",
  //     width: 100,
  //   },

  //   {
  //     title: "Fabric/Model/PDM/ Sundrise Code",
  //     field: "fabric_model_pdm_sundrisecode",
  //     width: 120,
  //   },

  //   {
  //     title: "Component / Description",
  //     field: "component_description",
  //     width: 150,
  //   },


  //   {
  //     title: "Qty",
  //     field: "Qty",
  //     width: 60,
  //   },

  //   {
  //     title: "Consumption",
  //     field: "reqconsumption",
  //     width: 80,
   
  //   },

  //   {
  //     title: "Required Qty",
  //     field: "reqqty",
  //     width: 80,
  //     render: (props, olddata) => {
  //       return (
  //       <div>
  //         {  props.reqqty = (parseFloat(props.reqconsumption) * parseFloat(props.Qty)).toFixed(3)}
        
  //       </div>
  //       );
  //     },
  //   },
  //   {
  //     title: "Sample Stock",
  //     field: "available",
  //     width: 70,
 
  //   },
  //   {
  //     title: "Bulk Stock",
  //     field: "bulkstock",
  //     width: 100,
 
  //   },
  //    {
  //     title: "Transfer Qty",
  //     field: "issue",
  //     width: 100,
  //     render: (props, olddata) => {
  //       return (
  //         <input
  //           type="text"
  //           style={inputStyle}
  //           value={props.qty}
  
  //           onChange={(e) => {
       
  //                   props.qty = e.target.value;
  //                 setFabricData((fabricData) => [...fabricData]);
  //               }}
           
  //         />
  //       );
  //     },
  //   },

  //   {
  //     title: "UOM",
  //     field: "uom",
  //     width: 150,
  //   },
    
  //   // {
  //   //   title: "Size List",
  //   //   field: "sizelist",
  //   //   width: 150,
  //   // },
  //   {
  //     title: "Other Buyer Item",
  //     field: "otherbuyeritem",
  //     width: 150,
     
  //   },

  // ];

    const filterInputStyle = {
    width: "100%",
    height: "30px",
    //width: '70px',
    border: "1px solid grey",
    borderRadius: "5px",
    fontSize: "14px",
    padding: "5px",
    boxSizing: "border-box",
    outline: "none",
  };

  const filteredData = data2.filter((row) => {
    const groupFilters = filters[row.itemgroupid] || {}; // Get filters for this group
    return Object.keys(groupFilters).every((key) => {
      const rowValue = row[key] ? String(row[key]).toLowerCase() : "";
      const filterValue = groupFilters[key] ? groupFilters[key].toLowerCase() : "";
      return rowValue.includes(filterValue);
    });
  });
   
  const handleFilterChange = (field, value, groupid) => {
    debugger
    setFilters((prev) => ({
      ...prev,
      [groupid]: {
        ...prev[groupid], // Keep other filters for this group
        [field]: value, // Update the specific field
      },
    }));
  
    setTimeout(() => {
      const inputField = document.getElementById(`${field}-${groupid}`); // Unique ID
      if (inputField) {
        inputField.focus();
      }
    }, 0);
  };
  
  const ExpandableText = ({ text }) => {
    debugger
    const [expanded, setExpanded] = useState(false);
    const classes = useStyles();
    // Only add "..." when text is truncated.
    const previewText = text?.length > 30 ? text?.substring(0, 30) : text;
  
    return (
      <div className={classes.descriptionCell}>
        <span>
          {expanded ? text : previewText}
          {text.length > 30 && !expanded && "…"}
          {text.length > 30 && (
            <Button
              variant="link"
              className={classes.expandButton}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "➖" : "➕"}
            </Button>
          )}
        </span>
      </div>
    );
  };
  

      const getColumns = (itemgroupid) => [

        
    {
      title: "SL",
      field: "sl",
      width: 50,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      filtering: false,
      cellStyle: {
        position: "sticky",
        left: 0,
        height: 10,
        background: "#fff",
        zIndex: 999,
        padding:"0px",
         color: "#000000",
        height: 10,
        textAlign: "center",
        fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 0,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1001,
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
        padding:"0px",
      },
      filterCellStyle: {
        position: "sticky",
        left: 0,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },
    },
   

    {
      title: "Stock",
      width: 50,
      centre: true,
      filtering : false,
      field: "available",
      // cellStyle: {
      //   padding: "5px"
      // },
      // headerStyle: {
      //   padding: "5px",
      // },
       cellStyle: {
        position: "sticky",
        left: 50,
        background: "#fff",
        zIndex: 998,

        padding:"0px",
        color: "#000000",
       height: 10,
       textAlign: "center",
       fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 50,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1000,
        padding:"0px",  
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
      },
      filterCellStyle: {
        position: "sticky",
        left: 50,
        background: "#f5f5f5",
        zIndex: 1000,
      },
 
      render: (props, olddata) => {
        return (
          <button
           hidden = {props.available > (parseFloat(props.reqconsumption) * parseFloat(props.Qty)).toFixed(3)?true:false}
          className="btn btn-info btn-sm"
          style={{ padding: '2px 6px', fontSize: '12px', height: '24px' }}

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
      title: "Item Category",
      field: "itemcategoryname",
      width: 150,
      cellStyle: {
        position: "sticky",
        left: 100,
        background: "#fff",
        zIndex: 998,

        padding:"0px",
        color: "#000000",
       height: 10,
       textAlign: "center",
       fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 100,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1000,
        padding:"0px",  
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
      },
   
      filterCellStyle: {
        position: "sticky",
        left: 100,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },
      filterComponent: () => {
        const fieldId = `itemcategoryname-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.itemcategoryname || ""} 
            onChange={(e) => handleFilterChange("itemcategoryname", e.target.value, itemgroupid)}
            style={filterInputStyle}
          />
        );
      },
    },
    
    {
      title: "Item",
      field: "itemname",
      width: 150,
      cellStyle: {
        position: "sticky",
        left: 250,
        background: "#fff",
        zIndex: 998,
        padding:"0px",
        color: "#000000",
       height: 10,
       textAlign: "center",
       fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 250,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1000,
        padding:"0px",  
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
      },
   
      filterCellStyle: {
        position: "sticky",
        left: 250,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },

      filterComponent: () => {
        const fieldId = `itemname-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemname || ""} 
          onChange={(e) => handleFilterChange("itemname", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "Item Description",
      field: "component_description",
      width: 280,
     
      cellStyle: {
        position: "sticky",
        left: 400,
        background: "#fff",
        zIndex: 998,

        padding:"0px",
        color: "#000000",
       height: 10,
       textAlign: "center",
       fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 400,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1000,
        padding:"0px",  
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
      },
   
      filterCellStyle: {
        position: "sticky",
        left: 400,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },

      render: (rowData) => <ExpandableText text={rowData.component_description} />,
      filterComponent: () => {
        const fieldId = `component_description-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.component_description || ""} 
          onChange={(e) => handleFilterChange("component_description", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    
    {
      title: "Placement",
      field: "placement_partname",
      width: 280,
      render: (rowData) => <ExpandableText text={rowData.placement_partname} />,
      filterComponent: () => {
        const fieldId = `placement_partname-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.placement_partname || ""} 
          onChange={(e) => handleFilterChange("placement_partname", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },


    {
      title: "pdm/Item Code",
      field: "fabric_model_pdm_sundrisecode",
      width: 150,
     cellStyle: {
       textAlign: "center",
      },
      filterComponent: () => {
        const fieldId = `fabric_model_pdm_sundrisecode-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.fabric_model_pdm_sundrisecode || ""} 
          onChange={(e) => handleFilterChange("fabric_model_pdm_sundrisecode", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    
    // {
    //   title: "R3 Code",
    //   field: "r3code",
    //   width: 280,
    //      cellStyle: {
    //    textAlign: "center",
    //   },
    //   render: (rowData) => <ExpandableText text={rowData.r3code} />,
    //   filterComponent: () => {
    //     const fieldId = `r3code-${itemgroupid}`; 
    //     const groupFilter = filters[itemgroupid] || {}; 
    //     return (
    //     <input
    //       type="text"
    //       id={fieldId}
    //       value={groupFilter.r3code || ""} 
    //       onChange={(e) => handleFilterChange("r3code", e.target.value,itemgroupid)}
    //       style={filterInputStyle}
    //     />
    //   );
    // },
    // },
    // {
    //   title: "DSM",
    //   field: "dsmcode",
    //   cellStyle: {
    //    textAlign: "center",
    //   },
    //   width: 150,
    //   filterComponent: () => {
    //     const fieldId = `dsm-${itemgroupid}`; 
    //     const groupFilter = filters[itemgroupid] || {}; 
    //     return (
    //     <input
    //       type="text"
    //       id={fieldId}
    //       value={groupFilter.dsmcode || ""} 
    //       onChange={(e) => handleFilterChange("dsmcode", e.target.value,itemgroupid)}
    //       style={filterInputStyle}
    //     />
    //   );
    // },
    // }, 
    {
      title: "GMT Color",
      field: "color",
         cellStyle: {
       textAlign: "center",
      },
      width: 150,
      render: (rowData) => <ExpandableText text={rowData.color} />,
      filterComponent: () => {
        const fieldId = `color-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.color || ""} 
          onChange={(e) => handleFilterChange("color", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },

    },


 
    {
      title: "Item Color",
      field: "fabgridvalue_colorname",
         cellStyle: {
       textAlign: "center",
      },
      width: 150,
      render: (rowData) => <ExpandableText text={rowData.fabgridvalue_colorname} />,
      
      filterComponent: () => {
        const fieldId = `fabgridvalue_colorname-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.fabgridvalue_colorname || ""} 
          onChange={(e) => handleFilterChange("fabgridvalue_colorname", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },

    {
      title: "Item Color Code",
      field: "fabitem_color_pantoncode",
         cellStyle: {
       textAlign: "center",
      },
      width: 150,
      render: (rowData) => <ExpandableText text={rowData.fabitem_color_pantoncode} />,
      filterComponent: () => {
        const fieldId = `fabitem_color_pantoncode-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.fabitem_color_pantoncode || ""} 
          onChange={(e) => handleFilterChange("fabitem_color_pantoncode", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
   
    {
      title: "GMT Size",
      field: "gmtsize",
         cellStyle: {
       textAlign: "center",
      },
      width: 100,
 
      filterComponent: () => {
        const fieldId = `gmtsize-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.gmtsize || ""} 
          onChange={(e) => handleFilterChange("gmtsize", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "Item Size",
      field: "itemsizewithunit",
         cellStyle: {
       textAlign: "center",
      },
      width: 100,
      filterComponent: () => {
        const fieldId = `itemsizewithunit-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemsizewithunit || ""} 
          onChange={(e) => handleFilterChange("itemsizewithunit", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "Uom",
      field: "uom",
      filtering: false,
      width: 100,
         cellStyle: {
       textAlign: "center",
      },
    },
    {
      title: "Consumption",
      field: "consumption",
      filtering: false,
      width: 100,
         cellStyle: {
       textAlign: "center",
      },
    }, 
    {
      title: "Wastage %",
      field: "wastagepercentage",
      filtering: false,
      width: 100,
         cellStyle: {
       textAlign: "center",
      },
    }, 

    {
      title: "Quantity",
      field: "totalqty",
      filtering: false,
      width: 100,
         cellStyle: {
       textAlign: "center",
      },
    },  

    {
      title: "Required Qty",
      field: "reqqty",
      width: 100,
      filtering: false,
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
        filtering: false,
      width: 100,
 
    },
    {
      title: "Bulk Stock",
      field: "bulkstock",
        filtering: false,
      width: 100,
 
    },
     {
      title: "Transfer Qty",
      field: "issue",
      width: 100,
      filtering: false,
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
      title: "Other Buyer Item",
      field: "otherbuyeritem",
      width: 150,
      filtering: false,
    },

    {
      title: "Check Marking Info.",
      field: "checkmarkinginfo",
      filtering: false,
      width: 150,
         cellStyle: {
       textAlign: "center",
      },
    },  
    {
      title: "Source Of Material",
      field: "sourceofmaterial",
      filtering: false,
      width: 150,
         cellStyle: {
       textAlign: "center",
      },
    }, 
    {
      title: "AWB No.",
      field: "awbno",
      filtering: false,
      width: 100,
         cellStyle: {
       textAlign: "center",
      },
    },  
    {
      title: "Store Concern Person",
      field: "storeperson",
      filtering: false,
      width: 150,
         cellStyle: {
       textAlign: "center",
      },
    },  

   
   
    // {
    //   title: "Status",
    //   field: "factorymaterialid",
    //   width: 100,
    //   filtering: false,
    //   render: (row) => (
    //     <div
    //       style={{
    //          backgroundColor: row.factrequirementdetailsid =='0'?'':'Red',
    //         color: "white",
    //         padding: "3px",
    //         borderRadius: "5px",
    //       }}
    //     >
    //       {row.factrequirementdetailsid =='0'?'':'Transfer From Bulk'}
    //     </div>
    //   ),
     
    // },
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

      <h2 style={{fontWeight:"bold"}}>{element.itemgroup}</h2>
      <div>
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable

              icons={tableIcons}
              // columns={Columns}
              // data={fabricData.filter((c) => c.itemname == element.itemname)}
          columns={getColumns(element.itemgroupid)}
          data={filteredData.filter((c) => c.itemgroup == element.itemgroup)}
              style={{
              whiteSpace: "pre",
              overflowY: "auto",
              overflowX: "auto",
              textOverflow: "ellipsis",
            }}
            localization={{
              toolbar: {
                exportCSVName: "Export Excel",
                exportPDFName: "Export PDF",
              },
            }}
            options={{
                selection: true,
                paging: false,
                toolbar: false,
                search: false,
                filtering: true,
                tableLayout: "fixed",
              headerStyle: {
                padding:"0px",
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                color: "#fff",
                height: 15,

                fontSize: "15px",
                textAlign: "center",
              },
              cellStyle: {
                padding:"0px",
                position: "sticky",
                color: "#000000",
                height: 10,
                textAlign: "center",
                fontWeight: "boalder",
                
              },

              rowStyle: {
                height: 10,
                padding: 2,
              },
              filterCellStyle: {
                position: "sticky",
                top: 15,
                background: "#f5f5f5",
                zIndex: 999,
              },
              width: "600px",
              maxBodyHeight: "300px",
              overflowY: "inherit",
              overflowX: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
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
                    showSelectAllCheckbox: false,
                      selectionProps: rowData => ({
      checked: rowData.tableData?.checked || false,
    }),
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
                //  onRowClick={handleRowClick}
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
              onClick={(e) => {
                setOthersBuyerModal(false);
                setItemNameOption([]);
                setSelectedItemName({ label: "", value: 0 })
                setItemDescriptionOption([])
                setSelectedItemDescription({ label: "", value: 0 })}}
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
