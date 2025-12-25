import React, { useContext, useEffect, useState,useRef } from "react";
import { useForm,Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import {BulkDataToStringFn,BulkDataToStringFnCustom, RoundValueFn} from "src/CommonFunction";
 require("./styles.css");
// import { withStyles } from 'material-ui/styles';



function FabricStockTransferEdit() {
  const nodeRef = useRef(null);
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
      ...base,
      cursor: "pointer",
      color: state.isFocused ? "blue" : "black",
  });
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    invoiceNumber: "",
    consignmentNumber: "",
    challanNumber: "",
     lcNumber: "",   
  };

  const [editdata, seteditdata] = useState({});
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  const [newData, setNewData] = useState([]);
  const [selectedFinalList, setSelectedFinalList] = useState([]);

  const [totalInvoiceQty, setTotalInvoiceQty] = useState(0);
  const [totalReceiveQty, setTotalReceiveQty] = useState(0);
  const [totalInvoiceRoll, setTotalInvoiceRoll] = useState(0);
  const [totalReceiveRoll, setTotalReceiveRoll] = useState(0);
 
  const [initialData, setInitialData] = useState(initialValue);
  const [storeTypeData,setStoreTypeData]=useState([]);
  const [selectedStoreType, setSelectedStoreType] = useState({
    label: "",
    value: "",
});
const [buyerOption, setBuyerOption] = useState();
const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
const [isShow, setTIsShow] = useState(true);

const [seasonOption, setSeasonOption] = useState([]);
const [selectedSeason, setSelectedSeason] = useState({  label: "", value: 0});

    const [styleOption, setStyleOption] = useState([]);
    const [selectedStyle, setSelectedStyle] = useState([]);
    const [bulkStyle, setBulkStyle] = useState("0");
    const [bulkStyleLabel, setBulkStyleLabel] = useState("0");

    const [buydateOption, setBuyDateOption] = useState([]);
    const [selectedBuyDate, setSelectedBuyDate] = useState([]);
    const [bulkBuyDate, setBulkBuyDate] = useState("0");
    const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");

const [itemOption, setItemOption] = useState();
const [selectedItem, setSelectedItem] = useState({ label: "", value: 0 });


const [receiveDate, setReceiveDate] = useState(null);
const [invoiceDate, setInvoiceDate] = useState(null);

const [itemGroupData,setItemGroupData]=useState([]);
const [selectedItemGroup, setSelectedItemGroup] = useState({
  label: "",
  value: "",
});

const [fabricWashTypeData,setFabricWashTypeData]=useState([]);
const [selectedFabricWashType, setSelectedFabricWashType] = useState({
  label: "",
  value: "",
});

const [currencyData,setCurrencyData]=useState([]);
const [selectedCurrency, setSelectedCurrency] = useState({
  label: "",
  value: "",
});

const [transportTypeData,setTransportTypeData]=useState([]);
const [selectedTransportType, setSelectedTransportType] = useState({
  label: "",
  value: "",
});
const [storeData,setStoreData]=useState([]);
const [selectedStore, setSelectedStore] = useState({
  label: "",
  value: "",
});
const [rackData,setRackData]=useState([]);
const [selectedRack, setSelectedRack] = useState({
  label: "",
  value: "",
});

const [supplierData,setSupplierData]=useState([]);
const [selectedSupplier, setSelectedSupplier] = useState({label: "", value: 0});
const [
  itemSizeModalSetup,
  setItemSizeModalSetup,
] = useState(false);

const [
  modulValue,
  setModulValue,
] = useState('');


  useEffect(() => {
    initialLoadOptions();
    get_Str_Stores();
    GetByID(Id);
    loadStoreTypeOptions(Id);
    getDate();
    loadBuyerOptions();
    loadCurrencyOptions();
  }, [Id]);

  const loadCurrencyOptions = () => {
    instance.post("Common/GetDropDownCurrency").then((res) => setCurrencyData(res.data.res));
    
 };


  const loadBuyerOptions = () => {
    instance.post("Common/GetDropDownBuyer").then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
    setData([]);
 };

 const handleChangeBuyer = (value) => {
  setSelectedSeason({ label: "", value: 0 });
  setSelectedStyle([]);
  setBulkStyle("0");
  setStyleOption([]); 

  var buyer = value;
  instance.post(`Common/buyerwiseseason/${
    encodeURIComponent(buyer)}`).then((res) => setSeasonOption(res.data.res));


  setData([]);
};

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

const handleChangeStyle = (season, style, item) => {

  // setItemOption([]);
   setSelectedItem({ label: "", value: 0 })

  instance.post(`Grn/get_item_PDM/${
    encodeURIComponent(selectedBuyer.value)}/${
      encodeURIComponent(season)}/${
      encodeURIComponent(style)}/${
      encodeURIComponent(item)}`)
    .then((res) => setItemOption(res.data.res));


  setData([]);
};
 
 
 const handleChangeSeason = (season) => {
  // setBulkStyle("0");
  // setStyleOption([]); 
  setSelectedStyle({value:0, label:""});
  setSelectedItem({value:0, label:""});

  var buyer = selectedBuyer.value;
  var season = season;
  instance.post(`Common/get_grn_style_by_buyer_season/${
    encodeURIComponent(buyer)}/${
      encodeURIComponent(season)}`)
      .then((res) =>
   {
      // var style = res.data.res;
      // style.unshift({ value: 0, label: "-- All Style--" });
      setStyleOption(res.data.res)}
      
      );
  setData([]);
};


  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setReceiveDate(today);
    setInvoiceDate(today);
    get_washtype();
    get_transporttype();
    // setCurrentDate(today);
  };

  const handleChangeItemGroup = ()=>{
    setData([]);
    setTIsShow(false);
    debugger
    if(initialData.invoiceNumber.trim() !="" && initialData.consignmentNumber.trim() !="" && selectedBuyer.value && selectedSeason.value && selectedItemGroup.value){
      instance
      .post(`Grn/get_strRequisition_details_by_masterid/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(selectedSeason.value)}/${
            selectedStyle.label == ""?
            encodeURIComponent('0'):
            encodeURIComponent(selectedStyle.label)}/${
              selectedItem.label==''?
              encodeURIComponent('0'):
              encodeURIComponent(selectedItem.label)}/${
                encodeURIComponent(selectedItemGroup.value)}/${
                  encodeURIComponent(initialData.invoiceNumber)}/${
                    encodeURIComponent(bulkBuyDateLabel)}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result != null) {
            setTIsShow(true);
            setData(result);
            setData2(result);
            // get_Str_Stores();
            get_Str_Rack();
          }else{
            toast.warning("No Data Found")
            setTIsShow(true);
          }

         
        });
    }else{
      toast.warning("Please Enter an Invoice Number and all required field")
      setSelectedItemGroup({ label : "", value: ""});
      setTIsShow(true);
    }
    
  }



  const get_Str_Stores = () => {
    instance
    .post(`Grn/get_Str_Stores`)
      .then((res) => setStoreData(res.data.res));
  };

  const get_Str_Rack = () => {
    instance
    .post(`Grn/get_Str_Rack`)
      .then((res) => setRackData(res.data.res));
  };

  const onInputChange = e => {
    debugger
    setInitialData({ ...initialData, [e.target.name]: e.target.value });

};

const onChangeInvoice = e => {
  setData([]);
  setNewData([]);
  setSelectedItemGroup({
    label: "",
    value: "",
  })
  setInitialData({ ...initialData, [e.target.name]: e.target.value });

};

const clearElement = ()=>{
  debugger
    document.getElementById('myInput').value  = "";
    document.getElementById("myInput1").value = "";
    document.getElementById("myInput2").value = "";
    document.getElementById("myInput3").value = "";
    document.getElementById("myInput4").value = "";
    document.getElementById("myInput5").value = "";
    
    // setData(data2);

    
    var datalist = [];
    var finalData = [...data2];
    var finalData2 = [...data2];
 if(selectedSupplier.value != 0){

 
  newData.forEach((element) => {
       
          // if (element.tableData.checked == true  ) {
           
            //  datalist.push(element);     
          
             const index = data2.findIndex((item) => element.sl === item.sl);
           
         
             if(index != -1){
              data2.splice(index, 1);
             }
             
             
          // }
        });
        setData(data2)
        // setData(data)
      
        // setSelectedFinalList(datalist);
    

      //   if (datalist.length>0 ){
      //     // var listItem = []
      //     datalist.forEach((elecment)=>{
      //         // if(parseInt(element.rcvUnitQty)>0){
      //           // newData.push(elecment)
      //           elecment.supplier = selectedSupplier.label;
      //           elecment.supplierid = selectedSupplier.value;
      //           elecment.buydate = bulkBuyDateLabel;
      //           elecment.store = selectedStore.label;
      //           elecment.storeid = selectedStore.value;
      //           setData((data)=>[elecment,...data])
               
                                   
      //     })
         
      
      // }
}
}
  const loadStoreTypeOptions = (Id) => {
    instance
    .post(`Common/get_itemgroup_by_requisitionid/${encodeURIComponent(0)}`)
      .then((res) => setItemGroupData(res.data.res));
  };

  const get_washtype = () => {
    instance
    .post(`Common/get_washtype`)
      .then((res) => setFabricWashTypeData(res.data.res));
  };


  const get_transporttype = () => {
    instance
    .post(`Common/get_transporttype`)
      .then((res) => setTransportTypeData(res.data.res));
  };




  const GetByID = async (Id) => {
    debugger
    return instance.post(`Grn/get_strRequisition_by_masterid/${encodeURIComponent(Id)}`).then((res) => {  

      var result = JSON.parse(res.data.res);
      seteditdata(result[0]);
      console.log(editdata)
    });
  };


  const schema = Yup.object().shape({
    id: Yup.string(),
    storename: Yup.string().required("Store name is required"),
    storetypeid:Yup.string(),
    remarks: Yup.string()
  });

  const { register,control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
  // const onInputChange = (e) => {
  //   seteditdata({ ...editdata, [e.target.name]: e.target.value });
  // };

  const initialLoadOptions=()=>{
 
    instance.post("Common/GetDropDownItemSupplier").then((res) => setSupplierData(res.data.res));

}


  const resetForm = (e) => {
   setInitialData({invoiceNumber: "",
   consignmentNumber: "",
   challanNumber: "",
    lcNumber: "",  });
    setSelectedSupplier({ label : "", value: ""});
    setSelectedStore({ label : "", value: ""});
    setSelectedBuyer({ label : "", value: ""});
    setSelectedSeason({ label : "", value: ""});
    setSelectedStyle({ label : "", value: ""});
    setSelectedItem({ label : "", value: ""});
   setSelectedFabricWashType({ label : "", value: ""});
   setSelectedTransportType({ label : "", value: ""});
   setSelectedItemGroup({ label : "", value: ""});
   setSelectedBuyDate([]);
    setData([]);
    setData2([]);
    setNewData([]);
    setTIsShow(true);
  };

//  const moveCursorToEnd = function(el, focused) {
//     console.log('go');
//     if (typeof el.selectionStart == "number") {
//         el.selectionStart = el.selectionEnd = el.value.length;
//     } else if (typeof el.createTextRange != "undefined") {
//         if(!focused)
//             el.focus();
//         var range = el.createTextRange();
//         range.collapse(false);
//         range.select();
//     }
//     if(!focused)
//         el.focus();
//     }
    
//     const  onbodyload = function() {
//         elem = document.getElementById('totheend');
//         moveCursorToEnd(elem);
//     }


  var columns = [
      // { title: "id", field: "sl"},
    {

      title: "id",
      field: "sl",
      filtering: false,
      // hidden:true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "SL",
      field: "sl",
      type: "numeric",
      hidden:true,
      filtering: false,
    },
    
    {
      title: "Style",
      field: "style",
      width: 150
    },
    {
      title: "Order Group",
      field: "orderGroup",
    },
   
    {
      title: "Color/Model",
      field: "color",
      width: "250px !important"
     
    },
    {
      title: "Size",
      field: "size",
      filtering: false,
    },
    {
      title: "Item",
      field: "item",
      width: 150
    },

    {
      title: "PDM/Item Code",
      field: "itemCode",
      width: 150
    },
    {
      title: "Item Colour",
      field: "itemcolor",
      width: 150
    },
    {
      title: "UOM",
      field: "uom",
      filtering: false
      
    },
   

    // {
    //   title: "Supplier",
    //   field: "supplier",
    // },

    
    {
      title: "Item Width",
      field: "itemSize",
      filtering: false,
    },

   
    {
      title: "Order Qty",
      field: "orderQty",
      filtering: false
    },

    {
      title: "Previous Received",
      field: "previousReceived",
      filtering: false
    },

   

    {
      title: "Required Qty",
       field: "requiredQty",
      filtering: false,
      // render: (props, olddata) => {
       
      //    return (
        
      //     <input
      //     readOnly
      //     id="requiredQty"
      //     value={parseInt(props.orderQty) *  parseFloat(props.consumption)}
      //      min="0"
      //     step="1"
      //     />

      
           
      //    );
      // },
    },
    {
      title: "S / E",
      field: "se",
      filtering: false
    },
    {
      title: "INV Unit Qty",
       field: "invUnitQty",
       filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            autoFocus={props.invUnitQty == null?'': props.sl}
            style={inputStyle}
            id="myInput100"
            defaultValue={props.invUnitQty}
            //  key={`${Math.floor(Math.random() * 1000)}-min`}
             key={props.sl}
             min="0"
            step="1"
            // autocomplete="off"
            onChange={(e) => {
              debugger
              data.forEach((element) => {
                if (element.sl === props.sl) {
                  element.invUnitQty = parseInt(e.target.value);  
                  element.rcvUnitQty = parseInt(e.target.value);               
                }
              });
             
                //  setData((data) => [...data])
              
            }}
          />
        );
      },

    },
   
    {
      title: "RCV Unit Qty",
      field: "rcvUnitQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            autofocus
            style={inputStyle}
            // value={props.rcvUnitQty}
            // onWheel={(e) => e.target.blur()}
            defaultValue={props.rcvUnitQty}
            key={props.sl}
            min="0"
            step="1"
            // autocomplete="off"
            onChange={(e) => {

              data.forEach((element) => {
                if (element.sl === props.sl) {
                  element.rcvUnitQty = parseInt(e.target.value);                
                }
              });
              //  setData((data) => [...data])

            }}
          />
        );
      },


    },
    {
      title: "INV Roll Qty",
      field: "invRollQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
          autofocus
            type="number"
            style={inputStyle}
            // onWheel={(e) => e.target.blur()}
            defaultValue={props.invRollQty}
            key={props.sl}

            // value={props.invRollQty}
            min="0"
            step="1"
      
            onChange={(e) => {

              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.invRollQty = parseInt(e.target.value);    
                  element.rcvRollQty = parseInt(e.target.value);                
                }
              });
              //  setData((data) => [...data])


            }}
          />
        );
      },
    },
    {
      title: "RCV Roll Qt",
      field: "rcvRollQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            // value={props.rcvRollQty}
            
            // onWheel={(e) => e.target.blur()}
            defaultValue={props.rcvRollQty}
            key={props.sl}

            min="0"
            step="1"
      
            onChange={(e) => {

              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.rcvRollQty = parseInt(e.target.value);                
                }
              });
              //  setData((data) => [...data])


            }}
          />
        );
      },
    },
   
    {
      title: "Unit Price",
      field: "unitPrice",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
         
             onWheel={(e) => e.target.blur()}
             defaultValue={props.unitPrice}
             key={`${Math.floor(Math.random() * 1000)}-min`}

            min="0"
            step=".1"
            max="100"
            onBlur={(e) => {

              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.unitPrice = parseFloat(e.target.value);   
                  element.totalPrice =( parseFloat(props.unitPrice) * parseInt(props.rcvUnitQty)) ;              
                }
              });
              // setData((data) => [...data])


            }}
          />
        );
      },
    },

    {
      title: "Total Price",
      field: "totalPrice",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
             readOnly
            type="number"
            style={inputStyle}
            defaultValue={props.totalPrice}
            min="0"
            key={`${Math.floor(Math.random() * 1000)}-min`}
            
          />
        );
      },
    },

    
    {
      title: "BIN NO",
      field: "binno",
      filtering: false,
      render: (props, olddata) => {
     
        return (
          <input
          type="text"
          style={inputStyle}
         
          onWheel={(e) => e.target.blur()}
          defaultValue={props.binno}
          key={`${Math.floor(Math.random() * 1000)}-min`}

          onBlur={(e) => {
            if (
              e.target.value == "" ||
              e.target.value == "undefined" ||
              e.target.value == undefined
            ) {
              var value = 0;
            } else {
              value = e.target.value;
            }
            props.binno = value;
          }}
        />
        )
      },
    },

    {
      title: "LOCATION",
      field: "location",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
           
            onWheel={(e) => e.target.blur()}
            defaultValue={props.location}
            key={`${Math.floor(Math.random() * 1000)}-min`}

            onBlur={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              props.location = value;
            }}
          />
        );
      },
    },

    {
      title: "Note",
      field: "note",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
          
            onWheel={(e) => e.target.blur()}
            defaultValue={props.note}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            onBlur={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              props.note = value;
            }}
          />
        );
      },
    },
     {
      title: "Description",
      field: "itemDetails",
      filtering: false,
      render: (props, olddata) => {
        return (
        <button
                          className="btn btn-info"
                          onClick={(e) => {
                              setItemSizeModalSetup(true);
                              setModulValue(props.itemDetails)
                          }}
                        >
                          {" "}
                          <i className="fa fa-plus"></i>
                        </button> 
        );
      },
    },

  ];

  var columnsNew = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      // render: (rowData) =>
      //   rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    // {
    //   title: "Requirement No",
    //   field: "bom",
    // },
    // {
    //   title: "Buyer",
    //   field: "buyer",
    // },
    // {
    //   title: "Season",
    //   field: "season",
    // },
    {
      title: "Style",
      field: "style",
    },
    {
      title: "Order Group",
      field: "orderGroup",
    },
    // {
    //   title: "Po No",
    //   field: "po",
    // },

    {
      title: "Color/Model",
      field: "color",
    },
    {
      title: "Size",
      field: "size",
    },
    {
      title: "Item",
      field: "item",
    },

    {
      title: "PDM/Item Code",
      field: "itemCode",
      type:'text',
      wrap: true,
      grow: 7,
    },
    {
      title: "UOM",
      field: "uom",
      
    },
   

    {
      title: "Supplier",
      field: "supplier",
    },

    {
      title: "Buydate",
      field: "buydate",
    },

    {
      title: "Item Colour",
      field: "itemcolor",
    },
    {
      title: "Item Width",
      field: "itemSize",
    },

   
    {
      title: "Order Qty",
      field: "orderQty",
    },

    {
      title: "Previous Received",
      field: "previousReceived",
    },

   

    {
      title: "Required Qty",
      field: "requiredQty",
    },
    {
      title: "S / E",
      field: "se",
    },
    {
      title: "INV Unit Qty",
      field: "invUnitQty",
     
    },
   
    {
      title: "RCV Unit Qty",
      field: "rcvUnitQty",
     
    },
    {
      title: "INV Roll Qty",
      field: "invRollQty",
    
    },
    {
      title: "RCV Roll Qt",
      field: "rcvRollQty",
     
    },
   

    {
      title: "Currency",
      field: "currency",
     
    },


    {
      title: "Unit Price",
      field: "unitPrice",
      
    },

    {
      title: "Total Price",
      field: "totalPrice",
     
    },

    {
      title: "STORE",
      field: "store",
      
    },

    {
      title: "RACK",
      field: "rack",
      
    },
    {
      title: "BIN NO",
      field: "binno",
      
    },

    {
      title: "LOCATION",
      field: "location",
      
    },

    {
      title: "Note",
      field: "note",
      
    },
    // {
    //   title: "Description",
    //   field: "itemDetails",
    // },

  ];
  const AddItemToList = ()=>{
debugger

    
    var datalist = [];
    var finalData = [...data];
    var finalData2 = [...data];
 if(selectedSupplier.value != 0){

 
    finalData2.forEach((element) => {
       
          if (element.tableData.checked == true  && parseInt(element.invUnitQty)>0 && parseInt(element.rcvUnitQty)>0 ) {
           
            datalist.push(element);     
          
             const index = data.findIndex((item) => element.sl === item.sl);
           
         
           
              data.splice(index, 1);
            
          }
        });
        
      
       

        if (datalist.length>0 ){
          var invoiceQty = 0;
          var receiveQty = 0;      
          var invoiceRoll = 0;
          var receiveRoll = 0; 
       
          datalist.forEach((elecment)=>{
              invoiceQty  += elecment.invUnitQty;
              invoiceRoll += elecment.invRollQty;
              receiveQty +=  elecment.rcvUnitQty;
              receiveRoll += elecment.rcvRollQty;
                elecment.supplier = selectedSupplier.label;
                elecment.supplierid = selectedSupplier.value;
                elecment.buydate = bulkBuyDateLabel;
                elecment.store = selectedStore.label;
                elecment.storeid = selectedStore.value;
                setNewData((newData)=>[elecment,...newData])
               
                                   
          })
          setTotalInvoiceQty(totalInvoiceQty+invoiceQty);
          setTotalReceiveQty(totalReceiveQty+receiveQty);
          setTotalInvoiceRoll(totalInvoiceRoll+invoiceRoll);
          setTotalReceiveRoll(totalReceiveRoll+receiveRoll);
      
      }



  }else{
    toast.warn("Please select a value and required fields")
  }
}

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...newData];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);
    var invoiceQty = 0;
    var receiveQty = 0; 
    var invoiceRoll = 0;
    var receiveRoll = 0;
    
dataDelete.forEach((elecment)=>{
  invoiceQty  += elecment.invUnitQty;
  invoiceRoll += elecment.invRollQty;
  receiveQty +=  elecment.rcvUnitQty;
  receiveRoll += elecment.rcvRollQty;
  

})

          setTotalInvoiceQty(invoiceQty);
          setTotalReceiveQty(receiveQty);
          setTotalInvoiceRoll(invoiceRoll);
          setTotalReceiveRoll(receiveRoll);

    setNewData([...dataDelete]);
    resolve();
  };


  const postAllData = async (masterData) => {
    debugger;
    masterData.active = 1;
    masterData.ssogno=0;
    masterData.storetypeid=selectedStoreType.value;
     console.log(data)
    var fdata = { ...masterData, ...globalValue };

    console.log(fdata);

    if (newData.length > 0) {
      var count = 0;
      var check = 0;
      newData.forEach((elecment) => {
var ddata = { ...fdata, ...elecment };
console.log(ddata)
if( parseInt(elecment.rcvUnitQty)>0 || elecment.id>0){
  instance
  .post("Grn/Str_Inventorys_Insert", JSON.stringify({
    id: elecment.id,
    requirementsheetdetailid: elecment.requirementsheetdetailid,
    transactiontype: elecment.transactiontype,
    invoiceno: initialData.invoiceNumber,
    storeid: elecment.storeid==""?0:elecment.storeid,
    rackid: elecment.rackid,
    binno: elecment.binno,
    location: elecment.location,
    note: elecment.note,
    invoiceqty: elecment.invUnitQty,
    invoicerollqty: elecment.invRollQty,
    invoicedate: invoiceDate,
    receiveddate: receiveDate,
    receivedqty: elecment.rcvUnitQty,
    receivedrollqty: elecment.rcvRollQty,         
      currencyid: elecment.currencyid,
      consignmentno: initialData.consignmentNumber,
      challanno: initialData.challanNumber,
      lcno: initialData.lcNumber,
      washtypeid: selectedFabricWashType.value ==""? 0:selectedFabricWashType.value,
      trasnporttypeid: selectedTransportType.value  ==""?0: selectedTransportType.value,
      buyDate: elecment.buydate,
      unitPrice: elecment.unitPrice == null?0:elecment.unitPrice,
      totalPrice: elecment.totalPrice == null?0:elecment.totalPrice,
      active: 1,  
      supplierid : elecment.supplierid,     
    userid: globalValue.userid,
    adloginid: globalValue.adloginid,
  }))
  .then((res) => {
    //console.log(res);
    
    check = 1

    // res.data == "Updated"
    //   ? toast.success(res.data)
    //   : toast.warning(res.data);

    // backToList();        
   
  })
  .catch((error) => console.log(error))
  .finally(
    reset()
    );

}
    
count = count+1
    if(newData.length == count){
      toast.success("Successfully saved")
      setData([]);
      setData2([]);
      setNewData([]);
    }


      });

    

    }
   
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    color : "black",
  };

  return (
    <>
    <ToastLoad />
    <div className="card">
      <div>
      <div className="card-body" style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}>
                    <div className="form-row pt-2">
                    <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Buyer:</label>
                                </div>
                                <div className="col-md-8">
                                    <Controller 
                                        render={()=> (
                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={buyerOption}
                                                    onChange={(e) => {
                                                                 handleChangeBuyer(e.value);
                                                                setSelectedBuyer({  label: e.label, value: e.value  });
                                                             
                                                            }}
                                                    value={{ value: selectedBuyer.value, label: selectedBuyer.label}}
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
                                    <label className="col-md-4  control-label required">
                                        Season:
                                    </label>
                                    <div className="col-md-8 ">
                                        <Controller 
                                            control={control}
                                            name="seasonid"
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={seasonOption}
                                                        onChange={(e) =>  {
                                                                    setSelectedSeason({ label: e.label,  value: e.value });
                                                                    handleChangeSeason(e.value);
                                                                    handleChangeStyle(e.value,'0','0');
                                                                    getBuyDate(e.value,'0')
                                                                   
                                                                }}
                                                        value={{ value: selectedSeason.value, label: selectedSeason.label }}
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
                                    <label className="col-md-4  control-label">
                                        Style:
                                    </label>
                                    <div className="col-md-8 ">
                                        <Controller 
                                            control={control}
                                            name="seasonid"
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={styleOption}
                                                        onChange={(e) =>  {
                                                                    setSelectedStyle({ label: e.label,  value: e.value });
                                                                    handleChangeStyle(selectedSeason.value, e.label,'0');
                                                                    getBuyDate(selectedSeason.value, e.label);
                                                                }}
                                                        value={{ value: selectedStyle.value, label: selectedStyle.label }}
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
                                    <label className="col-md-4  control-label">
                                        Buy Date:
                                    </label>
                                    <div className="col-md-8 ">
                                        <Controller 
                                            control={control}
                                            name="styleId"
                                            render={()=> (
                                                <Select isMulti
                                                // isDisabled={data.length>0 && true}
                                                    isClearable
                                                    className="basic-multi-select"
                                                    classNamePrefix="select"
                                                    options={buydateOption ? buydateOption : []}
                                                    value={selectedBuyDate}
                                                    components={animatedComponents}
                                                    styles={{
                                                            clearIndicator: ClearIndicatorStyles,
                                                            menu: (provided) => ({
                                                                ...provided,
                                                                zIndex: 99999,
                                                            }),
                                                            }}
                                                    onChange={(e) => {
                                                                if (e) {
                                                                setSelectedBuyDate(e);
                                                                var buydateGrp = BulkDataToStringFn(e,"value");
                                                                var buydateLbl = BulkDataToStringFn(e,"label");
                                                                setBulkBuyDate(buydateGrp);
                                                                setBulkBuyDateLabel(buydateLbl);                                             
                                                                setData([])
                                                              
                                                            } else {
                                                              
                                                                 setBulkBuyDate("0");
                                                                 setBulkBuyDateLabel('0');     
                                                                setSelectedBuyDate([]);
                                                                setData([])
                                                                }
                                                            }}
                                                    />
                                                    
                                                )}
                                            ref={register}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        
                        
                       
                    </div>
                </div>

        <div
          className="card-body"
          style={{ backgroundColor: "#D3ECA7", paddingTop: "5px" }}
        >
        
         

          <div className="form-row pt-2">
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Received Date:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                      type="date"
                      style={inputStyle}
                      name="receiveDate"
                      id="receiveDate"
                      defaultValue={receiveDate}                    
                      onChange={(e) => {
                        setReceiveDate(e.target.value);
                       
                      }}
                      ref={register}
                    />
                    </div>
                            </div>
                        </div>
                      
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Invoice/Challan No:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="invoiceNumber"
                        value={initialData.invoiceNumber}
                        onChange={onChangeInvoice}
                        ref={register({ required: true })}
                      />
                                </div>
                            </div>
                        </div>
                        <div hidden className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Invoice Date:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                      type="date"
                      style={inputStyle}
                      name="invoiceDate"
                      id="invoiceDate"
                      defaultValue={invoiceDate}
                     
                      onChange={(e) => {
                        setInvoiceDate(e.target.value);
                       
                      }}
                      ref={register}
                    />


                                </div>
                            </div>
                        </div>




                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Consignment No:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                        
                        type="text"
                        style={inputStyle}
                        name="consignmentNumber"
                        value={initialData.consignmentNumber}
                        onChange={onInputChange}
                       
                        ref={register({ required: true })}
                      />
                                </div>
                            </div>
                        </div>
                        
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">L / C No:</label>
                                </div>
                                <div className="col-md-8">
                      <input
                        
                        type="text"
                        style={inputStyle}
                        name="lcNumber"
                        value={initialData.lcNumber}
                        onChange={onInputChange}

                        ref={register({ required: true })}
                      />
                    </div>
                            </div>
                        </div>
                       
                       
                       
                    </div>

                    <div className="form-row pt-2">

                    <div hidden className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Challan No:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                        
                        type="text"
                        style={inputStyle}
                        name="challanNumber"
                        value={initialData.challanNumber}
                        onChange={onInputChange}
                        ref={register({ required: true })}
                      />
                                </div>
                            </div>
                        </div>

                       

                       
                      
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Fabric Wash Type:</label>
                                </div>
                                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={fabricWashTypeData}
                        onChange={(e) => {
                          onChange(e.label);

                          setSelectedFabricWashType({
                            label: e.label,
                            value: e.value,
                          });

                          // handleChangeBuyer(e.value);

                        }}
                        value={{
                          value: selectedFabricWashType.value,
                          label: selectedFabricWashType.label,
                        }}
                        // isDisabled
                      />
                    )}
                    name="itemgroup"
                    control={control}
                  />
                </div>
                            </div>
                        </div>

                        <div className="form-group pull-right col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Transport Type:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={transportTypeData}
                        onChange={(e) => {
                          onChange(e.label);

                          setSelectedTransportType({
                            label: e.label,
                            value: e.value,
                          });

                          // handleChangeBuyer(e.value);

                        }}
                        value={{
                          value: selectedTransportType.value,
                          label: selectedTransportType.label,
                        }}
                        // isDisabled
                      />
                    )}
                    name="itemgroup"
                    control={control}
                  />
                </div>
              </div>
            </div>

            
                   

           

            <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Supplier:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                            <Select
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={supplierData}
                                                    onChange={(e) => { 
                                                        setSelectedSupplier({  label: e.label, value: e.value  });;                                                        
                                                        
                                                    }}
                                                    value={{ value: selectedSupplier.value, label: selectedSupplier.label}}
                                            />
                                            )}
                                        name="supplierid"
                                        control={control}
                                        ref={register({ required: true })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Store:</label>
                                </div>
                                <div className="col-md-8 ">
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
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                options={storeData ? storeData : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedStore({
                      label: val.label,
                      value: val.value,
                    }),
                    // (props.storeid = val.value),
                    // (props.store = val.label)
                  )
                }
                value={{
               
                  label: selectedStore.label,
                  value: selectedStore.value,
                }}
            
              />
            )}
            rules={{ required: "Please Select" }}
          />
                                </div>
                            </div>
                        </div>
                       
                       
                    </div>
                    <div className="form-row  pt-2">

                    

                       

                        <div className="form-group pull-right col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Item Group:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemGroupData}
                        onChange={(e) => {
                          onChange(e.label);

                          setSelectedItemGroup({
                            label: e.label,
                            value: e.value,
                          });

                          //  handleChangeItemGroup(e.value,'0');

                        }}
                        value={{
                          value: selectedItemGroup.value,
                          label: selectedItemGroup.label,
                        }}
                        // isDisabled
                      />
                    )}
                    name="itemgroup"
                    control={control}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-4  control-label">
                                        PDM/Item Code:
                                    </label>
                                    <div className="col-md-8 ">
                                        <Controller 
                                            control={control}
                                            name="seasonid"
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={itemOption}
                                                        onChange={(e) =>  {
                                                          // handleChangeItemGroup(selectedItemGroup.value, e.label)
                                                                    setSelectedItem({ label: e.label,  value: e.value });
                                                                    // handleChangeStyle(selectedSeason.value, e.value,'0');
                                                                   
                                                                }}
                                                        value={{ value: selectedItem.value, label: selectedItem.label }}
                                                       
                                                    />
                                                )}
                                            ref={register}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

            <div className="form-group col-md-6">
          <div className="pull-right" style={{ marginRight: "1.5em" }}>

          <button className="btn btn-primary" onClick={handleChangeItemGroup}>
              <i className="fa fa-search"> </i> Find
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
      </div>
    </div>

   
{/* {data.length > 0 || newData.length>0?( */}
  {data.length > 0 || newData.length>0?(
   <div>
  <Grid container spacing={1}>
      <Grid item xs={12}>
      <MaterialTable
      icons={tableIcons}
      title="All Leagues"
      nodeRef={nodeRef}
      columns={columns}
      data={data}
     
     
     
      // components={{
      //   Toolbar: props => (
      //     <div>
          
      //       <div style={{padding: '0px 10px'}}>
      //       <input

      //       autoFocus={document.getElementById("myInput") == null?'': document.getElementById("myInput").value}
      //       type="text"
      //       id="myInput"
      //       name="myInput"
      //       key="myInput"
      //        value={document.getElementById("myInput") == null?'': document.getElementById("myInput").value}
          
      //         placeholder="search Style"
      //         style={{marginRight: 5, height:"40px", width:"180px", marginBottom:"5px", borderWidth:"3px", borderRadius:"3px"}}
      //         onChange={ (e) => {     
      //           var style =  data.filter((el) => el.style.toLowerCase().includes(e.target.value.toLowerCase().trim()))
      //           if(style.length>0){
      //             setData(style) 
      //           }    
                
      //         } }/>

      //         <input 
      //          autoFocus={document.getElementById("myInput1") == null?'': document.getElementById("myInput1").value}
          
      //         type="text"
      //         id="myInput1"
      //         name="myInput1"
      //         value={document.getElementById("myInput1") == null?'': document.getElementById("myInput1").value}
      //         placeholder="search Order Group"
      //         style={{marginRight: 5, height:"40px", width:"180px", marginBottom:"5px", borderWidth:"3px", borderRadius:"3px"}}
      //         onChange={ (e) => {        
      //           var orderGroup =  data.filter((el) => el.orderGroup.toLowerCase().includes(e.target.value.toLowerCase().trim()))
      //           if(orderGroup.length>0){
      //             setData(orderGroup) 
      //           }
                
      //         } }/>
             
      //        <input 
      //         autoFocus={document.getElementById("myInput2") == null?'': document.getElementById("myInput2").value}
      //        type="text"
      //        id="myInput2"
      //        name="myInput2"
      //        value={document.getElementById("myInput2") == null?'': document.getElementById("myInput2").value}
      //         placeholder="search Color"
      //         style={{marginRight: 5, height:"40px", width:"180px", marginBottom:"5px", borderWidth:"3px", borderRadius:"3px"}}
      //         onChange={ (e) => {    
      //           var color = data.filter((el) => el.color.toLowerCase().includes(e.target.value.toLowerCase().trim()))
      //           if(color.length>0){
      //             setData(color) 
      //           }
               
      //         } }/>
             
      //         <input 
      //          autoFocus={document.getElementById("myInput3") == null?'': document.getElementById("myInput3").value}
      //         type="text"
      //         id="myInput3"
      //         name="myInput3"
      //         value={document.getElementById("myInput3") == null?'': document.getElementById("myInput3").value}
      //         placeholder="search Item"
      //         style={{marginRight: 5, height:"40px", width:"180px", marginBottom:"5px", borderWidth:"3px", borderRadius:"3px"}}
      //         onChange={ (e) => {   
      //           var item  = data.filter((el) => el.item.toLowerCase().includes(e.target.value.toLowerCase().trim()))
      //           if(item.length>0){
      //             setData(item) 
      //           }
                
      //         } }/>

      //         <input 
      //          autoFocus={document.getElementById("myInput4") == null?'': document.getElementById("myInput4").value}
      //        type="text"
      //        id="myInput4"
      //        name="myInput4"
      //        value={document.getElementById("myInput4") == null?'': document.getElementById("myInput4").value}
      //         placeholder="search PDM/Item"
      //         style={{marginRight: 5, height:"40px", width:"180px", marginBottom:"5px", borderWidth:"3px", borderRadius:"3px"}}
      //         onChange={ (e) => {    
      //           var itemCode = data.filter((el) => el.itemCode.toLowerCase().includes(e.target.value.toLowerCase().trim()))
      //           if(itemCode.length>0){
      //             setData(itemCode) 
      //           }
                
      //         } }/>

      //          <input 
      //           autoFocus={document.getElementById("myInput5") == null?'': document.getElementById("myInput5").value}
      //          type="text"
      //          id="myInput5"
      //          name="myInput5"
      //          value={document.getElementById("myInput5") == null?'': document.getElementById("myInput5").value}
      //         placeholder="search Item Color"
      //         style={{marginRight: 5, height:"40px", width:"180px", marginBottom:"5px", borderWidth:"3px", borderRadius:"3px"}}
      //         onChange={ (e) => {         
      //           var itemcolor = data.filter((el) => el.itemcolor.toLowerCase().includes(e.target.value.toLowerCase().trim()))
      //           if(itemcolor.length>0){
      //             setData(itemcolor)
      //           }
                
      //         } }/>
              
      //          <button className="btn btn-danger" onClick={clearElement}>
      //         <i className="fa fa-repeat"> </i> Clear Filter
      //       </button>

             
      //       </div>
      //     </div>
      //   ),
      // }}

     

      options={{
       filtering: true,
        selection: true,
      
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
         height: 25,
         textAlign: "center",
         fontWeight: "boalder"
       },
       rowStyle: {
         height: 25,
         padding: 2,
       
       },
      
       width: "600px",
       maxBodyHeight: "600px",
       overflowY: "inherit",
       overflowX: "inherit",
       actionsColumnIndex: -1,
       addRowPosition: "first",
      
     
     }}

   

    />
      </Grid>
    </Grid>

    <div>
      <div className="form-row">
        <div className="form-group col-md-12">
          <div className="pull-right" style={{ marginRight: "1.5em" }}>
            <button
              className="btn btn-primary"
              //  onClick={postAllData}
              onClick={AddItemToList}
              // disabled={planned === 0 ? false : true}
            >
              {" "}
              <i className="fa fa-floppy-o "></i>
              Add to List
            </button>
            {/* <button className="btn btn-danger" onClick={backToList}>
              <i className="fa fa-repeat"> </i> Reset
            </button> */}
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
      </div>
): (
   isShow==false?(
    <LoaderBar />
  ):null
 
)}

{newData.length > 0 ?(
   <div>
  <Grid container spacing={1}>
      <Grid item xs={12}>
        <MaterialTable
          title="Requirement List"
          // onSelectionChange={handleSelectChange}
          columns={columnsNew}
           data={newData}
          icons={tableIcons}
          style={{
            whiteSpace: "pre",
            overflowY: "auto",
            overflowX: "auto",
            textOverflow: "ellipsis",
          }}
          options={{
            // filtering: true,
             paging: false,

            headerStyle: {
              position: "sticky",
              top: "0",
              backgroundColor: "#3c8dbc",
              color: "#fff",

              height: 10,
              width: 10,
              fontSize: "12px",
              textAlign: "center",
            },
            cellStyle: {
              color: "#000000",
              height: 25,
              padding: 2,
              textAlign: "center",
              fontWeight: "boalder"
            },
            rowStyle: {
              height: 25,
              padding: 2,
            },
            width: "600px",
            maxBodyHeight: "600px",
            overflowY: "inherit",
            overflowX: "inherit",
            actionsColumnIndex: -1,
            addRowPosition: "first",
          }}

          editable={{
            
            onRowDelete: (deleteData) =>
              new Promise((resolve, reject) => {
                setTimeout(() => {
                   handleRowDelete(deleteData, resolve);
                  resolve();
                }, 700);
              }),
          }}

        />
      </Grid>
    </Grid>

    <div>
      <div className="form-row">
      <div className="form-group col-md-8 " style={{   height:"40px"
         , backgroundColor:"#1a8cff",  }}>
          <div className="pull-left" style={{ marginRight: "1.5em", marginTop:"10px", height:"25px", fontSize:"15px"
         ,  color:"White", fontWeight:"bolder" }}>
            <label style={{marginLeft:"40px"}}> Invoice Qty: {totalInvoiceQty}</label>
            <label style={{marginLeft:"120px"}}> Receive Qty: {totalReceiveQty}</label>
            <label style={{marginLeft:"120px"}}> Invoice Roll Qty: {totalInvoiceRoll}</label>
            <label style={{marginLeft:"120px"}}> Receive Roll Qty: {totalReceiveRoll}</label>
           
          </div>
        </div>
        <div className="form-group col-md-4">
          <div className="pull-right" style={{ marginRight: "1.5em" }}>
            <button
              className="btn btn-primary"
                onClick={postAllData}
             
              // disabled={planned === 0 ? false : true}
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
): null}


<React.Fragment>
        <Modal
          show={itemSizeModalSetup}
          // onHide={handleCloseMeasurement}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setItemSizeModalSetup(false)}
            closeButton
          >
            <Modal.Title>
              
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
           
           

            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-12  control-label">
                       {modulValue}
                      </label>
                      {/* <div className="col-md-8 ">
                        <input
                          autocomplete="off"
                          type="number"
                          id="Width"
                          style={inputStyle}
                          name="Width"
                          placeholder="meter"
                        
                          ref={register({ required: true })}
                          
                        />
                        
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
           
           
          </Modal.Body>
          <Modal.Footer>
           
            <Button
              variant="danger"
              onClick={(e) => setItemSizeModalSetup(false)}
            >
              Close
            </Button>

          
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    
  </>
  );
}

export default FabricStockTransferEdit;
