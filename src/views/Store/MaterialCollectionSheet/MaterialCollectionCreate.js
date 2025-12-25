import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,
  RoundValueFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";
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
import SizeList from "src/views/Setup/Size/SizeList";
import { confirmAlert } from "react-confirm-alert";
require("./styles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleRequisitionCreate() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const classes = useStyles();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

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

  const globalValue = useContext(GlobalValue);
  const [currentDate, setCurrentDate] = useState(null);
  const [requisitionDate, setRequisitionDate] = useState();
  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: 0,
  });


  const [sizeDetailsData, setSizeDetailsData] = useState([]);
  const [gridDetailData, setGridDetailData] = useState([]);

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

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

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

  const [itemOption, setItemOption] = useState([]);
  const [selectedItem, setSelectedItem] = useState({ label: "", value: 0 });

  const [placementOption, setPlacementOption] = useState([]);
  const [selectedPlacement, setSelectedPlacement] = useState({ label: "", value: 0 });

  const [gmtSubTypeOption, setGmtSubTypeOption] = useState([]);
  const [additionalInformationOption, setAdditionalInformationOption] = useState([]);
  const [pictures, setPictures] = useState([]);




  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");
  const [model, setModel] = useState();
  const [factorySmv, setFactorySmv] = useState();

  const [styleTypeOption, setStyleType] = useState([
    { label: "New Style", value: 1 },
    { label: "Repeat Style", value: 2 },
  ]);
  const [selectedStyleType, setSelectedStyleType] = useState({
    label: "",
    value: 0,
  });

  const [itemSizeName, setItemSizeName] = useState(null);
  const [calculationParameter, setCalculationParameter] = useState(null);


  const [data, setData] = useState([]);

  const [sizeData, setSizeData] = useState([]);
  const [selectedSizeDate, setSelectedSizeDate] = useState([]);

  // const [image, setImage] = useState({ preview: "", raw: "" });
  const [image, setImage] = useState([]);
  useEffect(() => {
    loadPlacement();
    loadCompany();
    loadBuyerOptions();
    // loadItemSize();
    loadSampleType();
    loadYear();
    // loadSize("0");
    // loadItem();
    loadGmtColor("0");
    initialLoadOptions();
    getPolyDate();
    loadItemGroupOptions();
    // loadAdditionalInfo(6949,'0','0','0');
  }, []);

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
        var measurement = result.filter(element => {
          return element.label == 'INCH' || element.label == 'CM';
        });
        console.log(measurement);
        setItemUOMData(measurement)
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

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${
        encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadGmtColor = (search) => {
    instance
      .post(`sample/get_allColor/${
        encodeURIComponent(search)}`)
      .then((res) => setColorOption(res.data.res));
  };

  const loadItem = (styleid) => {

    return instance
      .post(`sample/get_styletype_bystyle/${
        encodeURIComponent(styleid)}`)
      .then((res) => {
        setItemOption(res.data.res);


      });
  };


  const loadPlacement = () => {
    return instance
      .post(`materialcollection/get_PlacementName`)
      .then((res) => {
        var result = res.data.res

          setPlacementOption(res.data.res);

      });
  };



  const loadAdditionalInfo = (styleid,styletypeid,gmttypeid,gmtsubtypeid) => {
    debugger
    return instance
      .post(`sample/get_additionalinformation_by_styleid/${
        encodeURIComponent(styleid)}/${
          encodeURIComponent(styletypeid)}/${
            encodeURIComponent(gmttypeid)}/${
              encodeURIComponent(gmtsubtypeid)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if(result){
          setAdditionalInformationOption(result);
          
        }else{
          toast.error('No additional information Found')
        }
      });
  };

  const addSizeList = () => {


      if (selectedColor.value && selectedSizeDate.value && qty > 0) {
        const found = sizeDetailsData.some(
          (el) =>
            el.colorid == selectedColor.value &&
            el.sizeid == selectedSizeDate.value
        );
        if (!found) {
          setSizeDetailsData([
            ...sizeDetailsData,
            {
              // id: 0,
              // styletypeid :  selectedItem.value,
              // gmttypeid : selectedGmtType.value,
              // gmtsubtypeid : selectedGmtSubType.value,
              // factorysmv : factorySmv,
              // model: model?model:'',
              // color: selectedColor.label,
              // colorid: selectedColor.value,
              // size: selectedSizeDate.label,
              // sizeid: selectedSizeDate.value,
              // inseam: inseam?inseam:0,
              // outseam: outseam?outseam:0,
              // uomid: parseInt(selectedItemUOM.value?selectedItemUOM.value:0),
              // uom: selectedItemUOM.label,
              // remarks: sizeRemarks,
              // qty: qty,
            },
          ]);
          setSelectedSizeDate({ label: "", value: 0 });
          setQty(0);
          setSelectedColor({ label: "", value: "" });
          setSelectedColor({ label: "", value: "" });
          setModel("");
        } else {
          toast.error("Same color and size already added");
        }
      } else {
        toast.error("Please select all  the required fields");
      }

  

    
  };


  const addDetailsToList = () => {
debugger

var sizeDetails = []
    //Array.prototype.map.call(sizeData, function(item) { return item.size; }).join(",");

    // var sizeDetails =Object.keys(sizeData).map(function(k){return sizeData[k.size]}).join(",");
    // var sizeDetails =Object.keys(sizeData).map(function(k){
    //   if(sizeData[k].defaultCheck==1){
    //     return sizeData[k].size
    //   }
     
    // }).join(",");

    sizeData.forEach((e)=>{
      if(e.defaultCheck ==1){
        sizeDetails.push(e.size)
      }
    
    })

    let sizelist = sizeDetails.map(x => x).join(", ");

     console.log(sizelist)

debugger
    var tableRowData2 = {};

      // if (selectedItem.value && selectedGmtType.value && selectedGmtSubType.value ) {
      
      //   const found = styleTypeDetailData.some(
      //     (el) =>
      //       el.styletypeid == selectedItem.value &&  el.gmttypeid ==selectedGmtType.value &&  el.gmtsubtypeid == selectedGmtSubType.value
      //   );
      
      //   if (!found) {

          tableRowData2.id = 0;
          tableRowData2.stcode = stcode;
          tableRowData2.itemid = selectedItemGroup.value;
          tableRowData2.itemname = selectedItemGroup.label;
          tableRowData2.placement_partid = selectedPlacement.value;
          tableRowData2.placement_partname = selectedPlacement.label;
          tableRowData2.fabitem_color_pantoncode = fabitem_color_pantoncode?fabitem_color_pantoncode:'';
          tableRowData2.fabgridvalue_colorname = fabgridvalue_colorname?fabgridvalue_colorname:'';
          tableRowData2.dsmcode = dsmcode?dsmcode:'';
          tableRowData2.fabric_model_pdm_sundrisecode = fabric_model_pdm_sundrisecode;
          tableRowData2.component_description = component_description?component_description:'';
          tableRowData2.consumption = consumption?consumption:0;
          tableRowData2.uomid = selectedItemUOM.value;
          tableRowData2.uom = selectedItemUOM.label;
          tableRowData2.createddate = createddate?createddate:null;
          tableRowData2.updateddate = updateddate?updateddate:null;
          tableRowData2.sizelist = sizelist?sizelist:'';
          tableRowData2.remarks = remarks?remarks:'';
          tableRowData2.active = 1;


          setGridDetailData([...gridDetailData, tableRowData2]);
         
           setSelectedItem({label:'', value:0});
           setFactorySmv('');
           setAdditionalInformationOption([]);
           setSizeDetailsData([]);
           setSizeData(()=>selectedSizeDate);
           setSelectedItemGroup({label:'', value:0});
           setSelectedPlacement({label:'', value:0});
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


          
        // }
        // else{
        //   toast.error(`This Record Already Added`);
        // }
        

      // } else {
      //   toast.error(`This carton is not assort carton`);
      // }

 
  }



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
    var currentYear = new Date().getFullYear();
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



  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);

    setStyleOption([]);
    setModelOption([]);
    setSelectedModel([]);
    setBulkModel("0");
    var buyer = value;
    instance
      .post(`sample/get_all_seasonlist`)
      .then((res) => setSeasonOption(res.data.res));

    setData([]);
  };

  const handleChangeSeason = (buyer, brand, season, sampletype) => {
    debugger;

    setStyleOption([]);

    setModelOption([]);
    setSelectedModel([]);
    setBulkModel("0");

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

  const handleChangeOrderPo = (
    styleValue,
    ordergroupValue,
    poVal,
    operation
  ) => {
    debugger;

    setSelectedModel([]);
    setBulkModel("0");
    instance
      .post(
        `RequirementSheet/get_gmt_size_for_requirementsheet/${
      encodeURIComponent( selectedBuyer.value)}/${
        encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(styleValue)}/${
      ordergroupValue == "" ?
      encodeURIComponent( "0") : 
      encodeURIComponent(ordergroupValue)}/${
        poVal == "" ? 
    encodeURIComponent("0") : 
    encodeURIComponent(poVal)}/${
      operation == "" ? 
      encodeURIComponent("0") : 
      encodeURIComponent(operation)
    }/${
      encodeURIComponent("0")}/${
        selectedBrand.value ? 
        encodeURIComponent(selectedBrand.value) : 
          encodeURIComponent("0")}`
  )
      .then((res) => setModelOption(res.data.res));
    // setData([]);
  };

  const resetForm = () => {
    getPolyDate();
    reset();
    // { requisitionDate: currentDate }
    setSelectedSample({ label: "", value: 0 });
    setSelectedCompany({ label: "", value: 0 });
    setSelectedItem({ label: "", value: 0 });
    setSelectedStyleType({ label: "", value: 0 });
    setSelectedBrand({ label: "", value: 0 });
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setSelectedSizeDate({ label: "", value: 0 });
    setSizeData([]);
    setBrandOption([]);
    setSelectedBuyer({ label: "", value: 0 });
    setBuyerOption([]);
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle([]);
    setModelOption([]);
    setBulkModel("0");
    setSelectedModel([]);
    setSizeDetailsData([]);


    setGridDetailData([]);
    setSelectedItem({label:'', value:0});
    setFactorySmv('');
    setAdditionalInformationOption([]);
    setSizeDetailsData([]);
    setSizeData([]);
    setSelectedItemGroup({label:'', value:0});
    setSelectedPlacement({label:'', value:0});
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



    setData([]);
    setIsSubmitDisabled(false);
  };


  const deleteStyleDetails = (deletedData, resolve, status) => {
 
    debugger
    var userid = globalValue.userid;
    var adloginid = globalValue.adloginid;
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
                    const dataDelete = [...gridDetailData];
                        const index = deletedData.tableData.id;                
                        dataDelete.splice(index, 1);
                        setGridDetailData([...dataDelete]);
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



  // const loadItemSize = () => {
  //   return instance.post(`Grn/get_item_Size`).then((res) => {
  //     var result = res.data.res;

  //     result.unshift({ value: 0, label: "--Size--" });

  //     setItemSizeList(result);
  //   });
  // };




  var sizeColumns = [
 
    {
      title: "Size Name",
      field: "size",
      width: 150,
    },
    {
      title: "Check",
      field: "defaultCheck",
      width: "100px",
      render: (props, olddata) => {
        return ( 
          <input
          type="checkbox"
          id="defaultCheck"
          style={{height:"28px", width:"20px"}}
          checked={props.defaultCheck === 1 ? "checked" : ""}
          onChange={ (e)=>{
       
            if(props.defaultCheck== 0){
              props.defaultCheck = 1 ;
            }else{
              props.defaultCheck = 0 ;
            }
            setSizeData(()=>[...sizeData])
          } 
          }
        />
        )
      }
    }
  ];

  



  var addToListColumns = [
    {
      title: "ST Code",
      field: "stcode",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Item Name",
      field: "itemname",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Placement/Part",
      field: "placement_partname",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Fab. Grid value/Color Name",
      field: "fabgridvalue_colorname",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "DSM Code",
      field: "dsmcode",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "Fabric/Model/PDM/ Sundrise Code",
      field: "fabric_model_pdm_sundrisecode",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "Component/ Description",
      field: "component_description",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "Consumption",
      field: "consumption",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "UOM",
      field: "uom",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "Created Date",
      field: "createddate",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "Last Update Date",
      field: "updateddate",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "Size List",
      field: "sizelist",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Comments/ Remarks",
      field: "remarks",
      width: "200px",
      paddingLeft: "5px"
    },

   {
      title: "Action",
      width: "250px",
      centre: true,
      render: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
          
            <li className="list-inline-item">
          
              <button
                className="btn btn-danger btn-sm rounded-0"
                 onClick={() => deleteStyleDetails(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            

            </li>
          </ul>
        </div>
      ),
    },

  ];


  const postItemSize = () => {
    debugger;
    const masterData = {};
    masterData.id = 0;
    masterData.itemsizename = itemSizeName;
    masterData.calculationparameter = calculationParameter;
    masterData.active = 1;
    masterData.remarks = "";
    var itemSize = masterData.itemsizename;
    var meter = masterData.calculationparameter;

    const master = { ...masterData, ...globalValue };
    console.log(master);

    if (masterData.itemsizename != "") {
      instance
        .post("Grn/Str_ItemSize_Insert", JSON.stringify(master))
        .then((response) => {
          var resl = response.data.res;
          if (resl) {
            if (parseInt(resl)) {
              // loadItemSize();
    
              // changeMeasurement(MeasurementLabel);
              setItemSizeName(null);
              setCalculationParameter(null);
              toast.success(`Successfully Saved!!!`);

              setTimeout(function () { }, 1000);
            } else {
              toast.error(`Data Already Exists!!!`);
              //toast.error(resl);
            }
          } else {
            toast.error("Error Found!!!");
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please Enter All Required Fields!!!");
    }
  };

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
      selectedColor.value &&
      gridDetailData.length>0

    ) {


      var masterData = {};
      masterData.id = 0;
      // masterData.requisitiondate = requisitionDate;
      masterData.collectionbuyerid = collectionbuyerid?collectionbuyerid:'';
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.brandid = selectedBrand.value;
      masterData.yearid = selectedYear.value;
      masterData.styleid = selectedStyle.value;
      masterData.r3_model_color_code = r3_model_color_code?r3_model_color_code:'';
      masterData.gmtcolorid = selectedColor.value;
      masterData.remarks = remarks?remarks:'';
      masterData.active = 1;
      masterData.detailsData = gridDetailData;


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
           
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Buyer Id:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="text"
                    style={inputStyle}
                    name="collectionbuyerid"
                    value={collectionbuyerid}
                    onChange={(e)=>{
                      setCollectionbuyerid(e.target.value);
                    }}
                    
                  />
                </div>
              </div>
            </div>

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
                          handleChangeBuyer(e.value);
                          loadBrand(e.value);
                        
                          setSelectedBuyer({ label: e.label, value: e.value });
                          setSelectedItem({ label: '', value: 0 });
                          setItemOption([]);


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
                        isDisabled={data.length > 0 && true}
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

            <div  className="form-group col-md-3">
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
                              selectedBrand.value? selectedBrand.value:'0',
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
                            loadItem(e.value);
                            // loadGmtType(e.value)
                             setSelectedSizeDate({label: '',value: 0});                             
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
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
                  <label className="control-label">GMT. R3/Model/Color Code:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="text"
                    style={inputStyle}
                    name="r3_model_color_code"
                    value={r3_model_color_code}
                   onChange={(e)=>{
                    setr3_model_color_code(e.target.value);
                   }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
              <div className="col-md-4 text-right">
                    <label className="control-label required">Gmt Color Name:</label>
                  </div>
                <div className="col-md-8 ">
                  <Controller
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
                  />
                </div>
              </div>
            </div>
          

       


            <div className="form-group col-md-12">
              <div className="pull-right">
        
              <button
                  className="btn btn-danger pull-right"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>

              <button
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
                </button>

                <button
                  type="button"
                  onClick={()=>{
                    if(selectedStyle.value && selectedColor.value){
                      setAddToListDiv(false);
                    }else{
                      toast.error("Please select all the required fields")
                    }
                   
                  }}
                  
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-search"> </i> Search{" "}
                </button>

                {gridDetailData.length>0 &&(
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
                )}
                

             
              </div>
            </div>
            {/* </div> */}
          </div>
        </div>

        <AppBar position="static" color="default">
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
             // label="Fabric"

              {...a11yProps(0)}
            />
           
          </Tabs>
        </AppBar>

        <TabPanel hidden={addToListDiv}  value={value} index={0} dir={theme.direction}>
          <div className="form-row">

          <div className="form-group col-md-12" style={{backgroundColor: "rgb(217 213 210)", paddingTop:"5px"}}>
          
        
          
        
          <div className="form-row pt-2">
        
          {/* <div className="form-row pt-2"> */}
          <div className="form-group col-md-9">   
          <div className="form-row pt-2">
          <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Items Name:</label>
                </div>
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
                          // loadItemCategoryOptions(e.value);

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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Placement/Part:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={placementOption}
                        onChange={(e) => {
                          setSelectedPlacement({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedPlacement.value,
                          label: selectedPlacement.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Fab. Item /Color / Panton Code:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="text"
                    style={inputStyle}
                    name="fabitem_color_pantoncode"
                    value={fabitem_color_pantoncode}
                    onChange={(e)=>{
                      setFabitem_color_pantoncode(e.target.value)
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Fab. Grid value/Color Name:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="text"
                    style={inputStyle}
                    name="fabgridvalue_colorname"
                    value={fabgridvalue_colorname}
                    onChange={(e)=>{
                      setFabgridvalue_colorname(e.target.value)
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">DSM Code:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="dsmcode"
                    style={inputStyle}
                    name="dsmcode"
                    value={dsmcode}
                    onChange={(e)=>{
                      setDsmcode(e.target.value)
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Fabric/Model/PDM/ Sundrise Code :</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="text"
                    style={inputStyle}
                    name="fabric_model_pdm_sundrisecode"
                    value={fabric_model_pdm_sundrisecode}
                    onChange={(e)=>{
                      setFabric_model_pdm_sundrisecode(e.target.value)
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Component/ Description:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="text"
                    style={inputStyle}
                    name="component_description"
                    value={component_description}
                    onChange={(e)=>{
                      setComponent_description(e.target.value)
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Consumption:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="number"
                    style={inputStyle}
                    name="consumption"
                    value={consumption}
                    onChange={(e)=>{
                      setConsumption(e.target.value)
                    }}
                  />
                </div>
              </div>
            </div>


            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">UOM:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemUOMData}
                        onChange={(e) => {
                          setSelectedItemUOM({
                            label: e.label,
                            value: e.value,
                          });
                       
                        }}
                        value={{
                          value: selectedItemUOM.value,
                          label: selectedItemUOM.label,
                        }}
                      />
                    )}
                    name="unitid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Created Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="date"
                    style={inputStyle}
                    name="createddate"
                    value={createddate}
                    onChange={(e)=>{
                      setCreateddate(e.target.value)
                    }}
                  />
                </div>
              </div>
            </div>


            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Last Update Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="date"
                    style={inputStyle}
                    name="updateddate"
                    value={updateddate}
                    onChange={(e)=>{
                      setUpdateddate(e.target.value)
                    }}

                  
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Comments/ Remarks:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    value={remarks}
                    onChange={(e)=>{
                      setRemarks(e.target.value)
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-6">
              <div className="row">
                <div className="col-md-4 text-right">
                <button
                  className="btn btn-primary"
                  // onClick={(e) => {

                  // }}
                 
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i> Generate St Code 
               
                </button>
                </div>
                <div className="col-md-6">
                  {/* <label
                    
                    type="text"
                    style={inputStyle}
                    name="stcode"
                    value={stcode}
                   
                  /> */}
                </div>
              </div>
            </div>


         </div>    
            </div>  

                 
            <div className="form-group col-md-3">

            {sizeData.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                         title="Size List"
                        // nodeRef={nodeRef}
                         columns={sizeColumns}
                        data={sizeData}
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
              ) : (
                ""
              )}

            </div>   
       </div>   
            {/* </div> */}


            
     

            <div className="form-group col-md-12">
              <button
                className="btn btn-primary pull-right"
                onClick={addDetailsToList}
                style={{ height: "35px", paddingTop: "5px" }}
              >
                {" "}
                <i className="fa fa-plus-circle"></i> Add To List              </button>
            </div>



           
          </div>
         
   
           
           <div className="form-group col-md-6">

           {sizeDetailsData.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                         columns={sizeColumns}
                        // columns={ selectedGmtType.label =='Pant'? sizeColumnsForPant: sizeColumns}
                        data={sizeDetailsData}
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
                        editable={{
                          onRowDelete: (deleteData) =>
                            new Promise((resolve, reject) => {
                              setTimeout(() => {
                                handleRowDelete(deleteData, resolve, "size");
                                resolve();
                              }, 700);
                            }),
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>
              ) : (
                ""
              )}

           </div>
         
            {/* {sizeDetailsData.length > 0 ? (
            <div className="form-group col-md-12">
              <button
                className="btn btn-primary pull-right"
                onClick={addStyleTypeDetailsToList}
                style={{ height: "35px", paddingTop: "5px" }}
              >
                {" "}
                <i className="fa fa-plus-circle"></i> Add To List
              </button>
            </div>
              ) : (
                ""
              )} */}


            {gridDetailData.length > 0 ? (
              <div className="form-group col-md-12" style={{borderTop: "5px solid black", paddingTop:"10px"}}>
                    {/* <div> */}
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={addToListColumns}
                        data={gridDetailData}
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
                            height: 15,
                            textAlign: "center",
                            // paddingLeft:"5px",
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
                        }}
                      
                      />
                    </Grid>
                  </Grid>
                </div>
             
             {/* </div> */}
             </div>
             ) : (
                ""
              )}

       


          </div>



        </TabPanel>



      </div>
    </>
  );
}
export default SampleRequisitionCreate;
