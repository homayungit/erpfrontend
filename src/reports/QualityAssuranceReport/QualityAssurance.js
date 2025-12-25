import React, { useState, useEffect, useContext,useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
// import {BulkDataToStringFn} from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from 'react-select/animated';
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import LoaderBar from "src/reusable/LoaderBar";
import { white } from "@cimpress/react-components/lib/colors";
import ReportBaseURL from "src/axios/ReportUrl";
// require("./Customstyles.css");


function GrnList() {
    const nodeRef = useRef(null);
    const animatedComponents = makeAnimated();
    const ClearIndicatorStyles = (base, state) => ({
        ...base,
        cursor: "pointer",
        color: state.isFocused ? "blue" : "black",
      });

    const globalValue = useContext(GlobalValue);

    const history = useHistory();
    const backToList = () => {
        history.goBack();
        reset();

    }


    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        borderRadius: "0.25rem",
        color : "black",
      };


const [isdeletePermit,setIsdeletePermit] =useState(null);
const [buyerOption, setBuyerOption] = useState();
const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
const [reqNoOption, setReqNoOption] = useState();
const [selectedReqNo, setSelectedReqNo] = useState({ label: "", value: 0 });
const [invoiceNoOption, setInvoiceNoOption] = useState();
const [selectedInvoiceNo, setSelectedInvoiceNo] = useState({ label: "", value: 0 });
const [itemNoOption, setItemNoOption] = useState();
const [selectedItemNo, setSelectedItemNo] = useState({ label: "", value: 0 });
const [itemCodeOption, setItemCodeOption] = useState();
const [selectedItemCode, setSelectedItemCode] = useState({ label: "", value: 0 });
const [lotNoOption, setLotNoOption] = useState();
const [selectedLotNo, setSelectedLotNo] = useState({ label: "", value: 0 });

const [styleOption, setStyleOption] = useState();
const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
const [isShow, setTIsShow] = useState(true);
const [pdmItemCode, setPdmItemCode] = useState([]);
const [selectedPdmItemCode, setSelectedPmItemCode] = useState({ label: "", value: 0 });
const [itemName, setItemName] = useState([]);
const [selectedItemName, setSelectedItemName] = useState({ label: "", value: 0 });

const [machine, setMachine] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState({
    label: "",
    value: "",
  });



const [data, setData] = useState([]);

const loadBuyerOptions = () => {
   instance.post("Common/GetDropDownBuyer").then((res) => setBuyerOption(res.data.res));
};

const loadReqOptions = () => {
    var val = 0
    instance.post(`Grn/req_no/${encodeURIComponent(val)}`)
    .then((res) => setReqNoOption(res.data.res));
 };

const handleChangeReq = (val) => {
    setSelectedInvoiceNo({label:"", value:0})
    setInvoiceNoOption([]);
    setSelectedItemNo({label:"", value:0});
    setItemNoOption([]);
    setSelectedItemCode({label:"", value:0});
    setItemCodeOption([]);
    setSelectedLotNo({label:"",value:0});
    setLotNoOption([]);
    setData([]);

    // setStyleOption(null);
    instance.post(`Grn/grn_invoice_no_by_reqno/${
      encodeURIComponent(0)}/${
        encodeURIComponent(val)}`).then((res) => setInvoiceNoOption(res.data.res));
};

const loadInvoice = (val) => {
  

    // setStyleOption(null);
    instance.post(`Grn/invoice_for_inspection/${
      encodeURIComponent('0')}`)
      .then((res) => setInvoiceNoOption(res.data.res));
};

const handleChangeInvoice = (inv, search) => {   
    
     setSelectedStyle({label:"", value:0});
    // setItemNoOption([]);
    // setSelectedItemCode({label:"", value:0});
    // setItemCodeOption([]);
    // setSelectedLotNo({label:"",value:0});
    // setLotNoOption([]);
    // setData([]);

    var season = season;
    instance.post(`Grn/grn_style_by_grn_invoice/${
      encodeURIComponent(inv)}/${
        encodeURIComponent(search)}`)
        .then((res) => setStyleOption(res.data.res));
};




const handleViews = () => {
  debugger;
  if (selectedInvoiceNo.label && selectedItemCode.label) {
   
    // var invoice = selectedInvoiceNo.label ?  selectedInvoiceNo.label : '0';
    // var style = selectedStyle.label ?  selectedStyle.label : '0';
    // var fabricColor = selectedItemCode.label ? selectedItemCode.label : '0';
    // var itemCode = selectedPdmItemCode.label ? selectedPdmItemCode.label : '0';
    // var itemName = selectedItemName.label ? selectedItemName.label : '0';

    var invoice = encodeURIComponent(selectedInvoiceNo.label) ?  encodeURIComponent(selectedInvoiceNo.label) : '0';
    var style = encodeURIComponent(selectedStyle.label) ?  encodeURIComponent(selectedStyle.label) : '0';
    var fabricColor = encodeURIComponent(selectedItemCode.label) ? encodeURIComponent(selectedItemCode.label) : '0';
    var itemCode = encodeURIComponent(selectedPdmItemCode.label) ? encodeURIComponent(selectedPdmItemCode.label) : '0';
    var itemName = encodeURIComponent(selectedItemName.label) ? encodeURIComponent(selectedItemName.label) : '0';
   
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "StoreRoom/InspectionDetails/InspectionDetails.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&invoice=" +
      invoice +
      "&style=" +
      style +
      "&fabricColor=" +
      fabricColor+
      "&itemCode=" +
      itemCode+
      "&itemName=" +
      itemName;

    /*var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';*/
    window.open(src, "_blank");
    window.focus();
  } else {
    debugger;
    toast.error("Please Select All The Required Fields...!!!");
  }
};




const handleChangeItem = (invo, style) => {
    setSelectedItemCode({label:"", value:0});
    setItemCodeOption([]);
    setSelectedLotNo({label:"",value:0});
    setLotNoOption([]);
    setData([]);
    instance.post(`Grn/grn_item_code_by_grn_invoice_itemno/${
      encodeURIComponent(invo)}/${
        encodeURIComponent(style)}/${
          encodeURIComponent(invo)}/${
            encodeURIComponent(invo)}`)
      .then((res) => setItemCodeOption(res.data.res));
};



const handleChangeItemCode = (inv, sty, color) => {
   
    setSelectedLotNo({label:"",value:0});
    setLotNoOption([]);
    setData([]);

    instance.post(`Grn/grn_lotno_by_grn_invoice_itemno_itemcode/${
      encodeURIComponent(inv)}/${
        encodeURIComponent(sty)}/${
          encodeURIComponent(color)}/${
            encodeURIComponent(color)}/${
              encodeURIComponent(inv)}`)
              .then((res) => setLotNoOption(res.data.res));
};


    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
    });
   

    const [page, setPage] = useState(1);
  
    const handleDelete = (row) => {
        var finaldata = {}
        debugger
        var finaldata = {
            id: row.id,
            isCheck: 0,
            ...globalValue
        };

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
                                    .post("RequirementSheet/DeleteRequirementSheet", JSON.stringify(finaldata))
                                    .then((res) => {
                                        if (res) {
                                            toast.success("SuccessFully Deleted")
                                          
                                        }


                                    })
                                    .catch((error) => console.log(error))
                                    .finally()
                                onClose();
                            }}
                        >
                            Yes, Delete it!
                        </button>
                    </div>
                );
            },
        });
    };
   
    useEffect(() => {
        loadInvoice();
        loadReqOptions();
        // loadDataList(0,0,0);
        loadBuyerOptions();
        GetUserDeletepermission();
        loadMachine();
    }, [page]);

    const loadMachine = () => {
        return instance
          .post(`Grn/get_inspection_machine`)
          .then((res) => setMachine(res.data.res));
      };


    const loadRollData = ()=>{
      if( selectedInvoiceNo.label){


        setData([]);        
          instance
          .post(`Grn/roll_details_for_inspection/${
            encodeURIComponent(selectedInvoiceNo.label)}/${
              selectedStyle.label?
              encodeURIComponent(selectedStyle.label):
                encodeURIComponent('0')}/${
                  selectedItemCode.label?
                  encodeURIComponent(selectedItemCode.label):
                    encodeURIComponent('0')}/${
                      selectedLotNo.label?
                      encodeURIComponent(selectedLotNo.label):
                        encodeURIComponent('0')}/${
                          encodeURIComponent('0')}/${
                            encodeURIComponent('0')}`)
            .then((res) => {
              var result = JSON.parse(res.data.res);
              if(result){
                setData(result);
              }else{
                toast.error("No Data Found")
              }
             
              
            });
        }else{
            toast.warning("Please Select all required fields")
        }
        
      }

  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);
  
    var url=(window.location.href).split("#")[1];
    
      var data={
         id: globalValue.userid,
         menujson:url
      }
      await instance
     .post(
       "Common/get_user_delete_permission",
       JSON.stringify(data) 
     )
     .then((res) => {
     if(res.data.res==="false"){
      setIsdeletePermit(false);
     }else{
      setIsdeletePermit(true);
     }
    
     })
     .catch((err) => {
      setIsdeletePermit(null);
      console.log(err)
     });
    
  };

    const handleEdit = (row) => {
        // history.push({
        //   pathname: "/store/inspection/inspection/" + row.id,
        // });

        const win = window.open("/#/store/inspection/inspection/" + row.GrnRollId);
        win.focus();

    };


    const handleChangeColor = (inv, color) => {
      setSelectedLotNo({label:"",value:0});
      setSelectedPmItemCode({  label: "", value:0  });
      setLotNoOption([]);
      setData([]);
    
      instance.post(`Grn/grn_item_code_by_from_RollDetails/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(color)}`).then((res) => setPdmItemCode(res.data.res));
    };


    const loadItem = (inv, color,pdm) => {
      setSelectedLotNo({label:"",value:0});
      setSelectedPmItemCode({  label: "", value:0  });
      setLotNoOption([]);
      setData([]);
    
      instance.post(`Grn/grn_item_name_by_from_RollDetails/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(color)}/${
            encodeURIComponent(pdm)}`).then((res) => setItemName(res.data.res));
    };



    const postAllData = async (masterData) => {
  
        if (selectedInvoiceNo.label) {
        
          

            data.forEach((elem) => {
              debugger
                 if ((elem.actualYds && elem.actualWidth)  || elem.id>0) {
                 
                  instance
                    .post(
                      "Grn/Str_Store_Inspection_Master_Insert",
                      JSON.stringify({
                        id: elem.id,
                        // inspectionedby: selectedUser.value,
                        inspectionedby: 0,
                        grnrollid: elem.GrnRollId,
                        invoice: selectedInvoiceNo.label, 
                        style: elem.Style_No, 
                        inspectionstatus: "Pass", 
                        actuallength: parseFloat(elem.actualYds?elem.actualYds:0),
                        actualwidth : parseFloat(elem.actualWidth?elem.actualWidth:null), 
                        cuttableWidth : parseFloat(elem.actualWidth?elem.actualWidth:null),  
                        handfeel : elem.handFell?elem.handFell:null,  
                        runningShade : elem.runningShade?elem.runningShade:null,  
                        machineId   : elem.machineId?elem.machineId:0,               
                        active: 1,
                        ssogno: 0,
                        comments:  elem.remarks?elem.remarks:null,                        
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                    )
                    .then((res) => {
                     
                    });

                 }
              });
              toast.success(`Successfully Saved!!!`);
              setTimeout(function() {
                resetForm()
              }, 3000);
             
        } else {
          toast.error(`Please Enter All Required Fields!!!`);
        }
    
      };

   const resetForm = ()=>{
     setSelectedReqNo({label:"", value:0})
     setSelectedInvoiceNo({label:"", value:0})
    //  setInvoiceNoOption([]);
     setSelectedItemNo({label:"", value:0});
     setItemNoOption([]);
     setSelectedItemCode({label:"", value:0});
     setItemCodeOption([]);
     setSelectedLotNo({label:"",value:0});
     setLotNoOption([]);
     setSelectedStyle({label:"",value:0});
     setStyleOption([]);

     setSelectedPmItemCode({label:"",value:0});
     setPdmItemCode([]);

     setSelectedItemName({label:"",value:0});
     setItemName([]);

     setData([]);
  
   }


    // const loadDataList = async (byr,sgn,styl) => {
    //     var data = {
    //         skip: (page - 1) * countPerPage + 1,
    //         take: page * countPerPage,
    //     };
    //     await instance .post("RequirementSheet/Str_RequirementSheet_Grid/?param1=" + byr + "&param2=" + sgn+ "&param3=" + styl + "&param4=" +globalValue.userid, data )
    //         .then((res) => { setData(res.data.res); }) .catch((err) => { setData({}); });
    // };


    const customStyles = {
        title: {
            style: {
                fontSize: "15px",
            },
        },
        rows: {
            style: {
                minHeight: "20px", 
            },
        },
        headCells: {
            style: {
           
                fontSize: "12px",
                fontWeight: "300",
                textTransform: "uppercase",
                backgroundColor: "#3c8dbc",
                color: "#FFF",
              
            },
        },
        cells: {
            style: {
                fontSize: "13px",
       
            },
        },
    };

    
    const countPerPage = 15;
    const Search = (e) => {
        var param = $("#search").val() === undefined ? 0 : $("#search").val();
        e.preventDefault();
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };

     


        instance
            .post("RequirementSheet/Str_RequirementSheet_Grid/?param1=" + param, data)
            .then((res) => {
                setData(res.data.res);
              
            })
            .catch((err) => {
                setData({});
            });
    };

    var columns = [
        // { title: "id", field: "sl"},
      {
  
        title: "SL",
        field: "id",
        // filtering: false,
      
        render: (rowData) =>
          rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      },
      {
        title: "BUYER",
        field: "buyer"
      },
      {
        title: "SEASON",
        field: "season"
      },
      {
        title: "Style",
        field: "Style_No"
      },
      {
        title: "Supplier",
        field: "supplier"
      },
      {
        title: "Ttem",
        field: "item"
      },
      {
        title: "PDM",
        field: "Pdm_ItemCode"
      },
      {
        title: "ROLL COLOR",
        field: "RollColor"
      },
      {
        title: "UOM",
        field: "UOM"
      },
      {
        title: "ROLL NO",
        field: "RollNo"
      },
      {
        title: "LOT NO",
        field: "LotNo"
      },
     
      {
        title: "ROLL (yds)",
        field: "RollQty"
      },
      {
        title: "Actual (yds)",
         field: "actualYds",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="number"
          
              style={inputStyle}
              id="myInput100"
              defaultValue={props.actualYds}
           
               key={props.sl}
               min="0"
          
              onChange={(e) => {
                props.actualYds = e.target.value
                
              }}
            />
          );
        },
  
      },

      {
        title: "ROLL WIDTH",
        field: "RollWidth"
      },
      
      {
        title: "Actual Width",
         field: "actualWidth",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="number"
          
              style={inputStyle}
              id="myInput100"
              defaultValue={props.actualWidth}
           
               key={props.sl}
               min="0"
          
              onChange={(e) => {
                props.actualWidth = e.target.value
                
              }}
            />
          );
        },
  
      },

      {
        title: "Handfeel",
         field: "handFell",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="text"
          
              style={inputStyle}
              id="myInput100"
              defaultValue={props.handFell}
           
               key={props.sl}
              
          
              onChange={(e) => {
                props.handFell = e.target.value
                
              }}
            />
          );
        },
  
      },

      {
        title: "Running Shade",
         field: "runningShade",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="text"
          
              style={inputStyle}
              id="myInput100"
              defaultValue={props.runningShade}
               key={props.sl}
              onChange={(e) => {
                props.runningShade = e.target.value
                
              }}
            />
          );
        },
  
      },
    
      {
        title: "Machine          ",
        width: "250px",
         field: "machine",
        render: (props, olddata) => {
          //debugger
          return (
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
                      backgroundColor: "white",
                      color: "black",
                    }),
                  }}
                //   getOptionLabel={(e) => e.label}
                //   getOptionValue={(e) => e.value}
                  options={machine ? machine : []}
                  onChange={(val) =>
                    onChange(
                      (val.value, val.label),
                      setSelectedMachine({
                        label: val.label,
                        value: val.value,
                      }),
                      (props.machine = val.label, props.machineId = val.value)
                    )
                  }
                  value={{
          
                    label: props.machine,
                    value: props.machineId,
                  }}
                  //isDisabled
                />
              )}
              rules={{ required: "Please Select" }}
            />
          );
        },
      },     
 {
        title: "Remarks",
         field: "remarks",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="text"
          
              style={inputStyle}
              id="myInput100"
              defaultValue={props.remarks}
               key={props.sl}
              onChange={(e) => {
                props.remarks = e.target.value
                
              }}
            />
          );
        },
  
      },

      {
        title: "Action",
          width: "150px",
          grow: 5,
        left: true,
        render: (row) => (
            <ul className="list-inline m-0">
                <li className="list-inline-item">
                    <button disabled = {row.id==0?true:false} className="btn-md rounded-0" style={{backgroundColor: row.id==0?"#bd3e08":"#321b1b", color:"white"}}
                   onClick={() => handleEdit(row)}    
                           
                      type="button" data-toggle="tooltip" data-placement="top" title="Edit">
                        <i>Defect Entry</i>
                        {/* <i className="fa fa-telegram" aria-hidden="true"></i> */}
                 </button>
                
                </li>
            </ul>
        ),
        grow: 3,
    },

    ]

    // const columns = [
    //     { name: "SL", selector: "id", hide: 2000 },
    //     { name: "BUYER", selector: "buyer", width: "100px", sortable: true, wrap: true, grow: 3 },
    //     { name: "SEASON", selector: "season", width: "100px", sortable: true, wrap: true, grow: 3 },
    //     { name: "Style", selector: "Style_No", width: "100px", sortable: true, wrap: true, grow: 3 },
    //     { name: "ROLL NO", selector: "RollNo", sortable: true, wrap: true, grow: 7 },
    //     { name: "LOT NO", selector: "LotNo", sortable: true, wrap: true, grow: 5 },
    //     { name: "UOM", selector: "UOM", sortable: true, wrap: true, grow: 3 },
    //     { name: "ROLL QTY", selector: "RollQty", sortable: true, wrap: true, grow: 5 },
    //     { name: "ROLL WIDTH", selector: "RollWidth", sortable: true, wrap: true, grow: 5 },
    //     { name: "ROLL COLOR", selector: "RollColor", sortable: true, wrap: true, grow: 5 },
    //     { name: "Roll Shrinkage Warp", selector: "RollShrinkageWarp",  width: "100px", sortable: true,grow: 3  },
    //     { name: "Roll shrinkage Weft", selector: "RollshrinkageWeft", width: "100px", sortable: true, wrap: true, grow: 3 },  
    //     { name: "Supplier", selector: "supplier", width: "100px", sortable: true, wrap: true, grow: 3 },  
    //     { name: "Ttem", selector: "item", width: "100px", sortable: true, wrap: true, grow: 3 }, 
      
    //     {
    //         name: "Action",
    //           width: "150px",
    //           grow: 5,
    //         left: true,
    //         selector: (row) => (
    //             <ul className="list-inline m-0">
    //                 <li className="list-inline-item">
    //                     <button className="btn btn-success btn-md rounded-0"
    //                    onClick={() => handleEdit(row)}    
                         
    //                       type="button" data-toggle="tooltip" data-placement="top" title="Edit">
                            
    //                         <i>Add</i>
    //                  </button>
                    
    //                 </li>
    //             </ul>
    //         ),
    //         grow: 3,
    //     },
    // ];

    // const AddNew = () => {
    //   history.push("/store/requirement-sheet/requirement-sheet-create");
    // }

    return (
        <>
            <div>
                {/* <div className="col-md-2">
                    <button id="btnAddNew" className="btn btn-primary" type="button" onClick={AddNew}>
                        <i className="fa fa-plus-circle"></i>   Add New
                    </button>
                </div> */}
                <ToastLoad />
                <div className="card">
                  <div>
                    <div
                      className="card-body" style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }} >
                      <div className="form-row pt-2">                               
                        
                        <div className="form-group col-md-3">
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-4  control-label required">
                                        Invoice:
                                    </label>
                                    <div className="col-md-8">
                                        <Controller 
                                            control={control}
                                            name="seasonid"
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={invoiceNoOption}
                                                        onChange={(e) =>  {
                                                                    setSelectedInvoiceNo({ label: e.label,  value: e.value });
                                                                    handleChangeInvoice(e.label,'0');
                                                                    handleChangeItem(e.label,'0')
                                                                    handleChangeItemCode(e.label, '0', '0');
                                                                    // loadDataList(selectedBuyer.value,e.value,0);
                                                                }}
                                                        value={{ value: selectedInvoiceNo.value, label: selectedInvoiceNo.label }}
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
                                    <label className="col-md-4  control-label">
                                        Style :
                                    </label>
                                    <div className="col-md-8">
                                        <Controller 
                                            control={control}
                                            name="seasonid"
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={styleOption}
                                                        onChange={(e) =>  {
                                                                    handleChangeItem(selectedInvoiceNo.label, e.value);
                                                                    setSelectedStyle({ label: e.label,  value: e.value });
                                                                    handleChangeItemCode(selectedInvoiceNo.label, e.label, '0');
                                                                    
                                                                }}
                                                        value={{ value: selectedStyle.value, label: selectedStyle.label }}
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
                                    <label className="control-label required">Fabric Color:</label>
                                </div>
                                <div className="col-md-8">
                                    <Controller 
                                        render={()=> (
                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemCodeOption}
                                                    onChange={(e) => {
                                                                 handleChangeItemCode(selectedInvoiceNo.label, e.label,'0');
                                                                 handleChangeColor(selectedInvoiceNo.label, e.label);
                                                                 loadItem(selectedInvoiceNo.label, e.label,'0');
                                                                setSelectedItemCode({  label: e.label, value: e.value  });
                                                                // loadDataList(e.value,0,0);
                                                            }}
                                                    value={{ value: selectedItemCode.value, label: selectedItemCode.label}}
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

                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Item Code:</label>
                                </div>
                                <div className="col-md-8">
                                    <Controller 
                                        render={()=> (
                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={pdmItemCode}
                                                    onChange={(e) => {
                                                                 handleChangeItemCode(selectedInvoiceNo.label,selectedItemCode.label,e.label);
                                                                 loadItem(selectedInvoiceNo.label, selectedItemCode.label,e.label);
                                                                 setSelectedPmItemCode({  label: e.label, value: e.value  });
                                                                // loadDataList(e.value,0,0);
                                                            }}
                                                    value={{ value: selectedPdmItemCode.value, label: selectedPdmItemCode.label}}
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

                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Item Name:</label>
                                </div>
                                <div className="col-md-8">
                                    <Controller 
                                        render={()=> (
                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemName}
                                                    onChange={(e) => {
                                                                 handleChangeItemCode(selectedInvoiceNo.label,selectedItemCode.label,e.label);
                                                                 setSelectedItemName({  label: e.label, value: e.value  });
                                                                // loadDataList(e.value,0,0);
                                                            }}
                                                    value={{ value: selectedItemName.value, label: selectedItemName.label}}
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


                        {/* <div className="form-group col-md-3">
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-4  control-label">
                                        Lot No:
                                    </label>
                                    <div className="col-md-8">
                                        <Controller 
                                            control={control}
                                            name="seasonid"
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={lotNoOption}
                                                        onChange={(e) =>  {
                                                                    setSelectedLotNo({ label: e.label,  value: e.value });
                                                                    // handleChangeSeason(e.value);
                                                                    // loadDataList(selectedBuyer.value,e.value,0);
                                                                }}
                                                        value={{ value: selectedLotNo.value, label: selectedLotNo.label }}
                                                    />
                                                )}
                                            ref={register}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div> */}

                        <div className="form-group col-md-3">
                        <div className="pull-left" style={{ marginRight: "1.5em" }}>
           
           <button className="btn btn-primary"
             onClick={handleViews}
            >
              <i className="fa fa-search fa-sm"></i> Find
           </button>
           <button
             type="button"
             className="btn btn-danger"
             onClick={resetForm}
             data-toggle="tooltip"
             data-placement="Back"
             title="Close"
           >
              <i className="fa fa-repeat"> </i> Reset
           </button>
         </div>
                        </div>


                      </div>   

                       {/* <div className="form-row pt-2">                            
                        
                       
                        <div className="form-group col-md-12">
                        <div className="pull-right" style={{ marginRight: "1.5em" }}>
           
           <button className="btn btn-primary"
             onClick={loadRollData}
            >
              <i className="fa fa-search fa-sm"></i> Find
           </button>
           <button
             type="button"
             className="btn btn-danger"
             onClick={resetForm}
             data-toggle="tooltip"
             data-placement="Back"
             title="Close"
           >
              <i className="fa fa-repeat"> </i> Reset
           </button>
         </div>
                        </div>


                      </div>        */}
                    </div>
                  </div>
                </div>
{/* 
                <div className="tab-content">
                    <div className="tab-pane fade show active" id="home" style={{ marginTop: "25px" }}>
                        <h2 className="mt-2 mb-2">Roll List</h2>
                        <Grid container spacing={1}>
                            <Grid item xs={12}>
                                <DataTable
                                    title="Process Bulletin List"
                                    columns={columns}
                                    data={data}
                                    highlightOnHover
                                    pagination
                                    paginationServer
                                    paginationTotalRows={data.totalCount}
                                    paginationPerPage={countPerPage}                                 
                                    paginationComponentOptions={{
                                        noRowsPerPage: true,
                                    }}
                                    onChangePage={(page) => setPage(page)}
                                    customStyles={customStyles}
                                    noHeader={true}
                                />
                                <br />
                            </Grid>
                        </Grid>
                    </div>
                </div> */}
            </div>

            {data.length > 0?(
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                // onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  toolbar: true,
                  search: true,
                  paging: false,
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "580px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
          <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  onClick={(e) => {
                    // setIsSubmitDisabled(true);
                     postAllData();
                  }}
                //   disabled={isSubmitDisabled}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  Submit
                </button>
                {/* <button className="btn btn-danger" onClick={resetForm}>
                  <i className="fa fa-repeat "> </i> Reset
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
                </button> */}
              </div>
            </div>
          </div>
        </div>
      ): (
   isShow==false?(
    <LoaderBar />
  ):null
 
)}

        </>
    )

}
export default GrnList;