import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import moment from "moment";
import MaterialTable from "material-table";
import makeAnimated from "react-select/animated";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { TextField } from "@material-ui/core";
import { Modal, Container, Row, Col } from "react-bootstrap";
import { Table, Button, Upload } from "antd";
import { confirmAlert } from "react-confirm-alert";
import { CommonBaseURL } from "src/axios/CommonURL";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import $ from "jquery";
import { ExcelRenderer } from "react-excel-renderer";
import { MTableFilterRow, MTableCell } from "material-table";
import "./tooltip.css";

function CuttingConsumptionCreate() {
  const history = useHistory();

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

      const inputStyle = {
  padding: "0px",
  margin: "0px",
  width: "100%",
  height: "35px",
  border: "1px solid #ced4da",
  borderRadius: "0.25rem",
  color: "black",
  backgroundColor: "white",
  outline: "none",
  boxSizing: "border-box",
};
  
  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const defaultImageSrc = "/img/Blank.jpg";
  const initValue = {
    id: 0,
    styleId: 0,
    styleName: "",
    frontImageName: "",
    frontImageSrc: defaultImageSrc,
    frontImageFile: null,
    backImageName: "",
    backImageSrc: defaultImageSrc,
    backImageFile: null,
  };
  const [recone, setRecone] = useState();
  const [values, setValues] = useState(initValue);
  const [tableid, setTableId] = useState(null);
  const [rowId, setRowId] = useState(0);
  const [pictures, setPictures] = useState([]);
  const [show, setShow] = useState(false);
  const [tempData, setTempData] = useState([]);
  const [data, setData] = useState([]);
  const [sizeRatioVersion, setSizeRatioVersion] = useState([]);
  const [sizeRatioVersionNew, setSizeRatioVersionNew] = useState([]);
  const [sizeRatioVersionNewShow, setSizeRatioVersionNewShow] = useState(false);
   const [showUpdateButton, setShowUpdateButton] = useState(false);
  const [itemMasterId, setItemMasterId] = useState(0);
  const [filters, setFilters] = useState([]);
  const [detailsFilters, setDetailsFilters] = useState([]);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [buyerOption, setBuyerOption] = useState([]);
  const [rows, setrows] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [yearOption, setYearOption] = useState([]);
  const [selectedYear, setSelectedYear] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [selectedStyleList, setSelectedStyleList] = useState(null);

    const [buyDateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: "",
  });


  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: "",
  });

const [poOption, setPoOption] = useState([]);       
const [selectedPo, setSelectedPo] = useState([]);  

const [sizeRatioOption, setSizeRatioOption] = useState([]);       
const [selectedSizeRatio, setSelectedSizeRatio] = useState([]);  

const [sizeOption, setSizeOption] = useState([]);
const [detailsModal, setDetailsModal] = useState(false);
const [detailsData, setDetailsData] = useState([]);
const [sizeRatio, setSizeRatio] = useState([]);
const [showSizeRatio, setShowSizeRatio]= useState(true);

const [refresh, setRefresh] = React.useState(0);
const forceUpdate = () => setRefresh((prev) => prev + 1);

const [refresh2, setRefresh2] = React.useState(0);
const forceUpdate2 = () => setRefresh2((prev) => prev + 1);


const rowHeight = "30px"; 
const filterInputStyle = {
    width: "100%",
    height: "28px",
    border: "1px solid grey",
    borderRadius: "5px",
    fontSize: "13px",
    padding: "2px",
    margin: "0px",
    boxSizing: "border-box",
    outline: "none",
  };

  const tableCellStyle = {
    width: "30px",
    maxWidth: "30px",
    minWidth: "30px",
    color: "black",
    whiteSpace: "normal",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    textAlign: "center",
  };

  const tableHeaderStyle = {
    width: "30px",
    maxWidth: "30px",
    minWidth: "30px",
    color: "white",
    whiteSpace: "normal",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    textAlign: "center",
  };

    const tableCellStyle2 = {
    width: "80px",
    maxWidth: "80px",
    minWidth: "80px",
    color: "black",
    whiteSpace: "normal",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    textAlign: "center",
  };


    const tableHeaderStyle2 = {
    width: "80px",
    maxWidth: "80px",
    minWidth: "80px",
    color: "white",
    whiteSpace: "normal",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    textAlign: "center",
  };

  const components = {
    body: {},
  };


  useEffect(() => {
    loadBuyer();
    resetForm();
  }, []);

  


  const backToList = () => {
    history.goBack();
    reset();
  };

  const handleShow = () => {
    setShow(true);
  };
  const handleClose = () => setShow(false);

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };
  const loadYear = (reqno, buyer) => {
    instance
      .post(`HoThread/get_ho_thread_year/${reqno ? reqno : "0"}/${buyer}`)
      .then((res) => {
        setYearOption(res.data.res);
      });
  };

  const updateSizeRatio = async ()=>{
    debugger
          // const conditionCheck = 0;
let conditionCheck = sizeRatioVersion.some(
  (item) => parseInt(item.ratio) > 0 && item.sizeqty == 0
)
  ? 1
  : 0;

  console.log(conditionCheck);
          

        if(conditionCheck ==0 ){

      var masterData = {};
          masterData.id = 0;
          masterData.detailsData = sizeRatioVersion;
           const master = { ...masterData, ...globalValue };
   
           await instance
             .post(
               "cuttingConsumption/CuttingConsumption_SizeRatioUpdate",
               JSON.stringify(master)
             )
             .then((res) => {
               if (res.data.res == 'Success') {
                setSizeRatioVersionNewShow(true);
           
                
                setSizeRatioVersionNew([]);
                setShowSizeRatio(true);
                 toast.success('Success');
                 setTimeout(function () {
                  //  backToList();
                 }, 1200);
               } else {
                 toast.error(`Data not saved!!!`);
                 setIsSubmitDisable(false);
               }
             });
    }else{
      toast.error("Taken Qty cannot be 0 while Ratio is greater than 0")
    }
  }

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, seasonId) => {
    if(seasonId){
    return instance
      .post(
        `Common/get_style_buyer_season_captype/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          0
        )}/${encodeURIComponent(0)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
    }

  };

    const loadBuyDate = (buyerId, seasonId, styleid) => {
      if(styleid){
 return instance
      .post(
        `cuttingConsumption/get_buydate_buyer_season_style/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleid)}`
         
      )
      .then((res) => {
        setBuyDateOption(res.data.res);
      });
      }
   
  };

const loadColor = (buyer, season, style, buydate) => {
  debugger
  setSelectedGmtColor({ label: "", value: "" });


  if ((buyer == 1 || buyer == 64) && !buydate) {
   
    return; 
  }

  return instance
    .post(
      `cuttingConsumption/get_color_by_buyer_season_style_buydate/${encodeURIComponent( buyer )}/${encodeURIComponent( season )}/${encodeURIComponent( style )}/${encodeURIComponent( buydate||'0')}`,
    )
    .then((res) => {
      const color = res.data.res;
      if (color) {
        
        setGmtColorOption(color);
      }
    });
};



const loadPo = (buyer, season, style, buydate, color) => {
  debugger
  setSelectedPo([]);

  if ((buyer == 1 || buyer == 64) && !buydate) {
   toast.error("Please select a buydate")
    return; 
  }

  return instance
    .post(
      `cuttingConsumption/get_po_by_buyer_season_style_buydate_color/${encodeURIComponent( buyer )}/${encodeURIComponent( season )}/${encodeURIComponent( style )}/${encodeURIComponent( buydate||'0')}/${encodeURIComponent( color)}`,
    )
    .then((res) => {
      const poList = res.data.res;
      if (poList) {
          poList.unshift({ value: 0, label: "All Po" });
        setPoOption(poList);
      }
    });
};




    const postSizeRatio = async () => {
  
  
      var DetailArray = [];
     
      sizeRatioVersionNew.forEach((data) => {
      //  if((parseInt(data.ratio)>0 || data.id>0)){
        DetailArray.push({
          id: data.id||0,
         
          size: data.size,
          quantity: data.qty,
          sizeqty: data.sizeqty,
          ratio: data.ratio,
          active:1,
          comments: data.comments,
          userid: globalValue.userid
        });
      // }
      });
  
  
      var buyer = data[0].BuyerId ; 
      var season = data[0].SeasonId ; 
      var styleid = data[0].StyleId ; 
      var style = data[0].Style ; 
      var buydate = data[0].Buydate ; 
      var color = data[0].color ; 
      var po =   data[0].Po;
      debugger;
  
        if ((buyer == 1 || buyer == 64) && !season && !style && !buydate && !color && !po) {
           toast.error("Please select a buydate")
           return; 
    }
  
     var totalQty = sizeRatioVersionNew.reduce(
        (sum, it) => sum + (Number(it.sizeqty) || 0),
        0
      )
      var markerconsttl =  parseFloat((sizeRatioVersionNew.reduce(
        (sum, it) => sum + (Number(it.sizeqty) || 0),
        0
      ))*(sizeRatioVersionNew[0]?.ratiototal > 0
    ? parseFloat(
        (sizeRatioVersionNew[0]?.markerlengthyds +
          (sizeRatioVersionNew[0]?.markerlengthinch / 36)) /
          sizeRatioVersionNew[0]?.ratiototal
      ).toFixed(6)
    : 0)).toFixed(5)
  
    var  markerconspcs = parseFloat(
        (sizeRatioVersionNew[0]?.markerlengthyds +
          (sizeRatioVersionNew[0]?.markerlengthinch / 36)) /
          sizeRatioVersionNew[0]?.ratiototal
      ).toFixed(6)
  
  
      // if(totalQty && markerconsttl && markerconspcs>0 ){
   if(parseInt(totalQty)>0  && parseInt(sizeRatioVersionNew[0]?.ratiototal)>0 && parseInt(sizeRatioVersionNew[0]?.layqty)>0){
        var masterData = {};
            masterData.id = 0;
           masterData.consumptionitemmasterid= sizeRatioVersionNew[0]?.consumptionitemmasterid ;
           masterData.version= sizeRatioVersionNew[0]?.version ;
           masterData.markerno= sizeRatioVersionNew[0]?.markerno ;
           masterData.layqty= sizeRatioVersionNew[0]?.layqty ;
           masterData.numberofparts= sizeRatioVersionNew[0]?.numberofparts ;
           masterData.markerconspcs= markerconspcs ;
           masterData.fabricwidth= sizeRatioVersionNew[0]?.fabricwidth ;
           masterData.cuttingwidth= sizeRatioVersionNew[0]?.cuttingwidth ;
           masterData.shrinkagewashper= sizeRatioVersionNew[0]?.shrinkagewashper ;
           masterData.shrinkagesteamper= sizeRatioVersionNew[0]?.shrinkagesteamper ;
           masterData.markerconsttl= markerconsttl ;
           masterData.markerlengthyds= sizeRatioVersionNew[0]?.markerlengthyds ;
           masterData.markerlengthinch= sizeRatioVersionNew[0]?.markerlengthinch ;
           masterData.markereffiper= sizeRatioVersionNew[0]?.markereffiper ;
           masterData.ratiototal= sizeRatioVersionNew[0]?.ratiototal ;
            masterData.comments= sizeRatioVersionNew[0]?.comments ;
           masterData.totalqtypcs= totalQty;
  
             
              masterData.detailsData = DetailArray;
              masterData.active = 1;
              masterData.isCheck = 1;
             const master = { ...masterData, ...globalValue };
     
             await instance
               .post(
                 "cuttingConsumption/CuttingConsumption_SizeRatioInsert",
                 JSON.stringify(master)
               )
               .then((res) => {
                 if (res.data.res == 'Success') {
                  setSizeRatioVersionNewShow(true);
               
                  setSizeRatioVersionNew([]);
                  setShowSizeRatio(true);
                   toast.success('Success');
                   setTimeout(function () {
                    //  backToList();
                   }, 1200);
                 } else {
                   toast.error(`Data not saved!!!`);
                   setIsSubmitDisable(false);
                 }
               });
      }else{
        toast.error("Please Complete all the required fields.")
      }
   
    };



  const updateSizeRatioMaster = async (data, consumption, itemmasterid) => {
  
  debugger
  
      if(data.length>0 && consumption && itemmasterid ){
  
        var masterData = {};
            masterData.id = 0;
           masterData.consumptionitemmasterid= itemmasterid ;
           masterData.consumption= parseFloat(consumption||0) ;
           masterData.detailsData = data;
           masterData.active = 1;
           masterData.isCheck = 1;
             const master = { ...masterData, ...globalValue };
     
             await instance
               .post(
                 "cuttingConsumption/CuttingConsumption_SizeRatioMasterInsert",
                 JSON.stringify(master)
               )
               .then((res) => {
                 if (res.data.res == 'Success') {
                    
                 } else {
                  
                 }
               });
      }else{
        toast.error("Please Complete all the required fields.")
      }
   
    };


   const loadSizeRatioNew = (itemmasterid) => {
      debugger
      if(itemmasterid){
          instance.post(`cuttingConsumption/get_size_rato_data_new/${itemmasterid}`).then((res) => {
      var ratio = JSON.parse(res.data.res)
      if(ratio){
         setSizeRatioVersionNew(ratio);
 
      } else{
        setSizeRatioVersionNew([]);
      }
     
    });
      }
   
  };

    const deleteDetailsData = (deletedData) => {
        debugger;
           var masterData = {};
            masterData.detailsData = deletedData;
            masterData.active = 1;
            masterData.isCheck = 0;
            masterData.userid= globalValue.userid;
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
                    if (deletedData.length > 0) {
             instance
               .post(
                 "cuttingConsumption/CuttingConsumption_SizeRatioInsert",
                 JSON.stringify(master)
               )
               .then((res) => {
                 if (res.data.res == 'Success') {
                   toast.success('Success');
                   setTimeout(function () {
                   }, 1200);
                 } else {
                   toast.error(`Data not saved!!!`);
                   setIsSubmitDisable(false);
                 }
               });
                    } else {
                      
                      toast.error("Data cannot delete");
                    }
    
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


  const loadSize = () => {
     var poList =   selectedPo.map(po => po.label);

    var buyer = selectedBuyer.value ; 
    var season = selectedSeason.value ; 
    var style = selectedStyle.value ; 
    var buydate = selectedBuyDate.label ; 
    var color = selectedGmtColor.label ; 
   
    var po =   poList
    debugger;

      if ((buyer == 1 || buyer == 64) && !season && !style && !buydate && !color && !po) {
         toast.error("Please select a buydate")
         return; 
  }

    if(buyer && season && style &&  color && po){
   return instance
        .post(
      `cuttingConsumption/get_order_qty_with_size/${encodeURIComponent( buyer )}/${encodeURIComponent( season )}/${encodeURIComponent( style )}/${encodeURIComponent( buydate||'0')}/${encodeURIComponent( color)}/${encodeURIComponent( po)}`,
    )
      .then((res) => {
        var sizelist =  JSON.parse(res.data.res);
        var sizeRatio = JSON.parse(res.data.res);
        if (sizelist) {
          setSizeOption(sizelist);
            //  sizeRatio.unshift({ value: 0, label: "All Size" });
           setSizeRatioOption(sizeRatio);
        }
      });
    }else{
      toast.error("Please Select All the required fields")
    }
 
  };






  const loadItemList = () => {
     var poList =   selectedPo.map(po => po.label);

    var buyer = selectedBuyer.value ; 
    var season = selectedSeason.value ; 
    var style = selectedStyle.label ; 
    var buydate = selectedBuyDate.label ; 
    var color = selectedGmtColor.label ; 
   
    var po =   poList
    debugger;

      if ((buyer == 1 || buyer == 64) && !season && !style && !buydate && !color && !po) {
         toast.error("Please select a buydate")
         return; 
  }

    if(buyer && season && style &&  color && po){
   return instance
        .post(
      `cuttingConsumption/get_item_list_by_buyer_season_style/${encodeURIComponent( buyer )}/${encodeURIComponent( season )}/${encodeURIComponent( style )}/${encodeURIComponent( buydate||'0')}/${encodeURIComponent( color)}/${encodeURIComponent( po)}`,
    )
      .then((res) => {
        var itemlist =  JSON.parse(res.data.res);
        if (itemlist) {
          setData(itemlist);
           setShowSizeRatio(true);
          //  setSizeRatioVersion(itemlist[0]?.ratio);
           downloadFiles(style);
          
        }
        // else{
        //     toast.error("No Item Found for Consumption")
        //     setSizeOption([]);
        //     setSizeRatioOption([]);
        //     setSizeRatioVersion([]);
        //     setShowSizeRatio(false);

        // }
      });
    }else{
      toast.error("Please Select All the required fields")
    }
 
  };



  

  const downloadFiles = (style) => {
    

    

    if(style){
   return instance
        .post(
      `cuttingConsumption/DownloadAllFilesFromFtpServer/${encodeURIComponent(style)}`,
    )
      .then((res) => {
          console.log("File Downloaded")
      });
    }else{
      toast.error("Please select a style")
    }
 
  };



      const filteredData = data?.filter((row) =>
    Object.keys(filters).every((key) =>
      row[key].toLowerCase().includes(filters[key].toLowerCase())
    )
  );

 const filteredDetailsData = detailsData?.filter((row) =>
    Object.keys(detailsFilters).every((key) =>
      row[key].toLowerCase().includes(detailsFilters[key].toLowerCase())
    )
  );



  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));

    setTimeout(() => {
      document.getElementById(field).focus();
    }, 0);
  };


    const handleDetailsFilterChange = (field, value) => {
      debugger
    setDetailsFilters((prev) => ({ ...prev, [field]: value }));

    setTimeout(() => {
      document.getElementById(field).focus();
    }, 0);
  };


  const ExpandableText = ({ text }) => {
    const [expanded, setExpanded] = useState(false);
    const classes = useStyles();
    // Only add "..." when text is truncated.
    const previewText = text.length > 30 ? text.substring(0, 30) : text;
  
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


const handleSubmitDetails = async () => {
  debugger;

  const formData = new FormData();

  filteredDetailsData.forEach((row, index) => {
    if (row.CuttingConsumption > 0) {
      if (row._file) {
        formData.append(`detailsData[${index}].File`, row._file);
      }

      // attach metadata
      formData.append(`detailsData[${index}].Id`, row.Id || 0);
      formData.append(`detailsData[${index}].MasterId`, row.MasterId || 0);
      formData.append(`detailsData[${index}].style`, filteredData[0].Style || '0');
      formData.append(`detailsData[${index}].Shade`, row.Shade || "");
      formData.append(`detailsData[${index}].CutableWidth`, row.CutableWidth || 0);
      formData.append(`detailsData[${index}].grnconsumption`, row.grnconsumption || 0);
      formData.append(`detailsData[${index}].bookingconsumption`, row.bookingconsumption || 0);
      formData.append(`detailsData[${index}].CuttingConsumption`, row.CuttingConsumption || 0);
      formData.append(`detailsData[${index}].FileUrl`, row.FileUrl || ""); // original file name
      formData.append(`detailsData[${index}].active`, 1);
      formData.append(`detailsData[${index}].userid`, globalValue.userid);
      formData.append(`detailsData[${index}].adloginid`, globalValue.adloginid);
    }
  });

  if ([...formData].length === 0) {
    toast.error(`Details data not found!!!`);
    setIsSubmitDisable(false);
    return;
  }

  try {
    const res = await instance.post(
      "CuttingConsumption/UploadBulkCuttingConsumptionFilesToFtpServer",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    if (res.data.res === "Success") {

      toast.success("Success");
       setDetailsModal(false);
      // setTimeout(() => backToList(), 1200);
    } else {
      toast.error(`Data not saved!!!`);
      setIsSubmitDisable(false);
    }
  } catch (error) {
    console.error("Upload failed", error);
    toast.error("Error uploading files");
    setIsSubmitDisable(false);
  }
};



const handleSubmitMaster = async () => {
  debugger;

  const formData = new FormData();

  filteredData.forEach((row, index) => {
    // if (row.CuttingConsumption > 0) {
      if (row._file) {
        formData.append(`masterData[${index}].File`, row._file);
      }

      // attach metadata
      formData.append(`masterData[${index}].Id`, row.id || 0);
       formData.append(`masterData[${index}].style`, filteredData[0].Style || '0');
      formData.append(`masterData[${index}].CuttingConsumption`, row.CuttingConsumption || 0);
      formData.append(`masterData[${index}].markerefficiency`, row.markerefficiency || 0);
      formData.append(`masterData[${index}].cuttingwastage`, row.cuttingwastage || 0);
      formData.append(`masterData[${index}].cuttingwidth`, row.cuttingwidth || 0);
      formData.append(`masterData[${index}].singwash`, row.singwash || 0);
      formData.append(`masterData[${index}].sikstm`, row.sikstm || 0);
      formData.append(`masterData[${index}].totalRatio`, row.totalRatio || 0);
      formData.append(`masterData[${index}].FileUrl`, row.FileUrl || ""); // original file name
      formData.append(`detailsData[${index}].active`, 1);
      formData.append(`detailsData[${index}].userid`, globalValue.userid);
      formData.append(`detailsData[${index}].adloginid`, globalValue.adloginid);
    // }
  });

  if ([...formData].length === 0) {
    toast.error(`Details data not found!!!`);
    setIsSubmitDisable(false);
    return;
  }

  try {
    const res = await instance.post(
      "CuttingConsumption/UploadBulkCuttingConsumptionFilesToFtpServer_Master",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    if (res.data.res === "Success") {
      toast.success("Success");
      setTimeout(() => backToList(), 1200);
    } else {
      toast.error(`Data not saved!!!`);
      setIsSubmitDisable(false);
    }
  } catch (error) {
    console.error("Upload failed", error);
    toast.error("Error uploading files");
    setIsSubmitDisable(false);
  }
};


  var columns = [
 
{
  title: "Ratio",
  field: "Details",
  filtering: false,
    width:"60px",
  render: (props, olddata) => {
        return (
          <button
          className="btn btn-info btn-sm"
          style={{ padding: '2px 6px', fontSize: '12px', height: '24px' }}

            onClick={(e) => {
              setItemMasterId(props.id);
              setSizeRatioVersionNewShow(true);
              setSizeRatioVersionNew([]);
            }}
          >
            {"Show"}
         
          </button>
        );
      },
},
 {
      title: "item category",
      field: "itemcategory",
      filtering: false,
        width:"80px",
    },
 
     {
      title: "item name",
      field: "itemname",
        width:"80px",
      filterComponent: () => (
        <input
          type="text"
          id="itemname"
          value={filters.itemname}
          onChange={(e) => handleFilterChange("itemname", e.target.value)}
          style={filterInputStyle}
        />
      ),
  render: (props) => (
    <div className="tooltip-wrapper">
      <input
        type="text"
        value={props.itemname}
        readOnly
        style={{
          height: "25px",
          padding: "2px 4px",
          border:"1px solid black",
          width: "100%",
          background: "transparent",
          textAlign: "center",
          cursor: "default",
        }}
      />
      <span className="tooltip-text">{props.itemname}</span>
    </div>
  ),
    },
    {
      title: "item code",
      field: "itemcode",
       width:"60px",
      filterComponent: () => (
        <input
          type="text"
          id="itemcode"
          value={filters.itemcode}
          onChange={(e) => handleFilterChange("itemcode", e.target.value)}
          style={filterInputStyle}
        />
      ),
  render: (props) => (
    <div className="tooltip-wrapper">
      <input
        type="text"
        value={props.itemcode}
        readOnly
        style={{
          height: "25px",
          padding: "2px 4px",
          border:"1px solid black",
          width: "100%",
          background: "transparent",
          textAlign: "center",
          cursor: "default",
        }}
      />
      <span className="tooltip-text">{props.itemcode}</span>
    </div>
  ),
    },


{
  title: "Item Description",
  field: "itemDesc",
  filtering: false,
  width: "150px",
  render: (props) => (
    <div className="tooltip-wrapper">
      <input
        type="text"
        value={props.itemDesc}
        readOnly
        style={{
          height: "25px",
          padding: "2px 4px",
          border:"1px solid black",
          // border: "none",
          // outline: "none",
          width: "100%",
          background: "transparent",
          textAlign: "center",
          cursor: "default",
        }}
      />
      <span className="tooltip-text">{props.itemDesc}</span>
    </div>
  ),
},



{
  title: "Item Color",
  field: "itemcolor",
  filtering: false,
  width: "80px",
  render: (props) => (
    <div className="tooltip-wrapper">
      <input
        type="text"
        value={props.itemcolor}
        readOnly
        style={{
          height: "25px",
          padding: "2px 4px",
          border:"1px solid black",
          width: "100%",
          background: "transparent",
          textAlign: "center",
          cursor: "default",
        }}
      />
      <span className="tooltip-text">{props.itemcolor}</span>
    </div>
  ),
},


  
    {
      title: "Color Code",
      field: "ColorCode",
       width: "80px",
      filterComponent: () => (
        <input
          type="text"
          id="ColorCode"
          value={filters.ColorCode}
          onChange={(e) => handleFilterChange("ColorCode", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
       {
      title: "uom",
      field: "uom",
       width: "60px",
      filtering: false,
    },

{
      title: "Cutting Consumption (pcs)",
      field: "CuttingConsumption",
      filtering: false,
       width: "80px",
     
    },

   
{
  title: "Cutt. Wst(%)",
  field: "cuttingwastage",
  filtering: false,
  width: "60px",
  render: (props) => {
    return (
      
<input
  type="number"
  style={inputStyle}
  id={`cuttingwastage-${props.id}`}
        key={`cuttingwastage-${props.id}`}
  value={props.cuttingwastage}
  min="0"
  onChange={(e) => {
    const value = parseFloat(e.target.value || 0);
    setData((prevData) =>
      prevData.map((row) => {
        if (row.id === props.id) {
          const baseConsumption = parseFloat(row.baseconsumption || 0);
          const wastageAmount = (baseConsumption * value) / 100;

          return {
            ...row,
            cuttingwastage: value,
            CuttingConsumption: parseFloat(baseConsumption + wastageAmount).toFixed(4),
          };
        }
        return row;
      })



   );
  }}
/>


    );
  },
},

{
  title: "Mrk Eff(%)",
  field: "markerefficiency",
  filtering: false,
  width: "50px",

  render: (props) => {
    return (
     
        <input
            type="number"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.markerefficiency}
            key={props.id}
            min="0"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.id === props.id) {
                  element.markerefficiency = e.target.value;
                
                }
              });
            }}
          />
    );
  },
}
,


   

    
     {
      title: "Cut Width(Inch)",
      field: "cuttingwidth",
      filtering: false,
       width:"60px",
       render: (props, olddata) => {
         return (
         
      <input
            type="number"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.cuttingwidth}
            key={props.id}
            min="0"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.id === props.id) {
                  element.cuttingwidth = e.target.value;
                
                }
              });
            }}
          />

         );
       },

    },
 {
      title: "Sikg.% (Wash)",
      field: "sikgwash",
      filtering: false,
       width:"60px",
       render: (props, olddata) => {
         return (
        
      
          <input
            type="number"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.singwash}
            key={props.id}
            min="0"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.id === props.id) {
                  element.singwash = e.target.value;
                
                }
              });
            }}
          />
         );
       },

    },
     {
      title: "Sikg.% (Stm.)",
      field: "sikgstm",
      filtering: false,
       width:"60px",
       render: (props, olddata) => {
         return (
        
          <input
            type="number"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.sikstm}
            key={props.id}
            min="0"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.id === props.id) {
                  element.sikstm = e.target.value;
                
                }
              });
            }}
          />
         );
       },

    },
     {
      title: "Ratio Total",
      field: "totalRatio",
      filtering: false,
       width:"50px",
  render: (props, olddata) => {
         return (
        
          <input
            type="number"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.totalRatio}
            key={props.id}
            min="0"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.id === props.id) {
                  element.totalRatio = e.target.value;
                
                }
              });
            }}
          />
         );
       },

    },


{
  title: "Upload File",
  field: "FileUrl",
    width:"150px",
  filtering: false,
  render: (rowData) => {
    const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        rowData.isChanged = 1;
        rowData._file = file;
        rowData.FileUrl = file.name;
        rowData.FilePreviewUrl = URL.createObjectURL(file);
        forceUpdate();
      }
    };

    return (
      <div>
        <input
          type="file"
          style={{ display: "none" }}
          id={`fileInput-${rowData.tableData.id}`}
          onChange={handleFileChange}
        />

        <label
          htmlFor={`fileInput-${rowData.tableData.id}`}
          style={{
            textAlign: "left",
            background: "#007bff",
            color: "#fff",
            padding: "5px 10px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Upload
        </label>

    
        {rowData.isChanged === 1 && rowData.FilePreviewUrl && (
          <a
            href={rowData.FilePreviewUrl}
            target="_blank"
            rel="noopener noreferrer"
             style={{ marginLeft: "12px", color: "blue", cursor: "pointer" }}
          >
            View
          </a>
        )}


        {(!rowData.isChanged || rowData.isChanged === 0) && rowData.FileUrl && (
          <a
            href={`${CommonBaseURL}CuttingConsumption/${rowData.FileUrl}`}
            target="_blank"
            rel="noopener noreferrer"
             style={{ marginLeft: "12px", color: "blue", cursor: "pointer" }}
          >
            View
          </a>
        )}
      </div>
    );
  },
},

{
  title: "Details",
  field: "Details",
  filtering: false,
    width:"60px",
  render: (props, olddata) => {
        return (
          <button
          className="btn btn-info btn-sm"
          style={{ padding: '2px 6px', fontSize: '12px', height: '24px' }}

            onClick={(e) => {
              debugger
              setDetailsModal(true);
              setDetailsData(props.details)
            }}
          >
            {"Details"}
         
          </button>
        );
      },
}



   
  ];

// const handleSubmitDetails = async () => {
//   debugger
//   try {
//     const detailsData = [];

//     // Step 1: Upload files first
//     for (const row of filteredDetailsData) {
//       if (row.CuttingConsumption > 0) {
//         let fileurl = row.FileUrl || "";

//         if (row._file) {
//           const fileForm = new FormData();
//           fileForm.append("File", row._file);
//           fileForm.append("style", row.style || "");

//           // Call your FTP upload API
//           const uploadRes = await instance.post(
//             "CuttingConsumption/UploadSingleFileToFtpServer",
//             fileForm,
//             { headers: { "Content-Type": "multipart/form-data" } }
//           );

//           if (uploadRes.data.fileurl) {
//             fileurl = uploadRes.data.fileurl; // backend returns stored file name/path
//           }
//         }

//         // Prepare metadata for DB
//         detailsData.push({
//           Id: row.Id || 0,
//           MasterId: row.MasterId || 0,
//           Shade: row.Shade || "",
//           CutableWidth: row.CutableWidth || 0,
//           grnconsumption: row.grnconsumption || 0,
//           bookingconsumption: row.bookingconsumption || 0,
//           CuttingConsumption: row.CuttingConsumption || 0,
//           fileurl: fileurl,
//           active: 1,
//           userid: globalValue.userid,
//           adloginid: globalValue.adloginid
//         });
//       }
//     }

//     if (detailsData.length === 0) {
//       toast.error("Details data not found!!!");
//       setIsSubmitDisable(false);
//       return;
//     }

//     // Step 2: Send metadata to DB
//     const res = await instance.post(
//       "CuttingConsumption/UploadBulkCuttingConsumptionFilesToFtpServer",
//       { detailsData: detailsData }
//     );

//     if (res.data.res === "Success") {
//       toast.success("Success");
//       setTimeout(() => backToList(), 1200);
//     } else {
//       toast.error("Data not saved!!!");
//       setIsSubmitDisable(false);
//     }
//   } catch (err) {
//     console.error(err);
//     toast.error("Error uploading files");
//     setIsSubmitDisable(false);
//   }
// };





//   var columns = [
 
//     {
//       title: "item category",
//       field: "itemcategory",
//       filtering: false,
//     },
 
//     {
//       title: "item name",
//       field: "itemname",
//       filterComponent: () => (
//         <input
//           type="text"
//           id="itemname"
//           value={filters.itemname}
//           onChange={(e) => handleFilterChange("itemname", e.target.value)}
//           style={filterInputStyle}
//         />
//       ),
//       // cellStyle: tableCellStyle,
//       // headerStyle: tableHeaderStyle,
//     },
//     {
//       title: "item code",
//       field: "itemcode",
//       filterComponent: () => (
//         <input
//           type="text"
//           id="itemcode"
//           value={filters.itemcode}
//           onChange={(e) => handleFilterChange("itemcode", e.target.value)}
//           style={filterInputStyle}
//         />
//       ),
//       // cellStyle: tableCellStyle,
//       // headerStyle: tableHeaderStyle,
//     },
//     {
//       title: "item Desc",
//       field: "itemDesc",
//       render: (rowData) => <ExpandableText text={rowData.itemDesc} />,
//       filterComponent: () => (
//         <input
//           type="text"
//           id="itemDesc"
//           value={filters.itemDesc}
//           onChange={(e) => handleFilterChange("itemDesc", e.target.value)}
//           style={filterInputStyle}
//         />
//       ),
//       // cellStyle: tableCellStyle2,
//       // headerStyle: tableHeaderStyle2,
//     },
//     {
//       title: "item color",
//       field: "itemcolor",
//       filterComponent: () => (
//         <input
//           type="text"
//           id="itemcolor"
//           value={filters.itemcolor}
//           onChange={(e) => handleFilterChange("itemcolor", e.target.value)}
//           style={filterInputStyle}
//         />
//       ),
//       // cellStyle: tableCellStyle,
//       // headerStyle: tableHeaderStyle,
//     },
//     {
//       title: "Color Code",
//       field: "ColorCode",
//       filterComponent: () => (
//         <input
//           type="text"
//           id="ColorCode"
//           value={filters.ColorCode}
//           onChange={(e) => handleFilterChange("ColorCode", e.target.value)}
//           style={filterInputStyle}
//         />
//       ),
//       // cellStyle: tableCellStyle,
//       // headerStyle: tableHeaderStyle,
//     },
//        {
//       title: "uom",
//       field: "uom",
//       filtering: false,
//     },
//      {
//       title: "Cutting Consumption",
//       field: "CuttingConsumption",
//       filtering: false,
//        render: (props, olddata) => {
//          return (
//            <input
//              type="Number"
//              style={{height:"30px", padding:"1px"}}
//             //  style={inputStyle}
//              value={props.CuttingConsumption}
           
//              onChange={(e) => {
//                props.CuttingConsumption = e.target.value;
//               //  setData((data) => [...data]);
//              }}
//            />
//          );
//        },

//     },
// //     {
// //   title: "Upload File",
// //   field: "FileUrl",
// //   filtering: false,
// //   render: (rowData) => {
// //     const handleFileChange = (e) => {
// //       const file = e.target.files[0];
// //       if (file) {
// //         rowData.isChanged = 1;
// //         rowData._file = file;
// //         rowData.FileUrl = file.name;
// //         rowData.FilePreviewUrl = URL.createObjectURL(file);
// //         forceUpdate(); 
// //       }
// //     };

// //     return (
// //       <div>
// //         <input
// //           type="file"
// //           style={{ display: "none" }}
// //           id={`fileInput-${rowData.tableData.id}`}
// //           onChange={handleFileChange}
// //         />

// //         <label
// //           htmlFor={`fileInput-${rowData.tableData.id}`}
// //           style={{
// //             textAlign:"left",
// //             background: "#007bff",
// //             color: "#fff",
// //             padding: "5px 10px",
// //             borderRadius: "5px",
// //             cursor: "pointer",
// //           }}
// //         >
// //          Upload
// //         </label>

// //          {rowData.FilePreviewUrl || rowData.FileUrl && (
// //           <a
// //             href={ rowData.isChanged==1? rowData.FilePreviewUrl: CommonBaseURL.CommonBaseURL+"CuttingConsumption/"  +rowData.FileUrl}
// //             target="_blank"
// //             rel="noopener noreferrer"
// //             style={{ marginLeft: "12px", color: "blue", cursor: "pointer" }}
// //           >
// //             View
// //           </a>
// //         )} *

        

// //       </div>
// //     );
// //   },
// // },
// {
//   title: "Upload File",
//   field: "FileUrl",
//   filtering: false,
//   render: (rowData) => {
//     const handleFileChange = (e) => {
//       const file = e.target.files[0];
//       if (file) {
//         rowData.isChanged = 1;
//         rowData._file = file;
//         rowData.FileUrl = file.name;
//         rowData.FilePreviewUrl = URL.createObjectURL(file);
//         forceUpdate();
//       }
//     };

//     return (
//       <div>
//         <input
//           type="file"
//           style={{ display: "none" }}
//           id={`fileInput-${rowData.tableData.id}`}
//           onChange={handleFileChange}
//         />

//         <label
//           htmlFor={`fileInput-${rowData.tableData.id}`}
//           style={{
//             textAlign: "left",
//             background: "#007bff",
//             color: "#fff",
//             padding: "5px 10px",
//             borderRadius: "5px",
//             cursor: "pointer",
//           }}
//         >
//           Upload
//         </label>

//         {/* Show preview if user uploaded a new file */}
//         {rowData.isChanged === 1 && rowData.FilePreviewUrl && (
//           <a
//             href={rowData.FilePreviewUrl}
//             target="_blank"
//             rel="noopener noreferrer"
//             style={{ marginLeft: "12px", color: "blue", cursor: "pointer" }}
//           >
//             View
//           </a>
//         )}

//         {/* Show existing file if no new file is uploaded */}
//         {(!rowData.isChanged || rowData.isChanged === 0) && rowData.FileUrl && (
//           <a
//             href={`${CommonBaseURL}CuttingConsumption/${rowData.FileUrl}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             style={{ marginLeft: "12px", color: "blue", cursor: "pointer" }}
//           >
//             View
//           </a>
//         )}
//       </div>
//     );
//   },
// },

// {
//   title: "Details",
//   field: "Details",
//   filtering: false,
//   render: (props, olddata) => {
//         return (
//           <button
//           className="btn btn-info btn-sm"
//           style={{ padding: '2px 6px', fontSize: '12px', height: '24px' }}

//             onClick={(e) => {
//               debugger
//               setDetailsModal(true);
//               setDetailsData(props.details)
//             }}
//           >
//             {"Details"}
         
//           </button>
//         );
//       },
// }



//   //   {
//   //     title: "Grn Cons.",
//   //     field: "grnconsumption",
//   //     filtering: false,
//   //   },
//   //  {
//   //     title: "Booking Cons.",
//   //     field: "bookingconsumption",
//   //     filtering: false,
//   //   },
   
//   ];

  var ColumnsDetails = [
 
   
    {
      title: "Shade",
      field: "Shade",

        filterComponent: () => (
        <input
          type="text"
          id="Shade"
          value={detailsFilters.Shade}
          onChange={(e) => handleDetailsFilterChange("Shade", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
   {
      title: "CSV",
      field: "csv",

        filterComponent: () => (
        <input
          type="text"
          id="Shade"
          value={detailsFilters.csv}
          onChange={(e) => handleDetailsFilterChange("csv", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },

       {
      title: "RSV",
      field: "rsv",

        filterComponent: () => (
        <input
          type="text"
          id="Shade"
          value={detailsFilters.rsv}
          onChange={(e) => handleDetailsFilterChange("rsv", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
 {
      title: "Cutable Width",
      field: "CutableWidth",

         filterComponent: () => (
        <input
          type="text"
          id="CutableWidth"
          value={detailsFilters.CutableWidth}
          onChange={(e) => handleDetailsFilterChange("CutableWidth", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
{
      title: "Quantity (yds)",
      field: "quantity",
        filtering: false,
    },
{
      title: "Grn Cons.",
      field: "grnconsumption",
      filtering: false,
},
   {
      title: "Booking Cons.",
      field: "bookingconsumption",
      filtering: false,
    },
     {
      title: "Cutting Consumption",
      field: "CuttingConsumption",
      filtering: false,
       render: (props, olddata) => {
         return (
           <input
             type="Number"
             style={{height:"30px", padding:"1px"}}
            //  style={inputStyle}
             value={props.CuttingConsumption}
           
             onChange={(e) => {
               props.CuttingConsumption = e.target.value;
              //  setData((data) => [...data]);
             }}
           />
         );
       },

    },

// {
//   title: "Upload File",
//   field: "FileUrl",
//   filtering: false,
//   render: (rowData) => {
//     const handleFileChange = (e) => {
//       const file = e.target.files[0];
//       if (file) {
//         rowData._file = file;
//         rowData.FileUrl = file.name;
//         rowData.FilePreviewUrl = URL.createObjectURL(file);
//         forceUpdate(); 
//       }
//     };

//     return (
//       <div>
//         <input
//           type="file"
//           style={{ display: "none" }}
//           id={`fileInput-${rowData.tableData.id}`}
//           onChange={handleFileChange}
//         />

//         <label
//           htmlFor={`fileInput-${rowData.tableData.id}`}
//           style={{
//             textAlign:"left",
//             background: "#007bff",
//             color: "#fff",
//             padding: "5px 10px",
//             borderRadius: "5px",
//             cursor: "pointer",
//           }}
//         >
//          Upload
//         </label>

//         {rowData.FilePreviewUrl && (
//           <a
//             href={rowData.FilePreviewUrl}
//             target="_blank"
//             rel="noopener noreferrer"
//             style={{ marginLeft: "12px", color: "blue", cursor: "pointer" }}
//           >
//             View
//           </a>
//         )}
//       </div>
//     );
//   },
// }

{
  title: "Upload File",
  field: "FileUrl",
  filtering: false,
  render: (rowData) => {
    const handleFileChange2 = (e) => {
      const file = e.target.files[0];
      if (file) {
        rowData.isChanged = 1;
        rowData._file = file;
        rowData.FileUrl = file.name;
        rowData.FilePreviewUrl = URL.createObjectURL(file);
        forceUpdate2();
      }
    };

    return (
      <div>
        <input
          type="file"
          style={{ display: "none" }}
          id={`fileInput_details-${rowData.tableData.id}`}
          onChange={handleFileChange2}
        />

        <label
          htmlFor={`fileInput_details-${rowData.tableData.id}`}
          style={{
            textAlign: "left",
            background: "#007bff",
            color: "#fff",
            padding: "5px 10px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Upload
        </label>

        {/* Show preview if user uploaded a new file */}
        {rowData.isChanged === 1 && rowData.FilePreviewUrl && (
          <a
            href={rowData.FilePreviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginLeft: "12px", color: "blue", cursor: "pointer" }}
          >
            View
          </a>
        )}

        {/* Show existing file if no new file is uploaded */}
        {(!rowData.isChanged || rowData.isChanged == 0) && rowData.FileUrl && (
          <a
            href={`${CommonBaseURL}CuttingConsumption/${rowData.FileUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginLeft: "12px", color: "blue", cursor: "pointer" }}
          >
            View
          </a>
        )}
      </div>
    );
  },
},

   
  ];


  const recalculateRunningBalances = (data, layqtyValue) => {
  debugger
  setShowUpdateButton(true);
  setSizeRatioVersionNewShow(false);
 
  console.log("Show Button"+ showUpdateButton)


  let updated = [...data];

  // 🔹 STEP 1 — Calculate balances by SIZE (your working logic)
  const groupedBySize = updated.reduce((acc, item) => {
    acc[item.size] = acc[item.size] || [];
    acc[item.size].push(item);
    return acc;
  }, {});

  Object.keys(groupedBySize).forEach((sizeKey) => {
    const group = groupedBySize[sizeKey].sort((a, b) => a.version - b.version);

    for (let i = 0; i < group.length; i++) {
      const item = group[i];
      const ratio = parseInt(item.ratio) || 0;
      // const layqty = parseInt(layqtyValue) || 0;
     const layqty = parseInt(item.layqty) || 0;
      // Running balance logic
      if (i === 0) {
        item.runningbalance = item.qty;
      } else {
        item.runningbalance = group[i - 1].balance;
      }

      const allowedRunning = item.runningbalance < 0 ? 0 : item.runningbalance + 1;
      const potentialTaken = ratio * layqty;

      // Calculate and store sizeqty
      item.sizeqty = potentialTaken <= allowedRunning ? potentialTaken : 0;

      // Calculate size balance
      item.sizeBalance = item.runningbalance - item.sizeqty;
      item.balance = item.sizeBalance;
    }
  });

  // 🔹 STEP 2 — Now calculate totals by VERSION
  const groupedByVersion = updated.reduce((acc, item) => {
    acc[item.version] = acc[item.version] || [];
    acc[item.version].push(item);
    return acc;
  }, {});

  Object.keys(groupedByVersion).forEach((versionKey) => {
    const group = groupedByVersion[versionKey];

    const ratiototal = group.reduce((sum, it) => sum + ((Number(it.sizeqty) || 0)>0 && (Number(it.ratio) || 0)>0? (Number(it.ratio) || 0):0), 0);
    const totalqtypcs = group.reduce((sum, it) => sum + (Number(it.sizeqty) || 0), 0);
    const totalbalance = group.reduce((sum, it) => sum + (Number(it.sizeBalance) || 0), 0);

    const markerconspcs =
      ratiototal > 0
        ? parseFloat(
            (Number(group[0]?.markerlengthyds || 0) +
              Number(group[0]?.markerlengthinch || 0) / 36) / ratiototal
          ).toFixed(6)
        : 0;

    // Assign version totals to each item in that version
    group.forEach((it) => {
      it.ratiototal = ratiototal;
      it.totalqtypcs = totalqtypcs;
      it.totalbalance = totalbalance;
      it.markerconspcs = markerconspcs;
    });
  });

  return updated;
};


  const resetForm = () => {
    setSelectedBuyer({
      label: "",
      value: "",
    });
    setYearOption([]);
    setSelectedYear({
      label: "",
      value: "",
    });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle([]);
    setSelectedStyleList("");
    setData([]);
    setPoOption([]);
    setSelectedPo([]);
    setSelectedGmtColor({ label: "", value: "" });
    setGmtColorOption([]);
    setSizeOption([]);
    setSizeRatioOption([]);
    setSizeRatioVersion([]);
  };



const handleEdit = (ratioData) => {
  setShowSizeRatio(false);
  const updated = sizeRatioOption.map((sizeItem) => {
    const matched = ratioData.find(
      (r) => r.size === sizeItem.size
    );

    return {
      ...sizeItem,
      id: matched ? matched.id : sizeItem.id,
      ratio: matched ? matched.ratio : sizeItem.ratio,
      comments: matched ? matched.comments : sizeItem.comments,
    };
  });

  setSizeRatioOption(updated);
};



  const groups = sizeRatioVersion.reduce((acc, item) => {
  if (!acc[item.version]) acc[item.version] = [];
  acc[item.version].push(item);
  return acc;
}, {});

const versions = Object.keys(groups).sort((a, b) => (Number(a) - Number(b)));
const maxVersion = versions.length ? Math.max(...versions.map(v => Number(v))) : 0;
const maxSizes = versions.length ? Math.max(...versions.map(v => groups[v].length)) : 0;
const totalCols = 1 + maxSizes + 1; // 1 label + size cols + 1 action column


  return (
    <div>
      <ToastLoad />

      {/* <div className="card"> */}
        {/* <div
          className="card-body"
          style={{ paddingTop: "5px" }}
        > */}
          <div className="form-row">
             <div className="form-group col-md-2">
  <div className="row align-items-center"> 
    <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
      <label className="control-label required mb-0">Buyer:</label>
    </div>
    <div className="col-lg-8">
      <Controller
        render={({ onChange, value }) => (
          <Select
            styles={{
              menu: (provided) => ({
                ...provided,
                zIndex: 9999,
              }),
            }}
            options={buyerOption}
            onChange={(e) => {
              onChange(e.label);
              setSelectedBuyer({
                label: e.label,
                value: e.value,
              });

              setSeasonOption([]);
              setSelectedSeason({ label: "", value: "" });
              setStyleOption([]);
              setSelectedStyle({ label: "", value: "" });
              setSelectedGmtColor({ label: "", value: "" });
              setSizeOption([]);
              setSizeRatioOption([]);
              setData([]);
              handleChangeBuyer(e.value);
            }}
            value={{
              value: selectedBuyer.value,
              label: selectedBuyer.label,
            }}
          />
        )}
        name="buyer"
        control={control}
      />
    </div>
  </div>
</div>


           
 <div className="form-group col-md-2">
               <div className="row align-items-center"> 
    <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
      <label className="control-label required mb-0">Season:</label>
    </div>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                             loadStyle(selectedBuyer.value,e.value )
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedGmtColor({label:'',value:''});
                            setSizeOption([]);
                            setSizeRatioOption([]);
                            setData([]);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              {/* </div> */}
            </div>

         <div className="form-group col-md-2">
              <div className="row align-items-center"> 
    <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
      <label className="control-label required mb-0">Style:</label>
    </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={styleOption}
                        onChange={(val) => {
                           loadBuyDate(selectedBuyer.value, selectedSeason.value, val.value)
                            loadColor(selectedBuyer.value, selectedSeason.value, val.value, '0');
                          setSizeOption([]);
                          setSizeRatioOption([]);
                          setData([]);
                          setSelectedStyle({
                            label: val.label,
                            value: val.value,
                          });
                         
                        }}
                        value={{
                          label: selectedStyle.label,
                          value: selectedStyle.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>


       <div hidden={!(selectedBuyer?.value == 1 || selectedBuyer?.value == 64)}  className="form-group col-md-2">
                <div className="row align-items-center"> 
    <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
      <label className="control-label required mb-0">BuyDate:</label>
    </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={buyDateOption}
                        onChange={(val) => {
                          setSizeOption([]);
                          setSizeRatioOption([]);
                          setData([]);
                           loadColor(selectedBuyer.value, selectedSeason.value, selectedStyle.value,   val.label);
                          setSelectedBuyDate({
                            label: val.label,
                            value: val.value,
                          });
                         
                        }}
                        value={{
                          label: selectedBuyDate.label,
                          value: selectedBuyDate.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>


          <div className="form-group col-md-2">
               <div className="row align-items-center"> 
    <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
      <label className="control-label required mb-0">Color:</label>
    </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="styleId"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={gmtColorOption}
                        onChange={(val) => {
                         loadPo(selectedBuyer.value, selectedSeason.value,selectedStyle.value, (selectedBuyDate.label||'0'),val.label);
                          setSelectedGmtColor({
                            label: val.label,
                            value: val.value,
                          });
                         setSizeOption([]);
                         setSizeRatioOption([]);
                         setData([]);
                        }}
                        value={{
                          label: selectedGmtColor.label,
                          value: selectedGmtColor.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>


<div className="form-group col-md-2">
   <div className="row align-items-center"> 
    <div className="col-lg-4 text-right d-flex align-items-center justify-content-end">
      <label className="control-label required mb-0">PO:</label>
    </div>
    <div className="col-lg-8">
      <Controller
        control={control}
        name="styleId"
        render={({ onChange, value, name, ref }) => (
          <Select
            isMulti
            cacheOptions
            defaultOptions
            styles={{
              menu: (provided) => ({
                ...provided,
                zIndex: 9999,
              }),
            }}
            getOptionLabel={(e) => e.label}
            getOptionValue={(e) => e.value}
            options={poOption}
            onChange={(val) => {
              if (!val) {
                setSelectedPo([]);
                onChange([]);
                return;
              }
              setSizeOption([]);
              setSizeRatioOption([]);
              setData([]);
              const hasAllPo = val.some((opt) => opt.value == "0");

              if (hasAllPo) {

                const allPo = [{ label: "All PO", value: "0" }];
                setSelectedPo(allPo);
                onChange(allPo);
              } else {
                setSelectedPo(val);
                onChange(val);
              }
            }}
            value={selectedPo}
          />

        )}
        rules={{ required: "Please Select" }}
      />
    </div>
  </div>
</div>


{/* {((selectedBuyer?.value == 1 || selectedBuyer?.value == 64) && sizeOption.length>0) && (
<div  className="form-group col-md-9 d-flex justify-content-end">
    <table border="1" cellPadding="5" style={{ borderCollapse: "collapse", textAlign: "center" }}>
      <thead>
        <tr>
          <th colSpan={sizeOption.length + 1}>Size Details</th>
        </tr>
        <tr>
          <th>Size</th>
          {sizeOption.map((item) => (
            <th key={item.Size}>{item.Size}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Qty</td>
          {sizeOption.map((item) => (
            <td key={item.Size}>{item.qty}</td>
          ))}
        </tr>
      </tbody>
    </table>
</div>
)} */}
 <div className={(selectedBuyer?.value == 1 || selectedBuyer?.value == 64)?"form-group col-md-12 d-flex justify-content-end":"form-group col-md-2 d-flex justify-content-start"}  >
              <div className="d-flex align-items-center gap-2">
              
                <button
                  style={{
                    borderRadius: "5px",
                  }}
                  type="button"
                  className="btn btn-info"
                  onClick={(e)=>{
                    loadSize();
                    loadItemList()
                  }}
                >
                   <i className="fa fa-search"> </i>
                </button>
            
                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{
                    borderRadius: "4px",
                  }}
                >
                  <i className="fa fa-repeat"> </i>
                </button>
            
                <button
                  type="button"
                  className="btn btn-warning"
                  onClick={backToList}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-arrow-left"> </i>
                </button>
              </div>
            </div>


           
 </div>



   
      {data.length>0 ?(
 <div className="card">
 <div
   className="card-body"
   style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
 >
   {/* <MaterialTable
        title="Mahedi Test"
        columns={columns}
        data={filteredData}
        icons={tableIcons}
        style={{
          whiteSpace: "pre",
          overflowY: "auto",
          textOverflow: "ellipsis",
        }}
        options={{
          selection: false,
          paging: false,
          toolbar: false,
          search: false,
          filtering: true,
          tableLayout: "fixed",
          headerStyle: {
            position: "sticky",
            // height: 10,
            // width: "10%",
            position: "sticky",
            top: "0",
            backgroundColor: "#066791",
            color: "#fff",
            fontSize: "12px",
            fontWeight: "bold",
            textTransform: "Uppercase",
            padding: "5px",
            textAlign: "center",
            zIndex: 1000,
          },
          cellStyle: {
            color: "black",
            height: "10px",
            // width: "10%",
            // padding: "2px",
            padding: "0px 4px",
            textAlign: "center",
          },
          rowStyle: {
            fontSize: "13px",
            border: "none",
            height: "10px",
           // width: "10%",
            padding: "0px",
            textAlign: "center",
          },
          rowStyle: (rowData) => {
            const index =
              rowData && rowData.tableData ? rowData.tableData.id : -1;
            return {
              backgroundColor:
                index !== -1 && index % 2 === 0 ? "#E3F2FD" : "#FAFAFA",
              color: "white",
              fontSize: "13px",
              height: "30px",
              padding: "5px",
              textAlign: "center",
            };
          },
          tableCellStyle: {
            padding: "4px",
            position: "sticky",
            top: 20,
            background: "#f5f5f5",
            zIndex: 999,
          },
          filterCellStyle: {
            position: "sticky",
            top: 20,
            backgroundColor: "#f5f5f5",
            zIndex: 999,
            textAlign: "center",
            padding: "2px",
          },
          maxWidth: "900px",
          minWidth: "900px",
          maxBodyHeight: "600px",
          minBodyHeight: "300px",
          overflowY: "inherit",
          actionsColumnIndex: -1,
          addRowPosition: "first",
        }}
        components={{
          Cell: (props) => (
            <MTableCell
              {...props}
              style={{
                padding: "4px 4px",
                height: "24px",
                textAlign: "center",
                fontSize: "13px",
              }}
            />
          ),
        }}
      /> */}
        <MaterialTable
        title="Mahedi Test"
        columns={columns}
        data={filteredData}
        icons={tableIcons}
        style={{
          whiteSpace: "pre",
          overflowY: "auto",
          textOverflow: "ellipsis",
        }}
        options={{
          selection: false,
          paging: false,
          toolbar: false,
          search: false,
          filtering: true,
          tableLayout: "fixed",
          
          headerStyle: {
          height: 10,
          position: "sticky",
          top: "0",
          backgroundColor: "#066791",
          color: "#fff",
          fontSize: "12px",
          fontWeight: "bold",
          textTransform: "uppercase",
          padding: "2px",
          textAlign: "center",
          zIndex: 1000,
          whiteSpace: "normal",   // 👈 allow wrapping
          wordWrap: "break-word", // 👈 break long words
        },

          cellStyle: {
            color: "black",
            height: "10px",
            padding: "0px 4px",
            textAlign: "center",
          },
          rowStyle: {
            fontSize: "13px",
            border: "none",
            height: "10px",
            padding: "0px",
            textAlign: "center",
          },
          rowStyle: (rowData) => {
            const index =
              rowData && rowData.tableData ? rowData.tableData.id : -1;
            return {
              backgroundColor:
                index !== -1 && index % 2 === 0 ? "#E3F2FD" : "#FAFAFA",
              color: "white",
              fontSize: "13px",
              height: "30px",
              padding: "5px",
              textAlign: "center",
            };
          },
          tableCellStyle: {
            padding: "4px",
            position: "sticky",
            top: 20,
            background: "#f5f5f5",
            zIndex: 999,
          },
          filterCellStyle: {
            position: "sticky",
            top: 20,
            backgroundColor: "#f5f5f5",
            zIndex: 999,
            textAlign: "center",
            padding: "2px",
          },
          maxWidth: "900px",
          minWidth: "900px",
          maxBodyHeight: "600px",
          minBodyHeight: "300px",
          overflowY: "inherit",
          actionsColumnIndex: -1,
          addRowPosition: "first",
        }}
        components={{
          Cell: (props) => (
            <MTableCell
              {...props}
              style={{
                padding: "4px 4px",
                height: "24px",
                textAlign: "center",
                fontSize: "13px",
              }}
            />
          ),
        }}
      />
   <div className="form-row">
     <div className="form-group col-md-12">
       <div className="form-row justify-content-end">
         <div className="pull-right">
           <button
             style={{ borderRadius: "4px" }}
             className="btn btn-primary"
             onClick={() => {
               setIsSubmitDisable(true);
               handleSubmitMaster();
             }}
             // disabled={isSubmitDisable}
           >
             <i className="fa fa-floppy-o "></i> Submit
           </button>
         </div>
       </div>
     </div>
   </div>

   
 </div>
</div>
      ):<div hidden={sizeOption.length ==0} style={{fontSize:"14", fontWeight:"bold", textAlign:"center", color:"red"}}>
        <p>No Item Found for Consumption</p>
        </div>}

    


<div className="form-row">


    {sizeRatioVersion.length > 0 && (
        <div className="form-group d-flex w-100" style={{ overflowX: "auto" }}>  
        <table
          border="1"
          cellPadding="5"
          style={{ borderCollapse: "collapse", width: "100%", fontSize: "14px" }}
        >
          <thead>
            <tr style={{ height: rowHeight }}>
              <th
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                  backgroundColor: "#88a9e191",
                  textAlign: "center",
                }}
                colSpan={totalCols}
              >
                Size Ratio Groups
              </th>
            </tr>
          </thead>

          <tbody>
            {versions.map((version) => {
              const items = groups[version];
              return (
                <React.Fragment key={version}>
                 
                 
                   <tr>
                    <th
                      style={{
                        fontSize: "14px",
                        fontWeight: "bold",
                        backgroundColor: "#d6e4f0",
                        textAlign: "center",
                      }}
                      colSpan={totalCols}
                    >
                      Ratio Group - {version}
                    </th>
                  </tr> 
                 
                 
     <td style={{ verticalAlign: "top", width: "15%", border: "1px solid #ccc" }}>
  <table className="common-table">
    <tbody>
  
<tr style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff", 
      borderRadius:"2px",
      marginBottom: "2px",          
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          padding: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
        Item Name:
      </div>
      <div
        style={{
          flex: 1,
          padding: "3px",
          fontWeight: "bold",
          background: "#87CEEB",
        }}
      >
       {items[0]?.item}
      </div>
    </div>
  </td>
</tr>


<tr style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff", 
      borderRadius:"2px",
      marginBottom: "2px",           
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          padding: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
        Marker No:
      </div>
      <div
        style={{
          flex: 1,
          paddingLeft: "3px",
          fontWeight: "bold",
          background: "#87CEEB",
        }}
      >
       {items[0]?.version}
      </div>
    </div>
  </td>
</tr>

<tr style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          paddingTop: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
        Lay Qty <span style={{ color: "red" }}>*</span>
      </div>
      <div
        style={{
          flex: 1,
          paddingLeft: "5px",
          fontWeight: "bold",
        }}
      >
        <input
          // type="text"
          // value={items[0]?.layqty}
          // readOnly
           type="number"
           defaultValue={items[0]?.layqty}
          
          onChange={(e) => {
            const newValue = Number(e.target.value); 
           
            const updatedSizeRatioVersion = sizeRatioVersion.map((item) =>
              item.version == version
                ? { ...item, layqty: newValue }
                : item
            );
            const updated = recalculateRunningBalances(updatedSizeRatioVersion);
            setSizeRatioVersion(updated);
          }}

          style={{
            width: "100%",  
            height:"25px",  
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  </td>
</tr> 



{/* <tr style={{ height: "25px" }}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          paddingTop: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
        Lay Qty <span style={{ color: "red" }}>*</span>
      </div>

      <div style={{ flex: 1, paddingLeft: "5px", fontWeight: "bold" }}>
        <input
          type="number"
          defaultValue={items[0]?.layqty}
          onChange={(e) => {
            debugger
            const newValue = Number(e.target.value);

            // 🔹 Copy the main array
            const updatedSizeRatioVersion = [...sizeRatioVersion];

            // 🔹 Find the target version object
            const versionIndex = updatedSizeRatioVersion.findIndex(
              (v) => v.version == version
            );

            if (versionIndex != -1) {
              // 🔹 Copy that version’s data
              const updatedVersion = { ...updatedSizeRatioVersion[versionIndex] };

              // 🔹 Update layqty for all items in this version
              const updatedItems = updatedVersion.items.map((item) => ({
                ...item,
                layqty: newValue,
              }));

              // 🔹 Replace items back into version
              updatedVersion.items = updatedItems;

              // 🔹 Put it back into the main array
              updatedSizeRatioVersion[versionIndex] = updatedVersion;

              // 🔹 Recalculate using the entire structure
              const recalculated = recalculateRunningBalances(updatedSizeRatioVersion);

              // 🔹 Update state
              setSizeRatioVersion(recalculated);
            }
          }}
          style={{
            width: "100%",
            height: "25px",
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  </td>
</tr> */}


<tr style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          paddingTop: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
       No of Parts
      </div>
      <div
        style={{
          flex: 1,
          paddingLeft: "5px",
          fontWeight: "bold",
        }}
      >
        <input
          type="number"
           defaultValue={items[0]?.numberofparts}
            // onChange={(e)=>{
            //   items[0].numberofparts = e.target.value;
            //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])
              
            // }}
       onChange={(e) => {
          setShowUpdateButton(true);
          setSizeRatioVersionNewShow(false);
            const newValue = Number(e.target.value); 
           
            const updatedSizeRatioVersion = sizeRatioVersion.map((item) =>
              item.version == version
                ? { ...item, numberofparts: newValue }
                : item
            );
            setSizeRatioVersion(updatedSizeRatioVersion);
          }}
          style={{
            width: "100%",  
             height:"25px",  
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  </td>
</tr>


<tr style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff", 
      borderRadius:"2px",
      marginBottom: "2px",           
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          padding: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
       Marker Cons. Pc
      </div>
      <div
        style={{
          flex: 1,
          padding: "3px",
          fontWeight: "bold",
          background: "#87CEEB",
        }}
      >
      {items[0]?.markerconspcs}
      </div>
    </div>
  </td>
</tr>



    </tbody>
  </table>
</td>


 <td style={{ verticalAlign: "top", width: "15%", border: "1px solid #ccc" }}>
  <table className="common-table">
    <tbody>
  


<tr style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          paddingTop: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
          Fabric Width <span style={{ color: "#db7948c9" }}>(Inch)</span> 
      </div>
      <div
        style={{
          flex: 1,
          paddingLeft: "5px",
          fontWeight: "bold",
        }}
      >
        <input
          // type="text"
          // value= {items[0]?.fabricwidth}
          // readOnly
          type="number"
           defaultValue={items[0]?.fabricwidth}
            // onChange={(e)=>{
            //   items[0].fabricwidth = e.target.value;
            //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])
              
            // }}
             onChange={(e) => {
          setShowUpdateButton(true);
          setSizeRatioVersionNewShow(false);
            const newValue = Number(e.target.value); 
           
            const updatedSizeRatioVersion = sizeRatioVersion.map((item) =>
              item.version == version
                ? { ...item, fabricwidth: newValue }
                : item
            );
            setSizeRatioVersion(updatedSizeRatioVersion);
          }}
          style={{
            width: "100%",  
            height:"25px",  
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  </td>
</tr>


<tr style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          padding: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
      Cutt.Width <span style={{ color: "#db7948c9" }}>(Inch)</span> 
      </div>
      <div
        style={{
          flex: 1,
          fontWeight: "bold",
        }}
      >
        <input
          // type="text"
          // value= {items[0]?.cuttingwidth}
          // readOnly
           type="number"
           defaultValue={items[0]?.cuttingwidth}
            // onChange={(e)=>{
            //   items[0].cuttingwidth = e.target.value;
            //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])
              
            // }}
            onChange={(e) => {
          setShowUpdateButton(true);
          setSizeRatioVersionNewShow(false);
            const newValue = Number(e.target.value); 
           
            const updatedSizeRatioVersion = sizeRatioVersion.map((item) =>
              item.version == version
                ? { ...item, cuttingwidth: newValue }
                : item
            );
            setSizeRatioVersion(updatedSizeRatioVersion);
          }}
          style={{
            width: "100%",  
             height:"25px",  
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  </td>
</tr>


<tr style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          paddingTop: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
     Shrinkage <span style={{ color: "#db7948c9" }}>%(Wash)</span>  
      </div>
      <div
        style={{
          flex: 1,
           paddingLeft: "5px",
          fontWeight: "bold",
        }}
      >
        <input
          type="number"
          // value= {items[0]?.shrinkagewashper}
          // readOnly
           defaultValue={items[0]?.shrinkagewashper}
            // onChange={(e)=>{
            //   items[0].shrinkagewashper = e.target.value;
            //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])
              
            // }}
             onChange={(e) => {
          setShowUpdateButton(true);
          setSizeRatioVersionNewShow(false);
            const newValue = Number(e.target.value); 
           
            const updatedSizeRatioVersion = sizeRatioVersion.map((item) =>
              item.version == version
                ? { ...item, shrinkagewashper: newValue }
                : item
            );
            setSizeRatioVersion(updatedSizeRatioVersion);
          }}
          style={{
            width: "100%",  
             height:"25px",  
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  </td>
</tr>

<tr style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          paddingTop: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
   Shrinkage
 <span style={{ color: "#db7948c9" }}>%(Steam)</span>  
      </div>
      <div
        style={{
           paddingLeft: "5px",
          flex: 1,
          fontWeight: "bold",
        }}
      >
        <input
          type="number"
          // value= {items[0]?.shrinkagesteamper}
           defaultValue={items[0]?.shrinkagesteamper}
            // onChange={(e)=>{
            //   items[0].shrinkagesteamper = e.target.value;
            //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])
              
            // }}
            onChange={(e) => {
          setShowUpdateButton(true);
          setSizeRatioVersionNewShow(false);
            const newValue = Number(e.target.value); 
           
            const updatedSizeRatioVersion = sizeRatioVersion.map((item) =>
              item.version == version
                ? { ...item, shrinkagesteamper: newValue }
                : item
            );
            setSizeRatioVersion(updatedSizeRatioVersion);
          }}
          style={{
            width: "100%",  
            height:"25px",  
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  </td>
</tr>


<tr style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff", 
      borderRadius:"2px",
      marginBottom: "2px",           
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
           paddingTop: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
       Marker Cons. TTL <span style={{ color: "#db7948c9" }}>(Yds)</span> 
      </div>
      <div
        style={{
          flex: 1,
           paddingTop: "3px",
           paddingLeft: "5px",
          fontWeight: "bold",
          background: "#87CEEB",
        }}
      >
      {/* {items[0]?.markerconsttl} */}
    
      {
      (parseFloat((items.reduce(
      (sum, it) => sum + (Number(it.sizeqty) || 0),
      0
    )) + (items[0]?.version == maxVersion? items.reduce(
        (sum, it) => sum + (it.sizeBalance),
        0
      ):0))
    
    *
    (items[0]?.ratiototal > 0
  ? parseFloat(
      (items[0]?.markerlengthyds +
        (items[0]?.markerlengthinch / 36)) /
        items[0]?.ratiototal
    ).toFixed(6)
  : 0)).toFixed(5)
    }
      </div>
    </div>
  </td>
</tr>

    </tbody>
  </table>
</td>


 <td style={{ verticalAlign: "top", width: "15%", border: "1px solid #ccc" }}>
  <table className="common-table">
    <tbody>
  


<tr  style={{height:"25px"}}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          paddingTop: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
          Mkr Lgth<span style={{ color: "#db7948c9" }}>(Yds)</span>  
      </div>
      <div
        style={{
          flex: 1,
          padding: "2px",
          fontWeight: "bold",
        }}
      >
        <input
          type="number"
          defaultValue= {items[0]?.markerlengthyds}
          // readOnly
          onChange={(e)=>{
              // items[0].markerlengthyds = e.target.value;
              // setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])
              
              items[0].markerlengthyds = e.target.value;
              const updated = recalculateRunningBalances(sizeRatioVersion);
              setSizeRatioVersion(updated);
            }}
          style={{
            width: "100%",  
            height:"25px",  
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
       <div
        style={{
           paddingTop: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
         Inch
      </div>
      <div
        style={{
          flex: 1,
          padding: "2px",
          fontWeight: "bold",
        }}
      >
        <input
          type="number"
          defaultValue={items[0]?.markerlengthinch}
            onChange={(e)=>{
              // items[0].markerlengthinch = e.target.value;
              // setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])
              items[0].markerlengthinch = e.target.value;
              const updated = recalculateRunningBalances(sizeRatioVersion);
              setSizeRatioVersion(updated);
              
            }}
          // readOnly
          style={{
            width: "100%",  
            height:"25px",  
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  </td>
</tr>


<tr>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          padding: "6px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
     Marker Efficiency<span style={{ color: "#db7948c9" }}>(%)</span>  
      </div>
      <div
        style={{
          flex: 1,
          padding: "2px",
          fontWeight: "bold",
        }}
      >
        <input
          type="number"
         
            defaultValue={items[0]?.markereffiper}
            // onChange={(e)=>{
            //   items[0].markereffiper = e.target.value;
            //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])
              
            // }}
            onChange={(e) => {
          setShowUpdateButton(true);
          setSizeRatioVersionNewShow(false);
            const newValue = Number(e.target.value); 
           
            const updatedSizeRatioVersion = sizeRatioVersion.map((item) =>
              item.version == version
                ? { ...item, markereffiper: newValue }
                : item
            );
            setSizeRatioVersion(updatedSizeRatioVersion);
          }}
          // readOnly
          style={{
            width: "100%",  
             height:"30px",  
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  </td>
</tr>


<tr>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          padding: "6px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
          Ratio Total

      </div>
     <div
        style={{
          flex: 1,
          padding: "6px",
          fontWeight: "bold",
          background: "#87CEEB",
        }}
      > {items[0]?.ratiototal }
      
      </div>
    </div>
  </td>
</tr>

<tr>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          padding: "6px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
          Total Qty <span style={{ color: "#db7948c9" }}>(PC)</span>  

      </div>
     <div
        style={{
          flex: 1,
          padding: "6px",
          fontWeight: "bold",
          background: "#87CEEB",
        }}
      >
         {(items[0]?.totalqtypcs +
       (items[0]?.version == maxVersion? items.reduce(
        (sum, it) => sum + (it.sizeBalance<0?0:it.sizeBalance),
        0
      ):0))
       }

        {/* {items[0]?.totalqtypcs} */}
      </div>
    </div>
  </td>
</tr>

    </tbody>
  </table>
</td>

 <td style={{ verticalAlign: "top", width: "70%", border: "1px solid #ccc" }}>
            <table className="size-table">
              <thead>
                <tr>
                  <th className="size-title" colSpan={items.length + 2}>
                    Size Ratio
                  </th>
                </tr>
                <tr style={{height:"25px", padding:"1px"}}>
                  <th className="st-left">Size</th>
                  {items.map((it, i) => (
                    <th key={i} className="st-center">{it.size}</th>
                  ))}
                  <th className="st-right">Total</th>
                </tr>
              </thead>
              <tbody>
<tr style={{ height: "20px" }}>
  <td
    className="row-label"
    style={{ padding: "1px", lineHeight: "1", fontSize: "12px" }}
  >
   Remaining Qty
  </td>
  {items.map((it, idx) => (
    <td key={idx} style={{ padding: "1px", fontSize: "12px", lineHeight: "1", fontWeight:"bold" }}>
      {it.runningbalance<0?0:it.runningbalance}
    </td>
  ))}
  <td
    className="total-cell blue"
    style={{ padding: "1px", lineHeight: "1", fontSize: "12px" , fontWeight:"bold"}}
  >
    {
      items.reduce(
        (sum, it) => sum + (it.runningbalance<0?0:it.runningbalance),
        0
      )
    }
  </td>
</tr>
         
<tr style={{ height: "20px" }}>
  <td
    className="row-label"
    style={{ padding: "1px", lineHeight: "1", fontSize: "12px" }}
  >
    Ratio
  </td>
  {items.map((it, idx) => (
    <td key={idx} style={{ padding: "1px" }}>
      <input
        type="number"
      //  value={it.ratio ?? ""}
                  // onChange={(e) => {
                  //   const updated = [...sizeRatioVersion];
                  //   updated[idx].ratio = e.target.value;
                  //   setSizeRatioOption(updated);
                  // }}
           defaultValue={it.ratio ?? ""}
            // onChange={(e)=>{
            //   const updated = [...sizeRatioVersion];
            //   updated[idx].ratio = e.target.value;
            //   setSizeRatioOption(updated);
            // }}    
            onChange={(e) => {
                    // debugger
                    //  if((e.target.value * items[0]?.layqty||0)<= (it.runningbalance<0?0: (it.runningbalance+1))){
                    // const updated = [...sizeRatioVersion];
                    // updated[idx].ratio = e.target.value;
                    // updated[idx].sizeqty = (e.target.value * items[0]?.layqty||0) ;
                    // updated[idx].sizeBalance = (it.runningbalance - updated[idx].sizeqty) ;
                    // updated[0].ratiototal  = items.reduce(
                    //   (sum, it) => sum + (Number(it.ratio) || 0),
                    //   0
                    // );
                    // updated[0].totalqtypcs  = items.reduce(
                    //   (sum, it) => sum + (Number(it.sizeqty) || 0),
                    //   0
                    // );
                    //  updated[0].totalbalance = items.reduce(
                    //   (sum, it) => sum + (Number(it.sizeBalance) || 0),
                    //   0
                    // )

                    // setSizeRatioVersion(updated);
                    // }else{
                    //   toast.error("Quantity cannot be greater than Balance");
                    //   const updated = [...sizeRatioVersion];
                    //    updated[idx].ratio = e.target.value;
                    //   updated[idx].sizeqty = 0;
                    //   updated[idx].ratiototal = 0;
                    //   updated[idx].totalqtypcs = 0;
                    //   updated[idx].totalbalance = 0;
                    //   updated[idx].sizeBalance = items.reduce(
                    //   (sum, it) => sum + (Number(it.qty) || 0),
                    //   0
                    // );
                    //   setSizeRatioVersion(updated);
                    // }
                     const newValue = e.target.value;
                    items[idx].ratio = newValue; // or layqty depending on field
                    const updated = recalculateRunningBalances(sizeRatioVersion);
                    setSizeRatioVersion(updated);
                  }}    
        className="small-input"
        style={{
          padding: "1px",
          margin: "0",
          height: "18px",
          lineHeight: "1",
          fontSize: "12px",
          boxSizing: "border-box"
        }}
      />
    </td>
  ))}
  <td
    className="total-cell"
    style={{ padding: "1px", lineHeight: "1", fontSize: "12px", fontWeight:"bold" }}
  >
    {items[0].ratiototal}
  </td>
</tr>


<tr style={{ height: "20px" }}>
  <td
    className="row-label"
    style={{ padding: "1px", lineHeight: "1", fontSize: "12px" }}
  >
   Taken Qty
  </td>
  {items.map((it, idx) => (
    <td key={idx} 
     style={{
      padding: "1px", fontSize: "12px", lineHeight: "1", fontWeight:"bold",
    backgroundColor: it.sizeqty == 0 && it.ratio > 0 ? "red" : "transparent",
    color: it.sizeqty == 0 && it.ratio > 0 ? "white" : '',
    textAlign: "center",
  }}
    
    // style={{ padding: "1px", fontSize: "12px", lineHeight: "1", fontWeight:"bold" }}
    >
      {it.sizeqty}
      {/* {((parseInt(it.ratio||0) * parseInt(items[0]?.layqty)||0)<=(it.runningbalance<0?0: (it.runningbalance+1))?(parseInt(it.ratio||0) * parseInt(items[0]?.layqty)||0):0)} */}
    </td>
  ))}
  <td
    className="total-cell blue"
    style={{ padding: "1px", lineHeight: "1", fontSize: "12px", fontWeight:"bold" }}
  >
    {items[0].totalqtypcs}
  </td>
</tr>
 

<tr style={{ height: "20px" }}>
  <td
    className="row-label"
    style={{ padding: "1px", lineHeight: "1", fontSize: "12px" }}
  >
    Balance
  </td>
  {items.map((it, idx) => (
    <td
      key={idx}
      className="balance-cell"
      style={{ padding: "1px", fontSize: "12px", lineHeight: "1", fontWeight:"bold" }}
    >
      {/* {it.sizeBalance} */}
        {(it.runningbalance - ((parseInt(it.ratio||0) * parseInt(items[0]?.layqty)||0)<=(it.runningbalance<0?0: (it.runningbalance+1))?(parseInt(it.ratio||0) * parseInt(items[0]?.layqty)||0):0)) }
    </td>
  ))}
  <td
    className="total-cell"
    style={{ padding: "1px", lineHeight: "1", fontSize: "12px", backgroundColor:"#d7bb6e", fontWeight:"bold" }}
  >
    {/* {items[0].totalqtypcs} */}
     {
      items.reduce(
        (sum, it) => sum + (it.sizeBalance<0?0:it.sizeBalance),
        0
      )
    }
  </td>
</tr>


<tr style={{ height: "20px" }}>
  <td
    className="row-label"
    style={{ padding: "1px", lineHeight: "1", fontSize: "12px" }}
  >
    Comments
  </td>
  <td colSpan={items.length} style={{ padding: "1px" }}>
    <input
      type="text"
        className="small-input"
     
       style={{
            width: "100%",  
             height:"25px",  
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
      placeholder="Enter Comments"
      value= {items[0].comments}
                // onChange={(e) => {
                //   const updated = sizeRatioOption.map((item) => ({
                //     ...item,
                //     comments: e.target.value,
                //   }));
                //   setSizeRatioOption(updated);
                // }}
    />
  </td>
  <td style={{ padding: "1px" }}>
    <button
      type="button"
      className="btn btn-sm btn-danger w-100"
      style={{
        height: "20px",
        lineHeight: "1",
        fontSize: "14px",
        padding: "0"
      }}
       onClick={() => deleteDetailsData(items)}
    >
      Remove
    </button>
  </td> 
  
</tr>


 </tbody>
</table>
         
</td>

                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    )}
</div>




    <div>
  
  
  
  
  {sizeRatioVersionNew.length > 0 && (
  <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "14px" }}>
    <tbody>
      <tr>
       <td style={{ verticalAlign: "top", width: "15%", border: "1px solid #ccc" }}>
    <table className="common-table">
      <tbody>
    
  <tr style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff", 
        borderRadius:"2px",
        marginBottom: "2px",          
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            padding: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
          Item Name:
        </div>
        <div
          style={{
            flex: 1,
            padding: "3px",
            fontWeight: "bold",
            background: "#87CEEB",
          }}
        >
         {sizeRatioVersionNew[0].item}
        </div>
      </div>
    </td>
  </tr>
  
  
  <tr style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff", 
        borderRadius:"2px",
        marginBottom: "2px",           
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            padding: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
          Marker No:
        </div>
        <div
          style={{
            flex: 1,
            paddingLeft: "3px",
            fontWeight: "bold",
            background: "#87CEEB",
          }}
        >
         {sizeRatioVersionNew[0].version}
        </div>
      </div>
    </td>
  </tr>
  
  <tr style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff",
        borderRadius: "2px",
        marginBottom: "2px",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            paddingTop: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
          Lay Qty <span style={{ color: "red" }}>*</span>
        </div>
        <div
          style={{
            flex: 1,
            paddingLeft: "5px",
            fontWeight: "bold",
          }}
        >
          <input
            type="number"
            defaultValue={sizeRatioVersionNew[0]?.layqty}
              onChange={(e)=>{
                debugger
                const updated = [...sizeRatioVersionNew];
                updated[0].layqty = parseInt(e.target.value)
                 setSizeRatioVersionNew(updated);
  
              }}
            style={{
              width: "100%",  
              height:"25px",  
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
      </div>
    </td>
  </tr>
  
  
  <tr style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff",
        borderRadius: "2px",
        marginBottom: "2px",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            paddingTop: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
         No of Parts
        </div>
        <div
          style={{
            flex: 1,
            paddingLeft: "5px",
            fontWeight: "bold",
          }}
        >
          <input
             type="number"
            defaultValue={sizeRatioVersionNew[0]?.numberofparts}
              onChange={(e)=>{
                debugger
                sizeRatioVersionNew[0].numberofparts = parseInt(e.target.value)
              }}
            style={{
              width: "100%",  
               height:"25px",  
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
      </div>
    </td>
  </tr>
  
  
  <tr style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff", 
        borderRadius:"2px",
        marginBottom: "2px",           
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            padding: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
         Marker Cons. Pc 
        </div>
        <div
          style={{
            flex: 1,
            padding: "3px",
            fontWeight: "bold",
            background: "#87CEEB",
          }}
        >
         {sizeRatioVersionNew[0]?.ratiototal > 0
    ? parseFloat(
        (sizeRatioVersionNew[0]?.markerlengthyds +
          (sizeRatioVersionNew[0]?.markerlengthinch / 36)) /
          sizeRatioVersionNew[0]?.ratiototal
      ).toFixed(6)
    : 0}
  
        </div>
      </div>
    </td>
  </tr>
  
  
  
      </tbody>
    </table>
  </td>
  
  
   <td style={{ verticalAlign: "top", width: "15%", border: "1px solid #ccc" }}>
    <table className="common-table">
      <tbody>
    
  
  
  <tr style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff",
        borderRadius: "2px",
        marginBottom: "2px",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            paddingTop: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
            Fabric Width <span style={{ color: "#db7948c9" }}>(Inch)</span> 
        </div>
        <div
          style={{
            flex: 1,
            paddingLeft: "5px",
            fontWeight: "bold",
          }}
        >
          <input
             type="number"
            defaultValue={sizeRatioVersionNew[0]?.fabricwidth}
              onChange={(e)=>{
                debugger
                sizeRatioVersionNew[0].fabricwidth = parseInt(e.target.value)
              }}
            style={{
              width: "100%",  
              height:"25px",  
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
      </div>
    </td>
  </tr>
  
  
  <tr style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff",
        borderRadius: "2px",
        marginBottom: "2px",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            padding: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
        Cutt.Width <span style={{ color: "#db7948c9" }}>(Inch)</span> 
        </div>
        <div
          style={{
            flex: 1,
            fontWeight: "bold",
          }}
        >
          <input
             type="number"
            defaultValue={sizeRatioVersionNew[0]?.cuttingwidth}
              onChange={(e)=>{
                debugger
                sizeRatioVersionNew[0].cuttingwidth = parseInt(e.target.value)
              }}
            style={{
              width: "100%",  
               height:"25px",  
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
      </div>
    </td>
  </tr>
  
  
  <tr style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff",
        borderRadius: "2px",
        marginBottom: "2px",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            paddingTop: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
       Shrinkage <span style={{ color: "#db7948c9" }}>%(Wash)</span>  
        </div>
        <div
          style={{
            flex: 1,
             paddingLeft: "5px",
            fontWeight: "bold",
          }}
        >
          <input
            type="number"
            defaultValue={sizeRatioVersionNew[0]?.shrinkagewashper}
              onChange={(e)=>{
                debugger
                sizeRatioVersionNew[0].shrinkagewashper = parseInt(e.target.value)
              }}
            style={{
              width: "100%",  
               height:"25px",  
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
      </div>
    </td>
  </tr>
  
  <tr style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff",
        borderRadius: "2px",
        marginBottom: "2px",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            paddingTop: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
     Shrinkage
   <span style={{ color: "#db7948c9" }}>%(Steam)</span>  
        </div>
        <div
          style={{
             paddingLeft: "5px",
            flex: 1,
            fontWeight: "bold",
          }}
        >
          <input
            type="number"
            defaultValue={sizeRatioVersionNew[0]?.shrinkagesteamper}
              onChange={(e)=>{
                debugger
                sizeRatioVersionNew[0].shrinkagesteamper = parseInt(e.target.value)
              }}
          
            style={{
              width: "100%",  
              height:"25px",  
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
      </div>
    </td>
  </tr>
  
  
  <tr style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff", 
        borderRadius:"2px",
        marginBottom: "2px",           
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
             paddingTop: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
         Marker Cons. TTL <span style={{ color: "#db7948c9" }}>(Yds)</span> 
        </div>
        <div
          style={{
            flex: 1,
             paddingTop: "3px",
             paddingLeft: "5px",
            fontWeight: "bold",
            background: "#87CEEB",
          }}
        >
        {parseFloat((sizeRatioVersionNew.reduce(
        (sum, it) => sum + (Number(it.sizeqty) || 0),
        0
      ))*(sizeRatioVersionNew[0]?.ratiototal > 0
    ? parseFloat(
        (sizeRatioVersionNew[0]?.markerlengthyds +
          (sizeRatioVersionNew[0]?.markerlengthinch / 36)) /
          sizeRatioVersionNew[0]?.ratiototal
      ).toFixed(6)
    : 0)).toFixed(5)
      }
        </div>
      </div>
    </td>
  </tr>
  
      </tbody>
    </table>
  </td>
  
   <td style={{ verticalAlign: "top", width: "15%", border: "1px solid #ccc" }}>
    <table className="common-table">
      <tbody>
    
  
  
  <tr  style={{height:"25px"}}>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff",
        borderRadius: "2px",
        marginBottom: "2px",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            paddingTop: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
            Mkr Lgth<span style={{ color: "#db7948c9" }}>(Yds)</span>  <span style={{ color: "red" }}>*</span>
        </div>
        <div
          style={{
            flex: 1,
            padding: "2px",
            fontWeight: "bold",
          }}
        >
          <input
             type="number"
            defaultValue={sizeRatioVersionNew[0]?.markerlengthyds}
              onChange={(e)=>{
                debugger
                const updated = [...sizeRatioVersionNew];
                updated[0].markerlengthyds = parseInt(e.target.value);
                setSizeRatioVersionNew(updated)
                
              }}
            style={{
              width: "100%",  
              height:"25px",  
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
         <div
          style={{
             paddingTop: "3px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
           Inch <span style={{ color: "red" }}>*</span>
        </div>
        <div
          style={{
            flex: 1,
            padding: "2px",
            fontWeight: "bold",
          }}
        >
          <input
            type="number"
            defaultValue={sizeRatioVersionNew[0]?.markerlengthinch}
              onChange={(e)=>{
               const updated = [...sizeRatioVersionNew];
                updated[0].markerlengthinch = parseInt(e.target.value)
                 setSizeRatioVersionNew(updated)
              }}
            style={{
              width: "100%",  
              height:"25px",  
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
      </div>
    </td>
  </tr>
  
  
  <tr>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff",
        borderRadius: "2px",
        marginBottom: "2px",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            padding: "6px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
       Marker Efficiency<span style={{ color: "#db7948c9" }}>(%)</span>  
        </div>
        <div
          style={{
            flex: 1,
            padding: "2px",
            fontWeight: "bold",
          }}
        >
          <input
            type="number"
            defaultValue={sizeRatioVersionNew[0]?.markereffiper}
              onChange={(e)=>{
                debugger
                sizeRatioVersionNew[0].markereffiper = parseInt(e.target.value)
              }}
            style={{
              width: "100%",  
               height:"30px",  
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
      </div>
    </td>
  </tr>
  
  
  <tr>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff",
        borderRadius: "2px",
        marginBottom: "2px",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            padding: "6px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
            Ratio Total
  
        </div>
       <div
          style={{
            flex: 1,
            padding: "6px",
            fontWeight: "bold",
            background: "#87CEEB",
          }}
        >  
         {sizeRatioVersionNew.reduce(
        (sum, it) => sum + (Number(it.ratio) || 0),
        0
      )}
        </div>
      </div>
    </td>
  </tr>
  
  <tr>
    <td
      style={{
        padding: 0,
        border: "1px solid #bbadadff",
        borderRadius: "2px",
        marginBottom: "2px",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div
          style={{
            padding: "6px",
            fontWeight: "bold",
            background: "#e9ecef",
            whiteSpace: "nowrap",
          }}
        >
            Total Qty <span style={{ color: "#db7948c9" }}>(PC)</span>  
  
        </div>
       <div
          style={{
            flex: 1,
            padding: "6px",
            fontWeight: "bold",
            background: "#87CEEB",
          }}
        >
         {sizeRatioVersionNew.reduce(
        (sum, it) => sum + (Number(it.sizeqty) || 0),
        0
      )}
        </div>
      </div>
    </td>
  </tr>
  
      </tbody>
    </table>
  </td>
  
  
        <td style={{ verticalAlign: "top", width: "70%", border: "1px solid #ccc" }}>
              <table className="size-table">
                <thead>
                  <tr>
                    <th className="size-title" colSpan={sizeRatioVersionNew.length + 2}>
                      Size Ratio
                    </th>
                  </tr>
                  <tr style={{height:"25px", padding:"1px"}}>
                    <th className="st-left">Size</th>
                    {sizeRatioVersionNew.map((it, i) => (
                      <th key={i} className="st-center">{it.size}</th>
                    ))}
                    <th className="st-right">Total</th>
                  </tr>
                </thead>
                <tbody>
  
                  
  <tr style={{ height: "20px" }}>
    <td
      className="row-label"
      style={{ padding: "1px", lineHeight: "1", fontSize: "12px",fontWeight:"bold" }}
    >
     Remaining Qty
    </td>
     {sizeRatioVersionNew.map((it, i) => (
    <th key={i} className="st-center" style={{padding: "1px", lineHeight: "1", fontSize: "12px",fontWeight:"bold"}}>{it.qty<0?0:it.qty}</th>
     ))}
    <td
      className="total-cell blue"
      style={{ padding: "1px", lineHeight: "1", fontSize: "12px",fontWeight:"bold" }}
    >
      {sizeRatioVersionNew.reduce(
        (sum, it) => sum + (Number(it.qty<0?0:it.qty) || 0),
        0
      )}
    </td>
  </tr>
  
           
  <tr style={{ height: "20px" }}>
    <td
      className="row-label"
      style={{ padding: "1px", lineHeight: "1", fontSize: "12px" }}
    >
      Ratio
    </td>
    {sizeRatioVersionNew.map((it, idx) => (
      <td key={idx} style={{ padding: "1px", fontSize: "12px",fontWeight:"bold" }}>
        <input
          type="number"
          readOnly={parseInt(sizeRatioVersionNew[0]?.layqty||0)>0 ?false:true}
         value={it.ratio ?? ""}
                    onChange={(e) => {
                      debugger
                      if((e.target.value * sizeRatioVersionNew[0]?.layqty||0)<= (it.balance+1)){
                      const updated = [...sizeRatioVersionNew];
                      updated[idx].ratio = e.target.value;
                      updated[idx].sizeqty = (e.target.value * sizeRatioVersionNew[0]?.layqty||0) ;
                      updated[idx].sizeBalance = (it.balance - updated[idx].sizeqty) ;
                      updated[0].ratiototal  = sizeRatioVersionNew.reduce(
                        (sum, it) => sum + (Number(it.ratio) || 0),
                        0
                      );
                      updated[0].totalqtypcs  = sizeRatioVersionNew.reduce(
                        (sum, it) => sum + (Number(it.sizeqty) || 0),
                        0
                      );
                       updated[0].totalbalance = sizeRatioVersionNew.reduce(
                        (sum, it) => sum + (Number(it.sizeBalance) || 0),
                        0
                      )
  
                      setSizeRatioVersionNew(updated);
                      }else{
                        toast.error("Quantity cannot be greater than Balance");
                        const updated = [...sizeRatioVersionNew];
                        updated[idx].ratio = 0;
                        updated[idx].sizeqty = 0;
                        updated[idx].ratiototal = 0;
                        updated[idx].totalqtypcs = 0;
                        updated[idx].totalbalance = 0;
                        updated[idx].sizeBalance = sizeRatioVersionNew.reduce(
                        (sum, it) => sum + (Number(it.qty) || 0),
                        0
                      );
                        setSizeRatioVersionNew(updated);
                      }
                      
                    }}
          className="small-input"
          style={{
            padding: "1px",
            margin: "0",
            height: "18px",
            lineHeight: "1",
            fontSize: "12px",
            boxSizing: "border-box"
          }}
        />
      </td>
    ))}
    <td
      className="total-cell"
      style={{ padding: "1px", lineHeight: "1", fontSize: "12px", fontWeight:"bold" }}
    >
      {sizeRatioVersionNew.reduce(
        (sum, it) => sum + (Number(it.ratio) || 0),
        0
      )}
    </td>
  </tr>
  
  
  <tr style={{ height: "20px" }}>
    <td
      className="row-label"
      style={{ padding: "1px", lineHeight: "1", fontSize: "12px" }}
    >
      Take Qty
    </td>
    {sizeRatioVersionNew.map((it, idx) => (
      <td key={idx} style={{ padding: "1px", fontSize: "12px", lineHeight: "1", fontWeight:"bold" }}>
         {it.ratio * sizeRatioVersionNew[0]?.layqty||0 } 
      </td>
    ))}
    <td
      className="total-cell blue"
      style={{ padding: "1px", lineHeight: "1", fontSize: "12px" }}
    >
      {sizeRatioVersionNew.reduce(
        (sum, it) => sum + (Number(it.sizeqty) || 0),
        0
      )}
    </td>
  </tr>
  
  
  <tr style={{ height: "20px" }}>
    <td
      className="row-label"
      style={{ padding: "1px", lineHeight: "1", fontSize: "12px" }}
    >
     Balance
    </td>
    {sizeRatioVersionNew.map((it, idx) => (
      <td
        key={idx}
        className="balance-cell"
        style={{ padding: "1px", fontSize: "12px", lineHeight: "1", fontWeight:"bold" }}
      >
        {
        (it.balance - it.sizeqty)
        }
      </td>
    ))}
   
  
    <td
      className="total-cell"
      style={{ padding: "1px", lineHeight: "1", fontSize: "12px", fontWeight:"bold", backgroundColor:"#d7bb6e" }}
    >
      {
        sizeRatioVersionNew.reduce(
          (sum, it) => sum + ((it.balance - it.sizeqty)<0?0:(it.balance - it.sizeqty)),
          0
        )
      }
    </td>
  </tr>
  
  
  <tr style={{ height: "20px" }}>
    <td
      className="row-label"
      style={{ padding: "1px", lineHeight: "1", fontSize: "12px" }}
    >
      Comments
    </td>
    <td colSpan={sizeRatioVersionNew.length} style={{ padding: "1px" }}>
      <input
        type="text"
          className="small-input"
       
         style={{
              width: "100%",  
               height:"25px",  
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
        placeholder="Enter Comments"
        value={
                    sizeRatioVersionNew.length > 0
                      ? sizeRatioVersionNew[0].comments ?? ""
                      : ""
                  }
                  onChange={(e) => {
                    const updated = sizeRatioVersionNew.map((item) => ({
                      ...item,
                      comments: e.target.value,
                    }));
                    setSizeRatioVersionNew(updated);
                  }}
      />
    </td>
    <td style={{ padding: "1px" }}>
      <button
        type="button"
         className="btn btn-sm btn-success w-100"
        style={{
          height: "20px",
          lineHeight: "1",
          fontSize: "14px",
          padding: "0"
        }}
         onClick={postSizeRatio}
      >
        Save
      </button>
       <button
        type="button"
         className="btn btn-sm btn-danger w-100"
        style={{
          height: "20px",
          lineHeight: "1",
          fontSize: "14px",
          padding: "0"
        }}
         onClick={()=>{
          setSizeRatioVersionNewShow(true);
          setSizeRatioVersionNew([]);
         }}
      >
        Cancel
      </button>
    </td>
  </tr>
   </tbody>
  </table>
           
  </td>
     
     
      </tr>
    </tbody>
  </table>
   )}
  
    <div className="col-md-12" style={{ paddingTop: "0px", paddingLeft: "0px", marginTop: "-10px" }}>
         <button
          style={{marginLeft:"-5px"}}
          hidden={sizeRatioVersionNewShow==false?true:false}
          id="btnAddNew"
          className="btn btn-primary"
          type="button"
           onClick={(e)=>{
            loadSizeRatioNew(itemMasterId);
            setSizeRatioVersionNewShow(false);
            setShowUpdateButton(false);
           }}
        >
          <i className="fa fa-plus-circle"></i> Add Ratio
        </button>
        <button
        style={{marginLeft:"-5px"}}
         hidden={showUpdateButton==true?false:true}
          id="btnAddNew"
          className="btn btn-success"
          type="button"
           onClick={(e)=>{
            updateSizeRatio();
           
           }}
        >
          <i className="fa fa-refresh"></i> Update Ratio
        </button>
         <button
           hidden={showUpdateButton==true?false:true}
          id="btnAddNew"
          className="btn btn-danger"
          type="button"
           onClick={(e)=>{
        
            
           }}
        >
          <i className="fa fa-broom"></i> Clear Changes
        </button>
       
      </div> 
         {/* <div className="form-group col-md-2 pull-right" hidden={sizeRatioVersionNewShow==false?true:false}>
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      getGridPendingList(value, false);
                      
                    }}
                    data-toggle="tooltip"
                    data-placement="Find"
                    title="Find"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-danger ml-3"
                    onClick={resetForm}
                    data-toggle="tooltip"
                    data-placement="Reset"
                    title="Reset"
                  >
                    <i className="fa fa-repeat"> </i>
                  </button>
                </div> */}
  
    </div> 
  

 <React.Fragment>
        <Modal
          show={detailsModal}
          backdrop="static"
          keyboard={false}
          size="xl"
         
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setDetailsModal(false)}
            closeButton
          >
            <Modal.Title></Modal.Title>
          </Modal.Header>
          <Modal.Body>
                            <div className="card">
                  <div
                    className="card-body"
                    style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
                  >
                    <MaterialTable
                          title="Mahedi Test"
                          columns={ColumnsDetails}
                          data={filteredDetailsData}
                          icons={tableIcons}
                          style={{
                            whiteSpace: "pre",
                            overflowY: "auto",
                            textOverflow: "ellipsis",
                          }}
                          options={{
                            selection: false,
                            paging: false,
                            toolbar: false,
                            search: false,
                            filtering: true,
                            tableLayout: "fixed",
                            headerStyle: {
                              position: "sticky",
                              height: 10,
                              // width: "10%",
                              position: "sticky",
                              top: "0",
                              backgroundColor: "#066791",
                              color: "#fff",
                              fontSize: "12px",
                              fontWeight: "bold",
                              textTransform: "Uppercase",
                              padding: "2px",
                              textAlign: "center",
                              zIndex: 1000,
                            },
                            cellStyle: {
                              color: "black",
                              height: "10px",
                              // width: "10%",
                              // padding: "2px",
                              padding: "0px 4px",
                              textAlign: "center",
                            },
                            rowStyle: {
                              fontSize: "13px",
                              border: "none",
                              height: "10px",
                            // width: "10%",
                              padding: "0px",
                              textAlign: "center",
                            },
                            rowStyle: (rowData) => {
                              const index =
                                rowData && rowData.tableData ? rowData.tableData.id : -1;
                              return {
                                backgroundColor:
                                  index !== -1 && index % 2 === 0 ? "#E3F2FD" : "#FAFAFA",
                                color: "white",
                                fontSize: "13px",
                                height: "30px",
                                padding: "5px",
                                textAlign: "center",
                              };
                            },
                            tableCellStyle: {
                              padding: "4px",
                              position: "sticky",
                              top: 20,
                              background: "#f5f5f5",
                              zIndex: 999,
                            },
                            filterCellStyle: {
                              position: "sticky",
                              top: 20,
                              backgroundColor: "#f5f5f5",
                              zIndex: 999,
                              textAlign: "center",
                              padding: "2px",
                            },
                            maxWidth: "900px",
                            minWidth: "900px",
                            maxBodyHeight: "600px",
                            minBodyHeight: "300px",
                            overflowY: "inherit",
                            actionsColumnIndex: -1,
                            addRowPosition: "first",
                          }}
                          components={{
                            Cell: (props) => (
                              <MTableCell
                                {...props}
                                style={{
                                  padding: "4px 4px",
                                  height: "24px",
                                  textAlign: "center",
                                  fontSize: "13px",
                                }}
                              />
                            ),
                          }}
                        />
                  

                    
                  </div>
                  </div>
          </Modal.Body>
          <Modal.Footer>
          <Button
             className="btn btn-success"
              variant="primary"
               onClick={(e) => {handleSubmitDetails()} }
            >
              Add
            </Button>
            <Button
              variant="danger"
               className="btn btn-danger"
              onClick={(e) => {
                setDetailsModal(false);
              
              }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>     
    </div>
  );
}
export default CuttingConsumptionCreate;
