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

function ThreadConsumptionEdit() {
  const history = useHistory();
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
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [buyerOption, setBuyerOption] = useState([]);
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
  const [model, setModel] = useState();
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

  const [thradeColorShade, setThradeColorShade] = useState();
  const [brand, setBrand] = useState();
  const [tex, setTex] = useState();
  const [thradeMeter, setThradeMeter] = useState();
  const [garmentsPart, setGarmentsPart] = useState();
  const [isChecked, setIsChecked] = useState(0);
    const [finishing, setFinishing] = useState('');

  const [conStageOption, setConStageOption] = useState([
    {
      label: "Costing",
      value: "Costing",
    },
    {
      label: "Sampling",
      value: "Sampling",
    },
    {
      label: "Booking",
      value: "Booking",
    },
  ]);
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
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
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
  }, []);


    const GetMasterByID = async () => {
      debugger;
      instance
        .post(
          `MaterialsReceive/get_thread_consumption_by_id/${encodeURIComponent(
            Id
          )}`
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
             setQty(result[0].qty);
             setActualQty(result[0].actualQty);
            //  setModel(result[0].Model);
           
             setIsChecked(result[0].SampleProvide);
             setData(result[0].DetailsData);
           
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

  var columns = [
    {
      title: "Supplier",
      field: "SupplierName",
    },
    {
      title: "Supplier Brand",
      field: "Brand",
    },
    {
      title: "Construction/ Substrate",
      field: "Construction",
    },
    {
      title: "Finishing",
      field: "Finishing",
    },
    {
      title: "Tex",
      field: "Tex",
    },
    {
      title: "Count/Ply",
      field: "Ply",
    },
    {
      title: "Ticket",
      field: "Ticket",
    },
    {
      title: "Thread Color",
      field: "ThreadColor",
    },
    {
      title: "Shad Code",
      field: "ShadCode",
    },
    {
      title: "Standard Packing (Meter)",
      field: "StandardPacking",
    },
    {
      title: "Consumption",
      field: "Consumption",
    },
    {
      title: "Required Cone",
      field: "RequiredConsumption",
    },
    {
      title: "Layout/ReCone",
      field: "ReCone",
    },
    {
      title: "Total Cone",
      field: "totalCone",
    },
    {
      title: "Placement",
      field: "Placement",
    },
    
    {
      title: "Comments",
      field: "Comments",
    },
    

    {
      title: "Action",
      width: "300px",
      centre: true,
      render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
      
            <button
              className="btn btn-outline-primary pr-2 pl-2 pt-1 pb-1"
               onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>{" "}
            </button>
              <button
                className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
                 onClick={() => deleteDetailsData(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>

          </li>
        </ul>
      ),
    }
    

    
  ];

  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
  };

  const resetForm = () => {
    // setSelectedBuyer({ label: "", value: "" });
    // setSeasonOption([]);
    // setSelectedSeason({ label: "", value: "" });
    // setStyleOption([]);
    // setSelectedStyle({ label: "", value: "" });
    // setSelectedGmtColor({ label: "", value: "" });
    // setSizeOption([]);
    // setSelectedSize({ label: "", value: "" });
    // setGmtTypeOption([]);
    // setSelectedGmtType({ label: "", value: "" });
    // setSelectedSampleType({ label: "", value: "" });
      setSelectedSupplier({ label: "", value: "" });
      setBrandOption([]);
      setSelectedBrand({ label: "", value: "" });
      setConstructionOption([]);
      setSelectedConstruction({ label: "", value: "" });
      setFinishingOption([]);
      setSelectedFinishing({ label: "", value: "" });
      setTexOption([]);
      setSelectedTex({ label: "", value: "" });
      setPlyOption([]);
      setSelectedPly({ label: "", value: "" });
      setTicketOption([]);
      setSelectedTicket({ label: "", value: "" });
      setThreadColorOption([]);
      setSelectedThreadColor({ label: "", value: "" });
      setShadCode("");
      setStandardPacking("");
      setConsumption("");
      setRequiredConsumption("");
      setComments("");
      setTableId(null);
      setRowId(0);
    // setData([]);
  };

  const addToList = () => {
    debugger;
    if (
      selectedSupplier.value &&
      selectedBrand.value &&
      selectedConstruction.label &&
      (selectedTex.label || selectedPly.label)  &&
      // selectedThreadColor.label &&
      placement &&
      parseFloat(standardPacking ? standardPacking : "0").toFixed(3) >
      "0" &&
      parseFloat(consumption ? consumption : "0").toFixed(3) > "0" &&
      parseFloat(requiredConsumption ? requiredConsumption : "0").toFixed(3) >
      "0"
    ) {
      var isExist = 0,

        vTempData = [
          { Id: rowId,
            SupplierId: selectedSupplier.value,
            SupplierName: selectedSupplier.label,
            BrandId: selectedBrand.value,
            Brand: selectedBrand.label,
            Construction: selectedConstruction.label,
            Finishing: finishing?finishing:'',
            Tex: selectedTex.label,
            Ply: selectedPly.label,
            Ticket: selectedTicket.label,
            ThreadColor: selectedThreadColor.label?selectedThreadColor.label:'',
            ShadCode: selectedShadeCode.label?selectedShadeCode.label:'',
            StandardPacking: parseFloat(standardPacking).toFixed(3),
            Consumption: parseFloat(consumption).toFixed(3),
            RequiredConsumption: parseFloat(requiredConsumption).toFixed(3),
            Comments: comments,
            Placement: placement,
            ReCone : recone?recone:0,
            totalCone: parseInt(requiredConsumption) + parseInt(recone?recone:0)
          },
        ];

        const index = data.findIndex(
          (item) =>
            item.tableData.id == tableid
        );
        if (index !== -1) {
          const updatedData = [...data];
          updatedData[index] = { ...updatedData[index], ...vTempData[0] };
          setData(updatedData);
        } else {
          setData([...data, ...vTempData]);
        }

      // setData([...data, ...vTempData]);

      setSelectedSupplier({ label: "", value: "" });
      setBrandOption([]);
      setSelectedBrand({ label: "", value: "" });
      setConstructionOption([]);
      setSelectedConstruction({ label: "", value: "" });
      setFinishingOption([]);
      setSelectedFinishing({ label: "", value: "" });
      setTexOption([]);
      setSelectedTex({ label: "", value: "" });
      setPlyOption([]);
      setSelectedPly({ label: "", value: "" });
      setTicketOption([]);
      setSelectedTicket({ label: "", value: "" });
      setThreadColorOption([]);
      setSelectedThreadColor({ label: "", value: "" });
      setShadCode("");
      setStandardPacking("");
      setConsumption("");
      setRequiredConsumption("");
      setComments("");
      setTableId(null);
      setRowId(0);
      setPlacement('');
      setRecone('');
      setShadeCodeOption([]);
      setSelectedShadeCode({ label: "", value: "" });
      setFinishing('');
    } else {
      toast.error("Please select all required fields");
    }
  };

  const postAllData = async () => {
    debugger;
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      (selectedGmtColor.label || selectedR3ColorCode.label) &&
      selectedSize.label &&
      selectedGmtType.value &&
      selectedConStage.label &&
      qty>0
    ) {
      var DetailArray = [];
      var masterData = {};

      data.forEach((data) => {
        DetailArray.push({
          id: data.Id?data.Id:0,
          supplierid: parseInt(data.SupplierId),
          brandid: parseInt(data.BrandId),
          construction: data.Construction,
          finishing: data.Finishing,
          tex: parseInt(data.Tex?data.Tex:0),
          ply: data.Ply?data.Ply:'0',
          ticket: parseInt(data.Ticket?data.Ticket:0),
          threadcolor: data.ThreadColor,
          shadcode: data.ShadCode,
          standardpacking: parseFloat(data.StandardPacking).toFixed(3),
          consumption: parseFloat(data.Consumption).toFixed(3),
          requiredconsumption: parseFloat(data.RequiredConsumption).toFixed(3),
          comments: data.Comments,
          placement: data.Placement,
          recone : data.ReCone,
          active: 1,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });

      if (DetailArray.length > 0) {
        masterData.id = Id;
        masterData.buyerid = parseInt(selectedBuyer.value);
        masterData.seasonid = parseInt(selectedSeason.value);
        masterData.styleid = parseInt(selectedStyle.value);
        masterData.gmtcolorid = parseInt(selectedGmtColor.value);
        masterData.color = selectedGmtColor.label?selectedGmtColor.label:'';
        masterData.model = selectedR3ColorCode.label?selectedR3ColorCode.label:'';
        masterData.sizeid = parseInt(selectedSize.value);
        masterData.gmttypeid = parseInt(selectedGmtType.value);
        masterData.sampleprovide = isChecked ? 1 : 0;
        masterData.consumptionstage = selectedConStage.label;
        masterData.refstyleid = parseInt(selectedRefStyle.value?selectedRefStyle.value:0);
        masterData.sampletypeid = parseInt(selectedSampleType.value?selectedSampleType.value:0);
        masterData.samplestageid = parseInt(selectedSampleStage.value?selectedSampleStage.value:0);
        masterData.bookingstage = selectedBooking.label?selectedBooking.label:'';
        masterData.actualqty =  actualQty?actualQty:0;
        masterData.qty =  qty?qty:0;
        masterData.userid = globalValue.userid;
        masterData.adloginid = globalValue.adloginid;

        masterData.detailsData = DetailArray;

        const master = { ...masterData, ...globalValue };

        await instance
          .post(
            "MaterialsReceive/SampleThreadConsumptionCreate",
            JSON.stringify(master)
          )
          .then((res) => {
            if (parseInt(res.data.res) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                backToList();
              }, 1200);
            } else {
              toast.error(`Data not saved!!!`);
              setIsSubmitDisable(false);
            }
          });
      } else {
        toast.error(`Details data not found!!!`);
        setIsSubmitDisable(false);
      }
    } else {
      toast.error(`Please select all required filed.`);
      setIsSubmitDisable(false);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;
    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    resolve();
  };

  return (
    <div>
      <ToastLoad />
      {/* <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Thread Con. Stage:
                  </label>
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
                        options={conStageOption}
                        onChange={(val) => {
                          setSelectedConStage({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedConStage.label,
                          value: selectedConStage.value,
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
                  <label className="control-label required">Buyer:</label>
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
                  <label className="col-md-4  control-label required">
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
                  <label className="control-label  required">Style:</label>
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

                           

                          setSelectedStyle({
                            label: val.label,
                            value: val.value,
                          });
                          loadRefStyle(styleOption, val.label);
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

          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">GMT Color:</label>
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
                          setSelectedGmtColor({
                            label: val.label,
                            value: val.value,
                          });

                          setSelectedSize({ label: "", value: "" });
                        }}
                        value={{
                          label: selectedGmtColor.label,
                          value: selectedGmtColor.value,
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
                  <label className="control-label">Model:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="model"
                    value={model}
                    onChange={(e) => {
                      setModel(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Size:</label>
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
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">GMT Type:</label>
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
                        options={gmtTypeOption}
                        onChange={(val) => {
                          setSelectedGmtType({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedGmtType.label,
                          value: selectedGmtType.value,
                        }}
                        isDisabled
                      />
                    )}
                    rules={{ required: "Please Select" }}
                   
                  />
                </div>
              </div>
            </div>

          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row form-group">
                <label className="col-md-6 control-label p-0">
                  Sample Provide (Y/N)?
                </label>
                <div className="col-lg-1">
                  <input
                    style={{ height: "25px", width: "25px" }}
                    type="checkbox"
                    id="exampleCheckbox"
                    checked={isChecked}
                    onChange={handleCheckboxChange}
                  />
                </div>
              </div>
            </div>


            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label  required">Ref Style:</label>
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
                  <label className="control-label "></label>
                </div>
                <div className="col-lg-8"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    margin: "auto",
                   
                  }}>

               
                  <button
                 
                    onClick={() => handleShow()}
                    type="button"
                    style={{
                      backgroundColor: "rgb(224 156 12)",
                      height: "34px",
                      width: "243px",
                      color: "white",
                      fontWeight: "bold",
                    }}
                  >
                    Style Image
                  </button>
                 
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label "></label>
                </div>

                <div className="col-lg-8" >

                  {pictures.length > 0 && (
                    <button
                    style={{
                      backgroundColor: "rgb(121 215 210 / 79%);",
                      height: "34px",
                      width: "243px",
                      color: "white",
                      fontWeight: "bold",
                    }}

                      // className="btn btn-primary rounded-0"
                      type="button"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Report"
                    >
                      <a
                        href={
                          pictures.length > 0 ? ImageBaseURL + "SampleImages/" + pictures[0].url : ''

                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={
                            pictures.length > 0
                              ? ImageBaseURL + "SampleImages/" + pictures[0].url
                              : ''
                          }
                          alt="View Tech Pack"

                        />
                      </a>

                    </button>
                  )}

                </div>
              </div>
            </div>


          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Sample Type:</label>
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
                        options={sampleTypeOption}
                        onChange={(val) => {
                          setSelectedSampleType({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedSampleType.label,
                          value: selectedSampleType.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-9">
              <div className="row" style={{ paddingLeft: "43px" }}>
                <div className="col-md-1 text-right">Placement:</div>
                <div className="col-md-11">
                  <input
                    type="text"
                    style={inputStyle}
                    name="placement"
                    value={placement}
                    onChange={(e) => {
                      setPlacement(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}

<div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Thread Con. Stage:
                  </label>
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
                        options={conStageOption}
                        onChange={(val) => {
                           setSelectedSampleStage({label:'',value:''});
                           setSelectedBooking({label:'',value:''});
                          setSelectedConStage({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedConStage.label,
                          value: selectedConStage.value,
                        }}
                        isDisabled
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>

         
            <div hidden={selectedConStage.label=="Booking"?false:true} className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Booking Stage:</label>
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
                        options={bookingOption}
                        onChange={(val) => {
                          setSelectedBooking({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedBooking.label,
                          value: selectedBooking.value,
                        }}
                        isDisabled
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>


            <div hidden={selectedConStage.label=="Sampling"?false:true} className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Sample Stage:</label>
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
                        options={sampleTypeOption}
                        onChange={(val) => {
                          setSelectedSampleStage({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedSampleStage.label,
                          value: selectedSampleStage.value,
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
                  <label className="control-label required">Buyer:</label>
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
                  <label className="col-md-4  control-label required">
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
                  <label className="control-label  required">Style:</label>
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



            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className={gmtColorOption.length>0?"control-label required":"control-label"} >GMT Color:</label>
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
                         
                          setSelectedGmtColor({
                            label: val.label,
                            value: val.value,
                          });

                          setSelectedSize({ label: "", value: "" });
                        }}
                        value={{
                          label: selectedGmtColor.label,
                          value: selectedGmtColor.value,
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
                <div className="col-md-4 text-right">
                  <label className={r3ColorCodeOption.length>0?"control-label required":"control-label"}>
                  Model/Color Code:
                  </label>
                </div>
                <div className="col-md-8">
                  <Autocomplete
                    disabled  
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
                        
                        setSelectedR3ColorCode({
                          label:
                            val.value === 0 ? e.target.innerText : val.label,
                             value: val.value ? val.value : 0,
                        });
                      }
                    }}
                    onInputChange={(e, value) => {
                      if (value) {
                       

                        setSelectedR3ColorCode({
                          label: value,
                          value: 0,
                        });
                      } else {
                       
                       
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
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Size:</label>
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


<div className="form-group col-md-3">
  <div className="row">
    <div className="col-lg-4 text-right">
      <label className="control-label required">
        {selectedConStage.label == "Costing" ? "MOQ" : selectedConStage.label == "Sampling" ? "Sample Qty" : "Order Qty"}:
      </label>
    </div>
    <div className="col-md-8  d-flex">
      <input
        readOnly
        className="form-control pb-0"
        type="number"
        style={{...inputStyle, width: "40%"}}  // Adjust width as necessary
        name="qty"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
      />
      

      <div className="position-relative" style={{width: "60%"}}>
        <label
          className="control-label"
          style={{
            position: "absolute",
            top: "50%",
            left: "10px",
            transform: "translateY(-50%)",
            fontSize: "12px",
            color: "#888"
          }}
        >
          Actual Qty:
        </label>
        
        <input
          className="form-control pb-0"
          readOnly
          type="number"
          style={{...inputStyle, width: "100%", paddingLeft: "70px", fontSize: "12px"}} // Make space for the label
          name="actualQty"
          value={actualQty}
        />
      </div>
    </div>
  </div>
</div>





            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">GMT Type:</label>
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
                        options={gmtTypeOption}
                        onChange={(val) => {
                          setSelectedGmtType({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedGmtType.label,
                          value: selectedGmtType.value,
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
              <div className="row form-group">
                <label className="col-md-6 control-label p-0">
                  Sample Provide (Y/N)?
                </label>
                <div className="col-lg-1">
                  <input
                    disabled
                    style={{ height: "25px", width: "25px" }}
                    type="checkbox"
                    id="exampleCheckbox"
                    checked={isChecked}
                    onChange={handleCheckboxChange}
                  />
                </div>
              </div>
            </div>


            <div hidden={isChecked==true?false:true} className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label  required">Ref Style:</label>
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
                  <label className="control-label">Sample Type:</label>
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
                        options={sampleTypeOption}
                        onChange={(val) => {
                          setSelectedSampleType({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedSampleType.label,
                          value: selectedSampleType.value,
                        }}
                        isDisabled
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>

            <div hidden ={values.id>0?false:true}  className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label "></label>
                </div>
                <div className="col-lg-8"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    margin: "auto",
                  }}>

                
                  <button
                   
                    onClick={() => handleShow()}
                    type="button"
                    style={{
                      backgroundColor: "rgb(224 156 12)",
                      height: "34px",
                      width: "243px",
                      color: "white",
                      fontWeight: "bold",
                    }}
                  >
                    Style Image
                  </button>
                 
                </div>
              </div>
            </div>

            <div hidden ={pictures.length>0?false:true}  className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label "></label>
                </div>

                <div className="col-lg-8" >

                  {pictures.length > 0 && (
                    <button
                    style={{
                      backgroundColor: "rgb(121 215 210 / 79%);",
                      height: "34px",
                      width: "243px",
                      color: "white",
                      fontWeight: "bold",
                    }}
                      type="button"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Report"
                    >
                      <a
                        href={
                          pictures.length > 0 ? ImageBaseURL + "SampleImages/" + pictures[0].url : ''

                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={
                            pictures.length > 0
                              ? ImageBaseURL + "SampleImages/" + pictures[0].url
                              : ''
                          }
                          alt="View Tech Pack"

                        />
                      </a>

                    </button>
                  )}

                </div>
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
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Supplier Name:
                  </label>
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
                        options={supplierOption}
                        onChange={(e) => {
                          onChange(e.label);
                          getThreadColor(e.value, '0');
                          getShadeCode(e.value);

                          setBrandOption([]);
                          setSelectedBrand({ label: "", value: "" });
                          setSelectedSupplier({
                            label: e.label,
                            value: e.value,
                          });

                          loadSupplierBrand(e.value);
                          setConstructionOption([]);
                          setSelectedConstruction({
                            label: "",
                            value: "",
                          });
                          setFinishingOption([]);
                          setSelectedFinishing({
                            label: "",
                            value: "",
                          });
                          setTexOption([]);
                          setSelectedTex({
                            label: "",
                            value: "",
                          });
                          setPlyOption([]);
                          setSelectedPly({
                            label: "",
                            value: "",
                          });
                          setTicketOption([]);
                          setSelectedTicket({
                            label: "",
                            value: "",
                          });
                        }}
                        value={{
                          value: selectedSupplier.value,
                          label: selectedSupplier.label,
                        }}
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
                  <label className="col-md-4  control-label required">
                    Supplier Brand:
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
                          options={brandOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setConstructionOption([]);
                            setSelectedConstruction({
                              label: "",
                              value: "",
                            });
                            setFinishingOption([]);
                            setSelectedFinishing({
                              label: "",
                              value: "",
                            });
                            setTexOption([]);
                            setSelectedTex({
                              label: "",
                              value: "",
                            });
                            setPlyOption([]);
                            setSelectedPly({
                              label: "",
                              value: "",
                            });
                            setTicketOption([]);
                            setSelectedTicket({
                              label: "",
                              value: "",
                            });

                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });
                            getConstruction(e.value);
                            getFinishing(selectedSupplier.value, e.value);
                            getTex(selectedSupplier.value, e.value);
                            getPly(selectedSupplier.value, e.value);
                            getTicket(selectedSupplier.value, e.value);
                            
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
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
                  <label className="control-label required">Construction/ Substrate:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="ticket"
                    defaultValue={selectedConstruction.label}
                  />
                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Finishing:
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
                          options={finishingOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedFinishing({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFinishing.value,
                            label: selectedFinishing.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div> */}

<div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Finishing:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    
                    type="text"
                    style={inputStyle}
                    name="finishing"
                    value={finishing}
                    // value={selectedConstruction.label}
                    // defaultValue={selectedConstruction.label}
                    onChange={(e)=>{
                      setFinishing(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>

          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Tex:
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
                          options={texOption}
                          onChange={(e) => {
                            onChange(e.label);
                            getShadeCodePacking(
                              selectedSupplier.value,
                              selectedBrand.value,
                              e.label,
                              '0',
                              '0'
                            );
                            setSelectedTex({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedTex.value,
                            label: selectedTex.label,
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
                   Count/Ply:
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
                          options={plyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            getShadeCodePacking(
                              selectedSupplier.value,
                              selectedBrand.value,
                              selectedTex.label?selectedTex.label:'0',
                              e.label,
                              '0'
                            );

                            setSelectedPly({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedPly.value,
                            label: selectedPly.label,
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
                    Ticket:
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
                          options={ticketOption}
                          onChange={(e) => {
                            onChange(e.label);
                            getShadeCodePacking(
                              selectedSupplier.value,
                              selectedBrand.value,
                              selectedTex.label?selectedTex.label:'0',
                              selectedPly.label?selectedPly.label:'0',
                              e.label
                            );
                            setSelectedTicket({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedTicket.value,
                            label: selectedTicket.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div
              className="form-group col-md-3"
              // style={{
              //   backgroundColor: "#FADA7A",
              //   paddingTop: "8px",
              //   borderRadius: "4px",
              // }}
            >
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Thread Color:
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
                          options={threadColorOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedThreadColor({
                              label: e.label,
                              value: e.value,
                            });
                         
                          }}
                          value={{
                            value: selectedThreadColor.value,
                            label: selectedThreadColor.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Shade Code:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="shadeCode"
                    value={shadeCode}
                    onChange={(e) => {
                      setShadCode(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div> */}

          <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                  Shade Code:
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
                          options={shadeCodeOption}
                          onChange={(e) => {
                           

                            setSelectedShadeCode({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedShadeCode.value,
                            label: selectedShadeCode.label,
                          }}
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
                  <label className="control-label required">
                    Standard Packing (Meter):
                  </label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="number"
                    style={inputStyle}
                    name="standardPacking"
                    value={standardPacking}
                    step="0.001"
                    onChange={(e) => {
                      setStandardPacking(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
           <div className="form-group col-md-3">
                         <div className="row">
                           <div className="col-lg-4 text-right">
                             <label className="control-label required">Consumption:</label>
                           </div>
                           <div className="col-md-8 pb-0">
                             <input
                               type="number"
                               style={inputStyle}
                               name="consumption"
                               value={consumption}
                               step="0.001"
                               onChange={(e) => {
                                    if(qty>0 && standardPacking >0 ){
                                     setConsumption( e.target.value);
                                     var reqcon = ((parseInt(qty) * e.target.value)/ parseInt(standardPacking))
                                     setRequiredConsumption(Math.ceil(reqcon));
                                    }else{
                                     toast.error("Please enter qty and standard packing first")
                                     e.target.value = ''
                                    }
                                
                               }}
                             />
                           </div>
                         </div>
                       </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Required Cone:
                  </label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                  readOnly
                    type="number"
                    style={inputStyle}
                    name="requiredConsumption"
                    value={requiredConsumption}
                    step="0.001"
                    onChange={(e) => {
                      setRequiredConsumption(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
          <div className="form-group col-md-3">
              <div className="row">
              <div className="col-lg-4 text-right">
                  <label className="control-label">Layout/ReCone:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    // rows="2"
                     type="number"
                    style={inputStyle}
                    name="recone"
                    value={recone}
                    onChange={(e) => {
                      setRecone(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>

          <div className="form-group col-md-3">
              <div className="row">
              <div className="col-lg-4 text-right">
                  <label className="control-label required">Placement:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <textarea
                    rows="2"
                    // type="number"
                    style={inputStyle1}
                    name="placement"
                    value={placement}
                    onChange={(e) => {
                      setPlacement(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Comments:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <textarea
                    rows="2"
                    // type="number"
                    style={inputStyle1}
                    name="comments"
                    value={comments}
                    onChange={(e) => {
                      setComments(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 d-flex justify-content-end">
              <div className="row">
                <div className="col-lg-12">
                  <button
                    style={{
                      borderRadius: "5px",
                    }}
                    type="button"
                    className="btn btn-info"
                    onClick={addToList}
                  >
                    
                    <i  className= {tableid == null?("fa fa-plus"):("fa fa-refresh")}  > </i>  {tableid == null?("Add to list"):("Update list")} 
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{
                      borderRadius: "4px",
                    }}
                  >
                    <i className="fa fa-repeat "> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
          <MaterialTable
            columns={columns}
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
                transition: "all 300000ms ease 0s",
                backgroundColor: "white",
                color: "black",
                opacity: "6.2 !important",
              },
              maxBodyHeight: 500,
              actionsColumnIndex: -0,
              addRowPosition: "last",
            }}
            // editable={{
            //   onRowDelete: (deleteData) =>
            //     new Promise((resolve, reject) => {
            //       setTimeout(() => {
            //         handleRowDelete(deleteData, resolve);
            //         resolve();
            //         toast.success(`Deleted`);
            //       }, 700);
            //     }),
            // }}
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
                      postAllData();
                    }}
                  // disabled={isSubmitDisable}
                  >
                    <i className="fa fa-floppy-o "></i> Submit
                  </button>
                </div>
              </div>
            </div>
          </div>

          <Modal
            className="row form-group"
            show={show}
            onHide={handleClose}
            backdrop="static"
            keyboard={false}
            size="lg"
            centered
          >
            <Modal.Header
              closeButton
              style={{ backgroundColor: "rgb(90 179 97 / 92%)" }}
            >
              <Modal.Title>
                Effeciency and Target
              
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Container>
                <Row>

                  <Col xs={12} md={12} xl={12}>
                   

                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                      <tr>
                        <td style={{ width: "50%", padding: "10px" }}>
                          <div style={{ textAlign: "center", backgroundColor: "#f0f0f0", padding: "10px" }}>
                            <h4>Front Part</h4>
                          </div>
                          <div style={{ textAlign: "center", backgroundColor: "white", padding: "10px" }}>
                            <img
                              src={values.frontImageSrc}
                              className="card-img-top"
                              alt="Front Part"
                              style={{ maxWidth: "100%", height: "auto" }}
                            />
                          </div>
                        </td>
                        <td style={{ width: "50%", padding: "10px" }}>
                          <div style={{ textAlign: "center", backgroundColor: "#f0f0f0", padding: "10px" }}>
                            <h4>Back Part</h4>
                          </div>
                          <div style={{ textAlign: "center", backgroundColor: "white", padding: "10px" }}>
                            <img
                              src={values.backImageSrc}
                              className="card-img-top"
                              alt="Back Part"
                              style={{ maxWidth: "100%", height: "auto" }}
                            />
                          </div>
                        </td>
                      </tr>
                    </table>


                  </Col>
                </Row>
              </Container>
            </Modal.Body>

            <Modal.Footer>

              <Button
                style={{ backgroundColor: "#ff3547", color: "white" }}
                variant="danger"
                onClick={handleClose}
              >
                Close
              </Button>
            </Modal.Footer>
          </Modal>

        </div>
      </div>
    </div>


  );
}
export default ThreadConsumptionEdit;
