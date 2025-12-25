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

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function MaterialTransferEdit() {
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
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });
  const [selectedR3Code, setSelectedR3Code] = useState({
    label: "",
    value: 0,
  });

  // const [requisitionData, setRequisitionData] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });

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
    loadItemSize();
  }, []);


  const loadItemSize = () => {
    return instance.post(`Grn/get_item_Size`).then((res) => {
      var result = res.data.res;

      result.unshift({ value: 0, label: "--Size--" });

      setItemSizeList(result);
    });
  };

  const postSaveFn = () => {
debugger
    var data = [];
var notToSave = 0 
    if(fabricData.length > 0 ){
      fabricData.forEach((element)=>{
          if(element.transferqty > 0 || element.id >0 ){
            data.push(element);
          }
         
      })
    }

   
     if (data.length > 0)  {
      var masterData = {};
      masterData.id = data[0].samplegrnmasterid;
      masterData.buyerid = data[0].buyerid;
      masterData.brandid = data[0].brandid;
      masterData.yearid = data[0].yearid;
      masterData.seasonid = data[0].seasonid;
      masterData.styleid = data[0].styleid;
      masterData.r3code = data[0].r3code;
      masterData.colorid = data[0].colorid;
      masterData.invoiceno = 'Transfered_Stock';
      masterData.consignmentno = 'TS';
      masterData.supplierid = 0;
      masterData.detailsData = data;
 

      const master = { ...masterData, ...globalValue };

   
      instance
        .post("MaterialsReceive/Bulk_To_Sample_Transfer", JSON.stringify(master))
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
      .post(`MaterialsReceive/get_merchant_materialdata_to_transfer_by_id/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res); 
        if(result){

          var detailsData = result;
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
          setFabricData(result);


        }else{
          toast.error("No Data Found")
        }
        
      });
  };

  // ********************Accessorise
  var Columns = [
    
    {
      title: "Buyer",
       width: "150px",
      centre: true,
      field: "fromBuyer",
    },
  
    {
      title: "Season",
      field: "fromSeason",
       width: "120px",
    },
  
    {
      title: "Style",
      field: "fromStyle",
      width: 150,
    },
   
    {
      title: "Item Color",
      field: "fromItemcolor",
      width: 150,
    },
    
    {
      title: "Item",
      field: "fromItem",
      width: 150,
    },
   
    {
      title: "Item Code",
      field: "fromPdm",
      width: 150,
    },
    {
      title: "Fabric Model",
      field: "fromFabricModel",
      width: 150,
    },
    {
      title: "Item Size",
      field: "itemsize",
      width: 150,
    },
    {
      title: "To Buyer",
       width: "150px",
      centre: true,
      field: "toBuyer",
    },
	  {
      title: "To Season",
      field: "toSeason",
       width: "120px",
    },
	 {
      title: "To Style",
      field: "toStyle",
      width: 150,
    },
	// {
  //     title: "To Item Color",
  //     field: "toItemcolor",
  //     width: 150,
  //   },
	//  {
  //     title: "To Item",
  //     field: "toItem",
  //     width: 150,
  //   },
	// {
  //     title: "To Item Code",
  //     field: "toPdm",
  //     width: 150,
  //   },
	//  {
  //     title: "To Fabric Model",
  //     field: "toFabricModel",
  //     width: 150,
  //   },
	// {
  //     title: "To Item Size",
  //     field: "toitemsize",
  //     width: 150,
  //   },
    {
      title: "Available",
      field: "available",
      width: 100,
    },
    {
      title: "Requested Qty",
      field: "requiredqty",
      width: 100,
    },
    {
      title: "Transfer Qty",
      field: "transferqty",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.transferqty}
  
            onChange={(e) => {
       
                    props.transferqty = e.target.value;
                  setFabricData((fabricData) => [...fabricData]);
                }}
           
          />
        );
      },
    },
    {
      title: "Transfer Roll",
      field: "transferroll",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.transferroll}
  
            onChange={(e) => {
       
                    props.transferroll = e.target.value;
                  setFabricData((fabricData) => [...fabricData]);
                }}
           
          />
        );
      },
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
                     value={fabricData.length>0? fabricData[0].toBuyer:''}
                     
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
                     value={fabricData.length>0? fabricData[0].toSeason:''}
                     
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
                     value={fabricData.length>0?fabricData[0].toStyle:''}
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
                    value={fabricData.length>0?fabricData[0].requisitionno:''}
                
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
                    value={fabricData.length>0?fabricData[0].r3code:''}
                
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
                    value={fabricData.length>0?fabricData[0].toColor:''}
                
                    ref={register}
                    
                  />
                 
                </div>
              </div>
            </div>
            <div className="form-group col-md-6">
                <div className="pull-left">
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
                selection: false,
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
                  fontSize: "13px",
                  textAlign: "center",
                },
                cellStyle: {
                  position: "sticky",
                  color: "#000000",
                  height: 15,
                  textAlign: "center",
                  // fontWeight: "bold",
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
    </>
  );
}
export default MaterialTransferEdit;
