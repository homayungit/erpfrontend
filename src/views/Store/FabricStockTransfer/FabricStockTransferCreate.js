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
import { confirmAlert } from "react-confirm-alert";
// import { Modal, Button } from 'react-bootstrap';
import {BulkDataToStringFn,BulkDataToStringFnCustom, RoundValueFn} from "src/CommonFunction";
 require("./styles.css");
// import { withStyles } from 'material-ui/styles';



function FabricStockTransferCreate() {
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
  const [consignmentData, setConsignmentData] = useState([]);
  const [data2, setData2] = useState([]);
  const [newData, setNewData] = useState([]);
  const [initialData, setInitialData] = useState(initialValue);
const [buyerOption, setBuyerOption] = useState();
const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
const [isShow, setTIsShow] = useState(true);

const [seasonOption, setSeasonOption] = useState([]);
const [selectedSeason, setSelectedSeason] = useState({  label: "", value: 0});

    const [styleOption, setStyleOption] = useState([]);
    const [toStyleOption, setToStyleOption] = useState([]);
    const [selectedStyle, setSelectedStyle] = useState([]);
    const [toColorOption, setToColorOption] = useState([]);

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });

  const [filterBuyDateOption, setFilterBuyDateOption] = useState([]);
  const [selectedFilterBuyDate, setSelectedFilterBuyDate] = useState({
    label: "",
    value: 0,
  });

const [totalTransferYds, setTotalTransferYds] = useState(0);
const [totalTransferRoll, setTotalTransferRoll] = useState(0);
const [reqDetailsId,setReqDetailsId]=useState(0);

const [itemOption, setItemOption] = useState([]);
const [selectedItem, setSelectedItem] = useState({  label: "", value: 0});

const [buyDateOption, setBuyDateOption] = useState([]);
const [selectedBuyDate, setSelectedBuyDate] = useState({  label: "", value: 0});



const [
  itemSizeModalSetup,
  setItemSizeModalSetup,
] = useState(false);


const [
  showModal,
  setShowModal,
] = useState(false);


const [
  modulValue,
  setModulValue,
] = useState('');


  useEffect(() => {

    GetByID(Id);
    getDate();
    loadBuyerOptions();
    loadItemGroupOptions();

  }, [Id]);


   
 const loadFilterBuyDate = (style) => {


  var buyer = selectedBuyer.value;
  var season = selectedSeason.value;
  instance.post(`transfer/get_requirement_buydate/${
    encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`)
      
      .then((res) =>
   {
      setFilterBuyDateOption(res.data.res);
    }
      
      );
  setData([]);
};


    const loadItemGroupOptions = () => {
      setSelectedItemGroup({ label: "", value: 0 });
      instance
        .post("Common/GetDropDownItemGroup")
        .then((res) => setItemGroupData(res.data.res));
    };


  const loadBuyerOptions = () => {
    instance.post("Common/GetDropDownBuyer").then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
    setData([]);
 };

 const handleChangeBuyer = (value) => {
  setSelectedSeason({ label: "", value: 0 });
  setSelectedStyle([]);
  setStyleOption([]); 

  var buyer = value;
  instance.post(`Common/buyerwiseseason/${
    encodeURIComponent(buyer)}`).then((res) => setSeasonOption(res.data.res));


  setData([]);
};


 
 const handleChangeSeason = (season) => {


  var buyer = selectedBuyer.value;
  var season = season;
  instance.post(`Grn/get_style_from_grn/${
    encodeURIComponent(buyer)}/${
      encodeURIComponent(season)}`)
      .then((res) =>
   {
      // var style = res.data.res;
      // style.unshift({ value: 0, label: "-- All Style--" });
      setStyleOption(res.data.res);
      setToStyleOption(res.data.res)}
      
      );
  setData([]);
};

const handleChangeToSeason = (season)=>{
  var buyer = selectedBuyer.value;
  var season = season;
  instance.post(`Grn/get_style_from_grn/${
    encodeURIComponent(buyer)}/${
      encodeURIComponent(season)}`).then((res) =>
   {
      
      setToStyleOption(res.data.res)}
      
      );
}


const handleChangeToStyle = (buyer,season,style)=>{

  var season = season;
  instance.post(`Grn/get_itemColor_model_by_buyer_season_style/${
    encodeURIComponent(buyer)}/${
      encodeURIComponent(season)}/${
        encodeURIComponent(style)}`)
        .then((res) =>{setToColorOption(res.data.res)});
}


  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
  
  };

  const getListForTransfer = ()=>{
    setData([]);
    setTIsShow(false);
    debugger
    var buydate = selectedFilterBuyDate.label?selectedFilterBuyDate.label:'0';
    var itemgroup = selectedItemGroup.value?selectedItemGroup.value:'0';
    if(selectedBuyer.value && selectedSeason.value && selectedStyle.label){
      instance
      .post(`Grn/get_fabric_balance_for_transfer/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(selectedSeason.value)}/${
            encodeURIComponent(selectedStyle.label)}/${
            encodeURIComponent(buydate)}/${
            encodeURIComponent(itemgroup)}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result != null) {
            setTIsShow(true);
            setData(result);
            setData2(result);
          
          }else{
            toast.warning("No Data Found")
            setTIsShow(true);
          }

         
        });
    }else{
      toast.warning("Please Enter all the required fields")
     
      setTIsShow(true);
    }
    
  }




  const onInputChange = e => {
    debugger
    setInitialData({ ...initialData, [e.target.name]: e.target.value });

};



const loadItem = (row, tocolor) => {
  debugger
  var buyer = selectedBuyer.value;
  var season = row.toseasonid;
  var style = row.tostyle;
  // var color =row.model;
  var color = tocolor;
  var itemid =row.itemCode;
  var itemcolor =row.ItemColorId;
  var requDetailsid = row.requirementsheetdetailid;

  instance.post(`Grn/get_item_by_model_buyer_season_style_color/${
    encodeURIComponent(buyer)}/${
      encodeURIComponent(season)}/${
        encodeURIComponent(style)}/${
          encodeURIComponent(color)}/${
            encodeURIComponent(itemid)}/${
              encodeURIComponent(itemcolor)}`)
              .then((res) => 
  { 
   
    var result = res.data.res;
    if(result){
      setItemOption(result)
    }
    
  
  });   
};


// debugger
//     if(res.data.res.length>0){
//       setReqDetailsId(res.data.res[0].label)
//       setShowModal(true);

//       instance
//       .post(`Grn/get_strBalance_by_requidetailsid/${requDetailsid}`)
//         .then((res) => {
//           var result = JSON.parse(res.data.res);
//           if (result != null) {
//             setConsignmentData(result);

//           }else{
//             toast.warning("No Data Found")
          
//           }

         
//         });


    
//     }else{
//       toast.error("No Requirement found on that style and item");
//     }



const transferStock = (row) => {
  setBuyDateOption([]);
  setSelectedBuyDate({label:row.tobuydate,value:row.tobuydate})
  debugger
  var buyer = selectedBuyer.value;
  var season = row.toseasonid;
  var style = row.tostyle;
  // var color =row.model;
  var color =row.tocolor;
  var itemid =row.toitemid;
  var itemcolor =row.ItemColorId;
  var buydate = row.tobuydate?row.tobuydate:'0';
  var requDetailsid = row.requirementsheetdetailid;
if( (selectedBuyer.value==1 && buydate!= '0') || (selectedBuyer.value !=1) ){
  instance.post(`Grn/get_reqdetailsId_by_style_color_item_itemcolor/${
    encodeURIComponent(buyer)}/${
      encodeURIComponent(season)}/${
        encodeURIComponent(style)}/${
          encodeURIComponent(color)}/${
            encodeURIComponent(itemid)}/${
              encodeURIComponent(itemcolor)}/${
              encodeURIComponent(buydate)}`).then((res) =>
  { 
   
debugger
    if(res.data.res.length>0){
      setReqDetailsId(res.data.res[0].label)
      setShowModal(true);

      instance
      .post(`Grn/get_strBalance_by_requidetailsid/${
        encodeURIComponent(requDetailsid)}`)
        .then((res) => {
          // if(selectedBuyer.value==1){
          //   tobuydate(row);
          // };
         
          var result = JSON.parse(res.data.res);
          if (result != null) {
            setConsignmentData(result);

          }else{
            toast.warning("No Data Found")
          
          }

         
        });


    
    }else{
      toast.error("No Requirement found on that style and item");
    }
  
  });   
}else{
  toast.error("Please select a buydate and all the required fields");
}
 
};


const tobuydate =(season,style,color)=>{
  debugger
  var buyer = selectedBuyer.value;
  // var season = row.toseasonid;
  // var style = row.tostyle;
  // var coolor =row.tocolor;


  instance.post(`Grn/get_transfer_to_buydate/${
    encodeURIComponent(buyer)}/${
      encodeURIComponent(season)}/${
        encodeURIComponent(style)}/${
          encodeURIComponent(color)}`).then((res) =>
  { 
         var result = res.data.res;
         setBuyDateOption(result);
  })
}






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



  const postSaveFn = async () => {
    var grnid = 0;
      instance
      .post("Grn/Str_Inventorys_transfer_Insert", JSON.stringify({
        id: 0,
        requirementsheetdetailid: reqDetailsId,
        buydate : selectedBuyDate.label?selectedBuyDate.label:'0',
        transferqty: totalTransferYds,
        transferroll: totalTransferRoll,  
        active: 1,  
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      }))
      .then((res) => {
        grnid = parseInt(res.data.res);


        if(grnid>0){
          consignmentData.forEach((elecment) => {
          if( parseFloat(elecment.transferYds)>0 ){
            instance
            .post("Grn/Str_Fabric_Transfer_Insert", JSON.stringify({
              id: 0,
              requirementsheetdetailid: elecment.requirementsheetdetailid,
              grnId : grnid,
              transferqty: elecment.transferYds,
              transferroll: elecment.transferRoll,
              consignment: elecment.ConsignmentNo,
              invoice: elecment.InvoiceNo,
              buydate: elecment.BuyDate,
              rollno: elecment.location,
              active: 1,  
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            }))
            .then((res) => {
              // check = 1
              setShowModal(false)
            })
            .catch((error) => console.log(error))
            .finally(
              reset()
              );
            setConsignmentData([]);

          
          }
          });  
        }
       
      })
    
      setTimeout(function(){
        toast.success(`You have successfully transfeded: ${totalTransferYds} (yds)`)
      }, 2000); 
    
   
    
    };
    


  const resetForm = (e) => {
   setInitialData({invoiceNumber: "",
   consignmentNumber: "",
   challanNumber: "",
    lcNumber: "",  });
    setSelectedItemGroup({ label : "", value: ""});
    setSelectedFilterBuyDate({ label : "", value: ""});
    setFilterBuyDateOption([]);
    setSelectedBuyer({ label : "", value: ""});
    setSelectedSeason({ label : "", value: ""});
    setSelectedStyle({ label : "", value: ""});
    setData([]);
    setConsignmentData([]);
    setTotalTransferRoll(0);
    setTotalTransferYds(0);
    setData2([]);
    setNewData([]);
    setTIsShow(true);
  };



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
    // {
    //   title: "Buyer",
    //   field: "buyer",
    //   width: 150,
    //   filtering: false,
    // },

    {
      title: "From Season",
      field: "season",
      width: 150,
      filtering: false,
    },

    {
      title: "To Season",
      field: "toseason",
      width: 150,
      filtering: false,

      render: (props, olddata) => {
        return (
          <Controller
          control={control}
          name="seaspmid"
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
              // styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
              getOptionLabel={(e) => e.label}
              getOptionValue={(e) => e.value}
             
              options={seasonOption ? seasonOption : []}
              onChange={(val) => {
                onChange(
                  handleChangeToSeason(val.value),
                  (val.value, val.label),
                  
                  (props.toseasonid = val.value),
                  (props.toseason = val.label),

                  (props.tostyleid = 0),
                  (props.tostyle = ''),
                  (props.tocolorid = 0),
                  (props.tocolor = '')

                  
                );
                setData((data)=>[...data])
              }
              }            
              value={{
                label: props.toseason,
                value: props.toseasonid,
              }}
            />
          )}
          rules={{ required: "Please Select" }}
        />
        )
     
      },

    },

    {
      title: "From Style",
      field: "style",
      width: 150,
      filtering: false,
    
    },

    {
      title: "To Style",
      field: "style",
      width: 150,
      filtering: false,
      render: (props, olddata) => {
        return (
          <Controller
          control={control}
          name="seaspmid"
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
             
              options={toStyleOption ? toStyleOption : []}
              onChange={(val) => {
               
                onChange(
                  handleChangeToStyle(props.BuyerId, props.toseasonid, val.label),
                  (val.value, val.label),
                  
                  (props.tostyleid = val.value),
                  (props.tostyle = val.label),
                  (props.tocolorid = 0),
                  (props.tocolor = '')
                );
                setData((data)=>[...data])
              }
              }            
              value={{
                label: props.tostyle,
                value: props.tostyleid,
              }}
             
            />
          )}
          rules={{ required: "Please Select" }}
        />

        );
      },

    },

   

    {
      title: "PDM/Item Code",
      field: "itemCode",
      width: 150
    },

    {
      title: "Item",
      field: "item",
      width: 150
    },

    {
      title: "Fabric Colour",
      field: "itemcolor",
      width: 150
    },

    {
      title: "Color/Model",
      field: "model",
      width: "250px !important"
     
    },
    {
      title: "To Color/Model",
      field: "style",
      width: 150,
      filtering: false,
      render: (props, olddata) => {
        return (
          <Controller
          control={control}
          name="seaspmid"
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
             
              options={toColorOption ? toColorOption : []}
              onChange={(val) => {
                loadItem(props, val.label);
                onChange(
                  tobuydate(props.toseasonid,props.tostyle,val.label),
                  (val.value, val.label),
                  
                  (props.tocolorid = val.value),
                  (props.tocolor = val.label)
                );
                setData((data)=>[...data])
              }
              }            
              value={{
                label: props.tocolor,
                value: props.tocolorid,
              }}
             
            />
          )}
          rules={{ required: "Please Select" }}
        />

        );
      },

    },

    {
      title: "To Buydate",
      field: "tobuydate",
      width: 150,
      filtering: false,
      render: (props, olddata) => {
        return (
          <Controller
          control={control}
          name="seaspmid"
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
             
              options={buyDateOption ? buyDateOption : []}
              onChange={(val) => {
               
                onChange(
                
                  (val.value, val.label),
                  
                  (props.tobuydateid = val.value),
                  (props.tobuydate = val.label),
               
                );
                setData((data)=>[...data])
              }
              }            
              value={{
                label: props.tobuydate,
                value: props.tobuydateid,
              }}
             
            />
          )}
          rules={{ required: "Please Select" }}
        />

        );
      },

    },

    {
      title: "To Item",
      field: "item",
      width: 150,
      filtering: false,
      render: (props, olddata) => {
        return (
          <Controller
          control={control}
          name="seaspmid"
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
             
              options={itemOption ? itemOption : []}
              onChange={(val) => {
               
                onChange(
                  
                  (val.value, val.label),
                  
                  (props.toitemid = val.value),
                  (props.toitem = val.label)
                );
                setData((data)=>[...data])
              }
              }            
              value={{
                label: props.toitem,
                value: props.toitemid,
              }}
             
            />
          )}
          rules={{ required: "Please Select" }}
        />

        );
      },

    },


    {
      title: "UOM",
      field: "uom",
      width: 150,
      filtering: false
      
    },       
    {
      title: "Available Qty(yds)",
      field: "BalanceQty",
      width: 150,
      filtering: false,
    },
   
   
    {
      title: "Available Roll",
      field: "BalanceRoll",
      width: 150,
      filtering: false
    },

   
    {
      title: "Action",
      width: 150,
      filtering: false,
      render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
           
            {(row.toitem != '' && row.toitem != undefined ) && (
              <button
                className="btn btn-warning rounded-0"
                 onClick={() => transferStock(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-paper-plane"></i>Transfer
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },

  ];

  var consignmentColumn = [
    {

      title: "id",
      field: "sl",
      filtering: false,
      hidden:true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "BuyDate",
      field: "BuyDate",
      width: 150,
      filtering: false,
    },

   
// {
//   title: "To BuyDate",
//   field: "tobuydate",
//   width: 150,
//   filtering: false,
//   render: (props, olddata) => {
//     return (
//       <Controller
//       control={control}
//       name="seaspmid"
//       render={({ onChange, value, label, name, ref }) => (
//         <Select
//           classNamePrefix="select"
//           cacheOptions
//           defaultOptions
//           styles={{
//             menu: (provided) => ({
//               ...provided,
//               zIndex: 9999,
//               backgroundColor: "white",
//               color: "black",
//             }),
//           }}
         
//           getOptionLabel={(e) => e.label}
//           getOptionValue={(e) => e.value}
         
//           options={buyDateOption ? buyDateOption : []}
//           onChange={(val) => {
           
//             onChange(
             
//               (val.value, val.label),
              
//               (props.tobuydateid = val.value),
//               (props.tobuydate = val.label),
              
//             );
//             setConsignmentData((data)=>[...data])
//           }
//           }            
//           value={{
//             label: props.tobuydate,
//             value: props.tobuydateid,
//           }}
         
//         />
//       )}
//       rules={{ required: "Please Select" }}
//     />

//     );
//   },

// },

    // {
    //   title: "Invoice",
    //   field: "InvoiceNo",
    //   width: 150,
    //   filtering: false,
    // },
    // {
    //   title: "Consignment",
    //   field: "ConsignmentNo",
    //   width: 150,
    //   filtering: false,
    // },
   
    
    {
      title: "Balance (yds)",
      field: "BalanceQty",
      width: 150,
      filtering: false,
    },
    {
      title: "Balance Roll",
      field: "BalanceRoll",
      width: 150,
      filtering: false,
    },


    {
      title: "Transfer Qty(yds)",
      field: "transferYds",
      width: 150,
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.transferYds  || ""}
            defaultValue={props.transferYds  || ""}
            min="0"
            onChange={(e) => {
              debugger
        
                if (props.BalanceQty>= parseFloat(e.target.value)) {
                  props.transferYds = parseFloat(e.target.value);   
                  setConsignmentData((data) => [...data]);             
                }else{
                  props.transferYds = parseFloat(props.BalanceQty);  
                  setConsignmentData((data) => [...data])
                  toast.error(
                    "Transfer Qty cannot be greated then Balance Qty"
                  );
                }
              
                var total = 0;
                consignmentData.forEach((e) => {
                  var totalyds = e.transferYds ? e.transferYds : 0;
                  total = parseFloat(total) + parseFloat(totalyds);
                });
                setTotalTransferYds(parseFloat(total));

            }}
          />
        );
      },


    },


    {
      title: "Transfer Roll",
      field: "transferRoll",
      width: 150,
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            
            style={inputStyle}
          
            defaultValue={props.transferRoll}
            value={props.transferRoll}
            key={props.sl}
            min="0"
            onChange={(e) => {

              
                if (props.BalanceRoll>= parseFloat(e.target.value)) {
                  props.transferRoll = parseFloat(e.target.value);    
                  setConsignmentData((data) => [...data])            
                }else{
                  props.transferRoll = props.BalanceRoll;    
                  setConsignmentData((data) => [...data])
                  toast.error(
                    "Transfer Roll cannot be greated then Balance Roll"
                  );
                }

                var total = 0;
                consignmentData.forEach((e) => {
                  var totalroll = e.transferRoll ? e.transferRoll : 0;
                  total = parseFloat(total) + parseFloat(totalroll);
                });
                setTotalTransferRoll(parseFloat(total));
              

            }}
          />
        );
      },


    },

  ]
 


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
                                                                    // handleChangeStyle(e.value,'0','0');
                                                                    // getBuyDate(e.value,'0')
                                                                   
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
                                    <label className="col-md-4  control-label required">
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
                                                                    loadFilterBuyDate(e.label);
                                                                    setSelectedStyle({ label: e.label,  value: e.value });
                                                           
                                                                 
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
                        <div hidden={selectedBuyer.value==1?false:true} className="form-group col-md-3">
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-4  control-label">
                                        Buy Date:
                                    </label>
                                    <div className="col-md-8 ">
                                        <Controller 
                                            control={control}
                                            name="seasonid"
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={filterBuyDateOption}
                                                        onChange={(e) =>  {
                                                                    setSelectedFilterBuyDate({ label: e.label,  value: e.value });
                                                           
                                                                 
                                                                }}
                                                        value={{ value: selectedFilterBuyDate.value, label: selectedFilterBuyDate.label }}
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
                                        Item Category:
                                    </label>
                                    <div className="col-md-8 ">
                                    <Controller
                                    render={() => (
                                      <Select
                                        styles={{
                                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                        }}
                                        options={itemGroupData}
                                        onChange={(e) => {
                                          setSelectedItemGroup({
                                            label: e.label,
                                            value: e.value,
                                          });
                                         
                                        }}
                                        value={{
                                          value: selectedItemGroup.value,
                                          label: selectedItemGroup.label,
                                        }}
                                      />
                                    )}
                                    name="itemgroupid"
                                    control={control}
                                    ref={register({ required: true })}
                  />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={selectedBuyer.value==1?"form-group col-md-3":"form-group col-md-12"} >
          <div className={selectedBuyer.value==1?"pull-left":"pull-right"}  style={{ marginRight: ".5em" }}>

          <button className="btn btn-primary" onClick={getListForTransfer}>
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
      options={{
       filtering: true,
        selection: false,      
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
        // position: "sticky",   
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
       minBodyHeight: "500px",
       maxBodyHeight: "700px",
      //  overflowY: "inherit",
      //  overflowX: "inherit",
      //  actionsColumnIndex: -1,
      //  addRowPosition: "first",
      
     
     }}

   

    />
      </Grid>
    </Grid>

    {/* <div>
      <div className="form-row">
        <div className="form-group col-md-12">
          <div className="pull-right" style={{ marginRight: "1.5em" }}>
            <button
              className="btn btn-primary"
            
              onClick={AddItemToList}
             
            >
              {" "}
              <i className="fa fa-floppy-o "></i>
              Add to List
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
    </div> */}
      </div>
): (
   isShow==false?(
    <LoaderBar />
  ):null
 
)}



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


 
 <Modal
      show={showModal}

      dialogClassName="fullscreen-modal"
    >
      <Modal.Header closeButton style={{ backgroundColor: "rgb(5 140 17)" }}>
        <Modal.Title>
          <h1 style={{ color: "white", fontWeight: "bold" }} className="text-center p-0">
            <u>Available Balance</u>
          </h1>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ height: 'calc(100vh - 200px)', overflowY: 'auto' }}>
          <Grid container spacing={1}>
 <Grid item xs={12}>
     <MaterialTable
             columns={consignmentColumn}
             title={'Detail List'}
             icons={tableIcons}
              data={consignmentData}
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
                 selection: false,
                 showTitle: false,
                 toolbar: false,
                 search: false,
                 paging: false,
     
                 headerStyle: {
                   position: "static",
                   top: "0",
                   backgroundColor: "#3c8dbc",
                   color: "#fff",
     
                   height: 10,
                   width: 10,
                   fontSize: "12px",
                   overflow: "hidden",
                   textAlign: "center",
                 },
                 cellStyle: {
                   color: "#000000",
                   height: 25,
                   width: 5,
                   padding: 2,
                   textAlign: "center",
                 },
                 rowStyle: {
              
                   height: 25,
                   padding: 2,
                 },
                 width: "600px",
                 maxBodyHeight: "2000px",
                 overflowY: "inherit",
                 overflowX: "inherit",
                 actionsColumnIndex: -1,
                 addRowPosition: "first",
               }}
          
             />
         </Grid>
</Grid>
      </Modal.Body>
      <Modal.Footer>
        <label style={{ fontWeight: "bold", color: "blue", marginRight: "55px" }}>
          Total Yds: {totalTransferYds}
        </label>
        <label style={{ fontWeight: "bold", color: "blue", marginRight: "55px" }}>
          Total Roll: {totalTransferRoll}
        </label>
        <Button variant="primary" onClick={postSaveFn}>
          Transfer
        </Button>
        <Button variant="danger" onClick={(e) => { setShowModal(false); setConsignmentData([]) }}>
          Close
        </Button>
        <Button variant="danger" onClick={(e) => { setShowModal(false); setConsignmentData([]) }}>
          Reset
        </Button>
      </Modal.Footer>
    </Modal>

  </>
  );
}

export default FabricStockTransferCreate;
