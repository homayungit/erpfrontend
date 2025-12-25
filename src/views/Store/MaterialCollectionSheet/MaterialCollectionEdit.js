import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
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
import ftpImageBaseURL from "src/axios/FtpServerImageURL";
import ImageBaseURL from "src/axios/ImageUrl";



import { confirmAlert } from "react-confirm-alert";

require("./styles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleRequisitionEdit() {
  const linkRef = useRef();
  const { Id } = useParams();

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
    // history.goBack();
    window.close();
    reset();
  };
  const handleDownload = async (fileName) => {
    debugger
    try {
     // const response = await fetch(`${instance.baseURL}sample/DownloadFileS/${fileName}`);
  const response = await fetch(`${process.env.REACT_APP_BACKEND_API}sample/DownloadFileS/${
    encodeURIComponent(fileName)}`);
      //  const response = await instance.fetch(`sample/DownloadFileS/${fileName}`);

     // const response = await fetch(`sample/DownloadFileS/${fileName}`);
        const blob = await response.blob();

        // Create a temporary link element to trigger the download
        const url = window.URL.createObjectURL(new Blob([blob]));
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();

        // Cleanup
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error(`Error downloading file ${fileName}:`, error);
    }
};

  const download = (e) => {
    e.preventDefault();
    debugger;
    const src = linkRef.current.href;
    const imageBlob = fetch(src).blob();
    linkRef.current.href = URL.createObjectURL(imageBlob);
    linkRef.current.download = "randomImage";
    linkRef.current.click();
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

  var initialValue = {
    // requisitionDate: "",
    buyerDate: "",
    requisitionNo: "",
    smv: "",
    model: "",
    remarks: "",
    narration: "",
    qty: 0,
    article: "",
  };

  // first part
  const [requisitionDate, setRequisitionDate] = useState(null);
  const [additionalUpdateBtn, setAdditionalUpdateBtn] = useState(false);
  const [articleNo, setArticleNo] = useState(null);
  const [smv, setSmv] = useState(null);
  const [model, setModel] = useState(null);
  const [buyerDate, setBuyerDate] = useState(null);
  const [remarks, setRemarks] = useState(null);
  const [submitBlock, setSubmitBlock] = useState(false);
  const [stage, setStage] = useState(null);
  const [trimcarddate, setTrimcarddate] = useState(null);
  const [materialdate, setMaterialdate] = useState(null);

  const [initialData, setInitialData] = useState(initialValue);
  const [currentDate, setCurrentDate] = useState(null);
  const [sizeDetailsData, setSizeDetailsData] = useState([]);
  const [printDetailsData, setPrintDetailsData] = useState([]);
  const [washDetailsData, setWashDetailsData] = useState([]);
  const [embroideryDetailsData, setEmbroideryDetailsData] = useState([]);
  const [documentDetailsData, setDocumentDetailsData] = useState([]);

  const [sizeDetailsDataDelete, setSizeDetailsDataDelete] = useState([]);
  const [printDetailsDataDelete, setPrintDetailsDataDelete] = useState([]);
  const [washDetailsDataDelete, setWashDetailsDataDelete] = useState([]);
  const [embroideryDetailsDataDelete, setEmbroideryDetailsDataDelete] =
    useState([]);
  const [documentDetailsDataDelete, setDocumentDetailsDataDelete] = useState(
    []
  );

  const [gmtSubTypeOption, setGmtSubTypeOption] = useState([]);
  const [selectedGmtSubType, setSelectedGmtSubType] = useState({ label: "", value: 0 });
  const [additionalInformationOption, setAdditionalInformationOption] = useState([]);

  const [additionalInformationUpdate, setAdditionalInformationUpdate] = useState([]);

  const [sizeDetails, setSizeDetails] = useState([]);
  const [printData, setPrintData] = useState([]);
  const [washData, setWashData] = useState([]);
  const [embroideryData, setEmbroideryData] = useState([]);
  const [documentData, setDocumentData] = useState([]);

  const [qty, setQty] = useState(null);
  const [sizeRemarks, setSizeRemarks] = useState("");
  const [printDetails, setPrintDetails] = useState("");
  const [washDetails, setWashDetails] = useState("");
  const [embroideryDetails, setEmbroideryDetails] = useState("");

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

  const [picturesShow, setPicturesShow] = useState(false);
  const [pictures, setPictures] = useState([]);
  const [styleImage, setStyleImage] = useState([]);
  const [buyerFile, setBuyerFile] = useState([]);

  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");

  const [styleTypeOption, setStyleType] = useState([
    { label: "New Style", value: 1 },
    { label: "Repeat Style", value: 2 },
  ]);
  const [selectedStyleType, setSelectedStyleType] = useState({
    label: "",
    value: 0,
  });

  const [itemData, setItemData] = useState([]);
  const [itemSizeList, setItemSizeList] = useState([]);
  const [selectedItemSize, setSelectedItemSize] = useState({
    label: "",
    value: "",
    meter: 1,
  });

  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: 0,
  });
  const [inseam, setInseam] = useState("");
  const [outseam, setOutseam] = useState("");

  const [itemSizeName, setItemSizeName] = useState(null);
  const [calculationParameter, setCalculationParameter] = useState(null);
  const [meter, setMeter] = useState(1);
  const [colorModal, setColorModal] = useState(false);

  const [data, setData] = useState([]);
  const [styleTypeDetailData, setStyleTypeDetailData] = useState([]);


  const [buyerCommentsData, setBuyerCommentsData] = useState([]);
  const [commentsDate, setCommentsDate ]= useState(null);
  const [buyerComments, setBuyerComments]= useState(null);
  const [emailLink, setEmailLink] = useState(null);

  const [sizeData, setSizeData] = useState([]);
  const [selectedSizeDate, setSelectedSizeDate] = useState([]);
  const [gmtTypeOption, setGmtTypeOption] = useState([]);
  const [selectedGmtType, setSelectedGmtType] = useState({ label: "", value: 0 });

  const [factorySmv, setFactorySmv] = useState();

  // const [image, setImage] = useState({ preview: "", raw: "" });
  const [image, setImage] = useState([]);
  useEffect(() => {
    loadCompany();
    loadBuyerOptions();
    // loadItemSize();
    loadSampleType();
    loadYear();
    // loadSize("0");
    // loadItem();
    loadGmtColor("0");
    GetByID();
    getPolyDate();
    initialLoadOptions();
  }, []);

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
    //  setRequisitionDate(reqDate);
    setCurrentDate(today);
    setCommentsDate(today);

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

  const GetByID = async () => {
    debugger;
    return instance
      .post(`sample/get_sampleReq_by_masterid/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        loadRequisitionDetails()
        setData(result[0]);
        loadItem(result[0].StyleId);

        setRequisitionDate(result[0].requisitionDate);
        setArticleNo(result[0].Article);
        setSmv(result[0].smv);
        setModel(result[0].Model);
        setBuyerDate(result[0].BuyerTentativeDate);
        setStage(result[0].stage);
        setTrimcarddate(result[0].trimcarddate);
        setMaterialdate(result[0].materialdate);
        setBuyerCommentsData(result[0].buyercomments);

        setRemarks(result[0].Remarks);
        // seteditdata(result[0]);
        //setSizeDetailsData(result[0].sizeDetails);
        // setPrintDetailsData(result[0].printDetails);
        // setWashDetailsData(result[0].washDetails);
        // setEmbroideryDetailsData(result[0].embroideryDetails);
        setPictures(result[0].documentDetails);
        // loadSize(result[0].StyleId);
        if (result[0].imageurl) {
          var stImage = [];
          stImage.push({
            imageurl: result[0].imageurl,
            url: result[0].imageurl,
          });
          setStyleImage([...stImage]);
        }

        setSelectedSample({
          label: result[0].SampleType,
          value: result[0].SampleTypId,
        });
        setSelectedCompany({
          label: result[0].ShortName,
          value: result[0].CompanyId,
        });
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedBrand({ label: result[0].brand, value: result[0].BrandId });
        setSelectedYear({ label: result[0].Year, value: result[0].Year });
        setSelectedSeason({
          label: result[0].season,
          value: result[0].SeasonId,
        });
        setSelectedStyle({ label: result[0].Style, value: result[0].StyleId });
       
        // setSelectedItem({ label: result[0].ItemName, value: result[0].ItemId });
        setSelectedStyleType({ label: result[0].StyleStatus, value: 0 });
        handleChangeBuyer(result[0].buyerid);
        handleChangeSeason(
          result[0].buyerid,
          result[0].SeasonId,
          "0",
          result[0].BrandId
        );

        if (result[0].imageurl != "" || result[0].imageurl != null) {
          debugger;

          let imgform = new FormData();
          imgform.append("id", parseInt(Id));
          // imgform.append("File", elecment.data);
          imgform.append("imageurl", result[0].imageurl);
          imgform.append("userid", globalValue.userid);
          imgform.append("adloginid", globalValue.adloginid);
          instance
            .post(
              `sample/DownloadImageFromFtpServer/${
                encodeURIComponent(Id)}/${
                  encodeURIComponent(result[0].imageurl)}`,
              imgform
            )
            .then((response) => {});
        }

        debugger;
        if (result[0].documentDetails.length > 0) {
          result[0].documentDetails.forEach((elecment) => {
            let form = new FormData();
            form.append("id", elecment.id);
            form.append("requisitionid", parseInt(res.data.res));
            form.append("File", elecment.data);
            form.append("documentUrl", elecment.url);
            form.append("remarks", "");
            form.append("active", 1);
            form.append("userid", globalValue.userid);
            form.append("adloginid", globalValue.adloginid);

            instance
              .post(
                `sample/DownloadImageFromFtpServer/${
                  encodeURIComponent(Id)}/${
                    encodeURIComponent(elecment.url)}`,
                form
              )
              .then((response) => {
                // resetForm();
                console.log(response);
              });
          });
        }

      });
  };

  const loadRequisitionDetails = () => {
    debugger
    return instance
      .post(`sample/get_requisitiondetails_by_styleid/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        var result =  JSON.parse(res.data.res)
        if(result){
          setStyleTypeDetailData(result);
         
          if (result.length > 0) {
            result.forEach((elecment) => {
             
              elecment.additionalInformationOption.forEach((el) => {

                let form = new FormData();
           
                // form.append("requisitionid", parseInt(res.data.res));
                form.append("requisitionid", parseInt(Id));
                form.append("artworkurl", el.artworkurl?el.artworkurl:'');
                form.append("densityurl", el.densityurl?el.densityurl:'');
                form.append("washrecipeurl", el.washrecipeurl?el.washrecipeurl:'');
                form.append("datasheeturl", el.datasheeturl?el.datasheeturl:'');
    
    
    
                  if(el.artworkurl != ''){
                    instance
                    .post(
                      `sample/DownloadImageFromFtpServer/${
                        encodeURIComponent(Id)}/${
                          encodeURIComponent(el.artworkurl)}`,
                      form
                    )
                    .then((response) => {
                      console.log(response);
                    });
                  }
                  if(el.densityurl != ''){
                    instance
                    .post(
                      `sample/DownloadImageFromFtpServer/${
                        encodeURIComponent(Id)}/${
                          encodeURIComponent(el.densityurl)}`,
                      form
                    )
                    .then((response) => {
                      console.log(response);
                    });
                  }
                  if(el.washrecipeurl != ''){
                    instance
                    .post(
                      `sample/DownloadImageFromFtpServer/${
                        encodeURIComponent(Id)}/${
                          encodeURIComponent(el.washrecipeurl)}`,
                      form
                    )
                    .then((response) => {
                      console.log(response);
                    });
                  }
                  if(el.datasheeturl != ''){
                    instance
                    .post(
                      `sample/DownloadImageFromFtpServer/${
                        encodeURIComponent(Id)}/${
                          encodeURIComponent(el.datasheeturl)}`,
                      form
                    )
                    .then((response) => {
                      console.log(response);
                    });
                  }
    

              })

             

            });
          }



        }else{
          toast.error('Size and Additional Info Not Found')
        }
      });
  };




  const loadGmtType = (styleid, styletypeid) => {
    return instance
      .post(`sample/get_gmtype_bystyle/${
        encodeURIComponent(styleid)}/${
          encodeURIComponent(styletypeid)}`)
      .then((res) => {
        var result = res.data.res
        if(result){
          setGmtTypeOption(res.data.res);
          loadGmtSubType(styleid,styletypeid,res.data.res[0].value)
        }else{
          toast.error('No Record Found')
        }
      });
  };

  const loadGmtSubType = (styleid,styletypeid,gmttypeid) => {
    debugger
    return instance
      .post(`sample/get_gmsubtype_bystyle/${
        encodeURIComponent(styleid)}/${
          encodeURIComponent(styletypeid)}/${
            encodeURIComponent(gmttypeid)}`)
      .then((res) => {
        var result = res.data.res
        if(result){
          //  loadAdditionalInfo(styleid,styletypeid,gmttypeid,res.data.res[0].value)
          setGmtSubTypeOption(res.data.res);
          // setFactorySmv(res.data.res[0].smv)
          // setInitialData({
          //   ...initialData,

          // });
        }else{
          toast.error('No Record Found')
        }
      });
  };

  const loadAdditionalInfo = (styleid,styletypeid,gmttypeid,gmtsubtypeid) => {
debugger
    const found = styleTypeDetailData.some(
      (el) =>
        el.styletypeid == styletypeid &&  el.gmttypeid ==gmttypeid &&  el.gmtsubtypeid == gmtsubtypeid
    );

 if (!found) {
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
 }else{
  toast.error(`This Data  Already Added`);
 }

 
  };

  const editAdditionalInformation = (rowData)=>{
    debugger
console.log(rowData)
setAdditionalInformationUpdate(rowData);
  }

  const deleteStyleDetails = (deletedData, resolve, status) => {
 
    if(deletedData.id==0){
      const dataDelete = [...styleTypeDetailData];
      const index = deletedData.tableData.id;                
      dataDelete.splice(index, 1);
      setStyleTypeDetailData([...dataDelete]);
    }else{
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
                      instance
                        .post(`sample/deleteRequisitionSizeAndAdditionalInfo/${
                          encodeURIComponent(deletedData.requisitionId)}/${
                            encodeURIComponent(deletedData.styletypeid)}/${
                              encodeURIComponent(deletedData.gmttypeid)}/${
                                encodeURIComponent(deletedData.gmtsubtypeid)}/${
                                  encodeURIComponent(userid)}/${
                                    encodeURIComponent(adloginid)}`)
                        .then((res) => {
                          
                          const dataDelete = [...styleTypeDetailData];
                          const index = deletedData.tableData.id;                
                          dataDelete.splice(index, 1);
                          setStyleTypeDetailData([...dataDelete]);
     
                        })
                        .catch((error) => console.log(error))
                        .finally(toast.success("Successfully Deleted"));
                      onClose();
                    }}
                  >
                    Yes, Delete it!
                  </button>
                </div>
              );
            },
          });   
    }
   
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
    debugger
    return instance
    .post(`sample/get_styletype_bystyle/${
      encodeURIComponent(styleid)}`)
    .then((res) => {
      setItemOption(res.data.res);
      loadGmtType(styleid,res.data.res[0].value)

    });
  };

  const addSizeList = () => {
    // debugger;
    // if (selectedColor.value && qty > 0) {
    //   const found = sizeDetailsData.some(
    //     (el) =>
    //       el.colorid == selectedColor.value &&
    //       el.sizeid == selectedSizeDate.value
    //   );
    //   if (!found) {
    //     setSizeDetailsData([
    //       ...sizeDetailsData,
    //       {
    //         id: 0,
    //         styletypeid :  selectedItem.value,
    //         gmttypeid : selectedGmtType.value,
    //         gmtsubtypeid : selectedGmtSubType.value,
    //         factorysmv : factorySmv,
    //         model: model,
    //         color: selectedColor.label,
    //         colorid: selectedColor.value,
    //         size: selectedSizeDate.label,
    //         sizeid: selectedSizeDate.value,
    //         inseam: inseam?inseam:0,
    //         outseam: outseam?outseam:0,
    //         uomid: selectedItemUOM.value,
    //         uom: selectedItemUOM.label,
    //         remarks: sizeRemarks,
    //         qty: qty,
    //       },
    //     ]);
    //     setSelectedSizeDate({ label: "", value: 0 });
    //     setSizeRemarks("");
    //     setQty(0);
    //     setSelectedColor({ label: "", value: "" });
    //     setSelectedColor({ label: "", value: "" });
    //     setModel("");
    //   } else {
    //     toast.error("Same color and size already added");
    //   }
    // } else {
    //   toast.error("Please select a size and qty");
    // }

    if(selectedGmtType.label=='Pant'){
      if (selectedColor.value && selectedSizeDate.value && qty > 0 && inseam !="" && selectedItemUOM.value) {
        const found = sizeDetailsData.some(
          (el) =>
            el.colorid == selectedColor.value &&
            el.sizeid == selectedSizeDate.value
        );
        if (!found) {
          setSizeDetailsData([
            ...sizeDetailsData,
            {
              id: 0,
              styletypeid :  selectedItem.value,
              gmttypeid : selectedGmtType.value,
              gmtsubtypeid : selectedGmtSubType.value,
              factorysmv : factorySmv,
              model: model?model:'',
              color: selectedColor.label,
              colorid: selectedColor.value,
              size: selectedSizeDate.label,
              sizeid: selectedSizeDate.value,
              inseam: inseam?inseam:0,
              outseam: outseam?outseam:0,
              uomid: selectedItemUOM.value,
              uom: selectedItemUOM.label,
              remarks: sizeRemarks,
              qty: qty,
            },
          ]);
          setSelectedSizeDate({ label: "", value: 0 });
          setSizeRemarks("");
          setQty(0);
          setSelectedColor({ label: "", value: "" });
          setSelectedColor({ label: "", value: "" });
          setModel("");
          setInseam("");
          setOutseam("");
          setSelectedItemUOM({ label: "", value: "" });
        } else {
          toast.error("Same color and size already added");
        }
      } else {
        toast.error("Please select all the required fields");
      }
    }else{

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
              id: 0,
              styletypeid :  selectedItem.value,
              gmttypeid : selectedGmtType.value,
              gmtsubtypeid : selectedGmtSubType.value,
              factorysmv : factorySmv,
              model: model?model:'',
              color: selectedColor.label,
              colorid: selectedColor.value,
              size: selectedSizeDate.label,
              sizeid: selectedSizeDate.value,
              inseam: inseam?inseam:0,
              outseam: outseam?outseam:0,
              uomid: selectedItemUOM.value,
              uom: selectedItemUOM.label,
              remarks: sizeRemarks,
              qty: qty,
            },
          ]);
          setSelectedSizeDate({ label: "", value: 0 });
          setSizeRemarks("");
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

    }


  };



  const addStyleTypeDetailsToList = () => {
    debugger
     const objIndex = styleTypeDetailData.findIndex((el => el.styletypeid == additionalInformationUpdate[0].styletypeid &&  el.gmttypeid == additionalInformationUpdate[0].gmttypeid &&  el.gmtsubtypeid == additionalInformationUpdate[0].gmtsubtypeid &&  el.requisitionId == Id));
           console.log(objIndex);
    
        var tableRowData2 = {};
    
          //if (selectedItem.value && selectedGmtType.value && selectedGmtSubType.value ) {
          
            // const found = styleTypeDetailData.some(
            //   (el) =>
            //     el.styletypeid == selectedItem.value &&  el.gmttypeid ==selectedGmtType.value &&  el.gmtsubtypeid == selectedGmtSubType.value
            // );
          
            // if (!found) {
             
              styleTypeDetailData[objIndex].id = 0;
              styleTypeDetailData[objIndex].additionalInformationOption = additionalInformationUpdate;
              styleTypeDetailData[objIndex].gmtsubtype = 'Demo';

              // tableRowData2.id = 0;
              // tableRowData2.styletype = selectedItem.label;
              // tableRowData2.styletypeid = selectedItem.value;
              // tableRowData2.gmttype = selectedGmtType.label;
              // tableRowData2.gmttypeid = selectedGmtType.value;
              // tableRowData2.gmtsubtype = selectedGmtSubType.label;
              // tableRowData2.gmtsubtypeid = selectedGmtSubType.value;
              // tableRowData2.factoryforcastsmv = factorySmv;
              // tableRowData2.additionalInformationOption = additionalInformationOption;
              // tableRowData2.sizeDetailsData = sizeDetailsData;
              // tableRowData2.active = 1;
    
          
      
              // tableRowData2.additionalinformation = selectedAdditionalInformation
             // setStyleTypeDetailData([...styleTypeDetailData, tableRowData2]);
              setStyleTypeDetailData([...styleTypeDetailData]);
              setSelectedItem({label:'', value:0});
              setSelectedGmtType({label:'', value:0})
              setSelectedGmtSubType({label:'', value:0});
              setFactorySmv('');
              setAdditionalInformationOption([]);
              setSizeDetailsData([]);
            // }
            // else{
            //   toast.error(`This Record Already Added`);
            // }
            
    
          // } else {
          //   toast.error(`This carton is not assort carton`);
          // }
    
          setAdditionalUpdateBtn(false);
          setAdditionalInformationUpdate([]);
      }


  const loadSize = (search,styletypeid,gmttypeid,gmtsubtypeid) => {


    const found = styleTypeDetailData.some(
        (el) =>
          el.styletypeid == styletypeid &&  el.gmttypeid ==gmttypeid &&  el.gmtsubtypeid == gmtsubtypeid
      );
if(!found){
  return instance
  .post(`sample/get_sizelist_bystyle/${
    encodeURIComponent(search)}`)
  .then((res) => setSizeData(res.data.res));
}
   
  };

  function deleteFile(e, data) {
    debugger;

    // return instance
    // .post(`sample/delete_documentDetails_by_id/${data.id}/${globalValue.userid}`)
    // .then((res) => {
    //   toast.success("Successfully Deleted")
    //   const s = pictures.filter((item, index) => index !== e);
    //   setPictures(s);
    // });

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
                  .post(
                    `sample/delete_documentDetails_by_id/${
                      encodeURIComponent(data.id)}/${
                        encodeURIComponent(globalValue.userid)}`
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      const s = pictures.filter((item, index) => index !== e);
                      setPictures(s);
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
  }

  function deleteStyleImg(e) {
    debugger;
    // const s = styleImage.filter((item, index) => index !== e);
    // setStyleImage(s);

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
                const s = styleImage.filter((item, index) => index !== e);
                setStyleImage(s);
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  }

  // const handleChangeUpload = e => {
  //   debugger
  //   if (e.target.files.length) {
  //  var urls =    ({
  //       preview: URL.createObjectURL(e.target.files[0]),
  //       raw: e.target.files[0],
  //       name: e.target.files[0].name,
  //     });
  //     // setImage
  //     setImage(()=>[...image,urls])
  //     // image.push(urls)
  //     console.log("URLS"+image)
  //   }
  // };

  const handleChangeUpload = (e,documenttype) => {
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
        documenttypeid: documenttype,
        documentname : file.name,
      });

      console.log("pictures >> ", pictures);
    });

    setPictures([...pictures, ...tempArr]);
    setPicturesShow(true);
  };



  const handleChangeBuyerFileUpload = (e) => {
    debugger
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      tempArr.push({
        data: file,
        commentsurl: URL.createObjectURL(file),
        commentsfilename : file.name,
      });
    });

    // setBuyerFile([...pictures, ...tempArr]);
    setBuyerFile(tempArr);
    // setPicturesShow(true);

   
  };


  const uploadStyleImage = (e) => {
    const stImage = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      stImage.push({
        data: file,
        url: URL.createObjectURL(file),
        styleimageid: 1,
      });
    });
    setStyleImage([...stImage]);
  };

  const onInputChange = (e) => {
    setInitialData({ ...initialData, [e.target.name]: e.target.value });
  };

  const loadSampleType = () => {
    instance
      .post("sample/get_sampletype")
      .then((res) => setSampleOption(res.data.res));
    setSelectedSample({ label: "", value: 0 });
    // setData([]);
  };

  const loadYear = () => {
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

  const loadSampleReqNo = (company, buyer) => {
    debugger;
    if (company) {
      instance
        .post(`sample/get_sampleReqNo/${
          encodeURIComponent(company)}/${
            encodeURIComponent(buyer)}`)
        .then((res) => {
          // setBrandOption(res.data.res)
          setInitialData({
            ...initialData,
            requisitionNo: res.data.res[0].label,
          });
        });
    } else {
      toast.error("Please Select a Company");
    }
  };

  const handleChangeBuyer = (value) => {
    // setSelectedSeason({ label: "", value: 0 });
    // setSelectedStyle([]);

    // setStyleOption([]);
    // setModelOption([]);
    // setSelectedModel([]);
    // setBulkModel("0");
    var buyer = value;
    instance
      .post(`sample/get_all_seasonlist`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (buyer, season, orderType, brand) => {
    debugger;

    // setStyleOption([]);

    // setModelOption([]);
    // setSelectedModel([]);
    // setBulkModel("0");

    // var buyer = selectedBuyer.value;
    // var season = season;

    instance
      .post(
        `sample/get_all_stylelist/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(brand)}`
      )
      .then((res) => {
        // var style = res.data.res;
        // style.unshift({ value: 0, label: "-- All Style--" });
        setStyleOption(res.data.res);
      });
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
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle([]);
    setModelOption([]);
    setBulkModel("0");
    setSelectedModel([]);
    setSizeDetailsData([]);
    setPrintDetailsData([]);
    setWashDetailsData([]);
    setEmbroideryDetailsData([]);
    setPictures([]);
    setDocumentDetailsData([]);

    setInitialData({
      requisitionDate: "",
      buyerDate: "",
      requisitionNo: "",
      smv: "",
      model: "",
      remarks: "",
      narration: "",
      qty: 0,
      article: "",
    });
    setData([]);
  };

  // const loadItemSize = () => {
  //   return instance.post(`Grn/get_item_Size`).then((res) => {
  //     var result = res.data.res;

  //     result.unshift({ value: 0, label: "--Size--" });

  //     setItemSizeList(result);
  //   });
  // };

  var sizeColumnsForPant = [
    {
      title: "Model",
      field: "model",
      width: 150,
    },
    {
      title: "Color",
      field: "color",
      width: 150,
    },
    {
      title: "Size",
      field: "size",
      width: 150,
    },
    {
      title: "Inseam",
      field: "inseam",
      width: 150,
    },
        
    {
      title: "Outseam",
      field: "outseam",
      width: 150,
    },

    {
      title: "UOM",
      field: "uom",
      width: 150,
    
    },
    {
      title: "Qty",
      field: "qty",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 150,
    },
  ];


  var sizeColumns = [
    {
      title: "Model",
      field: "model",
    //  width: 150,
    },
    {
      title: "Color",
      field: "color",
     // width: 150,
    },
    {
      title: "Size",
      field: "size",
    //  width: 150,
    },
    {
      title: "Qty",
      field: "qty",
      //width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
    //  width: 150,
    },
  ];




  var additionalInfoColumns = [
    {
      title: "Additional Info Name",
      field: "additionalInfoName",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Art Work",
      width: "100px",
      // field: "isartwork",
      render: (pro, olddata) => {
        return ( 

          pro.isartwork==1 && pro.followastechpack ==0? (
            <div className="form-row">
{pro.artworkurl ==''&&(
  <div className="form-group col-md-12">
<div className="form-row">
               <label htmlFor={"upload-button-artwork"+pro.tableData.id} style={{border:"1px solid black",  height:"20px", width:"95px", textAlign:"center", backgroundColor:"whitesmoke"}}>
                Choose File
              </label>

           <input
            key={pro.tableData.id+"dgdfgsdfgsdfg"}
            type="file"
            accept="application/pdf"
             id= {"upload-button-artwork"+pro.tableData.id}
             style={{ display: "none" }}
            onChange={(e) => { 
              debugger
              console.log(pro.additionalInfoId)
                 console.log("file >>> ", e.target.files);
                 if(e.target.files.length>0){
                  pro.artworkdata = e.target.files[0];
                  pro.artworkurl = URL.createObjectURL(e.target.files[0]);
                  pro.artworkname = e.target.files[0].name;
                
                  // setAdditionalInformationOption((additionalInformationOption)=>[...additionalInformationOption])
                   setAdditionalInformationUpdate(()=>[...additionalInformationUpdate])
                 }
            
             }}
          />
           </div>
 </div>
)}

  
                <div className="form-group col-md-12">
                <div className="form-row pull-left">
                  {/* <div className="pull-left"> */}
                
                  <a
                  key={pro.tableData.id+"dgdfddgfgdfggsdfgsdfg"}
                        href={
                          pro.artworkurl
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                     >
                        <img
                        key={pro.tableData.id+"dgdfddgfgdfghdfghfghdfggsdfgsdfg"}
                          src={
                            pro.artworkurl
                          }
                          alt={pro.artworkname?pro.artworkname:pro.artworkurl}
                         
                        />
                      </a>
                  </div>
                     
                  </div>
        </div>

        ): (
          ""
        )
        
        );
      }


    },
    {
      title: "Density",
       field: "isdensity",
      width: "100px",
      render: (props, olddata) => {
        return ( 

           props.isdensity==1 && props.followastechpack ==0? (
            <div className="form-row">


{props.densityurl ==''&&(
 <div className="form-group col-md-12">
 <div className="form-row">
                <label htmlFor={"upload-button-density"+props.tableData.id} style={{border:"1px solid black",  height:"20px", width:"95px", textAlign:"center", backgroundColor:"whitesmoke"}}>
                 Choose File
               </label>
 
            <input
             key={props.tableData.id+"dgdfgsdfgsdfg"}
             type="file"
             accept="application/pdf"
              id= {"upload-button-density"+props.tableData.id}
              style={{ display: "none" }}
             onChange={(e) => { 
             
                  if(e.target.files.length>0){
                   props.densitydata = e.target.files[0];
                   props.densityurl = URL.createObjectURL(e.target.files[0]);
                   props.densityname = e.target.files[0].name;                
                   setAdditionalInformationUpdate((additionalInformationUpdate)=>[...additionalInformationUpdate])
                  }
             
              }}
           />
       </div>
  </div> 
)}

  
                  <div className="form-group col-md-12">
                  <div className=" form-row pull-left">
               

             

                  <a
                        href={
                          props.densityurl
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                     >
                        <img
                       
                          src={
                            props.densityurl
                          }
                          alt={props.densityname}
                         
                        />
                      </a>
                  </div>
                     
                  </div>
        </div>

        ): (
          ""
        )
        
        );
      }


    },
    {
      title: "Wash Recipe",
      field: "iswashrecipe",
      width: "100px",
      render: (props, olddata) => {
        return ( 

           props.iswashrecipe==1 && props.followastechpack ==0? (
            <div className="form-row">

{props.washrecipeurl ==''&&(
    <div className="form-group col-md-12">
    <div className="form-row">
           <label htmlFor={"upload-button-washrecipe"+props.tableData.id} style={{border:"1px solid black",  height:"20px", width:"95px", textAlign:"center", backgroundColor:"whitesmoke"}}>
            Choose File
          </label>
      
       <input
        key={props.tableData.id+"dgdfgsdfgsdfg"}
        type="file"
        accept="application/pdf"
         id= {"upload-button-washrecipe"+props.tableData.id}
         style={{ display: "none" }}
        onChange={(e) => { 
     
             if(e.target.files.length>0){
              props.washrecipedata = e.target.files[0];
              props.washrecipeurl = URL.createObjectURL(e.target.files[0]);
              props.washrecipename = e.target.files[0].name;
            
              setAdditionalInformationUpdate((additionalInformationUpdate)=>[...additionalInformationUpdate])
             }
        
         }}
      />
       </div>
       </div>
)}
    
  
                  <div className="form-group col-md-12">
                  <div className="form-row pull-left">
                  <a
                        href={
                          props.washrecipeurl
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                     >
                        <img
                       
                          src={
                            props.washrecipeurl
                          }
                          alt={props.washrecipename}
                         
                        />
                      </a>
                  </div>
                     
                  </div>
        </div>

        ): (
          ""
        )
        
        );
      }
    },
    {
      title: "Datasheet",
      field: "isdatasheet",
      width: "100px",
      render: (props, olddata) => {
        return ( 

           props.isdatasheet==1 && props.followastechpack ==0? (
            <div className="form-row">
{props.datasheeturl ==''&&(
  <div className="form-group col-md-12">
  <div className="form-row">
         <label htmlFor={"upload-button-datasheet"+props.tableData.id} style={{border:"1px solid black",  height:"20px", width:"95px", textAlign:"center", backgroundColor:"whitesmoke"}}>
          Choose File
        </label>

     <input
      key={props.tableData.id+"dgdfgsdfgsdfg"}
      type="file"
      accept="application/pdf"
       id= {"upload-button-datasheet"+props.tableData.id}
       style={{ display: "none" }}
      onChange={(e) => { 

           if(e.target.files.length>0){
            props.datasheetdata = e.target.files[0];
            props.datasheeturl = URL.createObjectURL(e.target.files[0]);
            props.datasheetname = e.target.files[0].name;
          
            setAdditionalInformationOption((additionalInformationOption)=>[...additionalInformationOption])
           }
      
       }}
    />
     </div>
     </div>
)}
        


  
                  <div className="form-group col-md-12">
                  <div className="pull-left">
                  <a
                        href={
                          props.datasheeturl
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                     >
                        <img
                       
                          src={
                            props.datasheeturl
                          }
                          alt={props.datasheetname}
                         
                        />
                      </a>
                  </div>
                     
                  </div>
        </div>

        ): (
          ""
        )
        
        );
      }
    },
    {
      title: "Follow Techpack",
      field: "followastechpack",
      width: "100px",
      render: (props, olddata) => {
        return ( 
          <input
          type="checkbox"
          id="followastechpack"
          style={{height:"28px", width:"20px"}}
          checked={props.followastechpack === 1 ? "checked" : ""}
          disabled={props.followastechpack==1?true:false}
          onChange={ (e)=>{
            debugger
            console.log(props.additionalInfoId)
            if(props.followastechpack== 0){
              props.followastechpack = 1 ;
            }else{
              props.followastechpack = 0 ;
            }
            setAdditionalInformationOption(()=>[...additionalInformationOption])
          } 
          }
        />
        )
      }
    },
  ];


  
  var additionalInfoDetailsColumns = [
    {
      title: "Additional Info Name",
      field: "additionalInfoName",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Art Work",
      width: "100px",
      // field: "artworkurl",
      render: (el, olddata) => {
        return ( 
            <div className="form-row">
                <div className="form-group col-md-12">
                <div className="form-row pull-left">               
                  <a
                  id={el.tableData.id +'sdfg ssdfg sdfglk sdfg'}
                  key={el.tableData.id+"sdfgssdfgsdfgsdfglkdfg"}
                        href={
                          // props.artworkurl
                          el.artworkurl
                          ? ImageBaseURL + "SampleImages/" + el.artworkurl
                          : el.artworkurl
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                     >
                        <img
                         key={el.tableData.id+"sdfgssdfgsdfdfgdfghdfghgsdfglkdfg"}
                       id={el.tableData.id +'sdfg ssdfg sdfglk sdfg'}
                          src={
                            // props.artworkurl
                            el.artworkurl
                              ? ImageBaseURL + "SampleImages/" + el.artworkurl
                              : el.artworkurl
                          }
                          alt={el.artworkurl}
                         
                        />
                      </a>
                  </div>
                     
                  </div>
        </div>
        );
      }


    },
    {
      title: "Density",
       field: "isdensity",
      width: "100px",
      render: (props, olddata) => {
        return ( 
            <div className="form-row">
                  <div className="form-group col-md-12">
                  <div className=" form-row pull-left">               
                  <a
                  id="SDfsdjkfngsldkfgnsdfg"
                  
                        href={
                          ImageBaseURL + "SampleImages/" +props.densityurl
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                     >
                        <img
                       
                          src={
                            props.densityurl
                          }
                          alt={props.densityurl}
                         
                        />
                      </a>
                  </div>
                     
                  </div>
        </div>
        );
      }


    },
    {
      title: "Wash Recipe",
      field: "iswashrecipe",
      width: "100px",
      render: (props, olddata) => {
        return ( 

            <div className="form-row">
                  <div className="form-group col-md-12">
                  <div className="form-row pull-left">
                  <a
                  id="SDfsdjkrtyrtfngsldkfgnsdfg"
                        href={
                          ImageBaseURL + "SampleImages/"+props.washrecipeurl
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                     >
                        <img
                       
                          src={
                            props.washrecipeurl
                          }
                          alt={props.washrecipeurl}
                         
                        />
                      </a>
                  </div>
                     
                  </div>
        </div>
        );
      }
    },
    {
      title: "Datasheet",
      field: "isdatasheet",
      width: "100px",
      render: (props, olddata) => {
        return ( 

            <div className="form-row">
                  <div className="form-group col-md-12">
                  <div className="pull-left">
                  <a
                  id="SDfscvbasdjkfngsldkfgnsdfg"
                        href={
                          ImageBaseURL + "SampleImages/"+props.datasheeturl
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                     >
                        <img
                       
                          src={
                            props.datasheeturl
                          }
                          alt={props.datasheeturl}
                         
                        />
                      </a>
                  </div>
                     
                  </div>
        </div>
        );
      }
    },
    {
      title: "Follow Techpack",
      field: "followastechpack",
      width: "100px",
      render: (props, olddata) => {
        return ( 
          <input
          id="SDfsdjatmokfngsldkfgnsdfg"
          type="checkbox"
          // id="followastechpack"
          style={{height:"28px", width:"20px"}}
          checked={props.followastechpack === 1 ? "checked" : ""}
       
        />
        )
      }
    },
  ];

  

  var addToListColumns = [
    {
      title: "Style Type",
      field: "styletype",
      width: "100px",
      paddingLeft: "5px"
    },
    {
      title: "Gmt Type",
      field: "gmttype",
      width: "100px",
      paddingLeft: "5px"
    },
    {
      title: "Gmt. Sub Type",
      field: "gmtsubtype",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "SMV",
      field: "factoryforcastsmv",
      width: "100px",
      paddingLeft: "5px"
    },


    {
      title: "Style Size Details",
      field: "operationlist",
      // width: "500px",
      paddingRight: "5px",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={ rowData.gmttype=='Pant'? sizeColumnsForPant: sizeColumns}
                data={rowData.sizeDetailsData}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  headerStyle: {
                    padding: "10px",
                    position: "sticky",

                    top: "0",
                    // backgroundColor: "black",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
            
                }}
              />
            </Grid>
          </Grid>
        );
      },
    },

    {
      title: "Additional Information",
      field: "operationlist",
      width: "500px",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={additionalInfoDetailsColumns}
                data={rowData.additionalInformationOption}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  headerStyle: {
                    padding: "10px",
                    position: "sticky",

                    top: "0",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                }}
              />
            </Grid>
          </Grid>
        );
      },
    },
  
    {
      title: "Action",
      width: "250px",
      centre: true,
      render: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            {/* <li className="list-inline-item">
              <button
                className="btn btn-success btn-sm rounded-0"
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
              >
                <i className="fa fa-edit"></i>
              </button>
            </li> */}

            {/* {data.isjobdone==0 &&( */}
            <li className="list-inline-item">
          
            <button
                className="btn btn-success btn-sm rounded-0"
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
                onClick={()=> {editAdditionalInformation(row.additionalInformationOption); setAdditionalUpdateBtn(true) }}
              >
                <i className="fa fa-edit"></i>
              </button>

              <button
               disabled={data.isjobdone==0?false:true}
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
              {/* )} */}
          </ul>
        </div>
      ),
    },
  

  ];


  var buyerCommentsColumns = [
    {
      title: "Version",
      field: "version",
      width: "30px",
    },
    {
      title: "Comments Date",
      field: "commentdate",
     
    },
    {
      title: "Comments",
      field: "buyercomments",

    },
    {
      title: "Mail Reference",
      field: "emaillink",

    },
    {
      title: "Buyer File",
       field: "artworkurl",
      render: (props, olddata) => {
        return ( 
            <div className="form-row">
                <div className="form-group col-md-12">
                <div className="form-row pull-left">               
                  <a
                        href={
                          // props.artworkurl
                          props.buyercommentsurl
                          ? ImageBaseURL + "SampleImages/" + props.buyercommentsurl
                          : props.buyercommentsurl
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                     >
                        <img
                       
                          src={
                            // props.artworkurl
                            props.artworkurl
                              ? ImageBaseURL + "SampleImages/" + props.buyercommentsurl
                              : props.buyercommentsurl
                          }
                          alt={props.buyercommentsurl}
                         
                        />
                      </a>
                  </div>
                     
                  </div>
        </div>
        );
      }


    }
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
              setSelectedItemSize({
                label: itemSize,
                value: parseInt(resl),
                meter: meter,
              });
              // changeMeasurement(MeasurementLabel);
              setItemSizeName(null);
              setCalculationParameter(null);
              toast.success(`Successfully Saved!!!`);

              setTimeout(function () {}, 1000);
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
   
    var SizeDetalsToPost = [];
    var AdditionalDetalsToPost = [];
    styleTypeDetailData.forEach((e)=>{
     
      if(e.sizeDetailsData.length>0){
        e.sizeDetailsData.forEach((el)=>{
          SizeDetalsToPost.push(el)
        })
      }

      if(e.additionalInformationOption.length>0){
        e.additionalInformationOption.forEach((el)=>{
          AdditionalDetalsToPost.push(el)
        })
      }
    })



    if (
      requisitionDate &&
      selectedSample.value &&
      selectedCompany.value &&
      selectedBuyer.value &&
      selectedSeason.value &&
      // initialData.smv &&
      // selectedItem.value &&
      buyerDate &&
      selectedStyleType.label &&
      selectedStyle.value &&
      pictures.length>0 &&
      styleTypeDetailData.length>0

      // techpackimage == 1
    ) {
      setSubmitBlock(true);

      var masterData = {};
      masterData.id = parseInt(Id);
      // masterData.requisitiondate = requisitionDate;
      masterData.requisitiondate = currentDate;
      masterData.sampletypid = selectedSample.value;
      masterData.requisitionno = "";
      masterData.companyid = selectedCompany.value;
      masterData.buyerid = selectedBuyer.value;
      masterData.brandid = selectedBrand.value;
      masterData.year = selectedYear.label;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      // masterData.article = articleNo;
      masterData.article = selectedStyle.label?selectedStyle.label:articleNo;
      masterData.assumedsmv = smv;
      masterData.itemid = selectedItem.value;
      masterData.colorid = selectedColor.value;
      masterData.model = model;
      masterData.stylestatus = selectedStyleType.label;
      masterData.buyertentativedate = buyerDate;
      masterData.stage = stage;
      masterData.trimcarddate = trimcarddate;
      masterData.materialdate = materialdate;
      masterData.imageurl = styleImage.length > 0 ? data.imageurl : "";
      masterData.remarks = remarks;
      masterData.active = 1;
      masterData.ssogno = 0;
      masterData.comments = "";
      masterData.documentDetails = image;
      // masterData.embroideryDetails = [
      //   ...embroideryDetailsData,
      //   ...embroideryDetailsDataDelete,
      // ];
      // masterData.printdetails = [
      //   ...printDetailsData,
      //   ...printDetailsDataDelete,
      // ];
      // masterData.sizeDetails = [...sizeDetailsData, ...sizeDetailsDataDelete];

      masterData.sizeDetails = SizeDetalsToPost;

      //masterData.washdetails = [...washDetailsData, ...washDetailsDataDelete];

      const master = { ...masterData, ...globalValue };

      console.log(data);

      instance
        .post("sample/AddUpdateSampleRequisition", JSON.stringify(master))
        .then((res) => {
          if (res.data == "Duplicate found") {
            toast.warning(res.data);
          } else {
            
            debugger;
            pictures.forEach((elecment) => {
              // if ((elecment.id == undefined ? 0 : elecment.id) == 0) {
              debugger;
              let form = new FormData();
              form.append("id", elecment.id == undefined ? 0 : elecment.id);
              form.append("requisitionid", parseInt(Id));
              form.append("File", elecment.data);
              form.append("documentUrl", elecment.url);
              form.append("documenttypeid", parseInt(elecment.documenttypeid));
              form.append("documentname", elecment.documentname);
              form.append("remarks", elecment.remarks);
              form.append("active", 1);
              form.append("userid", globalValue.userid);
              form.append("adloginid", globalValue.adloginid);

              instance
                .post("sample/CreateUpdateSampleImageFtpServer", form)
                .then((response) => {
                 
                });
            });


            debugger;
            // buyerFile.forEach((elecment) => {
              let form = new FormData();
              form.append("id", 0);
              form.append("requisitionid", parseInt(Id));
              form.append("File", buyerFile[0]? buyerFile[0].data:'');
              form.append("buyercommentsurl", buyerFile[0]? buyerFile[0].commentsurl:'');
              form.append("emaillink", emailLink?emailLink:'');
              form.append("buyercomments", buyerComments?buyerComments:'');
              form.append("version", 1);
              form.append("commentdate", commentsDate?commentsDate:'');
              form.append("remarks", '');
              form.append("active", 1);
              form.append("userid", globalValue.userid);
              form.append("adloginid", globalValue.adloginid);
  
              instance
                .post("sample/uploadBuyerCommentsFileToFtpServer", form)
                .then((response) => {
                  resetForm();
                  console.log(response);
                });
            // });
  


            AdditionalDetalsToPost.forEach((elecment) => {

             // if ((elecment.id == undefined ? 0 : elecment.id) == 0) {
                let form = new FormData();
                form.append("id", elecment.id?elecment.id:0);
                form.append("requisitionid", parseInt(res.data.res));
                form.append("styletypeid", parseInt(elecment.styletypeid));
                form.append("gmttypeid", parseInt(elecment.gmttypeid));
                form.append("gmtsubtypeid", parseInt(elecment.gmtsubtypeid));
                form.append("factorysmv", parseInt(1));
                form.append("additionalinformationid", parseInt(elecment.additionalinformationid));
                form.append("ArtWorkFile", elecment.artworkdata);
                form.append("artworkurl", elecment.artworkurl?elecment.artworkurl:'');
                form.append("DensityFile", elecment.densitydata);
                form.append("densityurl", elecment.densityurl?elecment.densityurl:'');
                form.append("WashrecipeFile", elecment.washrecipedata);
                form.append("washrecipeurl", elecment.washrecipeurl?elecment.washrecipeurl:'');
                form.append("DatasheeFile", elecment.datasheetdata);
                form.append("datasheeturl", elecment.datasheeturl?elecment.datasheeturl:'');
                form.append("followtechpack", elecment.followastechpack?elecment.followastechpack:0);
                form.append("remarks", elecment.remarks?elecment.remarks:'');
                form.append("active", 1);
                form.append("userid", globalValue.userid);
                form.append("adloginid", globalValue.adloginid);
    
                instance
                  .post("sample/CreateUpdateSampleAdditionalInformationFtpServer", form)
                  .then((response) => {
                    resetForm();
                    console.log(response);
                  });
             // }

             
          
          
          
              });


            toast.success("Successfully Updated");
            var delayInMilliseconds = 1500;

            setTimeout(function () {
              backToList();
              resetForm();
              window.close();
            }, delayInMilliseconds);
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the Required fields");
    }
  };

  const handleRowDelete = (deletedData, resolve, status) => {
    debugger;
    if (status == "size") {
      // if(deletedData.id ==0){
      const dataDelete = [...sizeDetailsData];
      const index = deletedData.tableData.id;
      dataDelete.splice(index, 1);
      setSizeDetailsData([...dataDelete]);

      if (deletedData.id != 0) {
        var deleteSize = {
          id: deletedData.id,
          active: 2,
        };
        setSizeDetailsDataDelete([...sizeDetailsDataDelete, deleteSize]);
      }
      resolve();
    } else if (status == "print") {
      const printDelete = [...printDetailsData];
      const index = deletedData.tableData.id;
      printDelete.splice(index, 1);
      setPrintDetailsData([...printDelete]);

      if (deletedData.id != 0) {
        var deleteSize = {
          id: deletedData.id,
          active: 2,
        };
        //  printDetailsDataDelete.push(deleteSize)
        setPrintDetailsDataDelete([...printDetailsDataDelete, deleteSize]);
      }

      resolve();
    } else if (status == "wash") {
      const washDelete = [...washDetailsData];
      const index = deletedData.tableData.id;
      washDelete.splice(index, 1);
      setWashDetailsData([...washDelete]);

      if (deletedData.id != 0) {
        var deleteSize = {
          id: deletedData.id,
          active: 2,
        };
        //  washDetailsDataDelete.push(deleteSize)
        setWashDetailsDataDelete([...washDetailsDataDelete, deleteSize]);
      }

      resolve();
    } else if (status == "embroidery") {
      const embroideryDelete = [...embroideryDetailsData];
      const index = deletedData.tableData.id;
      embroideryDelete.splice(index, 1);
      setEmbroideryDetailsData([...embroideryDelete]);
      if (deletedData.id != 0) {
        var deleteSize = {
          id: deletedData.id,
          active: 2,
        };
        //  embroideryDetailsDataDelete.push(deleteSize)
        setEmbroideryDetailsDataDelete([
          ...embroideryDetailsDataDelete,
          deleteSize,
        ]);
      }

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
                  <label className="control-label required">
                    Requisition Date:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    readOnly
                    style={inputStyle}
                    name="requisitionDate"
                    // value={requisitionDate}
                    defaultValue={requisitionDate}
                    // onChange={(e) => {
                    //   setRequisitionDate(e.target.value);
                    // }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Sample Type:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sampleOption}
                        onChange={(e) => {
                          setSelectedSample({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedSample.value,
                          label: selectedSample.label,
                        }}
                        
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
                  <label className="control-label required">
                    Ass. Company:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={companyOption}
                        onChange={(e) => {
                          onChange(e.label);

                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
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
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Requisition No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionNo"
                    value={data.RequisitionNo}
                    defaultValue={data.RequisitionNo}
                    ref={register({ required: true })}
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
                          loadSampleReqNo(selectedCompany.value, e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled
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
                        isDisabled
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
                          isDisabled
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

                            handleChangeSeason(
                              selectedBuyer.value,
                              e.value,
                              "0",
                              selectedBrand.value
                            );
                            // loadSize(e.value);

                            setSelectedStyle([]);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled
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
                  <label className="col-md-4  control-label">Style/CC :</label>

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
                            handleChangeOrderPo(e.label, "0", "0", "0");
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          isDisabled
                        />
                        
                      )}
                      ref={register}
                    />
                  </div>

                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-3" >
                <div className="row" style={{backgroundColor:"ActiveBorder"}}>
                  <div className="col-md-4 text-right">
                    <label className="control-label">
                  Or  Article:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="article"
                      value={initialData.article}
                      onChange={onInputChange}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div> */}

    


           

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Color:</label>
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
            </div> */}

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Model:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="Model"
                    value={model}
                    // defaultValue={model}
                    onChange={(e) => {
                      setModel(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Style Status:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={styleTypeOption}
                        onChange={(e) => {
                          setSelectedStyleType({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedStyleType.value,
                          label: selectedStyleType.label,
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
                  <label className="control-label required">
                    Buyer Delivery Date:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="datetime-local"
                    style={inputStyle}
                    name="BuyerTentativeDate"
                    // value={data.BuyerTentativeDate}
                    defaultValue={buyerDate}
                    onChange={(e) => {
                      setBuyerDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div hidden className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Stage:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="stage"
                    value={stage}
                    onChange={(e) => {
                      setStage(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Trim Card H/O Date:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="datetime-local"
                    style={inputStyle}
                    name="trimcarddate"
                    value={trimcarddate}
                    onChange={(e) => {
                      setTrimcarddate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Materials H/O Date:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="datetime-local"
                    style={inputStyle}
                    name="materialdate"
                    value={materialdate}
                    onChange={(e) => {
                      setMaterialdate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-6">
              <div className="row">
                <div className="col-md-2 text-right">
                  <label className="control-label">Remarks:</label>
                </div>
                <div className="col-md-10">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="Remarks"
                    // value={data.Remarks}
                    defaultValue={remarks}
                    onChange={(e) => {
                      setRemarks(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                  onClick={postSaveFn}
                  disabled={submitBlock}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i> Submit
                </button>
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>
              </div>
            </div>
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
            {/* <Tab label="Sewing Production Output" {...a11yProps(0)} /> */}
            <Tab
              style={{
                backgroundColor: "#e6f2ff",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Size Details"
              {...a11yProps(0)}
            />
       
            <Tab
              style={{
                backgroundColor: "#ffbb99",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Document Status"
              {...a11yProps(1)}
            />

               <Tab
              style={{
                backgroundColor: "#b3ffec",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Buyer Comments"
              {...a11yProps(2)}
            />

          </Tabs>
        </AppBar>

        <TabPanel value={value} index={0} dir={theme.direction}>
        <div className="form-row">
        {/* <div className="form-group col-md-12" style={{backgroundColor: "rgb(217 213 210)", paddingTop:"5px"}}>
          <div className="form-row pt-2">
          <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Style Type:</label>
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
                        options={itemOption}
                        onChange={(e) => {
                          loadGmtType(selectedStyle.value,e.value )
                          setSelectedItem({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedGmtType({
                            label: '',
                            value: 0,
                          });
                          setSelectedGmtSubType({
                            label: '',
                            value: 0,
                          });
                          setFactorySmv('');
                          setAdditionalInformationOption([]);

                          initialData.smv = e.smv
                        }}
                        value={{
                          value: selectedItem.value,
                          label: selectedItem.label,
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
                  <label className="control-label required">Gmt. Type:</label>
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
                        options={gmtTypeOption}
                        onChange={(e) => {
                          loadGmtSubType(selectedStyle.value, selectedItem.value,e.value)
                          setSelectedGmtType({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedGmtSubType({
                            label: '',
                            value: 0,
                          });
                          setFactorySmv('');
                          setAdditionalInformationOption([]);

                          initialData.smv = e.smv
                        }}
                        value={{
                          value: selectedGmtType.value,
                          label: selectedGmtType.label,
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
                  <label className="control-label required">Gmt. Sub Type:</label>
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
                        options={gmtSubTypeOption}
                        onChange={(e) => {
                          loadAdditionalInfo(selectedStyle.value,selectedItem.value,selectedGmtType.value,e.value);
                          loadSize(selectedStyle.value,selectedItem.value,selectedGmtType.value,e.value);

                          setSelectedGmtSubType({
                            label: e.label,
                            value: e.value,
                          });
                          initialData.smv = e.smv;
                          setFactorySmv(e.smv)
                        }}
                        value={{
                          value: selectedGmtSubType.value,
                          label: selectedGmtSubType.label,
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
                  <label className="control-label required">SMV:</label>
                </div>
                <div className="col-md-8">
                  <input
                    disabled
                    type="factorySmv"
                    style={inputStyle}
                    name="factorySmv"
                    defaultValue={factorySmv}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            </div>
          </div> */}



          {/* <div className="form-group col-md-12">
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">R3/Gmt Color Code:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="model"
                    value={model}
                    onChange={(e) => {
                      setModel(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                {model ? (
                  <div className="col-md-4 text-right">
                    <label className="control-label">Gmt Color:</label>
                  </div>
                ) : (
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Gmt Color:</label>
                  </div>
                )}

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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">GMT Size:</label>
                </div>
                <div className="col-md-8">
                <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sizeData}
                        onChange={(e) => {
                          setSelectedSizeDate({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSizeDate.value,
                          label: selectedSizeDate.label,
                        }}
                      />
                    )}
                    ref={register}
                  />

                
                </div>
              </div>
            </div>

            <div hidden={selectedGmtType.label=='Pant'?false:true} className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Inseam:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="number"
                    style={inputStyle}
                    name="inseam"
                    value={inseam}
                    onChange={(e) => {
                      setInseam(e.target.value);
                    }}
                    
                  />
                </div>
              </div>
            </div>
            <div hidden={selectedGmtType.label=='Pant'?false:true} className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Outseam:</label>
                </div>
                <div className="col-md-8">
                   <input
                    type="number"
                    style={inputStyle}
                    name="outseam"
                    value={outseam}
                    onChange={(e) => {
                      setOutseam(e.target.value);
                    }}
                  
                  />
                </div>
              </div>
            </div>
            <div hidden={selectedGmtType.label=='Pant'?false:true} className="form-group col-md-3" title="Unit of Measurement">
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
                  <label className="control-label required">Qty:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autoComplete="off"
                    type="number"
                    style={inputStyle}
                    name="qty"
                    value={qty ? qty : ""}
                    onChange={(e) => {
                      setQty(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Remarks:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="sizeRemarks"
                    value={sizeRemarks}
                    onChange={(e) => {
                      setSizeRemarks(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

          <div className={selectedGmtType.label=='Pant'?"form-group col-md-12":"form-group col-md-3"}>
              <button
                className={selectedGmtType.label=='Pant'?"btn btn-primary pull-right":"btn btn-primary pull-left"}
                onClick={addSizeList}
                style={{ height: "35px", paddingTop: "5px" }}
              >
                {" "}
                <i className="fa fa-plus-circle"></i> Add Item
              </button>
            </div>

          </div>

          </div> */}


     {/* <div className="form-group col-md-6">
          {sizeDetailsData.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        columns={ selectedGmtType.label =='Pant'? sizeColumnsForPant: sizeColumns}
                        rowData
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
          </div> */}
         
         <div className="form-group col-md-2"> </div>

        
          <div className="form-group col-md-8">
            {additionalInformationUpdate.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={additionalInfoColumns}
                        data={additionalInformationUpdate}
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
              ) : (
                ""
              )}


            </div>
            <div className="form-group col-md-2"> </div>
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

{additionalUpdateBtn == true ? (
            <div className="form-group col-md-10">
              <button
                className="btn btn-warning pull-right"
                 onClick={addStyleTypeDetailsToList}
                style={{ height: "35px", paddingTop: "5px" }}
              >
                {" "}
                <i className="fa fa-refresh"></i> Update Additional Information
              </button>
            </div>
              ) : (
                ""
              )}


{styleTypeDetailData.length > 0 ? (
              //  <div className="form-group col-md-12" style={ additionalUpdateBtn == true?  {borderTop : "5px solid black"}:{},  paddingTop:"10px" }>
                 <div className="form-group col-md-12" style={{ borderTop : additionalUpdateBtn == true? "5px solid black":'',  paddingTop:"10px" }}>
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={addToListColumns}
                        data={styleTypeDetailData}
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
</div>

              ) : (
                ""
              )}
          </div>
        </TabPanel>

  
        <TabPanel value={value} index={1} dir={theme.direction}>
        
          <div className="form-row pt-1">

          <div className="form-group col-md-3">
              <label htmlFor="upload-button-1">
                <>
                  <span className="fa-stack fa-2x mt-3 mb-2">
                    <i className="fas fa-circle fa-stack-2x" />
                    <i className="fas fa-store fa-stack-1x fa-inverse" />
                  </span>
                  <h5 className="text-center">Tech Pack</h5>
                </>
              </label>
              <input
                // single
                type="file"
                accept="application/pdf"
                id="upload-button-1"
                style={{ display: "none" }}
                onChange={(e) => { handleChangeUpload(e, 1) }}
              />

              {pictures.length > 0
                ? pictures.map((imgurl, index) => (
                  imgurl.documenttypeid == 1 && (
                      
                    <div className="form-row pt-1">

                <div className="form-group col-md-12">
                      <div className="row">

                      <div className="form-group col-md-2">
                     
                      <button
                          style={{ padding: ".25rem .4rem",
                          fontSize: ".875rem",
                          lineHeight: "1.6",
                          borderRadius: ".2rem"}}
                            // style={{ height: "5px", width: "5px" }}
                            className="btn btn-danger m-0 rounded-0"
                            onClick={() => deleteFile(index,imgurl)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="Delete"
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                      </div>  

                      <div className="form-group col-md-9 "   style={{ border: "2px solid black" }}>
                          
                        
                        
                      <a
                        href={
                          imgurl.id
                            ? ImageBaseURL + "SampleImages/" + imgurl.url
                            : imgurl.url
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={
                            imgurl.id
                              ? ImageBaseURL + "SampleImages/" + imgurl.url
                              : imgurl.url
                          }
                          alt={imgurl.documentname}
                         
                        />
                      </a>

                      </div> 
                      </div> 
                      </div>


                      <div className="form-group col-md-12">
                      <div className="row">
                     
                      <div className="form-group col-md-2 text-right">
                      <label className="control-label">
                        Comments:
                        </label>
                        </div>


                      <div className="form-group col-md-9">
                      <textarea
                          rows="4"
                          type="text"
                          style={inputStyle}
                          placeholder="Comments"
                          name="remarks"
                          value={
                            imgurl.remarks == "undefined" ? "" : imgurl.remarks
                          }
                          onChange={(e) => {
                            debugger;
                            imgurl.remarks = e.target.value;
                            setPictures((pictures) => [...pictures]);
                          }}
                          ref={register({ required: true })}
                        />
                        </div>

                    </div>
                    </div>


                    </div>



                )))
                : ""}

              <br />
            </div>

            
            <div className="form-group col-md-3">
              <label htmlFor="upload-button-2">
                <>
                  <span className="fa-stack fa-2x mt-3 mb-2">
                    <i className="fas fa-circle fa-stack-2x" />
                    <i className="fas fa-store fa-stack-1x fa-inverse" />
                  </span>
                  <h5 className="text-center">Pattern File</h5>
                </>
              </label>
              <input
                multiple
                type="file"
                id="upload-button-2"
                style={{ display: "none" }}
                onChange={(e) => { handleChangeUpload(e, 2) }}
              />

       {pictures.length > 0
                ? pictures.map((imgurl, index) => (
                  imgurl.documenttypeid == 2 && (
                      
                    <div className="form-row pt-1">

                <div className="form-group col-md-12">
                      <div className="row">

                      <div className="form-group col-md-2">
                     
                      <button
                          style={{ padding: ".25rem .4rem",
                          fontSize: ".875rem",
                          lineHeight: "1.6",
                          borderRadius: ".2rem"}}
                            // style={{ height: "5px", width: "5px" }}
                            className="btn btn-danger m-0 rounded-0"
                            onClick={() => deleteFile(index,imgurl)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="Delete"
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                      </div>  

                      <div className="form-group col-md-9">
                          
                        
                        
                      {/* <a
                        href={
                          imgurl.id
                            ? ImageBaseURL + "SampleImages/" + imgurl.url
                            : imgurl.url
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                      > */}
                        <img
                          onClick={() => handleDownload(imgurl.url)}
                          src={
                            imgurl.id
                              ? ImageBaseURL + "SampleImages/" + imgurl.url
                              : imgurl.url
                          }
                          alt={imgurl.documentname}
                          width="200"
                          height="200"
                          style={{ border: "2px solid black", color:"#1890ff" }}
                        />
                      {/* </a> */}


 {/* <button onClick={() => handleDownload(imgurl.url)}>Download PDF</button> */}
{/* <Link to= {imgurl.id ? ImageBaseURL + "SampleImages/" + imgurl.url
                              : imgurl.url}
                               target="_blank" download>Download</Link> */}

                      </div> 
                      </div> 
                      </div>


                      <div className="form-group col-md-12">
                      <div className="row">
                     
                      <div className="form-group col-md-2 text-right">
                      <label className="control-label">
                        Comments:
                        </label>
                        </div>


                      <div className="form-group col-md-9">
                      <textarea
                          rows="4"
                          type="text"
                          style={inputStyle}
                          placeholder="Comments"
                          name="remarks"
                          value={
                            imgurl.remarks == "undefined" ? "" : imgurl.remarks
                          }
                          onChange={(e) => {
                            debugger;
                            imgurl.remarks = e.target.value;
                            setPictures((pictures) => [...pictures]);
                          }}
                          ref={register({ required: true })}
                        />
                        </div>

                    </div>
                    </div>


                    </div>



                )))
                : ""}

              <br />
            </div>

            <div className="form-group col-md-3">
              <label htmlFor="upload-button-3">
                <>
                  <span className="fa-stack fa-2x mt-3 mb-2">
                    <i className="fas fa-circle fa-stack-2x" />
                    <i className="fas fa-store fa-stack-1x fa-inverse" />
                  </span>
                  <h5 className="text-center">BOM</h5>
                </>
              </label>
              <input
                multiple
                type="file"
                accept="application/pdf"
                id="upload-button-3"
                style={{ display: "none" }}
                onChange={(e) => { handleChangeUpload(e, 3) }}
              />

              {pictures.length > 0
                ? pictures.map((imgurl, index) => (
                  imgurl.documenttypeid == 3 && (
                      
                    <div className="form-row pt-1">

                <div className="form-group col-md-12">
                      <div className="row">

                      <div className="form-group col-md-2">
                     
                      <button
                          style={{ padding: ".25rem .4rem",
                          fontSize: ".875rem",
                          lineHeight: "1.6",
                          borderRadius: ".2rem"}}
                            // style={{ height: "5px", width: "5px" }}
                            className="btn btn-danger m-0 rounded-0"
                            onClick={() => deleteFile(index,imgurl)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="Delete"
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                      </div>  

                      <div className="form-group col-md-9 "   style={{ border: "2px solid black" }}>
                          
                        
                        
                      <a
                        href={
                          imgurl.id
                            ? ImageBaseURL + "SampleImages/" + imgurl.url
                            : imgurl.url
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={
                            imgurl.id
                              ? ImageBaseURL + "SampleImages/" + imgurl.url
                              : imgurl.url
                          }
                          alt={imgurl.documentname}
                        />
                      </a>

                      </div> 
                      </div> 
                      </div>


                      <div className="form-group col-md-12">
                      <div className="row">
                     
                      <div className="form-group col-md-2 text-right">
                      <label className="control-label">
                        Comments:
                        </label>
                        </div>


                      <div className="form-group col-md-9">
                      <textarea
                          rows="4"
                          type="text"
                          style={inputStyle}
                          placeholder="Comments"
                          name="remarks"
                          value={
                            imgurl.remarks == "undefined" ? "" : imgurl.remarks
                          }
                          onChange={(e) => {
                            debugger;
                            imgurl.remarks = e.target.value;
                            setPictures((pictures) => [...pictures]);
                          }}
                          ref={register({ required: true })}
                        />
                        </div>

                    </div>
                    </div>


                    </div>



                )))
                : ""}

              <br />
            </div>

            <div className="form-group col-md-3">
              <label htmlFor="upload-button-4">
                <>
                  <span className="fa-stack fa-2x mt-3 mb-2">
                    <i className="fas fa-circle fa-stack-2x" />
                    <i className="fas fa-store fa-stack-1x fa-inverse" />
                  </span>
                  <h5 className="text-center">Measurement</h5>
                </>
              </label>
              <input
                multiple
                type="file"
                accept="application/pdf"
                id="upload-button-4"
                style={{ display: "none" }}
                onChange={(e) => { handleChangeUpload(e, 4) }}
              />

              {pictures.length > 0
                ? pictures.map((imgurl, index) => (
                  imgurl.documenttypeid == 4 && (
                      
                    <div className="form-row pt-1">

                <div className="form-group col-md-12">
                      <div className="row">

                      <div className="form-group col-md-2">
                     
                      <button
                          style={{ padding: ".25rem .4rem",
                          fontSize: ".875rem",
                          lineHeight: "1.6",
                          borderRadius: ".2rem"}}
                            // style={{ height: "5px", width: "5px" }}
                            className="btn btn-danger m-0 rounded-0"
                            onClick={() => deleteFile(index,imgurl)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="Delete"
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                      </div>  

                      <div className="form-group col-md-9 "   style={{ border: "2px solid black" }}>
                          
                        
                        
                      <a
                        href={
                          imgurl.id
                            ? ImageBaseURL + "SampleImages/" + imgurl.url
                            : imgurl.url
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={
                            imgurl.id
                              ? ImageBaseURL + "SampleImages/" + imgurl.url
                              : imgurl.url
                          }
                          alt={imgurl.documentname}
                        
                        />
                      </a>

                      </div> 
                      </div> 
                      </div>


                      <div className="form-group col-md-12">
                      <div className="row">
                     
                      <div className="form-group col-md-2 text-right">
                      <label className="control-label">
                        Comments:
                        </label>
                        </div>


                      <div className="form-group col-md-9">
                      <textarea
                          rows="4"
                          type="text"
                          style={inputStyle}
                          placeholder="Comments"
                          name="remarks"
                          value={
                            imgurl.remarks == "undefined" ? "" : imgurl.remarks
                          }
                          onChange={(e) => {
                            debugger;
                            imgurl.remarks = e.target.value;
                            setPictures((pictures) => [...pictures]);
                          }}
                          ref={register({ required: true })}
                        />
                        </div>

                    </div>
                    </div>


                    </div>



                )))
                : ""}

              <br />
            </div>

         

          </div>
        </TabPanel>


        <TabPanel value={value} index={2} dir={theme.direction}>

<div className="form-row pt-1">

<div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">
                   Comments Date:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="date"
                    style={inputStyle}
                    name="commentsDate"
                    value={commentsDate}
                    onChange={(e)=>{setCommentsDate(e.target.value)}}
                  
                  />
                </div>
              </div>
  </div>


  <div className="form-group col-md-3">
   
       <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Comments:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="buyerComments"
                    value={buyerComments}
                    onChange={(e)=>{setBuyerComments(e.target.value)}}
                  
                  />
                </div>
              </div>

  </div>

  <div className="form-group col-md-3">
  
  <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Mail Reference:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="emailLink"
                    value={emailLink}
                    onChange={(e)=>{setEmailLink(e.target.value)}}
                  />
                </div>
              </div>

  </div>


  <div className="form-group col-md-3">
<label htmlFor="upload-button-buyercomments" style={{paddingLeft:"140px"}}>
  <>
    <span className="fa-stack fa-2x mt-3 mb-2">
      <i className="fas fa-circle fa-stack-2x" />
      <i className="fas fa-store fa-stack-1x fa-inverse" />
    </span>
    <h5 className="text-center">Upload File</h5>
  </>
</label>
<input
  
  type="file"
  // accept="application/pdf"
  id="upload-button-buyercomments"
  style={{ display: "none" }}
  onChange={(e) => { handleChangeBuyerFileUpload(e) }}
/>

{buyerFile.length > 0
  ? buyerFile.map((imgurl, index) => (
   
      <div className="form-row pt-1">

        <div className="form-group col-md-12">
          <div className="row">
          <div className="form-group col-md-3">
          </div> 
            <div className="form-group col-md-9" 
            // style={{border: "2px solid black", height:"50px", width:"50px" }}
            >
              <img
              style={{height: '90px',
                width: '90px'}}
                src={imgurl.commentsurl}
                alt={imgurl.commentsfilename}
              />
            </div>

          



          </div>
        </div>



      </div>

  
    ))
  : ""}

<br />

</div>


{buyerCommentsData.length > 0 ? (
               <div className="form-group col-md-12">
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={buyerCommentsColumns}
                        data={buyerCommentsData}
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
export default SampleRequisitionEdit;
