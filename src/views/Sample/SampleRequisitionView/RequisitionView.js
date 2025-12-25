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
import $ from "jquery";
require("./styles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function RequisitionView() {
  const linkRef = useRef();
  const { Id } = useParams();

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

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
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
    // history.goBack();
    window.close();
    reset();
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
  const [sampleStatusOption, setSampleStatusOption] = useState([
    { label: "With Sample", value: 1 },
    { label: "Without Sample", value: 2 },
  ]);
  const [selectedSampleStatus, setSelectedSampleStatus] = useState({
    label: "",
    value: 0,
  });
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
  const [uniqueRequirementsData, setUniqueRequirementsData] = useState([]);
  const [mandatoryRequirementsData, setMandatoryRequirementsData] = useState(
    []
  );
  // const [image, setImage] = useState({ preview: "", raw: "" });
  const [image, setImage] = useState([]);
  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    debugger;
    return instance
      .post(`sample/get_sampleReq_view_by_masterid/${encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        loadRequisitionDetails();
        setData(result[0]);
        loadItem(result[0].StyleId);
        setMandatoryRequirementsData(result[0].mandatoryRequirements);

        if (result[0].mandatoryRequirements.length > 0) {
          const unique = [
            ...new Map(
              result[0].mandatoryRequirements.map((item) => [
                item["commoninfoid"],
                item,
              ])
            ).values(),
          ];
          setUniqueRequirementsData(unique);
        }

        setRequisitionDate(result[0].requisitionDate);
        setArticleNo(result[0].Article);
        setSmv(result[0].smv);
        setModel(result[0].Model);
        setBuyerDate(result[0].BuyerTentativeDate);
        setStage(result[0].stage);
        setTrimcarddate(result[0].trimcarddate);
        setMaterialdate(result[0].materialdate);

        setRemarks(result[0].Remarks);
        // seteditdata(result[0]);
        //setSizeDetailsData(result[0].sizeDetails);
        // setPrintDetailsData(result[0].printDetails);
        // setWashDetailsData(result[0].washDetails);
        // setEmbroideryDetailsData(result[0].embroideryDetails);
        setPictures(result[0].documentDetails);
        if (result[0].documentDetails.length > 0) {
          const hasDocumentTypeId_1 =
            result[0].documentDetails.length > 0 &&
            result[0].documentDetails.some((img) => img.documenttypeid === 1);
          const hasDocumentTypeId_2 =
            result[0].documentDetails.length > 0 &&
            result[0].documentDetails.some((img) => img.documenttypeid === 2);
          const hasDocumentTypeId_3 =
            result[0].documentDetails.length > 0 &&
            result[0].documentDetails.some((img) => img.documenttypeid === 3);
          const hasDocumentTypeId_4 =
            result[0].documentDetails.length > 0 &&
            result[0].documentDetails.some((img) => img.documenttypeid === 4);

          if (!hasDocumentTypeId_1) {
            setTechPackBlinkCount(techPackBlinkCount + 1);
          }
          if (!hasDocumentTypeId_2) {
            setPatternBlinkCount(patternBlinkCount + 1);
          }
          if (!hasDocumentTypeId_3) {
            setBomBlinkCount(bomBlinkCount + 1);
          }
          if (!hasDocumentTypeId_4) {
            setMeasurementBlinkCount(measurementBlinkCount + 1);
          }
        }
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
        setSelectedSampleStatus({
          label: result[0].sampleoption,
          value: result[0].Id,
        });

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
              `sample/DownloadImageFromFtpServer/${encodeURIComponent(
                Id
              )}/${encodeURIComponent(result[0].imageurl)}`,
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
                `sample/DownloadImageFromFtpServer/${encodeURIComponent(
                  Id
                )}/${encodeURIComponent(elecment.url)}`,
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

  const handleDownload = async (fileName) => {
    debugger;
    try {
      const response = await fetch(
        `${
          process.env.REACT_APP_BACKEND_API
        }sample/DownloadFileS/${encodeURIComponent(fileName)}`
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

  const loadRequisitionDetails = () => {
    return instance
      .post(
        `sample/get_requisitiondetails_view_by_styleid/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setStyleTypeDetailData(result);
          result.map((elem) => {
            if (elem.additionalInformationOption.length > 0) {
              elem.additionalInformationOption.map((elem2) => {
                if (
                  (elem2.isartwork == 1 &&
                    elem2.artworkurl == "" &&
                    elem2.followastechpack == 0) ||
                  (elem2.isdensity == 1 &&
                    elem2.densityurl == "" &&
                    elem2.followastechpack == 0) ||
                  (elem2.iswashrecipe == 1 &&
                    elem2.washrecipeurl == "" &&
                    elem2.followastechpack == 0) ||
                  (elem2.isdatasheet == 1 &&
                    elem2.datasheeturl == "" &&
                    elem2.followastechpack == 0)
                ) {
                  setSizeBlinkCount(() => sizeBlinkCount + 1);
                  return;
                }
              });
            }
          });
          if (result[0].additionalInformationOption.length > 0) {
            result[0].additionalInformationOption.forEach((elecment) => {
              let form = new FormData();

              form.append("requisitionid", parseInt(res.data.res));
              form.append(
                "artworkurl",
                elecment.artworkurl ? elecment.artworkurl : ""
              );
              form.append(
                "densityurl",
                elecment.densityurl ? elecment.densityurl : ""
              );
              form.append(
                "washrecipeurl",
                elecment.washrecipeurl ? elecment.washrecipeurl : ""
              );
              form.append(
                "datasheeturl",
                elecment.datasheeturl ? elecment.datasheeturl : ""
              );

              if (elecment.artworkurl != "") {
                instance
                  .post(
                    `sample/DownloadImageFromFtpServer/${encodeURIComponent(
                      Id
                    )}/${encodeURIComponent(elecment.artworkurl)})`,
                    form
                  )
                  .then((response) => {
                    console.log(response);
                  });
              }
              if (elecment.densityurl != "") {
                instance
                  .post(
                    `sample/DownloadImageFromFtpServer/${encodeURIComponent(
                      Id
                    )}/${encodeURIComponent(elecment.densityurl)}`,
                    form
                  )
                  .then((response) => {
                    console.log(response);
                  });
              }
              if (elecment.washrecipeurl != "") {
                instance
                  .post(
                    `sample/DownloadImageFromFtpServer/${encodeURIComponent(
                      Id
                    )}/${encodeURIComponent(elecment.washrecipeurl)}`,
                    form
                  )
                  .then((response) => {
                    console.log(response);
                  });
              }
              if (elecment.datasheeturl != "") {
                instance
                  .post(
                    `sample/DownloadImageFromFtpServer/${encodeURIComponent(
                      Id
                    )}/${encodeURIComponent(elecment.datasheeturl)}`,
                    form
                  )
                  .then((response) => {
                    console.log(response);
                  });
              }
            });
          }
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
        setItemOption(res.data.res);
        loadGmtType(styleid, res.data.res[0]?.value);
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
        )}/${
          ordergroupValue == ""
            ? encodeURIComponent("0")
            : encodeURIComponent(ordergroupValue)
        }/${
          poVal == "" ? encodeURIComponent("0") : encodeURIComponent(poVal)
        }/${
          operation == ""
            ? encodeURIComponent("0")
            : encodeURIComponent(operation)
        }/${encodeURIComponent("0")}/${
          selectedBrand.value
            ? encodeURIComponent(selectedBrand.value)
            : encodeURIComponent("0")
        }`
      )
      .then((res) => setModelOption(res.data.res));
    // setData([]);
  };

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
      field: "artworkurl",
      render: (props, olddata) => {
        return (
          <div className="form-row">
            <div className="form-group col-md-12">
              <div
                className={`form-row pull-left ${
                  props.isartwork == 1 &&
                  props.artworkurl == "" &&
                  props.followastechpack == 0
                    ? "blink"
                    : ""
                }`}
              >
                {props.isartwork == 1 &&
                props.artworkurl == "" &&
                props.followastechpack == 0 ? (
                  "No Artwork"
                ) : (
                  <a
                    href={
                      // props.artworkurl
                      props.artworkurl
                        ? ImageBaseURL + "SampleImages/" + props.artworkurl
                        : props.artworkurl
                    }
                    download="Example-PDF-document"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={
                        // props.artworkurl
                        props.artworkurl
                          ? ImageBaseURL + "SampleImages/" + props.artworkurl
                          : props.artworkurl
                      }
                      alt={props.artworkurl}
                    />
                  </a>
                )}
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
              <div
                className={`form-row pull-left ${
                  props.isdensity == 1 &&
                  props.densityurl == "" &&
                  props.followastechpack == 0
                    ? "blink"
                    : ""
                }`}
              >
                {props.isdensity == 1 &&
                props.densityurl == "" &&
                props.followastechpack == 0 ? (
                  "No Artwork"
                ) : (
                  <a
                    href={ImageBaseURL + "SampleImages/" + props.densityurl}
                    download="Example-PDF-document"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={props.densityurl} alt={props.densityurl} />
                  </a>
                )}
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
              <div
                className={`form-row pull-left ${
                  props.iswashrecipe == 1 &&
                  props.washrecipeurl == "" &&
                  props.followastechpack == 0
                    ? "blink"
                    : ""
                }`}
              >
                {props.iswashrecipe == 1 &&
                props.washrecipeurl == "" &&
                props.followastechpack == 0 ? (
                  "No Wash Recipe"
                ) : (
                  <a
                    href={ImageBaseURL + "SampleImages/" + props.washrecipeurl}
                    download="Example-PDF-document"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={props.washrecipeurl} alt={props.washrecipeurl} />
                  </a>
                )}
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
              <div
                className={`form-row pull-left ${
                  props.isdatasheet == 1 &&
                  props.datasheeturl == "" &&
                  props.followastechpack == 0
                    ? "blink"
                    : ""
                }`}
              >
                {props.isdatasheet == 1 &&
                props.datasheeturl == "" &&
                props.followastechpack == 0 ? (
                  "No Datasheet"
                ) : (
                  <a
                    href={ImageBaseURL + "SampleImages/" + props.datasheeturl}
                    download="Example-PDF-document"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={props.datasheeturl} alt={props.datasheeturl} />
                  </a>
                )}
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
            type="checkbox"
            id="followastechpack"
            style={{ height: "28px", width: "20px" }}
            checked={props.followastechpack === 1 ? "checked" : ""}
          />
        );
      },
    },
  ];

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
                columns={
                  rowData.gmttype == "Pant" ? sizeColumnsForPant : sizeColumns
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
  ];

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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Sample Option:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sampleStatusOption}
                        onChange={(e) => {
                          setSelectedSampleStatus({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSampleStatus.value,
                          label: selectedSampleStatus.label,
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
                  <label className="control-label">Remarks:</label>
                </div>
                <div className="col-md-8">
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
              <div className="pull-right">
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
        {/* </TabPanel> */}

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
              // className={` ${sizeBlinkCount > 0 ? "blink" : ""}`}
              style={{
                backgroundColor: "#ddc8c8",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Mandatory Requirements"
              {...a11yProps(2)}
            />
          </Tabs>
        </AppBar>

        {uniqueRequirementsData.length > 0 && (
          <div className="form-row pt-2 pl-5">
            {/* {uniqueRequirementsData.length > 0
  ? uniqueRequirementsData.map((element, index) => ( */}

            <div className="form-group col-md-3">
              <h3 style={{ fontWeight: "bolder" }}>Gmt. Special Instruction</h3>
              {mandatoryRequirementsData.map(
                (em, index) =>
                  em.commoninfoid == 1 && (
                    <div className="row">
                      <div className="col-md-1">
                        <input
                          type="checkbox"
                          id="followastechpack"
                          style={{ height: "28px", width: "20px" }}
                          checked={em.active === 0 ? "" : "checked"}
                        />
                      </div>
                      <div className="col-md-11 text-left">
                        <label className="control-label">{em.tagname}</label>
                      </div>
                    </div>
                  )
              )}
            </div>

            <div className="form-group col-md-3">
              <h3 style={{ fontWeight: "bolder" }}>
                Fabric Special Instruction
              </h3>
              {mandatoryRequirementsData.map(
                (em, index) =>
                  em.commoninfoid == 2 && (
                    <div className="row">
                      <div className="col-md-1">
                        <input
                          type="checkbox"
                          id="followastechpack"
                          style={{ height: "28px", width: "20px" }}
                          checked={em.active === 0 ? "" : "checked"}
                        />
                      </div>
                      <div className="col-md-11 text-left">
                        <label className="control-label">{em.tagname}</label>
                      </div>
                    </div>
                  )
              )}
            </div>

            <div className="form-group col-md-3">
              <h3 style={{ fontWeight: "bolder" }}>
                Body Parts Special Instruction
              </h3>
              {mandatoryRequirementsData.map(
                (em, index) =>
                  em.commoninfoid == 3 && (
                    <div className="row">
                      <div className="col-md-1">
                        <input
                          type="checkbox"
                          id="followastechpack"
                          style={{ height: "28px", width: "20px" }}
                          checked={em.active === 0 ? "" : "checked"}
                        />
                      </div>
                      <div className="col-md-11 text-left">
                        <label className="control-label">{em.tagname}</label>
                      </div>
                    </div>
                  )
              )}
            </div>

            <div className="form-group col-md-3">
              <h3 style={{ fontWeight: "bolder" }}>Marker Type</h3>
              {mandatoryRequirementsData.map(
                (em, index) =>
                  em.commoninfoid == 4 && (
                    <div className="row">
                      <div className="col-md-1">
                        <input
                          type="checkbox"
                          name="check"
                          id="followastechpack"
                          style={{ height: "28px", width: "20px" }}
                          checked={em.active === 0 ? "" : "checked"}
                        />
                      </div>
                      <div className="col-md-11 text-left">
                        <label className="control-label">{em.tagname}</label>
                      </div>
                    </div>
                  )
              )}
            </div>

            {/* ))
   : ""}       
   */}
          </div>
        )}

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
              className={` ${
                techPackBlinkCount > 0 ||
                patternBlinkCount > 0 ||
                bomBlinkCount > 0 ||
                measurementBlinkCount > 0
                  ? "blink"
                  : ""
              }`}
              style={{
                backgroundColor: "#ffbb99",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Document Status"
              {...a11yProps(1)}
            />
          </Tabs>
        </AppBar>
        {/* <TabPanel value={value} index={1} dir={theme.direction}> */}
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

            {parseInt(techPackBlinkCount) > 0 ? (
              <div className="blink">
                {" "}
                <p>No Tech Pack</p>{" "}
              </div>
            ) : pictures.length > 0 ? (
              pictures.map(
                (imgurl, index) =>
                  imgurl.documenttypeid == 1 && (
                    <div className="form-row pt-1">
                      <div className="form-group col-md-7">
                        <div className="row">
                          <div className="form-group col-md-3"></div>
                          <div
                            className="form-group col-md-9 "
                            style={{ border: "2px solid black" }}
                          >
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

                      <div className="form-group col-md-7">
                        <div className="row">
                          <div className="form-group col-md-3">
                            <label className="control-label">Comments:</label>
                          </div>

                          <div className="form-group col-md-9">
                            <textarea
                              readOnly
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
                                setPictures((pictures) => [...pictures]);
                              }}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
              )
            ) : (
              ""
            )}

            <br />
          </div>

          <div className="form-group col-md-3">
            <div>
              <label htmlFor="upload-button-2">
                <>
                  <span className="fa-stack fa-2x mt-3 mb-2">
                    <i className="fas fa-circle fa-stack-2x" />
                    <i className="fas fa-store fa-stack-1x fa-inverse" />
                  </span>
                  <h5 className="text-center">Pattern File</h5>
                </>
              </label>
            </div>

            {patternBlinkCount > 0 ? (
              <div className="blink">
                <p>No Pattern</p>
              </div>
            ) : pictures.length > 0 ? (
              pictures.map(
                (imgurl, index) =>
                  // imgurl.documenttypeid == 2 && (
                  //   <div className="form-row pt-1">
                  //     <div className="form-group col-md-7">
                  //       <div className="row">
                  //         <div className="form-group col-md-3"></div>

                  //         <div className="form-group col-md-9">
                  //           <a
                  //             href={
                  //               imgurl.id
                  //                 ? ImageBaseURL + "SampleImages/" + imgurl.url
                  //                 : imgurl.url
                  //             }
                  //             download="Example-PDF-document"
                  //             target="_blank"
                  //             rel="noreferrer"
                  //           >
                  //             <img
                  //              onClick={() => handleDownload(imgurl.url)}
                  //               src={
                  //                 imgurl.id
                  //                   ? ImageBaseURL +
                  //                     "SampleImages/" +
                  //                     imgurl.url
                  //                   : imgurl.url
                  //               }
                  //               alt={imgurl.documentname}
                  //               width="200"
                  //               height="200"
                  //               style={{ border: "2px solid black" }}
                  //             />
                  //           </a>
                  //         </div>
                  //       </div>
                  //     </div>

                  //     <div className="form-group col-md-7">
                  //       <div className="row">
                  //         <div className="form-group col-md-2 text-right">
                  //           <label className="control-label">Comments:</label>
                  //         </div>

                  //         <div className="form-group col-md-9">
                  //           <textarea
                  //             readOnly
                  //             rows="4"
                  //             type="text"
                  //             style={inputStyle}
                  //             placeholder="Comments"
                  //             name="remarks"
                  //             value={
                  //               imgurl.remarks == "undefined"
                  //                 ? ""
                  //                 : imgurl.remarks
                  //             }
                  //             onChange={(e) => {
                  //               debugger;
                  //               imgurl.remarks = e.target.value;
                  //               setPictures((pictures) => [...pictures]);
                  //             }}
                  //             ref={register({ required: true })}
                  //           />
                  //         </div>
                  //       </div>
                  //     </div>
                  //   </div>
                  // )
                  imgurl.documenttypeid == 2 && (
                    <div className="form-row pt-1">
                      <div className="form-group col-md-7">
                        <div className="row">
                          <div className="form-group col-md-9">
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
                              style={{
                                border: "2px solid black",
                                color: "#1890ff",
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-7">
                        <div className="row">
                          <div className="form-group col-md-2 text-right">
                            <label className="control-label">Comments:</label>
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
                                setPictures((pictures) => [...pictures]);
                              }}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
              )
            ) : (
              ""
            )}

            <br />
          </div>

          <div className="form-group col-md-2">
            <label htmlFor="upload-button-3">
              <>
                <span className="fa-stack fa-2x mt-3 mb-2">
                  <i className="fas fa-circle fa-stack-2x" />
                  <i className="fas fa-store fa-stack-1x fa-inverse" />
                </span>
                <h5 className="text-center">BOM</h5>
              </>
            </label>

            {bomBlinkCount > 0 ? (
              <div className="blink">
                <p>No BOM</p>
              </div>
            ) : pictures.length > 0 ? (
              pictures.map(
                (imgurl, index) =>
                  imgurl.documenttypeid == 3 && (
                    <div className="form-row pt-1">
                      <div className="form-group col-md-7">
                        <div className="row">
                          <div className="form-group col-md-3"></div>

                          <div
                            className="form-group col-md-9 "
                            style={{ border: "2px solid black" }}
                          >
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

                      <div className="form-group col-md-7">
                        <div className="row">
                          <div className="form-group col-md-2 text-right">
                            <label className="control-label">Comments:</label>
                          </div>

                          <div className="form-group col-md-9">
                            <textarea
                              readOnly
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
                                setPictures((pictures) => [...pictures]);
                              }}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
              )
            ) : (
              ""
            )}

            <br />
          </div>

          <div className="form-group col-md-2">
            <label htmlFor="upload-button-4">
              <>
                <span className="fa-stack fa-2x mt-3 mb-2">
                  <i className="fas fa-circle fa-stack-2x" />
                  <i className="fas fa-store fa-stack-1x fa-inverse" />
                </span>
                <h5 className="text-center">Measurement</h5>
              </>
            </label>

            {measurementBlinkCount > 0 ? (
              <div className="blink mr-3">
                <p>No Measurement</p>
              </div>
            ) : pictures.length > 0 ? (
              pictures.map(
                (imgurl, index) =>
                  imgurl.documenttypeid == 4 && (
                    <div className="form-row pt-1">
                      <div className="form-group col-md-7">
                        <div className="row">
                          <div className="form-group col-md-3"></div>
                          <div
                            className="form-group col-md-9 "
                            style={{ border: "2px solid black" }}
                          >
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

                      <div className="form-group col-md-7">
                        <div className="row">
                          <div className="form-group col-md-2 text-right">
                            <label className="control-label">Comments:</label>
                          </div>

                          <div className="form-group col-md-9">
                            <textarea
                              readOnly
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
                                setPictures((pictures) => [...pictures]);
                              }}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
              )
            ) : (
              ""
            )}

            <br />
          </div>
          <div className="form-group col-md-2">
            <label htmlFor="upload-button-5">
              <>
                <span className="fa-stack fa-2x mt-3 mb-2">
                  <i className="fas fa-circle fa-stack-2x" />
                  <i className="fas fa-store fa-stack-1x fa-inverse" />
                </span>
                <h5 className="text-center">Reference Image</h5>
              </>
            </label>
            <input
              multiple
              type="file"
              accept="image/*"
              id="upload-button-5"
              style={{ display: "none" }}
            />

            {pictures.length > 0
              ? pictures.map(
                  (imgurl, index) =>
                    imgurl.documenttypeid == 5 && (
                      <div className="form-row pt-1">
                        <div className="form-group col-md-12">
                          <div className="row">
                            <div className="form-group col-md-11 ">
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
                                  style={{ height: "100px", width: "100px" }}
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
                              <label className="control-label">Comments:</label>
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
        {/* </TabPanel> */}
      </div>
    </>
  );
}
export default RequisitionView;
