import React, { useState, useEffect, useContext,useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {BulkDataToStringFn} from "src/CommonFunction";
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
// require("./Customstyles.css");
require("./styles.css");

function GsmAndShrinkageList() {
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
        height: "33px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        borderRadius: "0.25rem",
        color : "black",
      };


const [isdeletePermit,setIsdeletePermit] =useState(null);
const [buyerOption, setBuyerOption] = useState();
const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
const [seasonOption, setSeasonOption] = useState([]);
const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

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

  const [streamOption, setStreamOption] = useState([{ label: "Select One", value: 0 },{ label: "Wash", value: 1 },{ label: "Stream", value: 2 }]);
  const [selectedStream, setSelecteStream] = useState({
    label: "",
    value: "",
  });


  const [methodOption, setMethodOption] = useState([{ label: "Select Method", value: 0 },{ label: "AATCC-135", value: 1 },{ label: "ISO 6330-3759-5077", value: 2 },{ label: "Production Garments Wash Recipe", value: 3 },{ label: "In House Lab Wash", value: 4 },{ label: "ISO 3759-5077", value: 2 },{ label: "No Method", value: 5 }]);
  const [selectedMethod, setSelectedMethod] = useState({
    label: "",
    value: "",
  });

    const [gmsType, setGsmType] = useState([{ label: "As Received", value: 1 },{ label: "After Wash", value: 2 },{ label: "After Steam", value: 3 }]);
  const [selectedGsmType, setSelectedGsmType] = useState({
    label: "",
    value: "",
  });

     const [gmsTestResult, setGsmTestResult] = useState([{ label: "Pass", value: 1 },{ label: "Fail", value: 2 },{ label: "See Remarks", value: 2 }]);
  const [selectedGsmTestResult, setSelectedGsmTestResult] = useState({
    label: "",
    value: "",
  });

const [gsmRequirement, setGsmRequirement] = useState('');
const [patternRequirement, setPatternRequirement] = useState(0);
const [gsmRemarks, setGsmRemarks] = useState(''); 
const [shrinkageRemarks, setShrinkageRemarks] = useState('');
  
  
  const [lengthBeforeOption, setLengthBeforeOption] = useState([{ label: "Select One", value: 0 },{ label: "25", value: 1 },{ label: "35", value: 2 },{ label: "50", value: 3 },{ label: "49.8", value: 4 },{ label: "49.9", value: 5 },{ label: "50.1", value: 6 },{ label: "50.2", value: 7 }]);
  const [selectedLengthBefore, setSelecteLengthBefore] = useState({
    label: "",
    value: "",
  });

  const [widthBeforeOption, setWidthBeforeOption] = useState([{ label: "Select One", value: 0 },{ label: "25", value: 1 },{ label: "35", value: 2 },{ label: "50", value: 3 },{ label: "49.8", value: 4 },{ label: "49.9", value: 5 },{ label: "50.1", value: 6 },{ label: "50.2", value: 7 }]);
  const [selectedWidthBefore, setSelecteWidthBefore] = useState({
    label: "",
    value: "",
  });



  const [disableBtn, setDisableBtn] = useState(false);


const [data, setData] = useState([]);

const loadBuyerOptions = () => {
   instance.post("Common/GetDropDownBuyer").then((res) => setBuyerOption(res.data.res));
};

const loadReqOptions = () => {
    var val = 0
    instance.post(`Grn/req_no/${encodeURIComponent(val)}`)
    .then((res) => setReqNoOption(res.data.res));
 };



// const loadInvoice = (val) => {
  
//     instance.post(`Grn/invoice_for_inspection/${'0'}`).then((res) => setInvoiceNoOption(res.data.res));
// };



const handleChangeInvoice = (inv, search) => {   
    
     setSelectedStyle({label:"", value:0});


    var season = season;
    instance.post(`Grn/grn_style_by_grn_invoice/${
      encodeURIComponent(inv)}/${
        encodeURIComponent(search)}`)
        .then((res) => setStyleOption(res.data.res));
};





const impactsharecsv = () => {
 
  data.forEach((element) => {
    element.beforeLength =  selectedLengthBefore.label == '' ? element.beforeLength : selectedLengthBefore.label;
    // element.shadeId =  selectedShade.value == '' ? element.shadeId : selectedShade.value;
    element.beforeWidth = selectedWidthBefore.label == '' ? element.beforeWidth : selectedWidthBefore.label;   
    // element.csvid = selectedCSV.value == '' ? element.csvid : selectedCSV.value;   
  });

  setData((prevMovies) => [...data]);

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


const handleChangeItemCode = (inv, color,itemcode) => {
   
  setSelectedLotNo({label:"",value:0});
  setSelectedPmItemCode({  label: "", value:0  });
  setLotNoOption([]);
  setData([]);

  instance.post(`Grn/grn_lotno_by_grn_invoice_itemno_itemcode/${
    encodeURIComponent(inv)}/${
      encodeURIComponent(color)}/${
        encodeURIComponent(itemcode)}/${
          encodeURIComponent("0")}/${
            encodeURIComponent("0")}`).then((res) => setLotNoOption(res.data.res));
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
        // loadInvoice();
        loadReqOptions();
        // loadDataList(0,0,0);
        loadBuyerOptions();
        GetUserDeletepermission();
        loadMachine();
    }, [page]);

    
  const loadGRNInvoiceOptions = (inv, BuyerId, season) => {
    setInvoiceNoOption([]);

    inv === undefined ? (inv = "undefined") : (inv = inv);
    debugger;
    return instance
      .post(`Grn/get_roll_invoice_by_buyer_season/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(BuyerId)}/${
            encodeURIComponent(season)}`)
      .then((res) => setInvoiceNoOption(res.data.res));
  };


    const handleChangeBuyer = (value) => {
      setSelectedSeason({ label: "", value: 0 });
  
      var buyer = value;
      instance
        .post(`Common/buyerwiseseason/${
          encodeURIComponent(buyer)}`)
        .then((res) => setSeasonOption(res.data.res));
  
      setData([]);
    };

    const loadMachine = () => {
        return instance
          .post(`Grn/get_inspection_machine`)
          .then((res) => setMachine(res.data.res));
      };


    const loadRollData = ()=>{
      var buyerid = selectedBuyer.value;
      var seasonid = selectedSeason.value;

      if( selectedInvoiceNo.label && selectedItemCode.value && buyerid && seasonid){
        setTIsShow(false);

        setData([]);        
          instance
          .post(`Grn/roll_details_for_gsm_Buyer/${
            encodeURIComponent(selectedInvoiceNo.label)}/${
              selectedStyle.label?
              encodeURIComponent(selectedStyle.label):
                encodeURIComponent('0')}/${
                  encodeURIComponent(selectedItemCode.label)}/${
                    selectedPdmItemCode.label?
                    encodeURIComponent(selectedPdmItemCode.label):
                      encodeURIComponent('0')}/${selectedItemName.label?
                        encodeURIComponent(selectedItemName.label):
                          encodeURIComponent('0')}/${
                            encodeURIComponent('0')}/${
                              encodeURIComponent(buyerid)}/${
                                encodeURIComponent(seasonid)}`)
            .then((res) => {
              var result = JSON.parse(res.data.res);
              setTIsShow(true);
              if(result){
                setData(result);
                setSelecteStream({
                  label: result[0].streamType,
                  value: result[0].id,
                });

                setSelectedMethod({
                  label: result[0].method,
                  value: result[0].id,
                });
                setSelectedGsmType({
                  label: result[0].gsmtype,
                  value: result[0].id,
                });
                 setSelectedGsmTestResult({
                  label: result[0].waitTestResult,
                  value: result[0].id,
                });
                setGsmRequirement(result[0].gsmrequirement);
                setGsmRemarks(result[0].gsmremark);
                setShrinkageRemarks(result[0].shrinkageremark);
                setPatternRequirement(result[0].patternValue);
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


  const loadItem = (inv, color,pdm) => {
    setSelectedLotNo({label:"",value:0});
    setSelectedPmItemCode({  label: "", value:0  });
    setLotNoOption([]);
    setData([]);
  
    instance.post(`Grn/grn_item_name_by_from_RollDetails/${
      encodeURIComponent(inv)}/${
        encodeURIComponent(color)}/${
          encodeURIComponent(pdm)}`)
          .then((res) => setItemName(res.data.res));
  };


    const handleEdit = (row) => {
        // history.push({
        //   pathname: "/store/inspection/inspection/" + row.id,
        // });

        const win = window.open("/#/store/inspection/inspection/" + row.GrnRollId);
        win.focus();

    };


    const postAllData = async (masterData) => {
  
        if (selectedInvoiceNo.label) {
        
          var fdata = {
            buyerid : selectedBuyer.value,
            seasonid : selectedSeason.value,
            streamType:selectedStream.label,
            method:    selectedMethod.label, 
            gsmtype:    selectedGsmType.label ||'',    
            gsmrequirement:    parseInt(gsmRequirement || 0),     
            shrinkageremarks:    shrinkageRemarks ||'',   
            gsmremarks:    gsmRemarks ||'',   
            waitTestResult:   selectedGsmTestResult.label || null,   
            patternValue:   patternRequirement || 0,
            detailData : data,
            ...globalValue,
          };


            // data.forEach((elem) => {
              debugger
                //  if ((elem.actualYds && elem.actualWidth)  || elem.id>0) {
                 
                  instance
                    .post(
                      "Grn/Str_Store_Inspection_Master_Update",
                      JSON.stringify(fdata)
                    )
                    .then((res) => {
                     
                    });

                //  }
              // });
              toast.success(`Successfully Saved!!!`);
              setTimeout(function() {
                setDisableBtn(false);
                loadRollData();
                setTIsShow(true);
                // resetForm()
              }, 1000);
             
        } else {
          toast.error(`Please Enter All Required Fields!!!`);
        }
    
      };

   const resetForm = ()=>{
    setTIsShow(true);
    setDisableBtn(false);
    setSelecteWidthBefore({label:"", value:0});
    setSelecteLengthBefore({label:"", value:0});
    setSelecteStream({label:"", value:0});
    setSelectedMethod({label:"", value:0});
     setSelectedReqNo({label:"", value:0});
     setSelectedInvoiceNo({label:"", value:0});
    //  setInvoiceNoOption([]);
     setSelectedItemNo({label:"", value:0});
     setItemNoOption([]);
     setSelectedItemCode({label:"", value:0});
     setItemCodeOption([]);
     setSelectedLotNo({label:"",value:0});
     setLotNoOption([]);
     setSelectedStyle({label:"",value:0});
     setStyleOption([]);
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
         filtering: false,
      
        render: (rowData) =>
          rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      },
      {
        title: "BUYER",
        field: "buyer",
        filtering: false,
      },
      // {
      //   title: "SEASON",
      //   field: "season"
      // },
      {
        title: "Style",
        field: "Style_No"
      },
      // {
      //   title: "Supplier",
      //   field: "supplier"
      // },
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
      // {
      //   title: "UOM",
      //   field: "UOM"
      // },
      {
        title: "ROLL NO",
        field: "RollNo"
      },
      {
        title: "LOT NO",
        field: "LotNo"
      },
     
      {
        title: "Actual (yds)",
        field: "actualYds"
      },
    

      {
        title: "Actual Width",
        field: "actualWidth",
        filtering: false,
      },
      
     
      {
        title: "GSM",
         field: "gsm",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="number"
          
              style={inputStyle}
              id="myInput100"
              defaultValue={props.gsm}
           
               key={props.sl}
               min="0"
          
              onChange={(e) => {
                props.gsm = e.target.value
                
              }}
            />
          );
        },
  
      },


      {
        title: `Length Before ${selectedStream.label} -cm`,
         field: "beforeLength",
         filtering: false,
        render: (props, olddata) => {
          return (
           
          <input
          type="number"
          style={inputStyle}
       
          id="myInput100"
          value={props.beforeLength}      
           key={props.sl}
           min="0"
      
          onChange={(e) => {
            props.beforeLength = e.target.value
            setData((data)=>[...data])
          }}
        />


          );
        },
  
      },

      {
        title: `Length After ${selectedStream.label} Shrinkage - %`,
         field: "afterLength",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="number"
              
              style={{...inputStyle, backgroundColor: "rgb(231 200 92 / 24%)"}}
              id="myInput100"
              defaultValue={props.afterLength}
           
               key={props.sl}
               min="0"
          
              onChange={(e) => {
                props.afterLength = e.target.value||null
               
              }}
            />
          );
        },
  
      },
{
        title: `Width After ${selectedStream.label}  Shrinkage - %`,
         field: "afterWidth",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="number"
          
            style={{...inputStyle, backgroundColor: "rgb(231 200 92 / 24%)"}}
              id="myInput100"
              defaultValue={props.afterWidth}
           
               key={props.sl}
               min="0"
          
              onChange={(e) => {
                props.afterWidth = e.target.value||null
                
              }}
            />
          );
        },
  
      },
        {
        title: "Leg Pannel Warp Shrinkage %",
         field: "topsidelengthshrinkage",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="number"
          
              style={{...inputStyle, backgroundColor: "rgb(51 151 187 / 24%)"}}
              id="myInput100"
              defaultValue={props.topsidelengthshrinkage}
           
               key={props.sl}
               min="0"
          
              onChange={(e) => {
                props.topsidelengthshrinkage = e.target.value||null
               
              }}
            />
          );
        },
  
      },

  {
        title: "Leg Pannel Weft Shrinkage %",
         field: "topsidewidthshrinkage",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="number"
          
              style={{...inputStyle, backgroundColor: "rgb(51 151 187 / 24%)"}}
              id="myInput100"
              defaultValue={props.topsidewidthshrinkage}
           
               key={props.sl}
               min="0"
          
              onChange={(e) => {
                props.topsidewidthshrinkage = e.target.value||null
               
              }}
            />
          );
        },
  
      },

      {
        title: `Width Before ${selectedStream.label} -cm`,
         field: "beforeWidth",
         filtering: false,
        render: (props, olddata) => {
          return (
          

          <input
          type="number"
      
          style={inputStyle}
          id="myInput100"
          value={props.beforeWidth}
       
           key={props.sl}
           min="0"
      
          onChange={(e) => {
            props.beforeWidth = e.target.value||null
            setData((data)=>[...data])
            
          }}
        />

          );
        },
  
      },

      

     

      {
        title: "Distortion",
         field: "pattern",
         filtering: false,
        render: (props, olddata) => {
          return (
            <input
              type="text"
          
              style={inputStyle}
              id="myInput100"
              defaultValue={props.pattern}
               key={props.sl}
              onChange={(e) => {
                props.pattern = e.target.value
                
              }}
            />
          );
        },
  
      },

      {
        title: "Machine",
         field: "machine",
         filtering: false,
      },
      {
      title: "Shade",
      field: "shade",
      filtering: false,
      },
      {
        title: "CSV",
        field: "csv",
        filtering: false,
        },
      


    ]


    return (
        <>
            <div>
               
                <ToastLoad />
                <div className="card">
                  <div>
                    <div
                      className="card-body" style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }} >
                      <div className="form-row pt-2">     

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
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              setData([]);
                              handleChangeBuyer(e.value);
                              setSelectedInvoiceNo({ label: "", value: "" });
                              //  loadGRNInvoiceOptions("0", e.value, "0");
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                             
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                            // isDisabled={data.length>0 && true}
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
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">Season:</label>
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
                              options={seasonOption}
                              onChange={(e) => {
                                setData([])
                                // loadOrderType(selectedBuyer.value, e.value)
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadGRNInvoiceOptions(
                                  "0",
                                  selectedBuyer.value,
                                  e.value
                                );
                                setSelectedInvoiceNo({
                                  label: "",
                                  value: 0,
                                });
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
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
                        Invoice:
                      </label>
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
                            options={invoiceNoOption ? invoiceNoOption : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadGRNInvoiceOptions(
                                  val,
                                  selectedBuyer.value,
                                  selectedSeason.value
                                );
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.label, val.value),
                                handleChangeInvoice(val.label, "0"),
                                handleChangeItem(val.label, "0"),
                                handleChangeItemCode(val.label, "0", "0"),
                                // refreshVreviousData(),
                                setSelectedInvoiceNo({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setData([])
                              )
                            }
                            value={{
                              label: selectedInvoiceNo.label,
                              value: selectedInvoiceNo.value,
                            }}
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
                                                                    // loadDataList(selectedBuyer.value,selectedSeason.value,e.value);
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
                                                                setSelectedItemCode({  label: e.label, value: e.value  });
                                                                loadItem(selectedInvoiceNo.label, e.label,'0');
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
                                                                //  handleChangeItemCode(selectedInvoiceNo.label,selectedItemCode.label,e.label);
                                                                 setSelectedItemName({  label: e.label, value: e.value  });
                                                               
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

                        <div className="form-group col-md-3">
                        <div className="pull-left" style={{ marginRight: "1.5em" }}>
           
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
                      </div>   
                    </div>
                  </div>
                </div>

            </div>


           {data.length > 0 && (
        <div
          className="card-body"
          style={{ backgroundColor: "#ecd9c6", paddingBottom: "5px" }}
        >
          <div className="form-row" style={{ paddingTop: "8px" }}>
           
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Before Length:</label>
                  <div className="col-lg-8">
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
              
                  options={lengthBeforeOption ? lengthBeforeOption : []}
                  onChange={(val) =>
                    onChange(
                      (val.value, val.label),
                      setSelecteLengthBefore({
                        label: val.label,
                        value: val.value,
                      }),
                     
                    )
                  }
                  value={{
          
                    label: selectedLengthBefore.label,
                    value: selectedLengthBefore.value,
                  }}
                
                />
              )}
              rules={{ required: "Please Select" }}
            />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Before Width::</label>
                  <div className="col-lg-8">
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
                  options={widthBeforeOption ? widthBeforeOption : []}
                  onChange={(val) =>
                    onChange(
                      (val.value, val.label),
                      setSelecteWidthBefore({
                        label: val.label,
                        value: val.value,
                      }),
                     
                    )
                  }
                  value={{
          
                    label: selectedWidthBefore.label,
                    value: selectedWidthBefore.value,
                  }}
                />
              )}
              rules={{ required: "Please Select" }}
            />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3 text-left">
              <div className="col-lg-12">
                <button className="btn btn-primary" 
                 onClick={impactsharecsv}
                >
                  <i className="fa fa-bolt"> </i> Impact
                </button>
              </div>
            </div>

          </div>

        </div>
      )} 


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
                  filtering:true,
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

          <div
          className="card-body"
          style={{ backgroundColor: "rgb(217 217 217)", paddingBottom: "5px" }}
        >
          <div className="form-row" style={{ paddingTop: "8px" }}>
           
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Shrinkage Type:</label>
                  <div className="col-lg-8">
                  {/* <Controller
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
              
                  options={streamOption ? streamOption : []}
                  onChange={(val) =>
                    onChange(
                      (val.value, val.label),
                      setSelecteStream({
                        label: val.label,
                        value: val.value,
                      }),
                     
                    )
                  }
                  value={{
          
                    label: selectedStream.label,
                    value: selectedStream.value,
                  }}
                
                />
              )}
              rules={{ required: "Please Select" }}
            /> */}

            <Controller
  control={control}
  name="styleId"
  render={({ onChange, value }) => (
    <Select
      classNamePrefix="select"
      cacheOptions
      defaultOptions
      isClearable={true}   // ✅ enable clear button
      styles={{
        menu: (provided) => ({
          ...provided,
          zIndex: 9999,
          backgroundColor: "white",
          color: "black",
        }),
      }}
      options={streamOption || []}
      onChange={(val) => {
        if (!val) {
          // user clicked clear (X)
          setSelecteStream({ label: "", value: "" });
          onChange(null);
          return;
        }

        onChange(val.value);
        setSelecteStream({
          label: val.label,
          value: val.value,
        });
      }}
      value={
        selectedStream.value
          ? {
              label: selectedStream.label,
              value: selectedStream.value,
            }
          : null
      }
    />
  )}
  rules={{ required: "Please Select" }}
/>


                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Method:</label>
                  <div className="col-lg-8">
                  {/* <Controller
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
                  options={methodOption ? methodOption : []}
                  onChange={(val) =>
                    onChange(
                      (val.value, val.label),
                      setSelectedMethod({
                        label: val.label,
                        value: val.value,
                      }),
                     
                    )
                  }
                  value={{
          
                    label: selectedMethod.label,
                    value: selectedMethod.value,
                  }}
                />
              )}
              rules={{ required: "Please Select" }}
            /> */}
             <Controller
  control={control}
  name="styleId"
  render={({ onChange, value }) => (
    <Select
      classNamePrefix="select"
      cacheOptions
      defaultOptions
      isClearable={true}   // ✅ enable clear button
      styles={{
        menu: (provided) => ({
          ...provided,
          zIndex: 9999,
          backgroundColor: "white",
          color: "black",
        }),
      }}
      options={methodOption || []}
      onChange={(val) => {
        if (!val) {
          // user clicked clear (X)
          setSelectedMethod({ label: "", value: "" });
          onChange(null);
          return;
        }

        onChange(val.value);
        setSelectedMethod({
          label: val.label,
          value: val.value,
        });
      }}
      value={
        selectedMethod.value
          ? {
              label: selectedMethod.label,
              value: selectedMethod.value,
            }
          : null
      }
    />
  )}
  rules={{ required: "Please Select" }}
/>

                  </div>
                </div>
              </div>
            </div>

             <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-6 control-label">Shrinkage Remarks:</label>
                  <div className="col-lg-6">
                   <textarea
                    style={{ ...inputStyle, height: "30px", resize: "vertical" }}
                    value={shrinkageRemarks}
                    id="myInput100"
                    onChange={(e) => setShrinkageRemarks(e.target.value)}
                  />
                  </div>
                </div>
              </div>
            </div>

              <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-6 control-label">Pattern Percentage:</label>
                  <div className="col-lg-6">
                   <input
                    type="number"
                    style={inputStyle}
                    value={patternRequirement}
                    id="myInput100"
                    min="0"
                
                    onChange={(e) => {
                      setPatternRequirement(e.target.value)
                    }}
                  />
                  </div>
                </div>
              </div>
            </div>



 <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">GSM Requirement:</label>
                  <div className="col-lg-8">
                   <input
                    type="number"
                    style={inputStyle}
                    value={gsmRequirement}
                    id="myInput100"
                    min="0"
                
                    onChange={(e) => {
                      setGsmRequirement(e.target.value)
                    }}
                  />
                  </div>
                </div>
              </div>
            </div>

 <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">GSM Type:</label>
                  <div className="col-lg-8">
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
                  options={gmsType ? gmsType : []}
                  onChange={(val) =>
                    onChange(
                      (val.value, val.label),
                      setSelectedGsmType({
                        label: val.label,
                        value: val.value,
                      }),
                     
                    )
                  }
                  value={{
          
                    label: selectedGsmType.label,
                    value: selectedGsmType.value,
                  }}
                />
              )}
              rules={{ required: "Please Select" }}
            />
                  </div>
                </div>
              </div>
            </div>

            


            <div className="form-group col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-6 control-label">GSM Remarks:</label>
                <div className="col-lg-6">
                  <textarea
                    style={{ ...inputStyle, height: "30px", resize: "vertical" }}
                    value={gsmRemarks}
                    id="myInput100"
                    onChange={(e) => setGsmRemarks(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-6 control-label">GSM Test Result:</label>
                  <div className="col-lg-6">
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
                  options={gmsTestResult ? gmsTestResult : []}
                  onChange={(val) =>
                    onChange(
                      (val.value, val.label),
                      setSelectedGsmTestResult({
                        label: val.label,
                        value: val.value,
                      }),
                     
                    )
                  }
                  value={{
          
                    label: selectedGsmTestResult.label,
                    value: selectedGsmTestResult.value,
                  }}
                />
              )}
              rules={{ required: "Please Select" }}
            />
                  </div>
                </div>
              </div>
            </div>

   

            <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  onClick={(e) => {
                    setDisableBtn(true);
                     postAllData();
                  }}
                   disabled={disableBtn}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  Submit
                </button>
               
              </div>
            </div>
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
export default GsmAndShrinkageList;