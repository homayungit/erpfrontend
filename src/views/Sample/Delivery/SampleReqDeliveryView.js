import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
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
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import ImageBaseURL from "src/axios/ImageUrl";
import $ from "jquery";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleReqDeliveryView() {
  const linkRef = useRef();
  const inputRef = useRef(null);
  const { Id, DeliveryNo } = useParams();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  function blink(selector) {
    $(selector).fadeOut(1800, function () {
      $(this).fadeIn(1800, function () {
        blink(this);
      });
    });
    $(selector).css("background-color", "#b83030");
    $(selector).css("padding", "2px");
    $(selector).css("color", "white");
  }

  blink(".blink");

  const classes = useStyles();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);
  const [rfIdCode, setRfIdCode] = useState("");

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: rfIdCode.length > 30 ? "red" : "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const fadeInKeyframes = {
    "0%": { opacity: 0 },
    "100%": { opacity: 1 },
  };

  const fadeInAnimation = {
    animationName: fadeInKeyframes,
    animationDuration: "5s",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    // window.close();
    // reset();
  };

  // const download = (e) => {
  //   e.preventDefault();
  //   debugger;
  //   const src = linkRef.current.href;
  //   const imageBlob = fetch(src).blob();
  //   linkRef.current.href = URL.createObjectURL(imageBlob);
  //   linkRef.current.download = "randomImage";
  //   linkRef.current.click();
  // };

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
  const [handleShowCheckRfidLock, sethandleShowCheckRfidLock] = useState(false);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [requisitionDate, setRequisitionDate] = useState(null);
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

  const [gmtSubTypeOption, setGmtSubTypeOption] = useState([]);

  const [sampleOption, setSampleOption] = useState();
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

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

  const [picturesShow, setPicturesShow] = useState(false);
  const [pictures, setPictures] = useState([]);
  const [styleImage, setStyleImage] = useState([]);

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

  const [data, setData] = useState([]);
  const [styleTypeDetailData, setStyleTypeDetailData] = useState([]);

  const [gmtTypeOption, setGmtTypeOption] = useState([]);

  const [sizeBlinkCount, setSizeBlinkCount] = useState(0);
  const [techPackBlinkCount, setTechPackBlinkCount] = useState(0);
  const [bomBlinkCount, setBomBlinkCount] = useState(0);
  const [measurementBlinkCount, setMeasurementBlinkCount] = useState(0);
  const [patternBlinkCount, setPatternBlinkCount] = useState(0);
  const [deliveryStatus, setDeliveryStatus] = useState(0);

  const [qrCodeData, setQrCodeData] = useState([]);
  const [qrCodeTempData, setQrCodeTempData] = useState([]);
  const [tableRowIndex, setTableRowIndex] = useState({
    id: "",
    model: "",
    colorid: "",
    sizeid: "",
    DeliveryQty: "",
    tableid: "",
  });
  const [deliveryDetailId, setDeliveryDetailId] = useState(null);
  const [scanQrCode, setScanQrCode] = useState("");
  // const [rfIdCode, setRfIdCode] = useState("");
  const [handleShowFeedbackSlNo, sethandleShowFeedbackSlNo] = useState(false);
  const handleCloseFeedbackSlNo = () => setShowFeedbackSlNo(false);
  const [showFeedbackSlNo, setShowFeedbackSlNo] = useState(false);

  // const [image, setImage] = useState({ preview: "", raw: "" });
  const [image, setImage] = useState([]);

  useEffect(() => {
    const focusInput = () => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    };
    GetByID();
    focusInput();
  }, []);

  useEffect(() => {
    let timer;
    if (scanQrCode) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setScanQrCode(scanQrCode.split("/")[0]);
      }, 100);
    }
    return () => clearTimeout(timer);
  }, [scanQrCode]);

  const GetByID = async () => {
    debugger;
    return instance
      .post(`sample/get_sample_delivery_Req/${encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        loadRequisitionDetails();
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

        setRemarks(result[0].Remarks);

        //   setStyleTypeDetailData(result[0].sizeDetails);

        //   setPictures(result[0].documentDetails);

        //   if (result[0].documentDetails.length > 0) {
        //     const hasDocumentTypeId_1 =
        //       result[0].documentDetails.length > 0 &&
        //       result[0].documentDetails.some((img) => img.documenttypeid === 1);
        //     const hasDocumentTypeId_2 =
        //       result[0].documentDetails.length > 0 &&
        //       result[0].documentDetails.some((img) => img.documenttypeid === 2);
        //     const hasDocumentTypeId_3 =
        //       result[0].documentDetails.length > 0 &&
        //       result[0].documentDetails.some((img) => img.documenttypeid === 3);
        //     const hasDocumentTypeId_4 =
        //       result[0].documentDetails.length > 0 &&
        //       result[0].documentDetails.some((img) => img.documenttypeid === 4);

        //     if (!hasDocumentTypeId_1) {
        //       setTechPackBlinkCount(techPackBlinkCount + 1);
        //     }
        //     if (!hasDocumentTypeId_2) {
        //       setPatternBlinkCount(patternBlinkCount + 1);
        //     }
        //     if (!hasDocumentTypeId_3) {
        //       setBomBlinkCount(bomBlinkCount + 1);
        //     }
        //     if (!hasDocumentTypeId_4) {
        //       setMeasurementBlinkCount(measurementBlinkCount + 1);
        //     }
        //   }
        //   if (result[0].imageurl) {
        //     var stImage = [];
        //     stImage.push({
        //       imageurl: result[0].imageurl,
        //       url: result[0].imageurl,
        //     });
        //     setStyleImage([...stImage]);
        //   }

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

        setSelectedStyleType({ label: result[0].StyleStatus, value: 0 });
        handleChangeBuyer(result[0].buyerid);
        handleChangeSeason(
          result[0].buyerid,
          result[0].SeasonId,
          "0",
          result[0].BrandId
        );

        //   if (result[0].imageurl != "" || result[0].imageurl != null) {
        //     debugger;

        //     let imgform = new FormData();
        //     imgform.append("id", parseInt(Id));
        //     // imgform.append("File", elecment.data);
        //     imgform.append("imageurl", result[0].imageurl);
        //     imgform.append("userid", globalValue.userid);
        //     imgform.append("adloginid", globalValue.adloginid);
        //     instance
        //       .post(
        //         `sample/DownloadImageFromFtpServer/${Id}/${result[0].imageurl}`,
        //         imgform
        //       )
        //       .then((response) => {});
        //   }

        //   if (result[0].documentDetails.length > 0) {
        //     result[0].documentDetails.forEach((elecment) => {
        //       let form = new FormData();
        //       form.append("id", elecment.id);
        //       form.append("requisitionid", parseInt(res.data.res));
        //       form.append("File", elecment.data);
        //       form.append("documentUrl", elecment.url);
        //       form.append("remarks", "");
        //       form.append("active", 1);
        //       form.append("userid", globalValue.userid);
        //       form.append("adloginid", globalValue.adloginid);

        //       instance
        //         .post(
        //           `sample/DownloadImageFromFtpServer/${Id}/${elecment.url}`,
        //           form
        //         )
        //         .then((response) => {
        //           // resetForm();
        //           console.log(response);
        //         });
        //     });
        //   }
      });
  };

  const loadRequisitionDetails = () => {
    return instance
      .post(
        `sample/get_smp_delivery_req_id/${encodeURIComponent(
          Id
        )}/${encodeURIComponent(DeliveryNo)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        //console.log(result);
        if (result.length > 0) {
          setStyleTypeDetailData(result);
          if (result[0].sizeDetailsData.length > 0)
            setDeliveryStatus(result[0].sizeDetailsData[0].DeliveryStatus);

          //   result.map((elem) => {
          //     if (elem.additionalInformationOption.length > 0) {
          //       elem.additionalInformationOption.map((elem2) => {
          //         if (
          //           (elem2.isartwork == 1 &&
          //             elem2.artworkurl == "" &&
          //             elem2.followastechpack == 0) ||
          //           (elem2.isdensity == 1 &&
          //             elem2.densityurl == "" &&
          //             elem2.followastechpack == 0) ||
          //           (elem2.iswashrecipe == 1 &&
          //             elem2.washrecipeurl == "" &&
          //             elem2.followastechpack == 0) ||
          //           (elem2.isdatasheet == 1 &&
          //             elem2.datasheeturl == "" &&
          //             elem2.followastechpack == 0)
          //         ) {
          //           setSizeBlinkCount(() => sizeBlinkCount + 1);
          //           return;
          //         }
          //       });
          //     }
          //   });
          //   if (result[0].additionalInformationOption.length > 0) {
          //     result[0].additionalInformationOption.forEach((elecment) => {
          //       let form = new FormData();
          //       form.append("requisitionid", parseInt(res.data.res));
          //       form.append(
          //         "artworkurl",
          //         elecment.artworkurl ? elecment.artworkurl : ""
          //       );
          //       form.append(
          //         "densityurl",
          //         elecment.densityurl ? elecment.densityurl : ""
          //       );
          //       form.append(
          //         "washrecipeurl",
          //         elecment.washrecipeurl ? elecment.washrecipeurl : ""
          //       );
          //       form.append(
          //         "datasheeturl",
          //         elecment.datasheeturl ? elecment.datasheeturl : ""
          //       );
          //       if (elecment.artworkurl != "") {
          //         instance
          //           .post(
          //             `sample/DownloadImageFromFtpServer/${Id}/${elecment.artworkurl}`,
          //             form
          //           )
          //           .then((response) => {
          //             console.log(response);
          //           });
          //       }
          //       if (elecment.densityurl != "") {
          //         instance
          //           .post(
          //             `sample/DownloadImageFromFtpServer/${Id}/${elecment.densityurl}`,
          //             form
          //           )
          //           .then((response) => {
          //             console.log(response);
          //           });
          //       }
          //       if (elecment.washrecipeurl != "") {
          //         instance
          //           .post(
          //             `sample/DownloadImageFromFtpServer/${Id}/${elecment.washrecipeurl}`,
          //             form
          //           )
          //           .then((response) => {
          //             console.log(response);
          //           });
          //       }
          //       if (elecment.datasheeturl != "") {
          //         instance
          //           .post(
          //             `sample/DownloadImageFromFtpServer/${Id}/${elecment.datasheeturl}`,
          //             form
          //           )
          //           .then((response) => {
          //             console.log(response);
          //           });
          //       }
          //     });
          //   }
        } else {
          toast.error("Size and Additional Info Not Found");
        }
      });
  };

  const loadGmtType = (styleid, styletypeid) => {
    return instance
      .post(
        `sample/get_gmtype_bystyle/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(styletypeid)}`
      )
      .then((res) => {
        var result = res.data.res;
        if (result) {
          setGmtTypeOption(res.data.res);
          loadGmtSubType(styleid, styletypeid, res.data.res[0].value);
        } else {
          toast.error("No Record Found");
        }
      });
  };

  const loadGmtSubType = (styleid, styletypeid, gmttypeid) => {
    return instance
      .post(
        `sample/get_gmsubtype_bystyle/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(styletypeid)}/${encodeURIComponent(gmttypeid)}`
      )
      .then((res) => {
        var result = res.data.res;
        if (result) {
          //  loadAdditionalInfo(styleid,styletypeid,gmttypeid,res.data.res[0].value)
          setGmtSubTypeOption(res.data.res);
          // setFactorySmv(res.data.res[0].smv)
          // setInitialData({
          //   ...initialData,

          // });
        } else {
          toast.error("No Record Found");
        }
      });
  };

  const loadItem = (styleid) => {
    return instance
      .post(`sample/get_styletype_bystyle/${encodeURIComponent(styleid)}`)
      .then((res) => {
        var value = res.data.res;
        if (value.length > 0) {
          setItemOption(value);
          loadGmtType(styleid, value[0].value);
        }
      });
  };

  const loadBrand = (buyerId) => {
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const loadSampleReqNo = (company, buyer) => {
    if (company) {
      instance
        .post(
          `sample/get_sampleReqNo/${encodeURIComponent(
            company
          )}/${encodeURIComponent(buyer)}`
        )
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
    var buyer = value;
    instance
      .post(`sample/get_all_seasonlist`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (buyer, season, orderType, brand) => {
    // setStyleOption([]);

    // setModelOption([]);
    // setSelectedModel([]);
    // setBulkModel("0");

    // var buyer = selectedBuyer.value;
    // var season = season;

    instance
      .post(
        `sample/get_all_stylelist/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(brand)}`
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
        `RequirementSheet/get_gmt_size_for_requirementsheet/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          styleValue
        )}/${ordergroupValue == ""
          ? encodeURIComponent("0")
          : encodeURIComponent(ordergroupValue)
        }/${poVal == "" ? encodeURIComponent("0") : encodeURIComponent(poVal)
        }/${operation == ""
          ? encodeURIComponent("0")
          : encodeURIComponent(operation)
        }/${encodeURIComponent("0")}/${selectedBrand.value
          ? encodeURIComponent(selectedBrand.value)
          : encodeURIComponent("0")
        }`
      )
      .then((res) => setModelOption(res.data.res));
    // setData([]);
  };

  // var sizeColumnsForPant = [
  //   {
  //     title: "Model",
  //     field: "model",
  //     width: 150,
  //   },
  //   {
  //     title: "Color",
  //     field: "color",
  //     width: 150,
  //   },
  //   {
  //     title: "Size",
  //     field: "size",
  //     width: 150,
  //   },
  //   {
  //     title: "Inseam",
  //     field: "inseam",
  //     width: 150,
  //   },

  //   {
  //     title: "Outseam",
  //     field: "outseam",
  //     width: 150,
  //   },

  //   {
  //     title: "UOM",
  //     field: "uom",
  //     width: 150,
  //   },
  //   {
  //     title: "Qty",
  //     field: "qty",
  //     width: 150,
  //   },
  //   {
  //     title: "Remarks",
  //     field: "remarks",
  //     width: 150,
  //   },
  // ];

  // var additionalInfoDetailsColumns = [
  //   {
  //     title: "Additional Info Name",
  //     field: "additionalInfoName",
  //     width: "200px",
  //     paddingLeft: "5px",
  //   },
  //   {
  //     title: "Art Work",
  //     width: "100px",
  //     field: "artworkurl",
  //     render: (props, olddata) => {
  //       return (
  //         <div className="form-row">
  //           <div className="form-group col-md-12">
  //             <div
  //               className={`form-row pull-left ${
  //                 props.isartwork == 1 &&
  //                 props.artworkurl == "" &&
  //                 props.followastechpack == 0
  //                   ? "blink"
  //                   : ""
  //               }`}
  //             >
  //               {props.isartwork == 1 &&
  //               props.artworkurl == "" &&
  //               props.followastechpack == 0 ? (
  //                 "No Artwork"
  //               ) : (
  //                 <a
  //                   href={
  //                     // props.artworkurl
  //                     props.artworkurl
  //                       ? ImageBaseURL + "SampleImages/" + props.artworkurl
  //                       : props.artworkurl
  //                   }
  //                   download="Example-PDF-document"
  //                   target="_blank"
  //                   rel="noreferrer"
  //                 >
  //                   <img
  //                     src={
  //                       // props.artworkurl
  //                       props.artworkurl
  //                         ? ImageBaseURL + "SampleImages/" + props.artworkurl
  //                         : props.artworkurl
  //                     }
  //                     alt={props.artworkurl}
  //                   />
  //                 </a>
  //               )}
  //             </div>
  //           </div>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     title: "Density",
  //     field: "isdensity",
  //     width: "100px",
  //     render: (props, olddata) => {
  //       return (
  //         <div className="form-row">
  //           <div className="form-group col-md-12">
  //             <div
  //               className={`form-row pull-left ${
  //                 props.isdensity == 1 &&
  //                 props.densityurl == "" &&
  //                 props.followastechpack == 0
  //                   ? "blink"
  //                   : ""
  //               }`}
  //             >
  //               {props.isdensity == 1 &&
  //               props.densityurl == "" &&
  //               props.followastechpack == 0 ? (
  //                 "No Artwork"
  //               ) : (
  //                 <a
  //                   href={ImageBaseURL + "SampleImages/" + props.densityurl}
  //                   download="Example-PDF-document"
  //                   target="_blank"
  //                   rel="noreferrer"
  //                 >
  //                   <img src={props.densityurl} alt={props.densityurl} />
  //                 </a>
  //               )}
  //             </div>
  //           </div>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     title: "Wash Recipe",
  //     field: "iswashrecipe",
  //     width: "100px",
  //     render: (props, olddata) => {
  //       return (
  //         <div className="form-row">
  //           <div className="form-group col-md-12">
  //             <div
  //               className={`form-row pull-left ${
  //                 props.iswashrecipe == 1 &&
  //                 props.washrecipeurl == "" &&
  //                 props.followastechpack == 0
  //                   ? "blink"
  //                   : ""
  //               }`}
  //             >
  //               {props.iswashrecipe == 1 &&
  //               props.washrecipeurl == "" &&
  //               props.followastechpack == 0 ? (
  //                 "No Wash Recipe"
  //               ) : (
  //                 <a
  //                   href={ImageBaseURL + "SampleImages/" + props.washrecipeurl}
  //                   download="Example-PDF-document"
  //                   target="_blank"
  //                   rel="noreferrer"
  //                 >
  //                   <img src={props.washrecipeurl} alt={props.washrecipeurl} />
  //                 </a>
  //               )}
  //             </div>
  //           </div>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     title: "Datasheet",
  //     field: "isdatasheet",
  //     width: "100px",
  //     render: (props, olddata) => {
  //       return (
  //         <div className="form-row">
  //           <div className="form-group col-md-12">
  //             <div
  //               className={`form-row pull-left ${
  //                 props.isdatasheet == 1 &&
  //                 props.datasheeturl == "" &&
  //                 props.followastechpack == 0
  //                   ? "blink"
  //                   : ""
  //               }`}
  //             >
  //               {props.isdatasheet == 1 &&
  //               props.datasheeturl == "" &&
  //               props.followastechpack == 0 ? (
  //                 "No Datasheet"
  //               ) : (
  //                 <a
  //                   href={ImageBaseURL + "SampleImages/" + props.datasheeturl}
  //                   download="Example-PDF-document"
  //                   target="_blank"
  //                   rel="noreferrer"
  //                 >
  //                   <img src={props.datasheeturl} alt={props.datasheeturl} />
  //                 </a>
  //               )}
  //             </div>
  //           </div>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     title: "Follow Techpack",
  //     field: "followastechpack",
  //     width: "100px",
  //     render: (props, olddata) => {
  //       return (
  //         <input
  //           type="checkbox"
  //           id="followastechpack"
  //           style={{ height: "28px", width: "20px" }}
  //           checked={props.followastechpack === 1 ? "checked" : ""}
  //         />
  //       );
  //     },
  //   },
  // ];

  var addToListColumns = [
    {
      title: "Style Type",
      field: "styletype",
      width: "100px",
      paddingLeft: "5px",
    },
    {
      title: "Gmt Type",
      field: "gmttype",
      width: "100px",
      paddingLeft: "5px",
    },
    {
      title: "Gmt. Sub Type",
      field: "gmtsubtype",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "SMV",
      field: "factoryforcastsmv",
      width: "100px",
      paddingLeft: "5px",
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
                // columns={
                //   rowData.gmttype == "Pant" ? sizeColumnsForPant : sizeColumns
                // }
                columns={sizeColumns}
                data={rowData.sizeDetailsData}
                style={{
                  whiteSpace: "pre",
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
                    textTransform: "uppercase",
                    paddingTop: "4px",
                    paddingBottom: "4px",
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
                }}
              />
            </Grid>
          </Grid>
        );
      },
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
      title: "Requisition Qty",
      field: "ReqQty",
      //width: 150,
    },
    {
      title: "prod qty",
      field: "qty",
      //width: 150,
    },
    {
      title: "Delivery Qty",
      field: "PreviousDeliveryQty",
      //width: 150,
    },
    {
      title: "Add QR Code",
      width: "110px",
      screenLeft: true,
      render: (rowData) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {rowData.DeliveryStatus ? (
              <p></p>
            ) : (
              <button
                style={{ borderRadius: "4px" }}
                className="btn btn-success btn-sm"
                onClick={() => {
                  debugger;
                  setScanQrCode("");
                  setTableRowIndex({
                    id: rowData.id,
                    colorid: rowData.colorid,
                    sizeid: rowData.sizeid,
                    DeliveryQty: rowData.PreviousDeliveryQty,
                    tableid: rowData.tableData.id,
                  });

                  if (rowData.qrCodeData !== "[]") {
                    setQrCodeData([...rowData.qrCodeData]);
                  }

                  // setQrCodeData([...rowData.qrCodeData]);
                  sethandleShowFeedbackSlNo(true);
                }}
                type="button"
              >
                <i
                  className="fa fa-plus"
                  style={{ color: "yellow", fontSize: "15px" }}
                >
                  {" "}
                </i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },
    {
      title: "Delivery No",
      field: "DeliveryNo",
      //  width: 150,
    },
    {
      title: "Tot Scan Qr",
      // field: "TotalQRScanCode",
      render: (rowData) => (
        <p>
          {rowData.DeliveryStatus
            ? rowData.PreviousDeliveryQty
            : rowData.TotalQRScanCode}
        </p>
      ),
      //  width: 150,
    },
  ];

  const resetForm = () => {
    $("#scanQrCodeId").val("");
  };

  var columns2 = [
    {
      title: "SL",
      field: "sl",
      width: "70px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "ID",
      field: "id",
      hidden: true,
    },
    {
      title: "Delivery Id",
      field: "DeliveryDetailId",
      render: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.DeliveryDetailId
                ? props.DeliveryDetailId
                : props.DeliveryDetailId
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
      hidden: true,
    },
    {
      title: "Qr Code",
      field: "feedback",
      //left:true,
      width: "150px",
      //sortable: true,
      //wrap: true,
      //grow: 3,
      render: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            name="scanQrCode"
            defaultValue={props.scanQrCode}
            onChange={(e) => {
              props.scanQrCode = e.target.value;
            }}
            readOnly
          //value={cartonNoGen}
          />
        );
      },
    },
    {
      title: "RFID",
      field: "rfIdCode",
      //left:true,
      width: "150px",
      //sortable: true,
      //wrap: true,
      //grow: 3,
      render: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            name="rfIdCode"
            defaultValue={props.rfIdCode}
            onChange={(e) => {
              props.rfIdCode = e.target.value;
            }}
            readOnly
          //value={cartonNoGen}
          />
        );
      },
    },
  ];

  const handleRowAdd = () => {
    debugger;
    var tableRowData = {},
      vRfIdValidationStatus;
    var numericRegex = /^[0-9]+$/;

    var v_rfIdCode = rfIdCode ? rfIdCode : "0";

    if (scanQrCode) {
      // if (numericRegex.test(rfIdCode)) {
      //   vRfIdValidationStatus = false;
      // } else {
      //   vRfIdValidationStatus = true;
      // }

      // if (vRfIdValidationStatus === true && rfIdCode.length <= 30) {
      instance
        .post(
          `sample/get_delivery_req_scan_qr/${encodeURIComponent(
            Id
          )}/${encodeURIComponent(scanQrCode)}/${encodeURIComponent(
            tableRowIndex.model
          )}/${encodeURIComponent(tableRowIndex.colorid)}/${encodeURIComponent(
            tableRowIndex.sizeid
          )}/${encodeURIComponent(v_rfIdCode)}/${encodeURIComponent(
            globalValue.userid
          )}/${encodeURIComponent(globalValue.adloginid)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          debugger;
          if (result) {
            if (
              parseInt(result[0].DeliveryStatus) == 0
              // &&
              // parseInt(result[0].RfIdStatus) == 0 &&
              // parseInt(result[0].RfId) > 0
            ) {
              let vStatus = 0;

              qrCodeData.map((e) => {
                if (
                  e.scanQrCode == scanQrCode //|| e.rfIdCode == rfIdCode
                ) {
                  vStatus = 1;
                }
              });

              if (parseInt(vStatus) == 0) {
                styleTypeDetailData[0].sizeDetailsData.map((e) => {
                  if (e.qrCodeData !== "[]") {
                    e.qrCodeData.map((e) => {
                      if (
                        e.scanQrCode == scanQrCode
                        //||  e.rfIdCode == rfIdCode
                      ) {
                        vStatus = 1;
                      }
                    });
                  }
                });
              }

              if (parseInt(vStatus) == 0) {
                tableRowData.scanQrCode = scanQrCode;
                tableRowData.rfIdCode = rfIdCode;
                tableRowData.RfId = parseInt(result[0].RfId);
                qrCodeTempData.push(tableRowData);
                setQrCodeData([...qrCodeData, ...qrCodeTempData]);
                setScanQrCode("");
                setRfIdCode("");
                setQrCodeTempData([]);
              } else {
                toast.dark("Data already added");
              }
            } else {
              // toast.warning("RFID already used");
              toast.error("QR Code already delivered");

              // if (parseInt(result[0].RfIdStatus) == 1) {
              //   toast.warning("RFID already used");
              // } else if (parseInt(result[0].DeliveryStatus) == 1) {
              //   toast.error("QR Code already delivered");
              // } else {
              //   toast.error("RFID not saved");
              // }
            }
          } else {
            toast.error("QR Code not found");
          }
        });
      // } else {
      //   toast.error("RFID is wrong");
      // }
    } else {
      toast.error(`Please select all required field`);
    }
  };

  // const saveQrCodeInside = () => {
  //   debugger;
  //   if (qrCodeData.length > 0) {
  //     styleTypeDetailData[0].sizeDetailsData[tableRowIndex.tableid].qrCodeData =
  //       qrCodeData;
  //     styleTypeDetailData[0].sizeDetailsData[
  //       tableRowIndex.tableid
  //     ].TotalQRScanCode = qrCodeData.length;
  //     setQrCodeData([]);

  //     sethandleShowFeedbackSlNo(false);
  //     setTableRowIndex({
  //       id: "",
  //       model: "",
  //       colorid: "",
  //       sizeid: "",
  //       DeliveryQty: "",
  //       tableid: "",
  //     });
  //     setScanQrCode("");
  //     setStyleTypeDetailData((styleTypeDetailData) => [...styleTypeDetailData]);
  //   } else {
  //     toast.error(`Data not found!!!`);
  //   }
  // };

  const saveQrCodeInside = () => {
    debugger;
    if (qrCodeData.length > 0) {
      styleTypeDetailData[0].sizeDetailsData[tableRowIndex.tableid].qrCodeData =
        qrCodeData;
      styleTypeDetailData[0].sizeDetailsData[
        tableRowIndex.tableid
      ].TotalQRScanCode = qrCodeData.length;
      setQrCodeData([]);

      sethandleShowFeedbackSlNo(false);
      setTableRowIndex({
        id: "",
        model: "",
        colorid: "",
        sizeid: "",
        DeliveryQty: "",
        tableid: "",
      });
      setScanQrCode("");
      setStyleTypeDetailData((styleTypeDetailData) => [...styleTypeDetailData]);
    } else {
      toast.error(`Data not found!!!`);
    }
  };


  const postAllData = () => {
    var DetailArray = [];
    let vTotalScan = 0;

    styleTypeDetailData?.forEach((e) => {
      e.sizeDetailsData.map((sdata) => {
        if (
          (parseInt(sdata.PreviousDeliveryQty) ==
            parseInt(sdata.TotalQRScanCode)) &
          (parseInt(vTotalScan) == 0)
        ) {
          sdata.qrCodeData.map((qrs) => {
            DetailArray.push({
              deliveryid: sdata.DeliveryId,
              deliveryreqid: sdata.id,
              scancode: qrs.scanQrCode,
              rfidcode: qrs.rfIdCode,
              rfid: qrs.RfId,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            });
          });
        } else {
          vTotalScan = 1;
        }
      });
    });

    if (parseInt(vTotalScan) == 0) {
      if (DetailArray.length > 0) {
        instance
          .post("sample/CreateUpdateDeliveryScan", JSON.stringify(DetailArray))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);

              setTimeout(function () {
                backToList();
              }, 1000);
            } else {
              toast.error(`Data not saved`);
              setIsSubmitDisabled(false);
            }
          });
      } else {
        toast.error(`Details data not found`);
        setIsSubmitDisabled(false);
      }
    } else {
      toast.error(`QR Code scan not completed`);
      setIsSubmitDisabled(false);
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
                <div className="row form-group">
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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Style Status:
                  </label>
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
                        isDisabled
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
                    readOnly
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
                    readOnly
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
                    readOnly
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
                    readOnly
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
                    readOnly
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
              <button
                type="button"
                onClick={backToList}
                className="btn btn-info pull-right"
                style={{ height: "30px", paddingTop: "5px" }}
              >
                {" "}
                <i className="fa fa-arrow-left"> </i> Back To List{" "}
              </button>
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
            <Tab
              className={` ${sizeBlinkCount > 0 ? "blink" : ""}`}
              style={{
                backgroundColor: "#e6f2ff",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Size Details"
              {...a11yProps(0)}
            />
          </Tabs>
        </AppBar>

        <div className="form-group col-md-12">
          {styleTypeDetailData.length > 0 ? (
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
                        textTransform: "uppercase",
                        paddingTop: "6px",
                        paddingBottom: "6px",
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
                      maxBodyHeight: "480px",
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

        {/* Create Feedback*/}
        <React.Fragment>
          <Modal
            show={handleShowFeedbackSlNo}
            onHide={handleCloseFeedbackSlNo}
            backdrop="static"
            keyboard={false}
            size="lg"
            centered
          >
            <Modal.Header
              style={{ backgroundColor: "rgb(5 140 17)" }}
              onClick={(e) => {
                sethandleShowFeedbackSlNo(false);
                setScanQrCode("");
                setQrCodeData([]);
                setTableRowIndex({
                  id: "",
                  model: "",
                  colorid: "",
                  sizeid: "",
                  DeliveryQty: "",
                  tableid: "",
                });
                setRfIdCode("");
              }}
              closeButton
            >
              <Modal.Title>
                <h1
                  style={{ color: "white", fontWeight: "bold" }}
                  className="text-center p-0"
                >
                  ADD DELIVERY QR CODE
                </h1>
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label
                        className="col-md-3 control-label required"
                        style={{ color: "blue", fontSize: "13px" }}
                      >
                        QR Code:
                      </label>
                      <div className="col-md-5">
                        <input
                          ref={inputRef}
                          readOnly={
                            parseInt(tableRowIndex.DeliveryQty) ==
                              qrCodeData.length
                              ? true
                              : false
                          }
                          autocomplete="off"
                          type="text"
                          style={inputStyle}
                          name="scanQrCodeId"
                          id="scanQrCodeId"
                          value={scanQrCode ? scanQrCode : ""}
                          // ref={register({ required: true })}
                          onChange={(e) => {
                            setScanQrCode(e.target.value);
                            e.target.value = scanQrCode;
                          }}
                        />
                      </div>
                      <div className="col-md-3 d-md-flex justify-content-md-end">
                        <button
                          id="btnAddNew"
                          className="btn bg-primary text-white"
                          style={{
                            padding: "7px",
                            borderRadius: "4px",
                          }}
                          // isDisabled={
                          //   parseInt(tableRowIndex.DeliveryQty) ==
                          //   qrCodeData.length
                          //     ? true
                          //     : false
                          // }
                          type="button"
                          onClick={handleRowAdd}
                        >
                          <i className="fa fa-plus-circle"></i>Add List
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    columns={columns2}
                    title="Packing Details"
                    icons={tableIcons}
                    data={qrCodeData}
                    style={{
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                    }}
                    options={{
                      exportButton: false,
                      exportAllData: true,
                      paging: false,
                      search: false,
                      toolbar: false,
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
                      maxBodyHeight: 400,
                      actionsColumnIndex: -1,
                      addRowPosition: "last",
                    }}
                  />
                </Grid>
              </Grid>
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant="primary"
                onClick={saveQrCodeInside}
                style={{ borderRadius: "4px" }}
              >
                Save
              </Button>

              <Button
                variant="danger"
                onClick={(e) => {
                  setScanQrCode("");
                  setQrCodeData([]);
                  sethandleShowFeedbackSlNo(false);
                  setTableRowIndex({
                    id: "",
                    model: "",
                    colorid: "",
                    sizeid: "",
                    DeliveryQty: "",
                    tableid: "",
                  });
                  setRfIdCode("");
                }}
                style={{ borderRadius: "4px" }}
              >
                Close
              </Button>

              {/* <Button variant="danger" onClick={resetForm}>
                Reset
              </Button> */}
            </Modal.Footer>
          </Modal>
        </React.Fragment>

        {parseInt(deliveryStatus) == 0 && (
          <div className="form-row">
            <div className="form-group col-md-12">
              <div className="form-row justify-content-end">
                <div className="form-group col-md-4 justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={(e) => {
                        setIsSubmitDisabled(true);
                        postAllData();
                      }}
                      disabled={isSubmitDisabled}
                      style={{ borderRadius: "4px" }}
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
        )}
      </div>
    </>
  );
}
export default SampleReqDeliveryView;
