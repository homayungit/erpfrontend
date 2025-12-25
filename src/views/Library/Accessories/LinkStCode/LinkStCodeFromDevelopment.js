import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory,useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
 import StCodeCreate from "../GenerateAccessoriesCode/AccessoriesCodeCreate";
//import StCodeCreate from "../StCodeGenerate/StCodeCreate";
require("./styles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function LinkStCodeFromDevelopment() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  //debugger
  const { buyer,season,style,r3code,color } = useParams();
  console.log(buyer,season,style,r3code,color)
  const classes = useStyles();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);
  const [childData, setChildData] = React.useState('');

   let stcodeData = ''
   //let rowIndex = 0
    const [rowIndex, setRowIndex] = React.useState(0);

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "38px",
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

  const childToParent = (childdata) => {
    debugger
    // setFabricData
    fabricData[rowIndex].stcode = childdata;
    setFabricData([...fabricData]);
     setStCodeModal(false)
    stcodeData = childdata
    console.log("Value--"+childdata)
    setChildData(childdata)
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [stCodeModal, setStCodeModal] = useState(false);
  const globalValue = useContext(GlobalValue);
  const [currentDate, setCurrentDate] = useState(null);
  const [requisitionDate, setRequisitionDate] = useState();
  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: 0,
  });
  const [r3ColorCodeOption, setR3ColorCodeOption] = useState([]);
  const [selectedR3ColorCode, setSelectedR3ColorCode] = useState({ label: "", value: 0 });


  const [sizeDetailsData, setSizeDetailsData] = useState([]);
  const [gridDetailData, setGridDetailData] = useState([]);
  const [gridDetailDataToShow, setGridDetailDataToShow] = useState([]);

  const [fabricData, setFabricData] = useState([]);
  const [accessoriesData, setAccessoriesData] = useState([]);
  const [legalItemData, setLegalItemData] = useState([]);
  const [packingItemData, setPackingItemData] = useState([]);
  const [additionalData, setAdditionalData] = useState([]);

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });

  const [collectionbuyerid, setCollectionbuyerid] = useState('');
  const [r3_model_color_code, setr3_model_color_code] = useState('');
  const [stcode, setStcode] = useState('');
  const [fabgridvalue_colorname, setFabgridvalue_colorname] = useState('');
  const [dsmcode, setDsmcode] = useState('');
  const [fabric_model_pdm_sundrisecode, setFabric_model_pdm_sundrisecode] = useState('');
  const [fabitem_color_pantoncode, setFabitem_color_pantoncode] = useState('');

  const [component_description, setComponent_description] = useState('');
  const [consumption, setConsumption] = useState('');
  const [createddate, setCreateddate] = useState('');
  const [updateddate, setUpdateddate] = useState('');
  const [remarks, setRemarks] = useState('');
  const [addToListDiv, setAddToListDiv] = useState(true);


  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [qty, setQty] = useState(null);


  const [sampleOption, setSampleOption] = useState();
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState();
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [placementOption, setPlacementOption] = useState([]);
  const [selectedPlacement, setSelectedPlacement] = useState({ label: "", value: 0 });

  const [gridValueOption, setGridValueOption] = useState([]);
  const [selectedGridValue, setSelectedGridValue] = useState({ label: "", value: 0 });


  const [data, setData] = useState([]);

  const [sizeData, setSizeData] = useState([]);
  const [colorid, setColorId] = useState(0);
  const [collectionMasterId, setCollectionMasterId] = useState(0);
  const [collectionDetailId, setCollectionDetailId] = useState(0);
  const [selectedSizeDate, setSelectedSizeDate] = useState([]);
  const [colorName, setColorName] = useState('');
  const [colorCode, setcolorCode] = useState('');

  const [image, setImage] = useState([]);
  useEffect(() => {
    // loadSize(5889)
    // loadPlacement();
    loadBuyerOptions();
    loadSampleType();
    loadYear();
    loadGmtColor('0');
    initialLoadOptions();
    getPolyDate();
    loadItemGroupOptions();

    loadDetailsData(buyer, season, style, r3code, color)
  }, []);



  const loadR3ColorCode = (buyer,season, style, search) => {
    instance
    .post(`materialcollection/get_gmtr3_colorcode/${
      encodeURIComponent(buyer)}/${
        encodeURIComponent(season)}/${
          encodeURIComponent(style)}/${
            encodeURIComponent(search)}`)
      .then((res) => setR3ColorCodeOption(res.data.res));
  };


  const loadDetailsData = (buyer, season, style, r3code, color) => {

    if (buyer && r3code && season) {
      setCollectionMasterId(0);
      setCollectionDetailId(0);
      // var colorid = color;
     
      // var colorid = 0;
      // if (selectedColor.value > 0) {
      //   setColorId(selectedColor.value)
      //   colorid = selectedColor.value
      // } else {
      //   var masterData = {};
      //   masterData.id = 0;
      //   masterData.colorname = color ? color : '';
      //   masterData.remarks = '';
      //   masterData.active = 1;

      //   const master = { ...masterData, ...globalValue };

      //   debugger;
      //   instance
      //     .post("materialcollection/CreateUpdateColor", JSON.stringify(master))
      //     .then((res) => {
      //       var res = parseInt(res.data.res)
      //       setColorId(res)
      //       colorid = res;
      //     })
      // }


     // if (colorid > 0) {
      var r3codes=  decodeURIComponent(r3code);
      var colors=  decodeURIComponent(color);

        setFabricData([]);
        setAccessoriesData([]);
        setLegalItemData([]);
        setPackingItemData([]);
        setAdditionalData([]);
        debugger

        setAddToListDiv(false);

        instance
          .post(`materialcollection/get_existingdata_by_style/${
            encodeURIComponent(buyer)}/${
              encodeURIComponent(season)}/${
                encodeURIComponent(style)}/${
                  encodeURIComponent(r3codes)}/${
                    encodeURIComponent(colors)}`)
          .then((res) => {
            var result = JSON.parse(res.data.res);
            if(result){
              setSelectedBuyer({label:result[0].buyer, value:result[0].buyerid});
              setSelectedBrand({label:result[0].brand, value:result[0].brandid});
              setSelectedSeason({label:result[0].season, value:result[0].seasonid});
              setSelectedStyle({label:result[0].style, value:result[0].styleid});
              setSelectedColor({label:result[0].color, value:result[0].gmtcolorid});
              setSelectedR3ColorCode({label:r3codes, value:r3codes});
              setGridDetailData(result);
              setCollectionMasterId(result[0].collectionid?result[0].collectionid:0);
              var fab = [];
              var access = [];
              var lgl = [];
              var pack = [];
              var addit = [];
  
              result.forEach((e) => {
                if (e.itemid == 1) {
                  fab.push(e);
                } else if (e.itemid == 2) {
                  access.push(e);
                } else if (e.itemid == 3) {
                  lgl.push(e);
                } else if (e.itemid == 4) {
                  pack.push(e);
                } else {
                  addit.push(e);
                }
              })
              setFabricData(() => [...fab]);
              setAccessoriesData(() => [...access]);
              setLegalItemData(() => [...lgl]);
              setPackingItemData(() => [...pack]);
              setAdditionalData(() => [...addit]);
            }
            
          });


     // }


    }

    else {

      toast.error("Please select all the required fields")
    }
  }

  const loadItemGroupOptions = () => {
    setSelectedItemGroup({ label: "", value: 0 });
    instance
      .post("materialcollection/get_ItemName")
      .then((res) => setItemGroupData(res.data.res));
  };

  const initialLoadOptions = () => {
    debugger
    instance
      .post("Common/GetDropDownItemUOM")
      .then((res) => {
        var result = res.data.res;
        // var measurement = result.filter(element => {
        //   return element.label == 'INCH' || element.label == 'CM';
        // });
        // console.log(measurement);
        setItemUOMData(result)
      });

  };



  const getPolyDate = () => {
    debugger
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());
    let hourmin = d.toLocaleTimeString();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    const reqDate = `${day}-${month}-${year}-${hourmin}`;
    const datetime = `${year}-${month}-${day}`;
    // setRequisitionDate(today);
    setRequisitionDate(reqDate);
    setCurrentDate(today);


  };


  const loadGmtColor = (search) => {
    instance
      .post(`materialcollection/get_gmtcolor/${
        encodeURIComponent(search)}`)
      .then((res) => setColorOption(res.data.res));
  };




  const loadPlacement = () => {
    return instance
      .post(`materialcollection/get_PlacementName`)
      .then((res) => {
        var result = res.data.res

        setPlacementOption(res.data.res);

      });
  };



//   const addDetailsToList = async () => {
//     debugger
// var placementId = 0;

//  if(selectedPlacement.value ==0){
//   var masterData = {};
//   masterData.id = selectedPlacement.value ? selectedPlacement.value : 0;
//   masterData.placement_partname = selectedPlacement.label ? selectedPlacement.label : '';
//   masterData.remarks = '';
//   masterData.active = 1;
//   const master = { ...masterData, ...globalValue };
//   await instance
//     .post("materialcollection/CreateUpdatePlacement", JSON.stringify(master))
//     .then((res) => {
//       var res = parseInt(res.data.res);
//       placementId = res;
//     })
//     .catch((error) => console.log(error));
//     }else{
//       placementId = selectedPlacement.value;
//     }
   



// if(placementId>0){



//   if (selectedItemGroup.value &&  fabitem_color_pantoncode && fabric_model_pdm_sundrisecode && fabitem_color_pantoncode && component_description && selectedItemUOM.value && selectedGridValue.label && consumption >0) {
 
//     var sizeDetails = []
//     sizeData.forEach((e) => {
//       if (e.defaultCheck == 1) {
//         sizeDetails.push(e.size)
//       }
  
//     })
  
//     let sizelist = sizeDetails.map(x => x).join(", ");
  
//     console.log(sizelist)
  
//     setSizeData([]);
//     debugger
//     var tableRowData2 = {};


//   //   const found = styleTypeDetailData.some(
//   //     (el) =>
//   //       el.styletypeid == selectedItem.value &&  el.gmttypeid ==selectedGmtType.value &&  el.gmtsubtypeid == selectedGmtSubType.value
//   //   );

//   //   if (!found) {

//   tableRowData2.id = collectionDetailId?collectionDetailId:0;
//   tableRowData2.stcode = stcode;
//   tableRowData2.itemid = selectedItemGroup.value;
//   tableRowData2.itemname = selectedItemGroup.label;
//   // tableRowData2.placement_partid = selectedPlacement.value;
//   // tableRowData2.placement_partname = selectedPlacement.label;
//   tableRowData2.placement_partid = placementId;
//   tableRowData2.placement_partname = selectedPlacement.label;
//   tableRowData2.fabitem_color_pantoncode = fabitem_color_pantoncode ? fabitem_color_pantoncode : '';
//   tableRowData2.fabgridvalue_colorname = selectedGridValue.label ? selectedGridValue.label : '';
//   tableRowData2.dsmcode = dsmcode ? dsmcode : '';
//   tableRowData2.fabric_model_pdm_sundrisecode = fabric_model_pdm_sundrisecode;
//   tableRowData2.component_description = component_description ? component_description : '';
//   tableRowData2.consumption = consumption ? consumption : 0;
//   tableRowData2.uomid = selectedItemUOM.value;
//   tableRowData2.uom = selectedItemUOM.label;
//   tableRowData2.createddate = createddate ? createddate : null;
//   tableRowData2.updateddate = updateddate ? updateddate : null;
//   tableRowData2.sizelist = sizelist ? sizelist : '';
//   tableRowData2.remarks = remarks ? remarks : '';
//   tableRowData2.active = 1;


// if(collectionDetailId>0){

//   if (tableRowData2.itemid == 1) {
//     debugger
//     const objIndex = fabricData.findIndex((el => el.id == collectionDetailId));
//           console.log(objIndex);
//           fabricData[objIndex] = tableRowData2

//     setFabricData([...fabricData]);
//   } else if (tableRowData2.itemid == 2) {
//     const objIndex = accessoriesData.findIndex((el => el.id == collectionDetailId));
//     accessoriesData[objIndex] = tableRowData2

//     setAccessoriesData([...accessoriesData]);
//   } else if (tableRowData2.itemid == 3) {
//     const objIndex = legalItemData.findIndex((el => el.id == collectionDetailId));
//     legalItemData[objIndex] = tableRowData2

//     setLegalItemData([...legalItemData]);
//   } else if (tableRowData2.itemid == 4) {
//     const objIndex = packingItemData.findIndex((el => el.id == collectionDetailId));
//     packingItemData[objIndex] = tableRowData2

//     setPackingItemData([...packingItemData]);
//   } else {
//     const objIndex = additionalData.findIndex((el => el.id == collectionDetailId));
//     additionalData[objIndex] = tableRowData2

//     setAdditionalData([...additionalData]);
//   }

//   const objIndex2 = gridDetailData.findIndex((el => el.id == collectionDetailId));
//         gridDetailData[objIndex2] = tableRowData2

//         setGridDetailData([...gridDetailData]);
// }else{

//   setGridDetailData([...gridDetailData, tableRowData2]);

//   if (tableRowData2.itemid == 1) {
//     setFabricData([...fabricData, tableRowData2]);
//   } else if (tableRowData2.itemid == 2) {
//     setAccessoriesData([...accessoriesData, tableRowData2]);
//   } else if (tableRowData2.itemid == 3) {
//     setLegalItemData([...legalItemData, tableRowData2]);
//   } else if (tableRowData2.itemid == 4) {
//     setPackingItemData([...packingItemData, tableRowData2]);
//   } else {
//     setAdditionalData([...additionalData, tableRowData2]);
//   }
// }




//   setGridDetailDataToShow(() => [...fabricData, ...accessoriesData, ...legalItemData, ...packingItemData, ...additionalData])

//   setSizeDetailsData([]);
//   // setSizeData(() => selectedSizeDate);
//   loadSize(selectedStyle.value);
//   setSelectedItemGroup({ label: '', value: 0 });
//   setSelectedPlacement({ label: '', value: 0 });
//   setSelectedGridValue({ label: "", value: 0 });
//   setSelectedItemUOM({ label: "", value: 0 });
//   setStcode('');
//   setFabgridvalue_colorname('');
//   setDsmcode('');
//   setFabric_model_pdm_sundrisecode('');
//   setFabitem_color_pantoncode('');
//   setComponent_description('');
//   setConsumption('');
//   setCreateddate('');
//   setUpdateddate('');
//   setRemarks('');
//   setCollectionDetailId(0);


//   }
//   else{
//     toast.error(`Please select all the required fields`);
//   }


//   // } else {
//   //   toast.error(`This carton is not assort carton`);
//   // }



// }
    
//   }



  const loadSize = (styleid) => {
    return instance
      .post(`materialcollection/get_sizelist_by_styleid/${
        encodeURIComponent(styleid)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setSizeData(result);
        setSelectedSizeDate(result);

      });
  };



  const loadSampleType = () => {
    instance
      .post("sample/get_sampletype")
      .then((res) => setSampleOption(res.data.res));
    setSelectedSample({ label: "", value: 0 });
    // setData([]);
  };

  const loadYear = () => {
    debugger;
    // var currentYear = new Date().getFullYear();
    var currentYear = 2024;
    var yearVal = 0;
    instance.post("sample/get_year").then((res) => {
      setYearOption(res.data.res);
      var details = res.data.res;

      var year = details.filter((x) => x.label == currentYear);
      yearVal = year[0].value;
      setSelectedYear({ label: currentYear, value: yearVal });
    });

    // setData([]);
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
    setData([]);
  };

  const loadBrand = (buyerId) => {
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(`Common/Get_Brand_By_Buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };



  const handleChangeBuyer = (buyer, year) => {
    debugger
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);

    var buyer = buyer;
    var year = year;
    instance
       .post(`sample/get_all_seasonbybuyer_season/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(year)}`)
      .then((res) => setSeasonOption(res.data.res));

    setData([]);
  };

  const handleChangeSeason = (buyer, brand, season, sampletype) => {
    debugger;

    setStyleOption([]);

    // var buyer = selectedBuyer.value;
    // var season = season;

    instance
      .post(
        `sample/get_all_stylelist/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(brand)}/${
                encodeURIComponent(sampletype)}`
      )
      .then((res) => {
        // var style = res.data.res;
        // style.unshift({ value: 0, label: "-- All Style--" });
        setStyleOption(res.data.res);
      });
    setData([]);
  };



  const resetForm = () => {
    getPolyDate();
    reset();
    // { requisitionDate: currentDate }
    setSelectedSample({ label: "", value: 0 });
    setSelectedBrand({ label: "", value: 0 });
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setSelectedSizeDate({ label: "", value: 0 });
    setSizeData([]);
    setBrandOption([]);
    setSelectedBuyer({ label: "", value: 0 });

    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle([]);
    setSizeDetailsData([]);
    setSelectedR3ColorCode({ label: "", value: 0 });

    setGridDetailData([]);
    setSizeDetailsData([]);
    setSizeData([]);
    setCollectionbuyerid('');
    setr3_model_color_code('');
    setSelectedItemGroup({ label: '', value: 0 });
    setSelectedPlacement({ label: '', value: 0 });
    setStcode('');
    setFabgridvalue_colorname('');
    setDsmcode('');
    setFabric_model_pdm_sundrisecode('');
    setFabitem_color_pantoncode('');
    setComponent_description('');
    setConsumption('');
    setCreateddate('');
    setUpdateddate('');
    setRemarks('');
    setAddToListDiv(true);
    setGridDetailData([]);
    setFabricData([]);
    setAccessoriesData([]);
    setLegalItemData([]);
    setPackingItemData([]);
    setAdditionalData([]);
    setR3ColorCodeOption([]);
    setData([]);
    setIsSubmitDisabled(false);
  };

//   const editCollectionItem = (row, resolve, status) => {
//     debugger
// var size = [];
//    size  =  row.sizelist.split(",");
//    console.log(size);

//    sizeData.forEach((e)=>{

//     const found = size.some(
//       (el) =>
//       el.trimStart() == e.size
//     );
//     if(found){
//        e.defaultCheck = 1
//     }else{
//       e.defaultCheck = 0
//     }
//     console.log(found)

//    })

//     loadPlacement();
//     loadGridValueOption();
//     setCollectionDetailId(row.id);
//     setSelectedItemGroup({label: row.itemname, value: row.itemid});
//     setSelectedPlacement({label: row.placement_partname, value: row.placement_partid});
//     setStcode(row.stcode);
//     setDsmcode(row.dsmcode);
//     setFabric_model_pdm_sundrisecode(row.fabric_model_pdm_sundrisecode);
//     setFabitem_color_pantoncode(row.fabitem_color_pantoncode);
//     setComponent_description(row.component_description);
//     setConsumption(row.consumption);
//     setCreateddate(row.createddate);
//     setUpdateddate(row.updateddate);
//     setRemarks(row.remarks);
//     setSelectedItemUOM({label: row.uom, value: row.uomid});
//     setSelectedGridValue({label: row.fabgridvalue_colorname, value: row.Id});


//   }



  // const deleteDetailsData = (deletedData, resolve, status) => {

  

  //   debugger
  //   var userid = globalValue.userid;
  //   var adloginid = globalValue.adloginid;
  //   confirmAlert({
  //     customUI: ({ onClose }) => {
  //       return (
  //         <div className="alert alert-success">
  //           <h1>Are you sure?</h1>
  //           <p>You want to delete this record?</p>
  //           <button className="btn btn-danger" onClick={onClose}>
  //             No
  //           </button>{" "}
  //           <button
  //             className="btn btn-success"
  //             onClick={() => {
  //               if(deletedData.id>0){
  //                 instance
  //                 .post(`materialcollection/delete_collectiondetails_byid/${deletedData.id}/${userid}/${adloginid}`)
  //                 .then((res) => {
  //                   toast.error("Successfully Deleted")
  
  //                   if (deletedData.itemid == 1) {
  //                     const index = deletedData.tableData.id;
  //                     fabricData.splice(index, 1);
  //                     setFabricData([...fabricData]);
  //                   } else if (deletedData.itemid == 2) {
  //                     const index = deletedData.tableData.id;
  //                     accessoriesData.splice(index, 1);
  //                     setAccessoriesData([...accessoriesData]);
  //                   } else if (deletedData.itemid == 3) {
  //                     const index = deletedData.tableData.id;
  //                     legalItemData.splice(index, 1);
  //                     setLegalItemData([...legalItemData]);
  //                   } else if (deletedData.itemid == 4) {
  //                     const index = deletedData.tableData.id;
  //                     packingItemData.splice(index, 1);
  //                     setPackingItemData([...packingItemData]);
  //                   } else {
  //                     const index = deletedData.tableData.id;
  //                     additionalData.splice(index, 1);
  //                     setAdditionalData([...additionalData]);
  //                   }
  
  
                  
  
  //                 });
  //               }else{
  //                 if (deletedData.itemid == 1) {
  //                   const index = deletedData.tableData.id;
  //                   fabricData.splice(index, 1);
  //                   setFabricData([...fabricData]);
  //                 } else if (deletedData.itemid == 2) {
  //                   const index = deletedData.tableData.id;
  //                   accessoriesData.splice(index, 1);
  //                   setAccessoriesData([...accessoriesData]);
  //                 } else if (deletedData.itemid == 3) {
  //                   const index = deletedData.tableData.id;
  //                   legalItemData.splice(index, 1);
  //                   setLegalItemData([...legalItemData]);
  //                 } else if (deletedData.itemid == 4) {
  //                   const index = deletedData.tableData.id;
  //                   packingItemData.splice(index, 1);
  //                   setPackingItemData([...packingItemData]);
  //                 } else {
  //                   const index = deletedData.tableData.id;
  //                   additionalData.splice(index, 1);
  //                   setAdditionalData([...additionalData]);
  //                 }
  //                 toast.error("Successfully Deleted")
  //               }
            
  //               onClose();

  //             }}
  //           >
  //             Yes, Delete it!
  //           </button>
  //         </div>
  //       );
  //     },
  //   });


  // };






  // const loadItemSize = () => {
  //   return instance.post(`Grn/get_item_Size`).then((res) => {
  //     var result = res.data.res;

  //     result.unshift({ value: 0, label: "--Size--" });

  //     setItemSizeList(result);
  //   });
  // };








  var addToListColumns = [
    // {
    //   title: "ST Code",
    //   field: "stcode",
    //   width: "200px",
    //   paddingLeft: "5px"
    // },
    
    {
      title: "SF CODE",
      centre: true,
      field: "stcode",
      width: 450,
      // render: (row) => (
      //   <div className="pull-centre">
      //    <label className="btn btn-outline-success pr-2 pl-2 pt-1 pb-1"
           
      //     >{row.stcode= stcodeData}
      //     {stcodeData}
          
      //     </label>
           
      //   </div>
      // ),
    },

    {
      title: "Generate SF Code",
      width: 150,
      centre: true,
      render: (row) => (
      
          
       
        <div className="pull-centre">
            {row.stcode == '' && (
         <button className="" style={{backgroundColor:"#10ffe6f5", color:"black", fontWeight:"bolder",width:"66px", height:"22px",}}
             onClick={() => {
              debugger
              setStCodeModal(true); setRowIndex(row.tableData.id); setCollectionDetailId(row.id); setCollectionMasterId(row.collectionid); setColorName(row.fabgridvalue_colorname); setcolorCode(row.fabitem_color_pantoncode)}
            }
          >SF Code</button>
          )}
        </div>
      ),
    },

    {
      title: "Item Name",
      field: "itemname",
      width: 150,
      paddingLeft: "5px"
    },
    {
      title: "Placement/Part",
      field: "placement_partname",
      width: 150,
      paddingLeft: "5px"
    },
    {
      title: "Fab. Grid value/Color Name",
      field: "fabgridvalue_colorname",
      width: 150,
      paddingLeft: "5px"
    },

    {
      title: "DSM Code",
      field: "dsmcode",
      width: 150,
      paddingLeft: "5px"
    },

    {
      title: "Fabric/Model/PDM/ Sundrise Code",
      field: "fabric_model_pdm_sundrisecode",
      width: 150,
      paddingLeft: "5px"
    },

    {
      title: "Component/ Description",
      field: "component_description",
      width: 150,
      paddingLeft: "5px"
    },

    {
      title: "Consumption",
      field: "consumption",
      width: 150,
      paddingLeft: "5px"
    },

    {
      title: "UOM",
      field: "uom",
      width: 150,
      paddingLeft: "5px"
    },

    {
      title: "Created Date",
      field: "createddate",
      width: 150,
      paddingLeft: "5px"
    },

    {
      title: "Last Update Date",
      field: "updateddate",
      width: 150,
      paddingLeft: "5px"
    },

    {
      title: "Size List",
      field: "sizelist",
      width: 150,
      paddingLeft: "5px"
    },
    {
      title: "Comments/ Remarks",
      field: "remarks",
      width: 150,
      paddingLeft: "5px"
    },


  ];


  const postSaveFn = () => {

    // console.log(sizeDetailsData);
    // var SizeDetalsToPost = [];
    // var AdditionalDetalsToPost = [];
    // console.log(SizeDetalsToPost)
    // console.log(AdditionalDetalsToPost)



    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      colorid &&
       r3_model_color_code &&
      gridDetailData.length > 0

    ) {


      var masterData = {};
      masterData.id = collectionMasterId?collectionMasterId:0;
      // masterData.requisitiondate = requisitionDate;
      masterData.collectionbuyerid = collectionbuyerid ? collectionbuyerid : '';
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.brandid = selectedBrand.value;
      masterData.yearid = selectedYear.value;
      masterData.styleid = selectedStyle.value;
      masterData.r3_model_color_code = r3_model_color_code ? r3_model_color_code : '';
      masterData.gmtcolorid = colorid;
      masterData.remarks = remarks ? remarks : '';
      masterData.active = 1;
      // masterData.detailsData = gridDetailData;
      masterData.detailsData = [...fabricData,...accessoriesData,...legalItemData,...packingItemData,...additionalData];

      const master = { ...masterData, ...globalValue };

      console.log(data);
      debugger;
      instance
        .post("materialcollection/MaterialCollectionEntity", JSON.stringify(master))
        .then((res) => {
          var res = parseInt(res.data.res)

          var delayInMilliseconds = 1000; //1 second
          toast.success("Successfully Saved");
          setTimeout(function () {
            backToList();
            resetForm();
          }, delayInMilliseconds);



        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the Required fields");
      setIsSubmitDisabled(false);
    }
  };




  const handleRowDelete = (deletedData, resolve, status) => {
    if (status == "size") {
      const dataDelete = [...sizeDetailsData];
      const index = deletedData.tableData.id;

      dataDelete.splice(index, 1);

      setSizeDetailsData([...dataDelete]);
      resolve();
    }
  };


  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">

          

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          handleChangeBuyer(e.value, selectedYear.label);
                          loadBrand(e.value);

                          setSelectedBuyer({ label: e.label, value: e.value });



                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={gridDetailData.length > 0 && true}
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





            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Brand:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={brandOption}
                        onChange={(e) => {
                          // handleChangeBuyer(e.value);
                          setSelectedBrand({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
                        isDisabled={gridDetailData.length > 0 && true}
                      />
                    )}
                    name="brandid"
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
                  <label className="col-md-4  control-label">Year:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            handleChangeBuyer(selectedBuyer.value, e.label);
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle([]);
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                          isDisabled={gridDetailData.length > 0 && true}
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
                            // loadOrderType(selectedBuyer.value, e.value)
                            handleChangeSeason(
                              selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : '0',
                              e.value,
                              selectedSample.value

                            );
                            // loadSize(e.value);

                            setSelectedStyle([]);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled={gridDetailData.length > 0 && true}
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
                <div
                  className="row form-group"
                >
                  <label className="col-md-4  control-label required">Style :</label>

                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            loadSize(e.value);
                            loadR3ColorCode(selectedBuyer.value, selectedSeason.value, e.value,'0');
                            setSelectedSizeDate({ label: '', value: 0 });
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          isDisabled={gridDetailData.length > 0 && true}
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
                  <label className="control-label required">GMT. R3/Model/Color Code:</label>
                </div>
                <div className="col-md-8">
                <Autocomplete
                    id={"combo-box-demo"}
                    freeSolo
                    autoComplete
                    includeInputInList
                    value={{
                      value: selectedR3ColorCode.value
                        ? selectedR3ColorCode.value
                        : "",
                      label: selectedR3ColorCode.label
                        ? selectedR3ColorCode.label
                        : "",
                    }}
                    options={r3ColorCodeOption ? r3ColorCodeOption : []}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, val) => {
                      if (val) {
                       // reloadList();
                        setSelectedR3ColorCode({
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
                        loadR3ColorCode(selectedBuyer.value, selectedSeason.value, selectedStyle.value,value);
                        setSelectedR3ColorCode({
                          label: value,
                          value: 0,
                        });
                      } else {
                        loadR3ColorCode(selectedBuyer.value, selectedSeason.value, selectedStyle.value,'0');
                        setSelectedR3ColorCode({ label: "", value: 0 });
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
                    disabled  
                  />

                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Gmt Color Name:</label>
                </div>
                <div className="col-md-8 ">

                  {/* <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={colorOption}
                        onChange={(e) => {
                          setSelectedColor({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedColor.value,
                          label: selectedColor.label,
                        }}
                      />
                    )}
                    ref={register}
                  /> */}

                  <Autocomplete
                    id={"combo-box-demo"}
                    freeSolo
                    autoComplete
                    includeInputInList
                    value={{
                      value: selectedColor.value
                        ? selectedColor.value
                        : "",
                      label: selectedColor.label
                        ? selectedColor.label
                        : "",
                    }}
                    options={colorOption ? colorOption : []}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, val) => {
                      if (val) {
                        setSelectedColor({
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
                        loadGmtColor(value);
                        setSelectedColor({
                          label: value,
                          value: 0,
                        });
                      } else {
                        loadGmtColor('0');
                        setSelectedColor({ label: "", value: 0 });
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
                    disabled
                  />



                </div>
              </div>
            </div>





            <div className="form-group col-md-12">
              <div className="pull-right">
{/* 
                <button
                  className="btn btn-danger pull-right"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button> */}

                {/* <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-warning pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button> */}

                {/* <button
                  type="button"


                  onClick={() => {
                    loadDetailsData(selectedBuyer.value, selectedSeason.value, selectedStyle.value?selectedStyle.value:'0', selectedR3ColorCode.label, selectedColor.label?selectedColor.label:'0')


                  }}

                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-search"> </i> Search{" "}
                </button> */}

                {/* {gridDetailData.length > 0 && (
                  <button
                    type="button"
                    onClick={postSaveFn}
                    className="btn btn-primary pull-right"
                    style={{ height: "30px", paddingTop: "5px" }}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    {" "}
                    <i className="fa fa-save"> </i> Submit{" "}
                  </button>
                )} */}



              </div>
            </div>
            {/* </div> */}
          </div>
        </div>

        {/* <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab
              style={{
                backgroundColor: "#e6f2ff",
                fontWeight: "bolder",
                fontSize: "16px",
              }}


              {...a11yProps(0)}
            />

          </Tabs>
        </AppBar> */}
       
        {/* <TabPanel  hidden={addToListDiv}  value={value} index={0} dir={theme.direction}> */}
          <div className="form-row">

          




            


           
          {/* style={{ borderTop: "5px solid black", paddingTop: "10px" }} */}

            {fabricData.length > 0 ? (

              <div className="form-group col-md-12" >
                <h2>Fabric Items</h2>
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable

                        icons={tableIcons}
                        columns={addToListColumns}
                        data={fabricData}
                        options={{
                          filtering: false,
                          selection: false,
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
                            height: 25,
                            textAlign: "center",
                            fontWeight: "boalder",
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
                </div>
              </div>
            ) : (
              ""
            )}



          </div>



        {/* </TabPanel> */}

  <React.Fragment>
        <Modal
          show={stCodeModal}
          // onHide={handleCloseMeasurement}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setStCodeModal(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Generate SF Code</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
          
          <StCodeCreate  childToParent={childToParent} collectionMasterid={collectionMasterId} collectionDetailsId={collectionDetailId} colorName={colorName} colorCode={colorCode}/>

          </Modal.Body>
          
        </Modal>

      </React.Fragment>

      </div>
    </>
  );
}
export default LinkStCodeFromDevelopment;
