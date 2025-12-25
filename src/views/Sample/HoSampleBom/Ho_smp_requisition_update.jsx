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
import MyDialog from "../../IE/StyleManagement/MyDialog";

import { confirmAlert } from "react-confirm-alert";

// require("./styles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function Ho_smp_requisition_data_received_By_Id() {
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
    }
  );

  const backToList = () => {
    // history.goBack();
    window.close();
    reset();
  };
  const handleDownload = async (fileName) => {
    debugger;
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_API}sample/DownloadFileS/${fileName}`
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const a = document.createElement("a");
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
  const [companyOptionFirst, setCompanyOptionFirst] = useState([]);
  const [selectedCompanyFirst, setSelectedCompanyFirst] = useState({
    label: "",
    value: "",
  });
  const [buyerOptionFirst, setBuyerOptionFirst] = useState();
  const [selectedBuyerFirst, setSelectedBuyerFirst] = useState({
    label: "",
    value: 0,
  });
  const [yearOptionFirst, setYearOptionFirst] = useState([]);
  const [selectedYearFirst, setSelectedYearFirst] = useState({
    label: "",
    value: 0,
  });
  const [seasonOptionFirst, setSeasonOptionFirst] = useState([]);
  const [selectedSeasonFirst, setSelectedSeasonFirst] = useState({
    label: "",
    value: 0,
  });
  const [styleOptionFirst, setStyleOptionFirst] = useState([]);
  const [selectedStyleFirst, setSelectedStyleFirst] = useState({
    label: "",
    value: 0,
  });
  const [requisitionOption, setRequisitionOption] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });
  const [detailsOption, setDetailsOption] = useState(false);
  // first part
  const [requisitionDate, setRequisitionDate] = useState(null);
  const [requisitionDatePrev, setRequisitionDatePrev] = useState(null);
  const [additionalUpdateBtn, setAdditionalUpdateBtn] = useState(false);
  const [articleNo, setArticleNo] = useState(null);
  const [smv, setSmv] = useState(null);
  const [model, setModel] = useState(null);
  const [buyerDate, setBuyerDate] = useState(null);
  const [buyerDatePrev, setBuyerDatePrev] = useState(null);
  const [remarks, setRemarks] = useState(null);
  const [remarksPrev, setRemarksPrev] = useState(null);
  const [submitBlock, setSubmitBlock] = useState(false);
  const [stage, setStage] = useState(null);
  const [trimcarddate, setTrimcarddate] = useState(null);
  const [trimcarddatePrev, setTrimcarddatePrev] = useState(null);
  const [materialdate, setMaterialdate] = useState(null);
  const [materialdatePrev, setMaterialdatePrev] = useState(null);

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
  const [selectedGmtSubType, setSelectedGmtSubType] = useState({
    label: "",
    value: 0,
  });
  const [additionalInformationOption, setAdditionalInformationOption] =
    useState([]);

  const [additionalInformationUpdate, setAdditionalInformationUpdate] =
    useState([]);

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
  const [selectedSamplePrev, setSelectedSamplePrev] = useState({
    label: "",
    value: 0,
  });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [selectedYearPrev, setSelectedYearPrev] = useState({
    label: "",
    value: 0,
  });
  const [colorOption, setColorOption] = useState();
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [selectedCompanyPrev, setSelectedCompanyPrev] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [selectedBuyerPrev, setSelectedBuyerPrev] = useState({
    label: "",
    value: 0,
  });

  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [selectedBrandPrev, setSelectedBrandPrev] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [selectedSeasonPrev, setSelectedSeasonPrev] = useState({
    label: "",
    value: 0,
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [selectedStylePrev, setSelectedStylePrev] = useState([]);

  const [itemOption, setItemOption] = useState([]);
  const [selectedItem, setSelectedItem] = useState({ label: "", value: 0 });

  const [picturesShow, setPicturesShow] = useState(false);
  const [pictures, setPictures] = useState([]);
  const [styleImage, setStyleImage] = useState([]);
  const [buyerFile, setBuyerFile] = useState([]);
  const [sampleBom, setSampleBom] = useState([]);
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
  const [selectedStyleTypePrev, setSelectedStyleTypePrev] = useState({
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
  const [commentsDate, setCommentsDate] = useState(null);
  const [buyerComments, setBuyerComments] = useState(null);
  const [emailLink, setEmailLink] = useState(null);

  const [sizeData, setSizeData] = useState([]);
  const [selectedSizeDate, setSelectedSizeDate] = useState([]);
  const [gmtTypeOption, setGmtTypeOption] = useState([]);
  const [selectedGmtType, setSelectedGmtType] = useState({
    label: "",
    value: 0,
  });

  const [factorySmv, setFactorySmv] = useState();
  const [errorListDialog, setErrorListDialog] = useState(false);
  const [errorList, setErrorList] = useState([]);

  // const [image, setImage] = useState({ preview: "", raw: "" });
  const [image, setImage] = useState([]);
  useEffect(() => {
    handleChangeStyle("0", "0", "0", "0", "0");
    loadCompanyFirst();
    loadCompany();
    loadBuyerOptions();
    loadSampleType();
    loadYear();
    loadGmtColor("0");
    // GetByID();
    getPolyDate();
    GetByID(Id);
  }, []);

  const handleChangeStyle = (company, buyer, year, season, style) => {
    instance
      .post(
        `hoRequisition/get_all_requisition/${company}/${buyer}/${year}/${season}/${style}`
      )
      .then((res) => setRequisitionOption(res.data.res));
  };

  const getPolyDate = () => {
    debugger;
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
    setCurrentDate(today);
    setCommentsDate(today);
  };

  const loadGmtTypeOptions = () => {
    instance
      .post("head_office/GetGmtType")
      .then((res) => setGmtTypeOption(res.data.res));
  };

  const loadGmtSubTypeOptions = (gmtId) => {
    instance
      .post(`head_office/GetGmtSubType/${gmtId}`)
      .then((res) => setGmtSubTypeOption(res.data.res));
  };

  const GetByID = async (requisitionId) => {
    debugger;
    if (requisitionId) {
      return instance
        .post(
          `hoRequisition/get_ho_sampleReq_by_masterid_hist/${requisitionId}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);

          setRequisitionDatePrev(result[0].requisitionDate_prev);
          setRequisitionDate(result[0].requisitionDate);

          setSelectedSamplePrev({
            label: result[0].SampleType_prev,
            value: result[0].SampleType_prev,
          });
          setSelectedSample({
            label: result[0].SampleType,
            value: result[0].SampleTypId,
          });

          setSelectedCompanyPrev({
            label: result[0].ShortName_prev,
            value: result[0].ShortName_prev,
          });
          setSelectedCompany({
            label: result[0].ShortName,
            value: result[0].CompanyId,
          });

          setSelectedBuyerPrev({
            label: result[0].buyer_prev,
            value: result[0].buyer_prev,
          });
          setSelectedBuyer({
            label: result[0].buyer,
            value: result[0].buyerid,
          });

          setSelectedBrandPrev({
            label: result[0].brand_prev,
            value: result[0].brand_prev,
          });
          setSelectedBrand({
            label: result[0].brand,
            value: result[0].BrandId,
          });

          setSelectedYearPrev({
            label: result[0].Year_prev,
            value: result[0].Year_prev,
          });
          setSelectedYear({ label: result[0].Year, value: result[0].Year });

          setSelectedSeasonPrev({
            label: result[0].season_prev,
            value: result[0].season_prev,
          });
          setSelectedSeason({
            label: result[0].season,
            value: result[0].SeasonId,
          });

          setSelectedStylePrev({
            label: result[0].Style_prev,
            value: result[0].Style_prev,
          });
          setSelectedStyle({
            label: result[0].Style,
            value: result[0].StyleId,
          });

          setSelectedStyleTypePrev({
            label: result[0].StyleStatus_prev,
            value: result[0].StyleStatus_prev,
          });
          setSelectedStyleType({
            label: result[0].StyleStatus,
            value: result[0].StyleStatus === "New Style" ? 1 : 2,
          });

          setTrimcarddatePrev(result[0].trimcarddate_prev);
          setTrimcarddate(result[0].trimcarddate);

          setMaterialdatePrev(result[0].materialdate_prev);
          setMaterialdate(result[0].materialdate);

          setBuyerDatePrev(result[0].BuyerTentativeDate_prev);
          setBuyerDate(result[0].BuyerTentativeDate);

          setRemarksPrev(result[0].Remarks_prev);
          setRemarks(result[0].Remarks);

          loadRequisitionDetails(requisitionId);

          setDetailsOption(true);
          loadGmtTypeOptions();
          loadGmtSubTypeOptions("0");
          setData(result[0]);
          setArticleNo(result[0].Article);
          setSmv(result[0].smv);
          setModel(result[0].Model);
          setStage(result[0].Id);
          setBuyerCommentsData(result[0].buyercomments);
          setPictures(result[0].documentDetails);
          //setSampleBom(result[0].smpBom)
          setSelectedStyleType({
            label: result[0].StyleStatus,
            value: result[0].StyleStatus === "New Style" ? 1 : 2,
          });
          handleChangeBuyer(result[0].buyerid);
          handleChangeSeason(
            result[0].buyerid,
            result[0].SeasonId,
            "0",
            result[0].BrandId
          );

          debugger;
          if (result[0].documentDetails.length > 0) {
            result[0].documentDetails.forEach((elecment) => {
              let form = new FormData();
              form.append("id", elecment.id);
              form.append("requisitionid", parseInt(requisitionId));
              // form.append("File", elecment.data);
              form.append("File", "");
              form.append("documentUrl", elecment.url);
              form.append("remarks", "");
              form.append("active", 1);
              form.append("userid", globalValue.userid);
              form.append("adloginid", globalValue.adloginid);

              instance
                .post(
                  // `sample/HoDownloadImageFromFtpServer/${elecment.url}`,
                  `sample/HoDownloadImageFromFtpServer/${elecment.documentname}`,
                  form
                )
                .then((response) => {
                  console.log(response);
                });
            });
          }
        });
    } else {
      toast.error("Please Select a Requisition");
    }
  };

  const loadRequisitionDetails = (requisitionId) => {
    debugger;
    return instance
      .post(
        `hoRequisition/get_ho_requisitiondetails_by_styleid_hist/${encodeURIComponent(
          requisitionId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setStyleTypeDetailData(result);

          // if (result.length > 0) {
          //   result.forEach((elecment) => {
          //     elecment.additionalInformationOption.forEach((el) => {
          //       let form = new FormData();
          //       form.append("requisitionid", parseInt(Id));
          //       form.append("artworkurl", el.artworkurl ? el.artworkurl : "");
          //       form.append("densityurl", el.densityurl ? el.densityurl : "");
          //       form.append(
          //         "washrecipeurl",
          //         el.washrecipeurl ? el.washrecipeurl : ""
          //       );
          //       form.append(
          //         "datasheeturl",
          //         el.datasheeturl ? el.datasheeturl : ""
          //       );

          //       if (el.artworkname != "") {
          //         instance
          //           .post(
          //             `sample/HoAdditionalInfoDownloadImageFromFtpServer/${el.artworkname}`,
          //             form
          //           )
          //           .then((response) => {
          //             console.log(response);
          //           });
          //       }
          //       if (el.densityname != "") {
          //         instance
          //           .post(
          //             `sample/HoAdditionalInfoDownloadImageFromFtpServer/${el.densityname}`,
          //             form
          //           )
          //           .then((response) => {
          //             console.log(response);
          //           });
          //       }
          //       if (el.washrecipename != "") {
          //         instance
          //           .post(
          //             `sample/HoAdditionalInfoDownloadImageFromFtpServer/${el.washrecipename}`,
          //             form
          //           )
          //           .then((response) => {
          //             console.log(response);
          //           });
          //       }
          //       if (el.datasheetname != "") {
          //         instance
          //           .post(
          //             `sample/HoAdditionalInfoDownloadImageFromFtpServer/${el.datasheetname}`,
          //             form
          //           )
          //           .then((response) => {
          //             console.log(response);
          //           });
          //       }
          //     });
          //   });
          // }
        } else {
          toast.error("Size and Additional Info Not Found");
        }
      });
  };

  const loadGmtType = (styleid, styletypeid) => {
    return instance
      .post(`sample/get_gmtype_bystyle/${styleid}/${styletypeid}`)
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
    debugger;
    return instance
      .post(
        `sample/get_gmsubtype_bystyle/${styleid}/${styletypeid}/${gmttypeid}`
      )
      .then((res) => {
        var result = res.data.res;
        if (result) {
          setGmtSubTypeOption(res.data.res);
        } else {
          toast.error("No Record Found");
        }
      });
  };

  //   const loadAdditionalInfo = (styleid,styletypeid,gmttypeid,gmtsubtypeid) => {
  // debugger
  //     const found = styleTypeDetailData.some(
  //       (el) =>
  //         el.styletypeid == styletypeid &&  el.gmttypeid ==gmttypeid &&  el.gmtsubtypeid == gmtsubtypeid
  //     );

  //  if (!found) {
  //   return instance
  //     .post(`sample/get_additionalinformation_by_styleid/${styleid}/${styletypeid}/${gmttypeid}/${gmtsubtypeid}`)
  //     .then((res) => {
  //       var result = JSON.parse(res.data.res);
  //       if(result){
  //         setAdditionalInformationOption(result);

  //       }else{
  //         toast.error('No additional information Found')
  //       }
  //     });
  //  }else{
  //   toast.error(`This Data  Already Added`);
  //  }

  //   };

  const loadAdditionalInfo = (
    styleid,
    styletypeid,
    gmttypeid,
    gmtsubtypeid
  ) => {
    debugger;
    if (styleid && styletypeid && gmttypeid && gmtsubtypeid) {
      return instance
        .post(
          `sample/get_additionalinformation_by_styleid/${styleid}/${styletypeid}/${gmttypeid}/${gmtsubtypeid}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setAdditionalInformationOption(result);
            setAdditionalUpdateBtn(true);
          } else {
            toast.error("No additional information Found");
          }
        });
    } else {
      toast.error("Please Select all the required fields");
    }
  };

  //   const editAdditionalInformation = (rowData)=>{
  //     debugger
  // console.log(rowData)
  // setAdditionalInformationUpdate(rowData);
  //   }

  const deleteStyleDetails = (deletedData, resolve, status) => {
    if (deletedData.id == 0) {
      const dataDelete = [...styleTypeDetailData];
      const index = deletedData.tableData.id;
      dataDelete.splice(index, 1);
      setStyleTypeDetailData([...dataDelete]);
    } else {
      debugger;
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
                    .post(
                      `sample/deleteRequisitionSizeAndAdditionalInfo/${deletedData.requisitionId}/${deletedData.styletypeid}/${deletedData.gmttypeid}/${deletedData.gmtsubtypeid}/${userid}/${adloginid}`
                    )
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
      .post(`Common/get_poly_company/${"0"}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadGmtColor = (search) => {
    instance
      .post(`sample/get_allColor/${search}`)
      .then((res) => setColorOption(res.data.res));
  };

  // &&  el.requisitionId == requisitionId

  const addStyleTypeDetailsToList = () => {
    debugger;
    const objIndex = styleTypeDetailData.findIndex(
      (el) =>
        el.styletypeid == additionalInformationOption[0].styletypeid &&
        el.gmttypeid == additionalInformationOption[0].gmttypeid &&
        el.gmtsubtypeid == additionalInformationOption[0].gmtsubtypeid
    );
    console.log(objIndex);

    var tableRowData2 = {};

    styleTypeDetailData[objIndex].id = 0;
    styleTypeDetailData[objIndex].additionalInformationOption =
      additionalInformationOption;
    styleTypeDetailData[objIndex].additionalstatus = "new";

    setStyleTypeDetailData([...styleTypeDetailData]);
    setSelectedItem({ label: "", value: 0 });
    setSelectedGmtType({ label: "", value: 0 });
    setSelectedGmtSubType({ label: "", value: 0 });
    setFactorySmv("");
    setAdditionalInformationOption([]);
    setSizeDetailsData([]);

    setAdditionalUpdateBtn(false);
    setAdditionalInformationUpdate([]);
  };

  const loadSize = (search, styletypeid, gmttypeid, gmtsubtypeid) => {
    const found = styleTypeDetailData.some(
      (el) =>
        el.styletypeid == styletypeid &&
        el.gmttypeid == gmttypeid &&
        el.gmtsubtypeid == gmtsubtypeid
    );
    if (!found) {
      return instance
        .post(`sample/get_sizelist_bystyle/${search}`)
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
                    `sample/delete_documentDetails_by_id/${data.id}/${globalValue.userid}`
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

  const handleChangeUpload = (e, documenttype) => {
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
        documenttypeid: documenttype,
        documentname: file.name,
      });

      console.log("pictures >> ", pictures);
    });

    setPictures([...pictures, ...tempArr]);
    setPicturesShow(true);
  };

  const handleChangeBuyerFileUpload = (e) => {
    debugger;
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      tempArr.push({
        data: file,
        commentsurl: URL.createObjectURL(file),
        commentsfilename: file.name,
      });
    });

    setBuyerFile(tempArr);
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
      setSelectedYearFirst({ label: currentYear, value: yearVal });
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
      .post(`Common/Get_Brand_By_Buyer/${buyerId}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const loadSampleReqNo = (company, buyer) => {
    debugger;
    if (company) {
      instance
        .post(`sample/get_sampleReqNo/${company}/${buyer}`)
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
    instance
      .post(`sample/get_all_stylelist/${buyer}/${season}/${brand}`)
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  // First
  const loadCompanyFirst = () => {
    instance
      .post(`hoRequisition/get_all_req_company`)
      .then((res) => setCompanyOptionFirst(res.data.res));
  };

  const loadBuyerOptionsFirst = (companyid) => {
    instance
      .post(`hoRequisition/get_all_req_buyer/${companyid}`)
      .then((res) => setBuyerOptionFirst(res.data.res));
  };

  const handleChangeSeasonFirst = (company, buyer, year, season) => {
    instance
      .post(
        `hoRequisition/get_all_req_style/${company}/${buyer}/${year}/${season}`
      )
      .then((res) => setStyleOptionFirst(res.data.res));
  };

  const handleChangeStyleFirst = (company, buyer, year, season, style) => {
    instance
      .post(
        `hoRequisition/get_all_requisition/${company}/${buyer}/${year}/${season}/${style}`
      )
      .then((res) => setRequisitionOption(res.data.res));
  };

  const handleChangeBuyerFirst = (company, BuyerID, Year) => {
    debugger;
    if (company && BuyerID && Year) {
      instance
        .post(`hoRequisition/get_all_req_season/${company}/${BuyerID}/${Year}`)
        .then((res) => setSeasonOptionFirst(res.data.res));
    } else {
      toast.error("Please Select All the Required Fields");
    }
  };
  // First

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
          selectedBuyer.value
        }/${selectedSeason.value}/${styleValue}/${
          ordergroupValue == "" ? "0" : ordergroupValue
        }/${poVal == "" ? "0" : poVal}/${
          operation == "" ? "0" : operation
        }/${"0"}/${selectedBrand.value ? selectedBrand.value : "0"}`
      )
      .then((res) => setModelOption(res.data.res));
    // setData([]);
  };

  const resetForm = () => {
    handleChangeStyle("0", "0", "0", "0", "0");
    loadCompanyFirst();
    setDetailsOption(false);
    setData([]);
    setSelectedRequisition({ label: "", value: 0 });
    setSelectedCompanyFirst({ label: "", value: 0 });
    setSelectedBuyerFirst({ label: "", value: 0 });
    setBuyerOptionFirst([]);
    setSelectedSeasonFirst({ label: "", value: 0 });
    setSeasonOptionFirst([]);
    setSelectedStyleFirst({ label: "", value: 0 });
    setStyleOptionFirst([]);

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
      title: "Model Prev",
      field: "model_prev",
      //  width: 150,
    },
    {
      title: "Model",
      field: "model",
      //  width: 150,
      render: (rowData) => {
        const color = rowData.model_prev != rowData.model ? "red" : "inherit";
        return <span style={{ color }}>{rowData.model}</span>;
      },
    },
    {
      title: "Color Prev",
      field: "color_prev",
      // width: 150,
    },
    {
      title: "Color",
      field: "color",
      // width: 150,
      render: (rowData) => {
        const color = rowData.color_prev != rowData.color ? "red" : "inherit";
        return <span style={{ color }}>{rowData.color}</span>;
      },
    },
    {
      title: "Size Prev",
      field: "size_prev",
      //  width: 150,
    },
    {
      title: "Size",
      field: "size",
      //  width: 150,
      render: (rowData) => {
        const color = rowData.size_prev != rowData.size ? "red" : "inherit";
        return <span style={{ color }}>{rowData.size}</span>;
      },
    },
    {
      title: "inseam Prev",
      field: "inseam_prev",
      width: 150,
    },
    {
      title: "Inseam",
      field: "inseam",
      width: 150,
      render: (rowData) => {
        const color = rowData.inseam_prev != rowData.inseam ? "red" : "inherit";
        return <span style={{ color }}>{rowData.inseam}</span>;
      },
    },
    {
      title: "outseam Prev",
      field: "outseam_prev",
      width: 150,
    },
    {
      title: "Outseam",
      field: "outseam",
      width: 150,
      render: (rowData) => {
        const color =
          rowData.outseam_prev != rowData.outseam ? "red" : "inherit";
        return <span style={{ color }}>{rowData.outseam}</span>;
      },
    },
    {
      title: "uom Prev",
      field: "uom_prev",
      width: 150,
    },
    {
      title: "UOM",
      field: "uom",
      width: 150,
      render: (rowData) => {
        const color = rowData.uom_prev != rowData.uom ? "red" : "inherit";
        return <span style={{ color }}>{rowData.uom}</span>;
      },
    },
    {
      title: "Qty Prev",
      field: "qty_prev",
      //width: 150,
    },
    {
      title: "Qty",
      field: "qty",
      //width: 150,
      render: (rowData) => {
        const color = rowData.qty_prev != rowData.qty ? "red" : "inherit";
        return <span style={{ color }}>{rowData.qty}</span>;
      },
    },
    {
      title: "Remarks Prev",
      field: "remarks_prev",
      //  width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      //  width: 150,
      render: (rowData) => {
        const color =
          rowData.remarks_prev != rowData.remarks ? "red" : "inherit";
        return <span style={{ color }}>{rowData.remarks}</span>;
      },
    },
  ];

  const sampleBomColumns = [
    {
      title: "Category",
      field: "CategoryName",
      width: 150,
    },
    {
      title: "Gmt Color",
      field: "GmtColor",
      width: 150,
    },
    {
      title: "Item Name",
      field: "ItemName",
      width: 150,
    },
    {
      title: "Placement",
      field: "Placement",
      width: 150,
    },

    {
      title: "R3Code",
      field: "R3Code",
      width: 150,
    },

    {
      title: "Dsm Code",
      field: "DsmCode",
      width: 150,
    },
    {
      title: "Item Code",
      field: "ItemPDMCode",
      width: 150,
    },
    {
      title: "Item Description",
      field: "ItemDescription",
      width: 150,
    },
    {
      title: "Actual Description",
      field: "ActualDescription",
      width: 150,
    },
    {
      title: "Item Color",
      field: "ItemColor",
      width: 150,
    },
    {
      title: "Item Color Code",
      field: "ItemColorCode",
      width: 150,
    },
    {
      title: "Buyer Consumption",
      field: "BuyerConsumption",
      width: 150,
      filtering: false,
    },
    {
      title: "Consumption",
      field: "Consumption",
      width: 150,
      filtering: false,
    },
    {
      title: "UOM",
      field: "uom",
      width: 150,
      filtering: false,
    },
    {
      title: "wastage %",
      field: "WastagePercentage",
      width: 150,
      filtering: false,
    },
    {
      title: "Required Qty",
      field: "RequiredQty",
      width: 150,
      filtering: false,
    },
    {
      title: "Total Qty",
      field: "TotalQty",
      width: 150,
      filtering: false,
    },
    {
      title: "Check Matching Information",
      field: "CheckMatchingInformation",
      width: 150,
      filtering: false,
    },
    {
      title: "Design Repetition",
      field: "DesignRepetition",
      width: 150,
      filtering: false,
    },
  ];

  var sizeColumns = [
    {
      title: "Model Prev",
      field: "model_prev",
      //  width: 150,
    },
    {
      title: "Model",
      field: "model",
      //  width: 150,
      render: (rowData) => {
        const color = rowData.model_prev != rowData.model ? "red" : "inherit";
        return <span style={{ color }}>{rowData.model}</span>;
      },
    },
    {
      title: "Color Prev",
      field: "color_prev",
      // width: 150,
    },
    {
      title: "Color",
      field: "color",
      // width: 150,
      render: (rowData) => {
        const color = rowData.color_prev != rowData.color ? "red" : "inherit";
        return <span style={{ color }}>{rowData.color}</span>;
      },
    },
    {
      title: "Size Prev",
      field: "size_prev",
      //  width: 150,
    },
    {
      title: "Size",
      field: "size",
      //  width: 150,
      render: (rowData) => {
        const color = rowData.size_prev != rowData.size ? "red" : "inherit";
        return <span style={{ color }}>{rowData.size}</span>;
      },
    },
    {
      title: "Qty Prev",
      field: "qty_prev",
      //width: 150,
    },
    {
      title: "Qty",
      field: "qty",
      //width: 150,
      render: (rowData) => {
        const color = rowData.qty_prev != rowData.qty ? "red" : "inherit";
        return <span style={{ color }}>{rowData.qty}</span>;
      },
    },
    {
      title: "Remarks Prev",
      field: "remarks_prev",
      //  width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      //  width: 150,
      render: (rowData) => {
        const color =
          rowData.remarks_prev != rowData.remarks ? "red" : "inherit";
        return <span style={{ color }}>{rowData.remarks}</span>;
      },
    },
  ];

  var additionalInfoColumns = [
    {
      title: "Additional Info Name",
      field: "additionalInfoName",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Art Work",
      width: "100px",
      // field: "isartwork",
      render: (pro, olddata) => {
        return pro.isartwork == 1 && pro.followastechpack == 0 ? (
          <div className="form-row">
            {pro.artworkurl == "" && (
              <div className="form-group col-md-12">
                <div className="form-row">
                  <label
                    htmlFor={"upload-button-artwork" + pro.tableData.id}
                    style={{
                      border: "1px solid black",
                      height: "20px",
                      width: "95px",
                      textAlign: "center",
                      backgroundColor: "whitesmoke",
                    }}
                  >
                    Choose File
                  </label>

                  <input
                    key={pro.tableData.id + "dgdfgsdfgsdfg"}
                    type="file"
                    accept="application/pdf"
                    id={"upload-button-artwork" + pro.tableData.id}
                    style={{ display: "none" }}
                    onChange={(e) => {
                      debugger;
                      console.log(pro.additionalInfoId);
                      console.log("file >>> ", e.target.files);
                      if (e.target.files.length > 0) {
                        pro.artworkdata = e.target.files[0];
                        pro.artworkurl = URL.createObjectURL(e.target.files[0]);
                        pro.artworkname = e.target.files[0].name;

                        // setAdditionalInformationOption((additionalInformationOption)=>[...additionalInformationOption])
                        setAdditionalInformationUpdate(() => [
                          ...additionalInformationUpdate,
                        ]);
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
                  key={pro.tableData.id + "dgdfddgfgdfggsdfgsdfg"}
                  href={pro.artworkurl}
                  download="Example-PDF-document"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    key={pro.tableData.id + "dgdfddgfgdfghdfghfghdfggsdfgsdfg"}
                    src={pro.artworkurl}
                    alt={pro.artworkname ? pro.artworkname : pro.artworkurl}
                  />
                </a>
              </div>
            </div>
          </div>
        ) : (
          ""
        );
      },
    },
    {
      title: "Density",
      field: "isdensity",
      width: "100px",
      render: (props, olddata) => {
        return props.isdensity == 1 && props.followastechpack == 0 ? (
          <div className="form-row">
            {props.densityurl == "" && (
              <div className="form-group col-md-12">
                <div className="form-row">
                  <label
                    htmlFor={"upload-button-density" + props.tableData.id}
                    style={{
                      border: "1px solid black",
                      height: "20px",
                      width: "95px",
                      textAlign: "center",
                      backgroundColor: "whitesmoke",
                    }}
                  >
                    Choose File
                  </label>

                  <input
                    key={props.tableData.id + "dgdfgsdfgsdfg"}
                    type="file"
                    accept="application/pdf"
                    id={"upload-button-density" + props.tableData.id}
                    style={{ display: "none" }}
                    onChange={(e) => {
                      if (e.target.files.length > 0) {
                        props.densitydata = e.target.files[0];
                        props.densityurl = URL.createObjectURL(
                          e.target.files[0]
                        );
                        props.densityname = e.target.files[0].name;
                        setAdditionalInformationUpdate(
                          (additionalInformationUpdate) => [
                            ...additionalInformationUpdate,
                          ]
                        );
                      }
                    }}
                  />
                </div>
              </div>
            )}

            <div className="form-group col-md-12">
              <div className=" form-row pull-left">
                <a
                  href={props.densityurl}
                  download="Example-PDF-document"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={props.densityurl} alt={props.densityname} />
                </a>
              </div>
            </div>
          </div>
        ) : (
          ""
        );
      },
    },
    {
      title: "Wash Recipe",
      field: "iswashrecipe",
      width: "100px",
      render: (props, olddata) => {
        return props.iswashrecipe == 1 && props.followastechpack == 0 ? (
          <div className="form-row">
            {props.washrecipeurl == "" && (
              <div className="form-group col-md-12">
                <div className="form-row">
                  <label
                    htmlFor={"upload-button-washrecipe" + props.tableData.id}
                    style={{
                      border: "1px solid black",
                      height: "20px",
                      width: "95px",
                      textAlign: "center",
                      backgroundColor: "whitesmoke",
                    }}
                  >
                    Choose File
                  </label>

                  <input
                    key={props.tableData.id + "dgdfgsdfgsdfg"}
                    type="file"
                    accept="application/pdf"
                    id={"upload-button-washrecipe" + props.tableData.id}
                    style={{ display: "none" }}
                    onChange={(e) => {
                      if (e.target.files.length > 0) {
                        props.washrecipedata = e.target.files[0];
                        props.washrecipeurl = URL.createObjectURL(
                          e.target.files[0]
                        );
                        props.washrecipename = e.target.files[0].name;

                        setAdditionalInformationUpdate(
                          (additionalInformationUpdate) => [
                            ...additionalInformationUpdate,
                          ]
                        );
                      }
                    }}
                  />
                </div>
              </div>
            )}

            <div className="form-group col-md-12">
              <div className="form-row pull-left">
                <a
                  href={props.washrecipeurl}
                  download="Example-PDF-document"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={props.washrecipeurl} alt={props.washrecipename} />
                </a>
              </div>
            </div>
          </div>
        ) : (
          ""
        );
      },
    },
    {
      title: "Datasheet",
      field: "isdatasheet",
      width: "100px",
      render: (props, olddata) => {
        return props.isdatasheet == 1 && props.followastechpack == 0 ? (
          <div className="form-row">
            {props.datasheeturl == "" && (
              <div className="form-group col-md-12">
                <div className="form-row">
                  <label
                    htmlFor={"upload-button-datasheet" + props.tableData.id}
                    style={{
                      border: "1px solid black",
                      height: "20px",
                      width: "95px",
                      textAlign: "center",
                      backgroundColor: "whitesmoke",
                    }}
                  >
                    Choose File
                  </label>

                  <input
                    key={props.tableData.id + "dgdfgsdfgsdfg"}
                    type="file"
                    accept="application/pdf"
                    id={"upload-button-datasheet" + props.tableData.id}
                    style={{ display: "none" }}
                    onChange={(e) => {
                      if (e.target.files.length > 0) {
                        props.datasheetdata = e.target.files[0];
                        props.datasheeturl = URL.createObjectURL(
                          e.target.files[0]
                        );
                        props.datasheetname = e.target.files[0].name;

                        setAdditionalInformationOption(
                          (additionalInformationOption) => [
                            ...additionalInformationOption,
                          ]
                        );
                      }
                    }}
                  />
                </div>
              </div>
            )}

            <div className="form-group col-md-12">
              <div className="pull-left">
                <a
                  href={props.datasheeturl}
                  download="Example-PDF-document"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={props.datasheeturl} alt={props.datasheetname} />
                </a>
              </div>
            </div>
          </div>
        ) : (
          ""
        );
      },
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
            style={{ height: "28px", width: "20px" }}
            checked={props.followastechpack === 1 ? "checked" : ""}
            disabled={props.followastechpack == 1 ? true : false}
            onChange={(e) => {
              debugger;
              console.log(props.additionalInfoId);
              if (props.followastechpack == 0) {
                props.followastechpack = 1;
              } else {
                props.followastechpack = 0;
              }
              setAdditionalInformationOption(() => [
                ...additionalInformationOption,
              ]);
            }}
          />
        );
      },
    },
  ];

  var additionalInfoDetailsColumns = [
    {
      title: "Additional Info Name",
      field: "additionalInfoName",
      width: "200px",
      paddingLeft: "5px",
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
                  id={el.tableData.id + "sdfg ssdfg sdfglk sdfg"}
                  key={el.tableData.id + "sdfgssdfgsdfgsdfglkdfg"}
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
                    key={el.tableData.id + "sdfgssdfgsdfdfgdfghdfghgsdfglkdfg"}
                    id={el.tableData.id + "sdfg ssdfg sdfglk sdfg"}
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
      },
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
                  href={ImageBaseURL + "SampleImages/" + props.densityurl}
                  download="Example-PDF-document"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={props.densityurl} alt={props.densityurl} />
                </a>
              </div>
            </div>
          </div>
        );
      },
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
                  href={ImageBaseURL + "SampleImages/" + props.washrecipeurl}
                  download="Example-PDF-document"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={props.washrecipeurl} alt={props.washrecipeurl} />
                </a>
              </div>
            </div>
          </div>
        );
      },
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
                  href={ImageBaseURL + "SampleImages/" + props.datasheeturl}
                  download="Example-PDF-document"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={props.datasheeturl} alt={props.datasheeturl} />
                </a>
              </div>
            </div>
          </div>
        );
      },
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
            style={{ height: "28px", width: "20px" }}
            checked={props.followastechpack === 1 ? "checked" : ""}
          />
        );
      },
    },
  ];

  var addToListColumns = [
    {
      title: "HO Style Type Prev",
      field: "HoStyleType_prev",
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        paddingLeft: "5px",
      },
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
    },
    {
      title: "HO Style Type",
      field: "hostyletype",
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        paddingLeft: "5px",
      },
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
      render: (rowData) => {
        const color =
          rowData.HoStyleType_prev != rowData.hostyletype ? "red" : "inherit";
        return <span style={{ color }}>{rowData.hostyletype}</span>;
      },
    },
    {
      title: "HO Gmt Type Prev",
      field: "HoGmtType_prev",
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        paddingLeft: "5px",
      },
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
    },
    {
      title: "HO Gmt Type",
      field: "hogmttype",
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        paddingLeft: "5px",
      },
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
      render: (rowData) => {
        const color =
          rowData.HoGmtType_prev != rowData.hogmttype ? "red" : "inherit";
        return <span style={{ color }}>{rowData.hogmttype}</span>;
      },
    },
    {
      title: "Select Gmt Type Name",
      field: "NewGmtType",
      cellStyle: { minWidth: "150px", maxWidth: "150px" },

      render: (props, olddata) => {
        debugger;
        return (
          <Controller
            defaultValue={{
              label: props.selectedGmtType || "",
              value: props.selectedGmtType || "",
            }}
            control={control}
            name="selectedgmttype"
            render={({ onChange, value, label, name }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                menuPortalTarget={document.body}
                styles={{
                  menuPortal: (base) => ({
                    ...base,
                    position: "absolute",
                    zIndex: 9999,
                  }),
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    position: "absolute",
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                options={gmtTypeOption ? gmtTypeOption : []}
                onChange={(val) => {
                  onChange(
                    (val.value, val.label),
                    loadGmtSubTypeOptions(val.value),
                    (props.gmttype = val.label),
                    (props.gmttypeid = parseInt(val.value))
                  );
                }}
                value={{
                  label: props.gmttype,
                  value: props.gmttypeid,
                }}
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "HO Gmt. Sub Type Prev",
      field: "HoGmtSubType_prev",
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        paddingLeft: "5px",
      },
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
    },
    {
      title: "HO Gmt. Sub Type",
      field: "hogmtsubtype",
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        paddingLeft: "5px",
      },
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
      render: (rowData) => {
        const color =
          rowData.HoGmtSubType_prev != rowData.hogmtsubtype ? "red" : "inherit";
        return <span style={{ color }}>{rowData.hogmtsubtype}</span>;
      },
    },
    {
      title: "Select Gmt SubType Name",
      field: "NewGmtSubType",
      cellStyle: { minWidth: "150px", maxWidth: "150px" },

      render: (props, olddata) => {
        return (
          <Controller
            defaultValue={{
              label: props.selectedgmtsubtype,
              value: props.selectedgmtsubtype,
            }}
            control={control}
            name="selectedgmtsubtype"
            render={({ onChange, value, label, name }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                // defaultOptions

                menuPortalTarget={document.body}
                styles={{
                  menuPortal: (base) => ({
                    ...base,
                    position: "absolute",
                    zIndex: 9999, // Ensure the dropdown appears above other elements
                  }),
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    position: "absolute",
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                options={gmtSubTypeOption ? gmtSubTypeOption : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    (props.gmtsubtype = val.label),
                    (props.gmtsubtypeid = parseInt(val.value))
                  )
                }
                value={{
                  label: props.gmtsubtype,
                  value: props.gmtsubtypeid,
                }}
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "SMV Prev",
      field: "hofactoryforcastsmv_prev",
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        paddingLeft: "5px",
      },
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
    },
    {
      title: "SMV",
      field: "hofactoryforcastsmv",
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        paddingLeft: "5px",
      },
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
      render: (rowData) => {
        const color =
          rowData.hofactoryforcastsmv_prev != rowData.hofactoryforcastsmv
            ? "red"
            : "inherit";
        return <span style={{ color }}>{rowData.hofactoryforcastsmv}</span>;
      },
    },
    {
      title: "Your Factory Forecast SMV",
      field: "factorysmv",
      width: 200,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.factorysmv ? props.factorysmv : ""}
            onChange={(e) => {
              // props.factoryforcastsmv = parseFloat(e.target.value);
              debugger;
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              if (value > 0) {
                props.factorysmv = parseFloat(value);
              }
            }}
          />
        );
      },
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
                columns={
                  rowData.hogmttype == "Pant" ? sizeColumnsForPant : sizeColumns
                }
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

    // {
    //   title: "Additional Information",
    //   field: "operationlist",
    //   width: "500px",
    //   render: (rowData) => {
    //     return (
    //       <Grid container spacing={1}>
    //         <Grid item xs={12}>
    //           <MaterialTable
    //             columns={additionalInfoDetailsColumns}
    //             data={rowData.additionalInformationOption}
    //             style={{
    //               // whiteSpace: "pre",
    //               overflowY: "hidden",
    //               textOverflow: "ellipsis",
    //               overflow: "hidden",
    //             }}
    //             options={{
    //               exportButton: false,
    //               exportAllData: true,
    //               search: false,
    //               toolbar: false,
    //               paging: false,
    //               headerStyle: {
    //                 padding: "10px",
    //                 position: "sticky",

    //                 top: "0",
    //                 backgroundColor: "#3c8dbc",
    //                 overflow: "hidden",
    //                 fontSize: "11px",
    //                 textTransform: "uppercase",
    //               },
    //               rowStyle: {
    //                 transition: "all 300000ms ease 0s",
    //                 backgroundColor: "white",
    //                 color: "black",
    //                 opacity: "6.2 !important",
    //               },
    //             }}
    //           />
    //         </Grid>
    //       </Grid>
    //     );
    //   },
    // },

    {
      title: "Action",
      width: "250px",
      centre: true,
      render: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-success btn-sm rounded-0"
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="edit"
                onClick={() => {
                  loadAdditionalInfo(
                    data.StyleId,
                    row.styletypeid,
                    row.gmttypeid,
                    row.gmtsubtypeid
                  );
                }}
              >
                <i className="fa fa-edit"></i>
              </button>

              {/* <button
               disabled={data.isjobdone==0?false:true}
                className="btn btn-danger btn-sm rounded-0"
                 onClick={() => deleteStyleDetails(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button> */}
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
                        ? ImageBaseURL +
                          "SampleImages/" +
                          props.buyercommentsurl
                        : props.buyercommentsurl
                    }
                    alt={props.buyercommentsurl}
                  />
                </a>
              </div>
            </div>
          </div>
        );
      },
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
    debugger;
    var toSaveConfirm = 0;
    var errorlist = [];
    var SizeDetalsToPost = [];
    var AdditionalDetalsToPost = [];
    styleTypeDetailData.forEach((e) => {
      if (e.sizeDetailsData.length > 0) {
        e.sizeDetailsData.forEach((el) => {
          if (
            el.sizeid &&
            el.colorid &&
            el.qty &&
            e.styletypeid &&
            e.gmttypeid
          ) {
            el.factorysmv = e.factorysmv;
            el.styletypeid = e.styletypeid;
            el.gmttypeid = e.gmttypeid;
            el.gmtsubtypeid = e.gmtsubtypeid;
            SizeDetalsToPost.push(el);
          } else {
            toSaveConfirm = 1;
            if (!el.styletypeid) {
              errorlist.push("Style Type Not Match");
            }
            if (!e.gmttypeid) {
              errorlist.push("Gmt Type Not Match");
            }
            // if(!e.gmtsubtypeid){
            //   errorlist.push("Gmt Sub Type Not Match")
            // }
            if (!el.colorid) {
              errorlist.push("Color Not Match");
            }
            if (!el.sizeid) {
              errorlist.push("Size Not Match");
            }
          }
        });
      }

      if (e.additionalInformationOption.length > 0) {
        e.additionalInformationOption.forEach((el) => {
          if (el.additionalinformationid) {
            el.additionalstatus = e.additionalstatus;
            AdditionalDetalsToPost.push(el);
          }
          // else{
          //   toSaveConfirm = 1 ;
          // }
        });
      }
    });

    console.log(AdditionalDetalsToPost);

    if (data.buyerid == 0) {
      errorlist.push("Buyer: " + selectedBuyer.label + " Not Match");
      toSaveConfirm = 1;
    }
    if (data.SeasonId == 0) {
      errorlist.push("Season: " + selectedSeason.label + " Not Match");
      toSaveConfirm = 1;
    }
    if (data.CompanyId == 0) {
      errorlist.push("Company: " + selectedCompany.label + " Not Match");
      toSaveConfirm = 1;
    }
    if (data.SampleTypId == 0) {
      errorlist.push("Sample Type: " + selectedSample.label + " Not Match");
      toSaveConfirm = 1;
    }
    if (data.StyleId == 0) {
      errorlist.push("Style: " + selectedStyle.label + " Not Match");
      toSaveConfirm = 1;
    }
    if (selectedStyleType.value == 0) {
      errorlist.push("Style Status: " + selectedStyleType.label + " Not Match");
      toSaveConfirm = 1;
    }

    setErrorList(errorlist);
    console.log("Error List " + errorlist);

    // if (
    //   requisitionDate &&
    //   selectedSample.value &&
    //   selectedCompany.value &&
    //   selectedBuyer.value &&
    //   selectedSeason.value &&
    //   buyerDate &&
    //   selectedStyleType.label &&
    //   selectedStyle.value &&
    //   pictures.length>0 &&
    //   styleTypeDetailData.length>0 &&
    //   toSaveConfirm ==0
    // )
    if (
      requisitionDate &&
      data.SampleTypId &&
      data.CompanyId &&
      data.buyerid &&
      data.SeasonId &&
      buyerDate &&
      selectedStyleType.label &&
      data.StyleId &&
      pictures.length > 0 &&
      styleTypeDetailData.length > 0 &&
      toSaveConfirm == 0
    ) {
      setSubmitBlock(true);

      var masterData = {};
      // masterData.id = parseInt(0);
      masterData.id = parseInt(0);
      masterData.requisitiondate = currentDate;
      masterData.sampletypid = data.SampleTypId;
      masterData.requisitionno = data.RequisitionNo;
      masterData.companyid = data.CompanyId;
      masterData.buyerid = data.buyerid;
      masterData.brandid = selectedBrand.value;
      masterData.year = selectedYear.label;
      masterData.seasonid = data.SeasonId;
      masterData.styleid = data.StyleId;
      masterData.article = selectedStyle.label
        ? selectedStyle.label
        : articleNo;
      masterData.assumedsmv = smv;
      masterData.itemid = selectedItem.value;
      masterData.colorid = selectedColor.value;
      masterData.model = model;
      masterData.stylestatus = selectedStyleType.label;
      masterData.buyertentativedate = buyerDate;
      masterData.stage = stage.toString();
      masterData.trimcarddate = trimcarddate;
      masterData.materialdate = materialdate;
      masterData.imageurl = styleImage.length > 0 ? data.imageurl : "";
      masterData.remarks = remarks;
      masterData.active = 1;
      masterData.ssogno = 0;
      masterData.comments = "";
      masterData.requisitionid = parseInt(Id);
      masterData.documentDetails = image;

      masterData.sizeDetails = SizeDetalsToPost;

      const master = { ...masterData, ...globalValue };

      console.log(data);

      instance
        .post("sample/AddUpdateHoSampleRequisitionSave", JSON.stringify(master))
        .then((res) => {
          if (res.data == "Duplicate found") {
            toast.warning(res.data);
          } else {
            debugger;
            pictures.forEach((elecment) => {
              debugger;
              let form = new FormData();
              form.append("id", 0);
              form.append("requisitionid", parseInt(res.data.res));
              form.append("File", elecment.data);
              form.append("documentUrl", elecment.documentname);
              form.append("documenttypeid", parseInt(elecment.documenttypeid));
              form.append("documentname", elecment.documentname);
              form.append("remarks", elecment.remarks);
              form.append("active", 1);
              form.append("userid", globalValue.userid);
              form.append("adloginid", globalValue.adloginid);

              instance
                .post("sample/CreateUpdateHoSampleImageFtpServer", form)
                .then((response) => {});
            });

            debugger;
            let form = new FormData();
            form.append("id", 0);
            form.append("requisitionid", parseInt(res.data.res));
            form.append("File", buyerFile[0] ? buyerFile[0].data : "");
            form.append(
              "buyercommentsurl",
              buyerFile[0] ? buyerFile[0].commentsurl : ""
            );
            form.append("emaillink", emailLink ? emailLink : "");
            form.append("buyercomments", buyerComments ? buyerComments : "");
            form.append("version", 1);
            form.append("commentdate", commentsDate ? commentsDate : "");
            form.append("remarks", "");
            form.append("active", 1);
            form.append("userid", globalValue.userid);
            form.append("adloginid", globalValue.adloginid);

            instance
              .post("sample/uploadBuyerCommentsFileToFtpServer", form)
              .then((response) => {
                resetForm();
                console.log(response);
              });

            AdditionalDetalsToPost.forEach((elecment) => {
              if (elecment.additionalstatus == "new") {
                let form = new FormData();
                form.append("id", 0);
                form.append("requisitionid", parseInt(res.data.res));
                form.append("styletypeid", parseInt(elecment.styletypeid));
                form.append("gmttypeid", parseInt(elecment.gmttypeid));
                form.append("gmtsubtypeid", parseInt(elecment.gmtsubtypeid));
                form.append("factorysmv", parseInt(1));
                form.append(
                  "additionalinformationid",
                  parseInt(elecment.additionalinformationid)
                );
                form.append("ArtWorkFile", elecment.artworkdata);
                form.append(
                  "artworkurl",
                  elecment.artworkurl ? elecment.artworkurl : ""
                );
                form.append("DensityFile", elecment.densitydata);
                form.append(
                  "densityurl",
                  elecment.densityurl ? elecment.densityurl : ""
                );
                form.append("WashrecipeFile", elecment.washrecipedata);
                form.append(
                  "washrecipeurl",
                  elecment.washrecipeurl ? elecment.washrecipeurl : ""
                );
                form.append("DatasheeFile", elecment.datasheetdata);
                form.append(
                  "datasheeturl",
                  elecment.datasheeturl ? elecment.datasheeturl : ""
                );
                form.append(
                  "followtechpack",
                  elecment.followastechpack ? elecment.followastechpack : 0
                );
                form.append(
                  "remarks",
                  elecment.remarks ? elecment.remarks : ""
                );
                form.append("active", 1);
                form.append("userid", globalValue.userid);
                form.append("adloginid", globalValue.adloginid);

                instance
                  .post(
                    "sample/CreateUpdateSampleAdditionalInformationFtpServer",
                    form
                  )
                  .then((response) => {
                    resetForm();
                    console.log(response);
                  });
              } else {
                let form = new FormData();
                form.append("id", 0);
                form.append("requisitionid", parseInt(res.data.res));
                form.append("styletypeid", parseInt(elecment.styletypeid));
                form.append("gmttypeid", parseInt(elecment.gmttypeid));
                form.append("gmtsubtypeid", parseInt(elecment.gmtsubtypeid));
                form.append("factorysmv", parseInt(1));
                form.append(
                  "additionalinformationid",
                  parseInt(elecment.additionalinformationid)
                );
                form.append("ArtWorkFile", elecment.artworkdata);
                form.append(
                  "artworkurl",
                  elecment.artworkurl ? elecment.artworkurl : ""
                );
                form.append("DensityFile", elecment.densitydata);
                form.append(
                  "densityurl",
                  elecment.densityurl ? elecment.densityurl : ""
                );
                form.append("WashrecipeFile", elecment.washrecipedata);
                form.append(
                  "washrecipeurl",
                  elecment.washrecipeurl ? elecment.washrecipeurl : ""
                );
                form.append("DatasheeFile", elecment.datasheetdata);
                form.append(
                  "datasheeturl",
                  elecment.datasheeturl ? elecment.datasheeturl : ""
                );
                form.append(
                  "followtechpack",
                  elecment.followastechpack ? elecment.followastechpack : 0
                );
                form.append(
                  "remarks",
                  elecment.remarks ? elecment.remarks : ""
                );
                form.append("active", 1);
                form.append("userid", globalValue.userid);
                form.append("adloginid", globalValue.adloginid);

                instance
                  .post(
                    "sample/CreateUpdateHoSampleAdditionalInformationFtpServer",
                    form
                  )
                  .then((response) => {
                    resetForm();
                    console.log(response);
                  });
              }
            });

            if (window.opener && !window.opener.closed) {
              window.opener.location.reload();
            }
            toast.success("Successfully Updated");
            var delayInMilliseconds = 1500;
            setDetailsOption(false);
            setTimeout(function () {
              backToList();
              resetForm();

              window.close();
            }, delayInMilliseconds);
          }
        })
        .catch((error) => console.log(error));
    } else {
      setErrorListDialog(true);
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
        {data.length == 0 && (
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Company:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={companyOptionFirst}
                          onChange={(e) => {
                            onChange(e.label);
                            handleChangeStyleFirst(e.value, "0", "0", "0", "0");
                            loadBuyerOptionsFirst(e.value);
                            setSelectedCompanyFirst({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedCompanyFirst.value,
                            label: selectedCompanyFirst.label,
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
                    <label className="control-label">Buyer:</label>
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
                          options={buyerOptionFirst}
                          onChange={(e) => {
                            setSelectedBuyerFirst({
                              label: e.label,
                              value: e.value,
                            });

                            handleChangeBuyerFirst(
                              selectedCompanyFirst.value,
                              e.value,
                              selectedYearFirst.label
                            );
                            handleChangeStyleFirst(
                              selectedCompanyFirst.value,
                              e.value,
                              "0",
                              "0",
                              "0"
                            );
                            setSeasonOptionFirst([]);
                            setSelectedSeasonFirst({ label: "", value: "" });

                            setStyleOptionFirst([]);
                            setSelectedStyleFirst({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedBuyerFirst.value,
                            label: selectedBuyerFirst.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Year:</label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="year"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={yearOption}
                            onChange={(e) => {
                              setSelectedYearFirst({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeBuyerFirst(
                                selectedCompanyFirst.value,
                                selectedBuyerFirst.value,
                                e.label
                              );
                              handleChangeStyleFirst(
                                selectedCompanyFirst.value,
                                selectedBuyerFirst.value,
                                e.label,
                                "0",
                                "0"
                              );
                              setSeasonOptionFirst([]);
                              setSelectedSeasonFirst({ label: "", value: "" });

                              setStyleOptionFirst([]);
                              setSelectedStyleFirst({ label: "", value: "" });
                            }}
                            value={{
                              value: selectedYearFirst.value,
                              label: selectedYearFirst.label,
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
                    <label className="col-md-4  control-label">Season:</label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="season"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOptionFirst}
                            onChange={(e) => {
                              setSelectedSeasonFirst({
                                label: e.label,
                                value: e.value,
                              });

                              setStyleOptionFirst([]);
                              setSelectedStyleFirst({ label: "", value: "" });

                              handleChangeSeasonFirst(
                                selectedCompanyFirst.value,
                                selectedBuyerFirst.value,
                                selectedYearFirst.label,
                                e.value
                              );
                              handleChangeStyleFirst(
                                selectedCompanyFirst.value,
                                selectedBuyerFirst.value,
                                selectedYearFirst.label,
                                e.value,
                                "0"
                              );

                              setStyleOptionFirst([]);
                              setSelectedStyleFirst({ label: "", value: "" });
                            }}
                            value={{
                              value: selectedSeasonFirst.value,
                              label: selectedSeasonFirst.label,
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
                    <label className="col-md-4  control-label">
                      Style/Article :
                    </label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="style"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOptionFirst}
                            onChange={(e) => {
                              setRequisitionOption([]);
                              setSelectedRequisition({ label: "", value: 0 });

                              handleChangeStyleFirst(
                                selectedCompanyFirst.value,
                                selectedBuyerFirst.value,
                                selectedYearFirst.label,
                                selectedSeasonFirst.value,
                                e.value
                              );
                              handleChangeStyleFirst(
                                selectedCompanyFirst.value,
                                selectedBuyerFirst.value,
                                selectedYearFirst.label,
                                selectedSeasonFirst.value,
                                e.value
                              );

                              // handleClearRows();
                              setSelectedStyleFirst({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedStyleFirst.value,
                              label: selectedStyleFirst.label,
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
                      Requisition No :
                    </label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="style"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={requisitionOption}
                            onChange={(e) => {
                              setData([]);

                              setSelectedRequisition({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedRequisition.value,
                              label: selectedRequisition.label,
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
                <div className=" pull-left">
                  <button
                    id="btnAddNew"
                    className="btn btn-primary"
                    type="button"
                    onClick={() => {
                      GetByID(selectedRequisition.value);
                    }}
                  >
                    <i className="fa fa-search"></i> Find
                  </button>
                  <button
                    id="btnreset"
                    className="btn btn-danger"
                    type="button"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"></i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        {detailsOption == true && (
          <div className="card">
            <div
              className="card-body"
              style={{ backgroundColor: "#FFFFFF", paddingTop: "2px" }}
            >
              <div className="form-row pt-1">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">
                        Req Date Prev:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={requisitionDatePrev}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row p-0">
                    <div className="col-md-4 text-right pb-0">
                      <label className="control-label required">
                        Sample Type Prev:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={selectedSamplePrev.label}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>{" "}
                <div
                  hidden={
                    selectedSamplePrev.label == selectedSample.label
                      ? true
                      : false
                  }
                  className="form-group col-md-3"
                >
                  <div className="row p-0">
                    <div className="col-md-4 text-right pb-0">
                      <label
                        className="control-label required"
                        style={{
                          color:
                            selectedSamplePrev.label == selectedSample.label
                              ? ""
                              : "red",
                        }}
                      >
                        Sample Type:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={selectedSample.label}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">
                        Ass. Company Prev:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={selectedCompanyPrev.label}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div
                  hidden={
                    selectedCompanyPrev.label == selectedCompany.label
                      ? true
                      : false
                  }
                  className="form-group col-md-3"
                >
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label
                        className="control-label required"
                        style={{
                          color:
                            selectedCompanyPrev.label == selectedCompany.label
                              ? ""
                              : "red",
                        }}
                      >
                        Ass. Company:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={selectedCompany.label}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Req No Prev:</label>
                    </div>
                    <div className="col-md-8">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="requisitionNo"
                        value={data.RequisitionNo_prev}
                        defaultValue={data.RequisitionNo_prev}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
                <div
                  hidden={
                    data.RequisitionNo_prev == data.RequisitionNo ? true : false
                  }
                  className="form-group col-md-3"
                >
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label
                        className="control-label"
                        style={{
                          color:
                            data.RequisitionNo_prev == data.RequisitionNo
                              ? ""
                              : "red",
                        }}
                      >
                        Req No:
                      </label>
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
                <div className="form-group col-md-3">
                  <div className="row p-0">
                    <div className="col-md-4 text-right pb-0">
                      <label className="control-label required">
                        Buyer Prev:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={selectedBuyerPrev.label}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div
                  hidden={
                    selectedBuyerPrev.label == selectedBuyer.label
                      ? true
                      : false
                  }
                  className="form-group col-md-3"
                >
                  <div className="row p-0">
                    <div className="col-md-4 text-right pb-0">
                      <label
                        className="control-label required"
                        style={{
                          color:
                            selectedBuyerPrev.label == selectedBuyer.label
                              ? ""
                              : "red",
                        }}
                      >
                        Buyer:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={selectedBuyer.label}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row p-0">
                    <div className="col-md-4 text-right pb-0">
                      <label className="control-label">Brand Prev:</label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={selectedBrandPrev.label}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>{" "}
                <div
                  hidden={
                    selectedBrandPrev.label == selectedBrand.label
                      ? true
                      : false
                  }
                  className="form-group col-md-3"
                >
                  <div className="row p-0">
                    <div className="col-md-4 text-right pb-0">
                      <label
                        className="control-label"
                        style={{
                          color:
                            selectedBrandPrev.label == selectedBrand.label
                              ? ""
                              : "red",
                        }}
                      >
                        Brand:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={selectedBrand.label}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Year Prev:
                      </label>
                      <div className="col-md-8">
                        <input
                          type="text"
                          readOnly
                          style={inputStyle}
                          name="requisitionDate"
                          defaultValue={selectedYearPrev.label}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div
                  hidden={
                    selectedYearPrev.label == selectedYear.label ? true : false
                  }
                  className="form-group col-md-3"
                >
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label
                        className="col-md-4  control-label"
                        style={{
                          color:
                            selectedYearPrev.label == selectedYear.label
                              ? ""
                              : "red",
                        }}
                      >
                        Year:
                      </label>
                      <div className="col-md-8">
                        <input
                          type="text"
                          readOnly
                          style={inputStyle}
                          name="requisitionDate"
                          defaultValue={selectedYear.label}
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
                        Season Prev:
                      </label>
                      <div className="col-md-8">
                        <input
                          type="text"
                          readOnly
                          style={inputStyle}
                          name="requisitionDate"
                          defaultValue={selectedSeasonPrev.label}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div
                  hidden={
                    selectedSeasonPrev.label == selectedSeason.label
                      ? true
                      : false
                  }
                  className="form-group col-md-3"
                >
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label
                        className="col-md-4  control-label required"
                        style={{
                          color:
                            selectedSeasonPrev.label == selectedSeason.label
                              ? ""
                              : "red",
                        }}
                      >
                        Season:
                      </label>
                      <div className="col-md-8">
                        <input
                          type="text"
                          readOnly
                          style={inputStyle}
                          name="requisitionDate"
                          defaultValue={selectedSeason.label}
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
                        Style/CC Prev:
                      </label>
                      <div className="col-md-8">
                        <input
                          type="text"
                          readOnly
                          style={inputStyle}
                          name="requisitionDate"
                          defaultValue={selectedStylePrev.label}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div
                  hidden={
                    selectedStylePrev.label == selectedStyle.label
                      ? true
                      : false
                  }
                  className="form-group col-md-3"
                >
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label
                        className="col-md-4  control-label"
                        style={{
                          color:
                            selectedStylePrev.label == selectedStyle.label
                              ? ""
                              : "red",
                        }}
                      >
                        Style/CC :
                      </label>
                      <div className="col-md-8">
                        <input
                          type="text"
                          readOnly
                          style={inputStyle}
                          name="requisitionDate"
                          defaultValue={selectedStyle.label}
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
                        Style Status Prev:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={selectedStyleTypePrev.label}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div
                  hidden={
                    selectedStyleTypePrev.label == selectedStyleType.label
                      ? true
                      : false
                  }
                  className="form-group col-md-3"
                >
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label
                        className="control-label required"
                        style={{
                          color:
                            selectedStyleTypePrev.label ==
                            selectedStyleType.label
                              ? ""
                              : "red",
                        }}
                      >
                        Style Status:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        readOnly
                        style={inputStyle}
                        name="requisitionDate"
                        defaultValue={selectedStyleType.label}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">
                        Trim Card H/O Date Prev:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="datetime-local"
                        style={inputStyle}
                        name="trimcarddate"
                        value={trimcarddatePrev}
                        onChange={(e) => {
                          setTrimcarddatePrev(e.target.value);
                        }}
                        ref={register}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div
                  hidden={trimcarddatePrev == trimcarddate ? true : false}
                  className="form-group col-md-3"
                >
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label
                        className="control-label required"
                        style={{
                          color: trimcarddatePrev == trimcarddate ? "" : "red",
                        }}
                      >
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
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">
                        Materials H/O Date Prev:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="datetime-local"
                        style={inputStyle}
                        name="materialdate"
                        value={materialdatePrev}
                        onChange={(e) => {
                          setMaterialdatePrev(e.target.value);
                        }}
                        ref={register}
                        readOnly
                      />
                    </div>
                  </div>
                </div>{" "}
                <div
                  hidden={materialdatePrev == materialdate ? true : false}
                  className="form-group col-md-3"
                >
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label
                        className="control-label required"
                        style={{
                          color: materialdatePrev == materialdate ? "" : "red",
                        }}
                      >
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
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">
                        Buyer Delivery Date Prev:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="datetime-local"
                        style={inputStyle}
                        name="BuyerTentativeDate"
                        defaultValue={buyerDatePrev}
                        onChange={(e) => {
                          setBuyerDatePrev(e.target.value);
                        }}
                        ref={register}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div
                  hidden={buyerDatePrev == buyerDate ? true : false}
                  className="form-group col-md-3"
                >
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label
                        className="control-label required"
                        style={{
                          color: buyerDatePrev == buyerDate ? "" : "red",
                        }}
                      >
                        Buyer Delivery Date:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="datetime-local"
                        style={inputStyle}
                        name="BuyerTentativeDate"
                        defaultValue={buyerDate}
                        onChange={(e) => {
                          setBuyerDate(e.target.value);
                        }}
                        ref={register}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-6">
                  <div className="row">
                    <div className="col-md-2 text-right">
                      <label className="control-label">Remarks Prev:</label>
                    </div>
                    <div className="col-md-10">
                      <textarea
                        rows="4"
                        type="text"
                        style={inputStyle}
                        name="Remarks"
                        defaultValue={remarksPrev}
                        onChange={(e) => {
                          setRemarksPrev(e.target.value);
                        }}
                        ref={register({ required: true })}
                        readOnly
                      />
                    </div>
                  </div>
                </div>{" "}
                <div
                  hidden={remarksPrev == remarks ? true : false}
                  className="form-group col-md-6"
                >
                  <div className="row">
                    <div className="col-md-2 text-right">
                      <label
                        className="control-label"
                        style={{
                          color: remarksPrev == remarks ? "" : "red",
                        }}
                      >
                        Remarks:
                      </label>
                    </div>
                    <div className="col-md-10">
                      <textarea
                        rows="4"
                        type="text"
                        style={inputStyle}
                        name="Remarks"
                        defaultValue={remarks}
                        onChange={(e) => {
                          setRemarks(e.target.value);
                        }}
                        ref={register({ required: true })}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="pull-right">
                    <button
                      className="btn btn-primary"
                      onClick={postSaveFn}
                      // disabled={submitBlock}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Accept
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <br></br>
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
                {/* <Tab
                  style={{
                    backgroundColor: "#adb8c9",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Sample BOM"
                  {...a11yProps(3)}
                /> */}
              </Tabs>
            </AppBar>

            <TabPanel value={value} index={0} dir={theme.direction}>
              <div className="form-row">
                <div className="form-group col-md-2"> </div>

                <div className="form-group col-md-8">
                  {additionalInformationOption.length > 0 ? (
                    <div>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <MaterialTable
                            icons={tableIcons}
                            // title="Size List"
                            // nodeRef={nodeRef}
                            columns={additionalInfoColumns}
                            data={additionalInformationOption}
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

                {additionalUpdateBtn == true ? (
                  <div className="form-group col-md-10">
                    <button
                      className="btn btn-warning pull-right"
                      onClick={addStyleTypeDetailsToList}
                      style={{ height: "35px", paddingTop: "5px" }}
                    >
                      {" "}
                      <i className="fa fa-refresh"></i> Update Additional
                      Information
                    </button>
                  </div>
                ) : (
                  ""
                )}

                {styleTypeDetailData.length > 0 ? (
                  //  <div className="form-group col-md-12" style={ additionalUpdateBtn == true?  {borderTop : "5px solid black"}:{},  paddingTop:"10px" }>
                  <div
                    className="form-group col-md-12"
                    style={{
                      borderTop:
                        additionalUpdateBtn == true ? "5px solid black" : "",
                      paddingTop: "10px",
                    }}
                  >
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
                              // tableLayout: "fixed",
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
                    onChange={(e) => {
                      handleChangeUpload(e, 1);
                    }}
                  />

                  {pictures.length > 0
                    ? pictures.map(
                        (imgurl, index) =>
                          imgurl.documenttypeid == 1 && (
                            <div className="form-row pt-1">
                              <div className="form-group col-md-12">
                                <div className="row">
                                  <div className="form-group col-md-2">
                                    <button
                                      style={{
                                        padding: ".25rem .4rem",
                                        fontSize: ".875rem",
                                        lineHeight: "1.6",
                                        borderRadius: ".2rem",
                                      }}
                                      // style={{ height: "5px", width: "5px" }}
                                      className="btn btn-danger m-0 rounded-0"
                                      onClick={() => deleteFile(index, imgurl)}
                                      type="button"
                                      data-toggle="tooltip"
                                      data-placement="top"
                                      title="Delete"
                                    >
                                      <i className="fa fa-trash"></i>
                                    </button>
                                  </div>

                                  <div
                                    className="form-group col-md-9 "
                                    style={{ border: "2px solid black" }}
                                  >
                                    <a
                                      href={
                                        imgurl.id
                                          ? ImageBaseURL +
                                            "SampleImages/" +
                                            imgurl.url
                                          : imgurl.url
                                      }
                                      download="Example-PDF-document"
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      <img
                                        src={
                                          imgurl.id
                                            ? ImageBaseURL +
                                              "SampleImages/" +
                                              imgurl.url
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
                                        imgurl.remarks == "undefined"
                                          ? ""
                                          : imgurl.remarks
                                      }
                                      onChange={(e) => {
                                        debugger;
                                        imgurl.remarks = e.target.value;
                                        setPictures((pictures) => [
                                          ...pictures,
                                        ]);
                                      }}
                                      ref={register({ required: true })}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )
                      )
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
                    onChange={(e) => {
                      handleChangeUpload(e, 2);
                    }}
                  />

                  {pictures.length > 0
                    ? pictures.map(
                        (imgurl, index) =>
                          imgurl.documenttypeid == 2 && (
                            <div className="form-row pt-1">
                              <div className="form-group col-md-12">
                                <div className="row">
                                  <div className="form-group col-md-2">
                                    <button
                                      style={{
                                        padding: ".25rem .4rem",
                                        fontSize: ".875rem",
                                        lineHeight: "1.6",
                                        borderRadius: ".2rem",
                                      }}
                                      // style={{ height: "5px", width: "5px" }}
                                      className="btn btn-danger m-0 rounded-0"
                                      onClick={() => deleteFile(index, imgurl)}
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
                                          ? ImageBaseURL +
                                            "SampleImages/" +
                                            imgurl.url
                                          : imgurl.url
                                      }
                                      alt={imgurl.documentname}
                                      width="200"
                                      height="200"
                                      style={{
                                        border: "2px solid black",
                                        color: "#1890ff",
                                      }}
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
                                        imgurl.remarks == "undefined"
                                          ? ""
                                          : imgurl.remarks
                                      }
                                      onChange={(e) => {
                                        debugger;
                                        imgurl.remarks = e.target.value;
                                        setPictures((pictures) => [
                                          ...pictures,
                                        ]);
                                      }}
                                      ref={register({ required: true })}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )
                      )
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
                    onChange={(e) => {
                      handleChangeUpload(e, 3);
                    }}
                  />

                  {pictures.length > 0
                    ? pictures.map(
                        (imgurl, index) =>
                          imgurl.documenttypeid == 3 && (
                            <div className="form-row pt-1">
                              <div className="form-group col-md-12">
                                <div className="row">
                                  <div className="form-group col-md-2">
                                    <button
                                      style={{
                                        padding: ".25rem .4rem",
                                        fontSize: ".875rem",
                                        lineHeight: "1.6",
                                        borderRadius: ".2rem",
                                      }}
                                      // style={{ height: "5px", width: "5px" }}
                                      className="btn btn-danger m-0 rounded-0"
                                      onClick={() => deleteFile(index, imgurl)}
                                      type="button"
                                      data-toggle="tooltip"
                                      data-placement="top"
                                      title="Delete"
                                    >
                                      <i className="fa fa-trash"></i>
                                    </button>
                                  </div>

                                  <div
                                    className="form-group col-md-9 "
                                    style={{ border: "2px solid black" }}
                                  >
                                    <a
                                      href={
                                        imgurl.id
                                          ? ImageBaseURL +
                                            "SampleImages/" +
                                            imgurl.url
                                          : imgurl.url
                                      }
                                      download="Example-PDF-document"
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      <img
                                        src={
                                          imgurl.id
                                            ? ImageBaseURL +
                                              "SampleImages/" +
                                              imgurl.url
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
                                        imgurl.remarks == "undefined"
                                          ? ""
                                          : imgurl.remarks
                                      }
                                      onChange={(e) => {
                                        debugger;
                                        imgurl.remarks = e.target.value;
                                        setPictures((pictures) => [
                                          ...pictures,
                                        ]);
                                      }}
                                      ref={register({ required: true })}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )
                      )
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
                    onChange={(e) => {
                      handleChangeUpload(e, 4);
                    }}
                  />

                  {pictures.length > 0
                    ? pictures.map(
                        (imgurl, index) =>
                          imgurl.documenttypeid == 4 && (
                            <div className="form-row pt-1">
                              <div className="form-group col-md-12">
                                <div className="row">
                                  <div className="form-group col-md-2">
                                    <button
                                      style={{
                                        padding: ".25rem .4rem",
                                        fontSize: ".875rem",
                                        lineHeight: "1.6",
                                        borderRadius: ".2rem",
                                      }}
                                      // style={{ height: "5px", width: "5px" }}
                                      className="btn btn-danger m-0 rounded-0"
                                      onClick={() => deleteFile(index, imgurl)}
                                      type="button"
                                      data-toggle="tooltip"
                                      data-placement="top"
                                      title="Delete"
                                    >
                                      <i className="fa fa-trash"></i>
                                    </button>
                                  </div>

                                  <div
                                    className="form-group col-md-9 "
                                    style={{ border: "2px solid black" }}
                                  >
                                    <a
                                      href={
                                        imgurl.id
                                          ? ImageBaseURL +
                                            "SampleImages/" +
                                            imgurl.url
                                          : imgurl.url
                                      }
                                      download="Example-PDF-document"
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      <img
                                        src={
                                          imgurl.id
                                            ? ImageBaseURL +
                                              "SampleImages/" +
                                              imgurl.url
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
                                        imgurl.remarks == "undefined"
                                          ? ""
                                          : imgurl.remarks
                                      }
                                      onChange={(e) => {
                                        debugger;
                                        imgurl.remarks = e.target.value;
                                        setPictures((pictures) => [
                                          ...pictures,
                                        ]);
                                      }}
                                      ref={register({ required: true })}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )
                      )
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
                      <label className="control-label">Comments Date:</label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="commentsDate"
                        value={commentsDate}
                        onChange={(e) => {
                          setCommentsDate(e.target.value);
                        }}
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
                        onChange={(e) => {
                          setBuyerComments(e.target.value);
                        }}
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
                        onChange={(e) => {
                          setEmailLink(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <label
                    htmlFor="upload-button-buyercomments"
                    style={{ paddingLeft: "140px" }}
                  >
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
                    onChange={(e) => {
                      handleChangeBuyerFileUpload(e);
                    }}
                  />

                  {buyerFile.length > 0
                    ? buyerFile.map((imgurl, index) => (
                        <div className="form-row pt-1">
                          <div className="form-group col-md-12">
                            <div className="row">
                              <div className="form-group col-md-3"></div>
                              <div
                                className="form-group col-md-9"
                                // style={{border: "2px solid black", height:"50px", width:"50px" }}
                              >
                                <img
                                  style={{ height: "90px", width: "90px" }}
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

            {/* <TabPanel value={value} index={3} dir={theme.direction}>
              <div className="form-row">
                <div className="form-group col-md-12">
                  {sampleBom.length > 0 ? (
                    <div>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <MaterialTable
                            icons={tableIcons}
                            // title="Size List"
                            // nodeRef={nodeRef}
                            columns={sampleBomColumns}
                            data={sampleBom}
                            options={{
                              filtering: true,
                              selection: false,
                              search: false,
                              toolbar: false,
                              paging: false,

                              headerStyle: {
                                padding: "0px",
                                position: "sticky",
                                top: "0",
                                backgroundColor: "#3c8dbc",
                                color: "#fff",
                                height: 10,

                                fontSize: "12px",
                                textAlign: "center",
                              },
                              cellStyle: {
                                padding: "0px",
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
              </div>
            </TabPanel> */}
          </div>
        )}

        <MyDialog
          title="Warning List"
          isOpen={errorListDialog}
          onClick={(e) => {
            setErrorListDialog(false);
          }}
        >
          <div className="row" style={{ minWidth: "300px" }}>
            <div className="col-md-12">
              <ol>
                {errorList.map((list, i) => {
                  return (
                    <li style={{ fontSize: "12px", fontFamily: "arial" }}>
                      {" "}
                      {list}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div className="form-group col-md-12">
            <div className="pull-right" style={{ marginRight: "1em" }}>
              <Button
                className="btn btn-danger"
                onClick={(e) => {
                  setErrorListDialog(false);
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </MyDialog>
      </div>
    </>
  );
}
export default Ho_smp_requisition_data_received_By_Id;
