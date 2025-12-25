import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory,useParams } from "react-router";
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
import { TextField } from "@material-ui/core";
import { Modal, Container, Row, Col } from "react-bootstrap";
import { Table, Button, Upload } from "antd";
import { confirmAlert } from "react-confirm-alert";
import ImageBaseURL from "src/axios/ImageUrl";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import $ from "jquery";
import { ExcelRenderer } from "react-excel-renderer";




function HoThreadConsumptionView() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const { Id, Hoversion,Fcversion } = useParams();
  const { Status } = useParams();
  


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
  const [data, setData] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);
 const [ExceletableData, setExceletableData] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [refStyleOption, setRefStyleOption] = useState([]);
  const [selectedRefStyle, setSelectedRefStyle] = useState({
    label: "",
    value: "",
  });

  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: "",
  });
   const [r3ColorCodeOption, setR3ColorCodeOption] = useState([]);
      const [selectedR3ColorCode, setSelectedR3ColorCode] = useState({
        label: "",
        value: 0,
      });
    const [qty, setQty] = useState(null);
    const [actualQty, setActualQty] = useState(0);
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [gmtTypeOption, setGmtTypeOption] = useState([]);
  const [selectedGmtType, setSelectedGmtType] = useState({
    label: "",
    value: "",
  });
  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });
   const [selectedSampleStage, setSelectedSampleStage] = useState({
      label: "",
      value: "",
    });

      const [bookingOption, setBookingOption] = useState([{label: "Selection", value: "1"},{label: "Forecast", value: "2"},{label: "Confirm", value: "3"}]);
      const [selectedBooking, setSelectedBooking] = useState({
        label: "",
        value: "",
      });

 
  const [isChecked, setIsChecked] = useState(0);
    const [finishing, setFinishing] = useState('');

  const [selectedConStage, setSelectedConStage] = useState({
    label: "",
    value: "",
  });

  const [placement, setPlacement] = useState();

  //Details Information
  const [supplierOption, setSupplierOption] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [color, setColor] = useState();
  const [shadeCode, setShadCode] = useState();
  const [constructionOption, setConstructionOption] = useState();
  const [selectedConstruction, setSelectedConstruction] = useState({
    label: "",
    value: "",
  });
  const [finishingOption, setFinishingOption] = useState();
  const [selectedFinishing, setSelectedFinishing] = useState({
    label: "",
    value: "",
  });
  const [texOption, setTexOption] = useState();
  const [selectedTex, setSelectedTex] = useState({
    label: "",
    value: "",
  });
  const [plyOption, setPlyOption] = useState();
  const [selectedPly, setSelectedPly] = useState({
    label: "",
    value: "",
  });
  const [ticketOption, setTicketOption] = useState();
  const [selectedTicket, setSelectedTicket] = useState({
    label: "",
    value: "",
  });
    const [shadeCodeOption, setShadeCodeOption] = useState();
    const [selectedShadeCode, setSelectedShadeCode] = useState({
      label: "",
      value: "",
    });
  const [threadColorOption, setThreadColorOption] = useState();
  const [selectedThreadColor, setSelectedThreadColor] = useState({
    label: "",
    value: "",
  });
  const [standardPacking, setStandardPacking] = useState();
  const [comments, setComments] = useState();
  const [consumption, setConsumption] = useState();
  const [requiredConsumption, setRequiredConsumption] = useState();

  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };


  

  useEffect(() => {
    loadBuyer();
    loadSampleType();
    // loadColor();
    loadSupplier();
    GetMasterByID();
    setExceletableData([]);


  }, []);


    const GetMasterByID = async () => {
      debugger;
      instance
        .post(
          `HoThread/get_ho_thread_notification_details_byid/${encodeURIComponent(Id)}/${encodeURIComponent(Hoversion)}/${encodeURIComponent(Fcversion)}`
            
          
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result !== null) {
             loadimageAndFiles(result[0].RefStyleId,result[0].RefStyleName);
             loadTechPack(result[0].RefStyleId);
             setSelectedBuyer({label: result[0].BuyerName, value :result[0].BuyerId} );
             setSelectedSeason({label: result[0].SeasonName, value :result[0].SeasonId} );
             setSelectedStyle({label: result[0].StyleName, value :result[0].StyleId} );
             setSelectedGmtColor({label: result[0].ColorName, value :result[0].GmtColorId} );
             setSelectedSize({label: result[0].SizeName, value :result[0].SizeId} );
             setSelectedGmtType({label: result[0].GmtTypeName, value :result[0].GmtTypeId} );
             setSelectedSampleType({label: result[0].SampleType, value :result[0].SampleTypeId} );
             setSelectedRefStyle({label: result[0].RefStyleName, value :result[0].RefStyleId} );
             setSelectedConStage({label: result[0].ConsumptionStage, value :result[0].Id} );
             setSelectedBooking({label: result[0].BookingStage, value :result[0].Id} );
             setSelectedR3ColorCode({label: result[0].Model, value :result[0].Id} );
             setSelectedSampleStage({label: result[0].SampleStage, value :result[0].SampleStageId} );
             setQty(result[0].Qty);
             setActualQty(result[0].Qty);
            //  setModel(result[0].Model);
           
             setIsChecked(result[0].SampleProvide);
             setData(result);
           
          }
        });
    };
const handleEdit = (row)=>{
  debugger
  setTableId(row.tableData.id);
  setRowId(row.Id);
  loadSupplierBrand(row.SupplierId);
  getConstruction(row.BrandId);
  getFinishing(row.SupplierId,row.BrandId);
  getTex(row.SupplierId,row.BrandId);
  getPly(row.SupplierId,row.BrandId);
  getTicket(row.SupplierId,row.BrandId);
  getThreadColor(row.SupplierId,row.BrandId);
  getShadeCode(row.SupplierId);
  getShadeCodePacking(row.SupplierId,row.BrandId,row.Tex?row.Tex:'0',row.Ply?row.Ply:'0',row.Ticket?row.Ticket:'0');
  setSelectedSupplier({label:row.SupplierName , value:row.SupplierId});
  setSelectedBrand({label:row.Brand , value:row.BrandId});
  setSelectedConstruction({label:row.Construction , value:row.Id});
  setSelectedFinishing({label:row.Finishing , value:row.Id});
  setSelectedTex({label:row.Tex , value:row.Id});
  setSelectedPly({label:row.Ply , value:row.Id});
  setSelectedTicket({label:row.Ticket , value:row.Id});
  setSelectedThreadColor({label:row.ThreadColor , value:row.Id});
  setShadCode(row.ShadCode);
  setStandardPacking(row.StandardPacking);
  setConsumption(row.Consumption);
  setRequiredConsumption(row.RequiredConsumption);
  setComments(row.Comments);
  setPlacement(row.Placement);
  setRecone(row.ReCone);
  setSelectedShadeCode({label:row.ShadCode, value:row.ShadCode});
  setFinishing(row.Finishing)
}



  const deleteDetailsData = (deletedData) => {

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
                if (deletedData.Id > 0) {
                  instance
                    .post(`MaterialsReceive/delete_thread_details/${encodeURIComponent(deletedData.Id)}/${encodeURIComponent(userid)}/${encodeURIComponent(adloginid)}`)
                    .then((res) => {
                      toast.error("Successfully Deleted")
                      const index = deletedData.tableData.id;
                      data.splice(index, 1);
                      setData([...data]);
                    });
                } else {
                
                    const index = deletedData.tableData.id;
                    data.splice(index, 1);
                    setData([...data]);
                  toast.error("Successfully Deleted")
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


  const backToList = () => {
    history.goBack();
    reset();
    window.open("about:blank", "_self");
    window.close();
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

  const loadimageAndFiles = (styleid, style) => {
    debugger
    instance.post(`MaterialsReceive/get_style_image/${encodeURIComponent(styleid)}`).then((res) => {

      var result = JSON.parse(res.data.res);
      if (result) {
        setValues({
          id: result[0].Id,
          styleId: styleid,
          styleName: style,

          frontImageSrc: ImageBaseURL + result[0].FrontImageSrc,

          backImageSrc: ImageBaseURL + result[0].BackImageSrc,
        });
      }

    });
  };


  const loadTechPack = (styleid) => {
    debugger
    instance.post(`MaterialsReceive/get_style_techpack/${encodeURIComponent(styleid)}`).then((res) => {

      var result = JSON.parse(res.data.res);
      if (result) {
        setPictures(result);




        let form = new FormData();
        form.append("id", result[0].id);
        form.append("requisitionid", result[0].requisitionid);
        // form.append("File", elecment.data);
        form.append("documentUrl", result[0].url);
        form.append("remarks", "");
        form.append("active", 1);
        form.append("userid", globalValue.userid);
        form.append("adloginid", globalValue.adloginid);

        instance
          .post(
            `sample/DownloadImageFromFtpServer/${encodeURIComponent(result[0].requisitionid)}/${encodeURIComponent(result[0].url)}`,
            form
          )
          .then((response) => {
            // resetForm();
            console.log(response);
          });



      }

    });
  };



  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, seasonId) => {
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
  };

 

const loadColor = (style) => {
    setSelectedGmtColor({label:'',value:''});
    setSelectedR3ColorCode({label:'',value:''});
    setSelectedSize({label:'',value:''});
    setActualQty(0);

    var constage = selectedConStage.label?selectedConStage.label:'0'
     var buyer = selectedBuyer.value;
     var season = selectedSeason.value;
     var smpstage = selectedSampleStage.value?selectedSampleStage.value:'0'
    debugger;
    if(constage== 'Sampling' || constage=='Booking'){
      if(constage && buyer && season && style)
        instance
          .post(
            `MaterialsReceive/get_color/${encodeURIComponent(constage)}/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(smpstage)}`
              
          )
          .then((res) => { 
            setGmtColorOption(res.data.res);
          });
    }else{

      return instance.post(`Common/GetDropDownColor`).then((res) => {
        setGmtColorOption(res.data.res);
      });
    }
 
  };

  const loadModel = (style) => {
    setSelectedGmtColor({label:'',value:''});
    setSelectedR3ColorCode({label:'',value:''});
    setSelectedSize({label:'',value:''});
    setActualQty(0);

    var constage = selectedConStage.label?selectedConStage.label:'0'
     var buyer = selectedBuyer.value;
     var season = selectedSeason.value;
     var smpstage = selectedSampleStage.value?selectedSampleStage.value:'0'
    debugger;
    if(constage== 'Sampling' || constage=='Booking'){
      if(constage && buyer && season && style)
        instance
          .post(
            `MaterialsReceive/get_model/${encodeURIComponent(constage)}/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(smpstage)}`
              
          )
          .then((res) => { 
            var result = res.data.res
            if(result){
              setR3ColorCodeOption(result);
              // setModel(result[0].label);
            }
           
          });
    }
 
  };

  const loadSize = (styleId) => {
    debugger;
    return instance
      .post(
        `MaterialsReceive/get_thread_consumption_size/${encodeURIComponent(
          styleId
        )}`
      )
      .then((res) => {

        var sizelist = res.data.res;
        if(sizelist){
          sizelist.unshift({ value: 0, label: "All Size" });
          setSizeOption(sizelist);
        }
        
      });
  };


  const loadRefStyle = (stylearr, style)=>{
    const filteredArray = stylearr.filter(item => item.label !== style);
    setRefStyleOption(filteredArray);

  }

  const loadItem = (styleId) => {
    debugger;
    return instance
      .post(
        `MaterialsReceive/get_thread_consumption_gmtitem/${encodeURIComponent(
          styleId
        )}`
      )
      .then((res) => {
        setGmtTypeOption(res.data.res);
      });
  };

  const loadSampleType = () => {
    instance.post("sample/get_sampletype").then((res) => {
      setSampleTypeOption(res.data.res);
      // setSelectedSampleType({ label: "", value: 0 });
    });
  };

  const loadSupplier = () => {
    instance.post(`MaterialsReceive/get_thread_supplier`).then((res) => {
      setSupplierOption(res.data.res);
    });
  };

  const loadSupplierBrand = (value) => {
    instance
      .post(
        `MaterialsReceive/get_thread_supplier_brand/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        setBrandOption(res.data.res);
      });
  };

 

  const getConstruction = (value) => {
    debugger
    instance

      .post(
        `MaterialsReceive/get_thread_color_construction/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        var result = res.data.res;
        setConstructionOption(result);
        setSelectedConstruction({
          label: result[0].label,
          value: result[0].value,
        })

      });
  };

  const getFinishing = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_finishing/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setFinishingOption(res.data.res);
      });
  };

  const getTex = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_tex/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setTexOption(res.data.res);
      });
  };

  const getPly = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_ply/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setPlyOption(res.data.res);
      });
  };

  const getTicket = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_ticket/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setTicketOption(res.data.res);
      });
  };

  const getThreadColor = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_color/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setThreadColorOption(res.data.res);
      });
  };


    const getShadeCode = (suplierId) => {
      instance
        .post(
          `MaterialsReceive/get_shade_code/${encodeURIComponent(suplierId)}`
            
        )
        .then((res) => {
  
          setShadeCodeOption(res.data.res);
        });
    };

  const getShadeCodePacking = (suplierId, brandId, tex,ply,ticket) => {
    debugger;
    instance
      .post(
        `MaterialsReceive/get_thread_shade_code_packing/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(tex)}/${encodeURIComponent(ply)}/${encodeURIComponent(ticket)}`
      )
      .then((res) => {
        var result = res.data.res;
        if(result.length>0){
          // setShadCode(res.data.res[0].code);
          setStandardPacking(result[0].label);
        }
       
      });
  };

  const loadQty = (size) => {
       var constage = selectedConStage.label?selectedConStage.label:'0'
       var buyer = selectedBuyer.value;
       var season = selectedSeason.value;
       var style = selectedStyle.value;
       var color = selectedGmtColor.value?selectedGmtColor.value:'0';
       var model = selectedR3ColorCode.label?selectedR3ColorCode.label:'0';
       var smpstage = selectedSampleStage.value?selectedSampleStage.value:'0'
      debugger;
      if(constage && buyer && season && style && (color || model) && size){
        instance
        .post(
          `MaterialsReceive/get_actualqty_for_style/${encodeURIComponent(constage)}/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(
            color)}/${encodeURIComponent(model)}/${encodeURIComponent(size)}/${encodeURIComponent(smpstage)}`
            
        )
        .then((res) => { 
          var result = res.data.res
          if(result){
           setActualQty(result[0].value);
          }
       
        });
      }else{
        toast.error("Error")
      }
      
    };

    

    
  var gridcolumns = [
    // {
    //   title: "Id",
    //   field: "detailsid",
    //    hidden: true
    // },

    // {
    //   title: "Supplier",
    //   field: "SupplierName",
    //   editable: 'never'
    // },
    // {
    //   title: "Supplier Brand",
    //   field: "BrandName",
    //   editable: 'never'
    // },
    // {
    //   title: "Construction/ Substrate",
    //   field: "Construction",
    //   editable: 'always'
    // },
    // {
    //   title: "Finishing",
    //   field: "Finishing",
    //   editable: 'always'
    // },
    // {
    //   title: "Tex",
    //   field: "TexName",
    //    editable: 'never'
    // },
    // {
    //   title: "Count/Ply",
    //   field: "Ply",
    //   editable: 'always'
    // },
    // {
    //   title: "Ticket",
    //   field: "TicketNo",
    //  editable: 'never'
    // },
    // {
    //   title: "Thread Color",
    //   field: "ThreadColor",
    //   editable: 'always'
    // },
    // {
    //   title: "Shad Code",
    //   field: "ShadCode",
    //    editable: 'always'
    // },
    // {
    //   title: "Standard Packing (Meter)",
    //   field: "ConversionValue",
    //   editable: 'never'
    // },
    // {
    //   title: "Consumption",
    //   field: "Consumption",
    //    editable: 'always'
    // },
    // {
    //   title: "Required Cone",
    //   field: "RequiredConsumption",
    //    editable: 'always'
    // },
    // {
    //   title: "Layout/ReCone",
    //   field: "ReCone",
    //    editable: 'always'
    // },
    // {
    //   title: "Total Cone",
    //   field: "totalCone",
    //    editable: 'always'
    // },
    // {
    //   title: "Placement",
    //   field: "Placement",
    //    editable: 'always'
    // },
    // {
    //   title: "Article",
    //   field: "ArticleName",
    //    editable: 'always'
    // },
    // {
    //   title: "Comments",
    //   field: "Comments",
    //    editable: 'always'
    // },
    

    {
      title: "Id",
      field: "detailsid",
       hidden: true
    },

    {
      title: "Supplier",
      field: "SupplierName",
      editable: 'never'
    },
    {
      title: "Supplier Brand",
      field: "BrandName",
      editable: 'never'
    },
    {
      title: "Article",
      field: "ArticleName",
       editable: 'always'
    },
    {
      title: "Construction/ Substrate",
      field: "Construction",
      editable: 'always'
    },
    {
      title: "Finishing",
      field: "Finishing",
      editable: 'always'
    },
    {
      title: "Count/Ply",
      field: "Ply",
      editable: 'always'
    },
   
  
    {
      title: "Ticket",
      field: "TicketNo",
     editable: 'never'
    },
    {
      title: "Style Part",
      field: "PartName",
      editable: 'always'
    },
    {
      title: "Gmt Color",
      field: "ColorName",
      editable: 'always'
    },
    {
      title: "Gmt Qty",
      field: "Qty",
      editable: 'always'
    },
  
    {
      title: "Standard Packing (Meter)",
      field: "ConversionValue",
      editable: 'never'
    },
    {
      title: "Thread Color",
      field: "ThreadColor",
      editable: 'always',

    },
    {
      title: "Shad Code",
      field: "ShadCode",
       editable: 'always',

    },
    {
      title: "Tex",
      field: "TexName",
      editable: 'never'
    },
    {
      title: "Consumption",
      field: "Consumption",
      editable: 'always',

    },
    {
      title: "Required Cone",
      field: "RequiredConsumption",
       editable: 'always',
      

    },
    {
      title: "Wastage%",
      field: "WastagePercentage",
       editable: 'always',
 
    },
      {
      title: "Wastage Cone",
      field: "ReCone",
       editable: 'always',
 
    },
    
   
    {
      title: "Total Cone",
      field: "totalCone",
       editable: 'always',
 
    },
{
      title: "Placement",
      field: "Placement",
       editable: 'always',

    },
    
    
    {
      title: "Comments",
      field: "Comments",
       editable: 'always',
   
    },
    
  ];




  // const handleApproved = (row) => {
  //   debugger
  //   confirmAlert({
  //         customUI: ({ onClose }) => {
  //           return (
  //             <div className="alert alert-success">
  //               <h1>Are you sure?</h1>
  //               <p>You want to Approve this record?</p>
  //               <button className="btn btn-danger" onClick={onClose}>
  //                 No
  //               </button>{" "}
  //               <button
  //                 className="btn btn-success"
  //                 onClick={() => {
  //                   instance
  //                     .post(
  //                       `HoThread/approve_ho_thread_consumption/${encodeURIComponent(row)}/${encodeURIComponent(globalValue.userid)}`
  //                     )
  //                     .then((res) => {
  //                       if (res) {
  //                         instance.post(`HoThread/get_thread_consumption_data_for_kafka/${encodeURIComponent(row)}` )
                                                      
                           
  //                         toast.success("SuccessFully Approved");
                          
  //                          setTimeout(function () {
  //                           backToList();
  //                         }, 2000);
  //                       }else{
  //                         toast.error("Not Approved");
  //                       }
  //                     })
  //                     .catch((error) => console.log(error))
  //                     .finally();
  //                   onClose();
  //                 }}
  //               >
  //                 Yes, Approve it!
  //               </button>
  //             </div>
  //           );
  //         },
  //       });

 
  // };

  
    const handleApproved = (row) => {
      debugger
      confirmAlert({
            customUI: ({ onClose }) => {
              return (
                <div className="alert alert-success">
                  <h1>Are you sure?</h1>
                  <p>You want to Approve this record?</p>
                  <button className="btn btn-danger" onClick={onClose}>
                    No
                  </button>{" "}
                  <button
                    className="btn btn-success"
                    onClick={() => {
                      instance
                        .post(
                          `HoThread/approve_ho_thread_consumption/${encodeURIComponent(row)}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(Hoversion?Hoversion:'0')}/${encodeURIComponent(Fcversion?Fcversion:'0')}`
                        )
                        .then((res) => {
                          if (res) {
                            instance.post(
                              `HoThread/get_thread_consumption_data_for_kafka/${encodeURIComponent(row)}/${encodeURIComponent(Hoversion?Hoversion:'0')}/${encodeURIComponent(Fcversion?Fcversion:'0')}`
                            )
                            toast.success("SuccessFully Approved");
                            
                             setTimeout(function () {
                              backToList();
                            }, 2000);
                          }else{
                               toast.error("Not Approved");
                           }
                        })
                        .catch((error) => console.log(error))
                        .finally();
                      onClose();
                    }}
                  >
                    Yes, Approve it!
                  </button>
                </div>
              );
            },
          });
  
   
    };
  


  return (
    <div>
      <ToastLoad />
      

<div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">

           


            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Buyer:</label>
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
                          setSelectedGmtColor({label:'',value:''});
                          setSelectedR3ColorCode({label:'',value:''});
                          setSelectedSize({label:'',value:''});
                          setActualQty(0);
                          handleChangeBuyer(e.value);
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Season:
                  </label>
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

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedGmtColor({label:'',value:''});
                            setSelectedR3ColorCode({label:'',value:''});
                            setSelectedSize({label:'',value:''});
                            setActualQty(0);
                            loadStyle(selectedBuyer.value, e.value);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label ">Style:</label>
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

                           loadColor(val.value);
                           loadModel(val.value);

                          setSelectedStyle({
                            label: val.label,
                            value: val.value,
                          });
                          loadRefStyle(styleOption, val.label);
                          setSelectedRefStyle({label:'',value:''})
                          
                          loadSize(val.value);
                          loadItem(val.value);
                        }}
                        value={{
                          label: selectedStyle.label,
                          value: selectedStyle.value,
                        }}
                        isDisabled
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>

            
            <div  className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label ">Ref Style:</label>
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
                        options={refStyleOption}
                        onChange={(val) => {
                          loadimageAndFiles(val.value, val.label);
                          loadTechPack(val.value);
                          setSelectedRefStyle({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedRefStyle.label,
                          value: selectedRefStyle.value,
                        }}
                        isDisabled
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Size:</label>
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
                        options={sizeOption}
                        onChange={(val) => {
                          loadQty(val.label);
                          setSelectedSize({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedSize.label,
                          value: selectedSize.value,
                        }}
                        isDisabled
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>




            

          <div className="form-group col-md-3 d-flex justify-content-start" style={{marginTop:"-4px"}}>
            <div className="d-flex align-items-center gap-2">
            <button
              hidden={ Status != "Pending"?true:false}
              className="btn btn-success rounded-0"
              onClick={() => handleApproved(data[0].Id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Approved"
            >Approve
              {/* <i className="fa fa-check"></i> */}
            </button>
            
              <button
                type="button"
                className="btn btn-info"
                onClick={backToList}
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-arrow-left"> </i>
              </button>
            </div>
          </div>

          </div>
        </div>
      </div>
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
         
          <MaterialTable
  columns={gridcolumns}
  title="THREAD CONSUMPTION DETAILS"
  icons={tableIcons}
  data={data}
  style={{
    boxShadow: "none",
    whiteSpace: "pre",
    overflowY: "auto",
    textOverflow: "ellipsis",
    overflow: "hidden",
  }}
  options={{
    selection: false,
    filtering: false,
    paging: false,
    headerStyle: {
      position: "sticky",
      top: "0",
      backgroundColor: "#3c8dbc",
      fontSize: "11px",
      textTransform: "uppercase",
    },
    rowStyle: {
      transition: "all 300ms ease 0s",
      backgroundColor: "white",
      color: "black",
    },
    maxBodyHeight: 800,
    actionsColumnIndex: -1,
    addRowPosition: "last",
    exportButton: false,
  }}

/>
       


        </div>
      </div>
    </div>


  );
}
export default HoThreadConsumptionView;
