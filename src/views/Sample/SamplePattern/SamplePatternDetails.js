import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import $, { error } from "jquery";
import jwt_decode from "jwt-decode";
import ImageBaseURL from "src/axios/ImageUrl";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SamplePatternDetails() {
  const { Id } = useParams();
  const [PatternId, setPatternId] = useState(null);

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

  const history = useHistory();
  const cellStyle = { fontSize: "12px" };
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };
  const inputStyleNarrow = {
    width: "100%",
    height: "25px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const theme = useTheme();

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
  const [uploadPictures, setUploadPictures] = useState([]);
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
  // first part

  const [requisitionNo, setRequisitionNo] = useState(null);
  const [selectedItem, setSelectedItem] = useState({
    label: "",
    value: 0,
  });

  //**************************** Fabric Requisition
  const [garmentsColorOption, setGarmentsColorOption] = useState([]);
  const [selectedGarmentsColor, setSelectedGarmentsColor] = useState({
    label: "",
    value: 0,
  });
  const [fabricData, setFabricData] = useState([]);
  const [accessoriesData, setAccessoriesData] = useState([]);

  const [fillingData, setFillingData] = useState([]);
  const [RequisitionAssignId, setRequisitionAssignId] = useState();
  const [RequisitionAssignIsAccepted, setRequisitionAssignIsAccepted] =
    useState();
  const [uniqueRequirementsData, setUniqueRequirementsData] = useState([]);
  const [mandatoryRequirementsData, setMandatoryRequirementsData] = useState(
    []
  );
  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  //   var username = decoded.fullname;

  const [patternStartDate, setPatternStartDate] = useState("");
  const [patternEndDate, setPatternEndDate] = useState("");
  const [patternBy, setPatternBy] = useState(null);

  //**************************** Image
  const [picturesLength, setPicturesLength] = useState(0);
  const [uploadPicturesLength, setUploadPicturesLength] = useState(0);

  useEffect(() => {
    GetByID();
  }, []);

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`sample/get_all_seasonlist`)
      .then((res) => setSeasonOption(res.data.res));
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
                    )}/${encodeURIComponent(elecment.artworkurl)}`,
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

  const loadItem = async (styleid) => {
    const res = await instance.post(
      `sample/get_styletype_bystyle/${encodeURIComponent(styleid)}`
    );
    if (res.data.res.length > 0) {
      setItemOption(res.data.res);
      loadGmtType(styleid, res.data.res[0].value);
    }
  };

  const loadGmtType = async (styleid, styletypeid) => {
    const res = await instance.post(
      `sample/get_gmtype_bystyle/${encodeURIComponent(
        styleid
      )}/${encodeURIComponent(styletypeid)}`
    );
    var result = res.data.res;
    if (result) {
      setGmtTypeOption(res.data.res);
      loadGmtSubType(styleid, styletypeid, res.data.res[0].value);
    } else {
      toast.error("No Record Found");
    }
  };

  const loadGmtSubType = async (styleid, styletypeid, gmttypeid) => {
    const res = await instance.post(
      `sample/get_gmsubtype_bystyle/${encodeURIComponent(
        styleid
      )}/${encodeURIComponent(styletypeid)}/${encodeURIComponent(gmttypeid)}`
    );
    var result = res.data.res;
    if (result) {
      //  loadAdditionalInfo(styleid,styletypeid,gmttypeid,res.data.res[0].value)
      setGmtSubTypeOption(res.data.res);
    } else {
      toast.error("No Record Found");
    }
  };

  const loadGarmentsColor = (RequisitionId, colorId) => {
    instance
      .post(
        `MaterialsRequisition/get_sample_garments_color/${encodeURIComponent(
          RequisitionId
        )}/${encodeURIComponent(colorId)}`
      )
      .then((res) => setGarmentsColorOption(res.data.res));
  };

  const GetByID = async () => {
    return instance
      .post(`sample/get_sampleReq_view_by_masterid/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        loadRequisitionDetails();
        setData(result[0]);
        loadItem(result[0].StyleId);

        setRequisitionDate(result[0].requisitionDate);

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

        setArticleNo(result[0].Article);
        setSmv(result[0].smv);
        setModel(result[0].Model);
        setBuyerDate(result[0].BuyerTentativeDate);
        setStage(result[0].stage);
        setTrimcarddate(result[0].trimcarddate);
        setMaterialdate(result[0].materialdate);

        setRemarks(result[0].Remarks);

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

        setPatternId(result[0].PatternMasterId);
        var dt = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
          .toISOString()
          .slice(0, 16);
        setPatternStartDate(result[0].PatternStartDate || dt);
        setPatternEndDate(result[0].PatternEndDate || dt);
        setPatternBy(result[0].PatternByName);

        if (result[0]?.patternDocDetails.length > 0) {
          result[0]?.patternDocDetails.forEach(async (elecment) => {
            let form = new FormData();
            form.append("id", parseInt(elecment.id));
            // form.append("requisitionid", parseInt(res.data.res));
            form.append("patternmasterid", parseInt(elecment.PatternMasterId));
            form.append("requisitionid", parseInt(elecment.RequisitionId));
            form.append("File", elecment.data);
            form.append("documentUrl", elecment.url);
            form.append("remarks", "");
            form.append("active", 1);
            form.append("userid", globalValue.userid);
            form.append("adloginid", globalValue.adloginid);

            await instance
              .post(
                `MaterialsRequisition/DownloadImageFromFtpServer/${encodeURIComponent(
                  parseInt(elecment.RequisitionId)
                )}/${encodeURIComponent(elecment.url)}`,
                form
              )
              .then((response) => {
                // resetForm();
                console.log(response);
                setUploadPictures(result[0].patternDocDetails);
                setUploadPicturesLength(result[0].patternDocDetails.length);
              });
          });
        }
      });
  };

  var addToListColumns = [
    {
      title: "Style Type",
      field: "styletype",
      width: "100px",
      cellStyle: {
        padding: "0px",
        paddingLeft: "5px",
      },
      // paddingLeft: "5px",
    },
    {
      title: "Gmt Type",
      field: "gmttype",
      width: "100px",
      cellStyle: {
        padding: "0px",
      },
      // paddingLeft: "5px",
    },
    {
      title: "Gmt. Sub Type",
      field: "gmtsubtype",
      width: "150px",
      cellStyle: {
        padding: "0px",
      },
      // paddingLeft: "5px",
    },
    {
      title: "SMV",
      field: "factoryforcastsmv",
      width: "50px",
      cellStyle: {
        padding: "0px",
      },
      // paddingLeft: "5px",
    },
    {
      title: "Style Size Details",
      field: "operationlist",
      cellStyle: {
        padding: "0px",
        paddingRight: "8px",
      },
      // width: "500px",
      // paddingRight: "5px",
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
                    padding: "2px",
                    position: "sticky",

                    top: "0",
                    // backgroundColor: "black",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "8px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                    height: "5px",
                    maxHeight: "5px",
                    padding: "0px",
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
      cellStyle: {
        padding: "0px",
      },
      // width: "500px",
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
                    padding: "2px",
                    position: "sticky",

                    top: "0",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "8px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                    height: "10px",
                    maxHeight: "10px",
                    minHeight: "10px",
                    padding: "0px",
                  },
                }}
              />
            </Grid>
          </Grid>
        );
      },
    },
  ];

  var sizeColumnsForPant = [
    {
      title: "Model",
      field: "model",
      width: 100,
      cellStyle: {
        padding: "0px",
        paddingLeft: "5px",
      },
    },
    {
      title: "Color",
      field: "color",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },
    {
      title: "Size",
      field: "size",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },
    {
      title: "Inseam",
      field: "inseam",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },

    {
      title: "Outseam",
      field: "outseam",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },

    {
      title: "UOM",
      field: "uom",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },
    {
      title: "Qty",
      field: "qty",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },
  ];

  var additionalInfoDetailsColumns = [
    {
      title: "Additional Info Name",
      field: "additionalInfoName",
      width: "150px",
      cellStyle: {
        padding: "0px",
        paddingLeft: "5px",
      },
      // paddingLeft: "5px",
    },
    {
      title: "Art Work",
      width: "160px",
      field: "artworkurl",
      cellStyle: {
        padding: "0px",
      },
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
                    <p style={{ fontSize: "10px" }}>{props.artworkurl}</p>
                    {/* <img
                      src={
                        props.artworkurl
                          ? ImageBaseURL + "SampleImages/" + props.artworkurl
                          : props.artworkurl
                      }
                      alt={props.artworkurl}
                    /> */}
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
      cellStyle: {
        padding: "0px",
      },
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
                    {/* <img src={props.densityurl} alt={props.densityurl} /> */}
                    <p style={{ fontSize: "10px" }}>{props.densityurl}</p>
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
      cellStyle: {
        padding: "0px",
      },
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
                    {/* <img src={props.washrecipeurl} alt={props.washrecipeurl} /> */}
                    <p style={{ fontSize: "10px" }}>{props.washrecipeurl}</p>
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
      cellStyle: {
        padding: "0px",
      },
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
                    {/* <img src={props.datasheeturl} alt={props.datasheeturl} /> */}
                    <p style={{ fontSize: "10px" }}>{props.datasheeturl}</p>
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
      cellStyle: {
        padding: "0px",
      },
      render: (props, olddata) => {
        return (
          <input
            type="checkbox"
            id="followastechpack"
            style={{ height: "10px", width: "10px" }}
            checked={props.followastechpack === 1 ? "checked" : ""}
          />
        );
      },
    },
  ];
  // ********************Accessorise
  var fabricColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
    },
    {
      title: "Fabric Item",
      field: "FabricItem",
    },
    // {
    //   title: "Item Code",
    //   field: "ItemCode",
    //   width: 150,
    // },
    {
      title: "Fabric Color",
      field: "FabricColor",
      width: "500px",
    },
    {
      title: "variant type",
      field: "VariantType",
      headerStyle: {
        minWidth: 200,
        maxWidth: 200,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 200,
        maxWidth: 200,
      },
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="text"
              style={inputStyleTabColumn}
              defaultValue={props.VariantType}
              onChange={(e) => {
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = "";
                } else {
                  value = e.target.value;
                }

                props.VariantType = value;
                props.ChangesStatus = 1;
                setFabricData((fabricData) => [...fabricData]);
              }}
            />
          </div>
        );
      },
    },
    {
      title: "Buyer Cons",
      field: "BuyerConsumption",
      width: 150,
    },
    {
      title: "Consumption",
      field: "Consumption",
      width: 150,
    },
    {
      title: "Qty",
      field: "Quantity",
      width: 150,
    },
    {
      title: "Required Qty",
      field: "RequiredQty",
      width: 150,
    },
    {
      title: "UOM",
      field: "ItemUom",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "StockType",
      width: 150,
    },

    // {
    //   title: "Placement",
    //   field: "Placement",
    //   width: 150,
    // },
    // {
    //   title: "Design Repetition",
    //   field: "DesignRepetition",
    //   width: 150,
    // },
    // {
    //   title: "Marching Info",
    //   field: "MarchingInformation",
    //   width: 150,
    // },
    // {
    //   title: "Remarks",
    //   field: "Remarks",
    //   width: 150,
    // },
    // {
    //   title: "Item Desc",
    //   field: "ItemDesc",
    //   width: 500,
    // },
  ];

  var accessoriseColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Acess. Item",
      field: "AccessoriesItem",
      width: 500,
    },
    // {
    //   title: "Item Code",
    //   field: "AccessoriesItemCode",
    //   width: 150,
    // },
    {
      title: "Acess. Color",
      field: "AccessoriesColor",
      width: 500,
    },
    {
      title: "Acess. Size",
      field: "AccessoriesSize",
      width: 500,
    },
    {
      title: "variant type",
      field: "VariantType",
      headerStyle: {
        minWidth: 200,
        maxWidth: 200,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 200,
        maxWidth: 200,
      },
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="text"
              style={inputStyleTabColumn}
              defaultValue={props.VariantType}
              onChange={(e) => {
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = "";
                } else {
                  value = e.target.value;
                }

                props.VariantType = value;
                props.ChangesStatus = 1;
                setAccessoriesData((accessoriesData) => [...accessoriesData]);
              }}
            />
          </div>
        );
      },
    },

    {
      title: "Buyer Cons",
      field: "AccessoriseBuyerConsumption",
      width: 150,
    },
    {
      title: "Consumption",
      field: "AccessoriesConsumption",
      width: 150,
    },
    {
      title: "Qty",
      field: "AccessoriesQuantity",
      width: 150,
    },
    {
      title: "Required Qty",
      field: "AccessoriesRequiredQty",
      width: 150,
    },
    {
      title: "UOM",
      field: "AccessoriesItemUom",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "StockType",
      width: 150,
    },
  ];

  var fillingInfoColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Item",
      field: "FillingItem",
      width: 500,
    },
    // {
    //   title: "Item Code",
    //   field: "FillingItemCode",
    //   width: 150,
    // },
    {
      title: "variant type",
      field: "VariantType",
      headerStyle: {
        minWidth: 200,
        maxWidth: 200,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 200,
        maxWidth: 200,
      },
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="text"
              style={inputStyleTabColumn}
              defaultValue={props.VariantType}
              onChange={(e) => {
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = "";
                } else {
                  value = e.target.value;
                }

                props.VariantType = value;
                props.ChangesStatus = 1;
                setFillingData((fillingData) => [...fillingData]);
              }}
            />
          </div>
        );
      },
    },

    {
      title: "Placement",
      field: "FillingPlacement",
      width: 150,
    },
    {
      title: "Filling Power",
      field: "FillingPower",
      width: 150,
    },
    {
      title: "Remarks",
      field: "FillingRemarks",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "StockType",
      width: 150,
    },
  ];

  var sizeColumns = [
    {
      title: "Model",
      field: "model",
      width: 100,
      cellStyle: {
        padding: "0px",
        paddingLeft: "5px",
      },
    },
    {
      title: "Color",
      field: "color",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },
    {
      title: "Size",
      field: "size",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },
    {
      title: "Qty",
      field: "qty",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 100,
      cellStyle: {
        padding: "0px",
      },
    },
  ];

  var printColumns = [
    {
      title: "Print Status",
      field: "printstatus",
    },
    {
      title: "Print Details",
      field: "printDetails",
    },
  ];

  var washColumns = [
    {
      title: "Wash Status",
      field: "washstatus",
    },
    {
      title: "Wash Details",
      field: "washDetails",
    },
  ];

  var embroideryColumns = [
    {
      title: "Embroidery Status",
      field: "embroiderystatus",
    },
    {
      title: "Embroidery Details",
      field: "embroideryDetails",
    },
  ];

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  /********************Image Upload***********************/

  const handleChangeUpload = (e) => {
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
      });
    });

    setUploadPictures([...uploadPictures, ...tempArr]);
    setPicturesShow(true);
  };

  function deleteFile(e, data) {
    if (parseInt(data.id) > 0) {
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
                      `MaterialsRequisition/delete_documentDetails_by_id/${encodeURIComponent(
                        data.id
                      )}/${encodeURIComponent(globalValue.userid)}`
                    )
                    .then((res) => {
                      if (res) {
                        toast.success("SuccessFully Deleted");
                        const s = uploadPictures.filter(
                          (item, index) => index !== e
                        );
                        setUploadPictures(s);
                        if (uploadPictures.length === 0) {
                          setUploadPicturesLength(0);
                        } else {
                          setUploadPicturesLength(
                            (uploadPicturesLength) => uploadPicturesLength - 1
                          );
                        }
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
    } else {
      const s = pictures.filter((item, index) => index !== e);
      setPictures(s);
    }
  }

  const postAllData = () => {
    var DetailArray = [];
    const masterData = {};
    masterData.id = PatternId;
    masterData.requisitionid = Id;
    masterData.patternby = globalValue.userid;
    masterData.patternstartdate = patternStartDate;
    masterData.patternenddate = patternEndDate;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.detailsData = DetailArray;
    const master = { ...masterData, ...globalValue };

    if (uploadPictures.length > 0) {
      if (patternStartDate && patternEndDate) {
        instance
          .post(
            "MaterialsRequisition/CreateUpdatePatternReq",
            JSON.stringify(master)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            //Save Image
            uploadPictures.forEach(async (elecment) => {
              let form = new FormData();
              form.append("id", elecment.id ? elecment.id : 0);
              form.append("patternmasterid", parseInt(PatternId));
              form.append("requisitionid", parseInt(Id));
              form.append("File", elecment.data);
              form.append("documentUrl", elecment.url);
              form.append("remarks", elecment.remarks);
              form.append("active", 1);
              form.append("userid", globalValue.userid);
              form.append("adloginid", globalValue.adloginid);
              await instance
                .post(
                  "MaterialsRequisition/CreateUpdateSampleImageFtpServer",
                  form
                )
                .then((response) => {
                  console.log(response);
                });
            });

            if (parseInt(vMasterId) > 0) {
              var delayInMilliseconds = 2000; //2 second
              toast.success("Successfully Saved");
              setTimeout(function () {
                // pageReload();
                backToList();
              }, delayInMilliseconds);
            } else {
              toast.error(`Data not saved`);
              setIsSubmitDisabled(false);
            }
          });
      } else {
        toast.error("Please select all the Required fields");
        setIsSubmitDisabled(false);
      }
    } else {
      toast.error(`Details data not found!!!`);
      setIsSubmitDisabled(false);
    }
  };

  const handleDownload = async (fileName, dcodname) => {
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
      a.download = dcodname;
      document.body.appendChild(a);
      a.click();

      // Cleanup
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Error downloading file ${fileName}:`, error);
    }
  };

  return (
    <>
      <div className=" shadow-lg p-2 bg-dark mb-3">
        <div className="card mb-0">
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
          >
            <div className="form-row pt-1">
              <table className="table table-striped table-bordered bg-white">
                <tbody>
                  <tr>
                    <th style={cellStyle} scope="row">
                      Req. Date : {requisitionDate}
                    </th>

                    <th style={cellStyle}>
                      Sample Type : {selectedSample.label}
                    </th>

                    <th style={cellStyle}>
                      Ass. Company : {selectedCompany.label}
                    </th>

                    <th style={cellStyle}>Req. No: {data.RequisitionNo}</th>

                    <th style={cellStyle}>Buyer: {selectedBuyer.label}</th>
                    <th style={cellStyle}>Brand: {selectedBrand.label}</th>
                    <th style={cellStyle}>Year: {selectedYear.label}</th>
                  </tr>
                  <tr>
                    <th style={cellStyle} scope="row">
                      Season: {selectedSeason.label}
                    </th>
                    <th style={cellStyle}>Style/CC: {selectedStyle.label}</th>
                    <th style={cellStyle}>
                      Style Status: {selectedStyleType.label}
                    </th>
                    <th style={cellStyle}>Buyer Delivery Date: {buyerDate}</th>
                    <th style={cellStyle}>
                      Trim Card H/O Date: {trimcarddate}
                    </th>
                    <th style={cellStyle}>Material H/O Date: {materialdate}</th>
                    <th style={cellStyle}>Remarks: {remarks}</th>
                  </tr>
                </tbody>
              </table>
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

          <div className="form-group col-md-12 ml-0 mr-0 pl-1 pr-1">
            {styleTypeDetailData.length > 0 ? (
              <div>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      icons={tableIcons}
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
                          height: 5,

                          fontSize: "8px",
                          textAlign: "center",
                        },
                        cellStyle: {
                          position: "sticky",
                          color: "#000000",
                          height: 5,
                          textAlign: "center",
                          fontWeight: "boalder",
                        },
                        rowStyle: {
                          height: 3,
                          padding: 1,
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
              <div className="form-group col-md-3">
                <h3 style={{ fontWeight: "bolder" }}>
                  Gmt. Special Instruction
                </h3>
                {mandatoryRequirementsData.map(
                  (em, index) =>
                    em.commoninfoid == 1 && (
                      <div className="row">
                        <div className="col-md-1">
                          <input
                            type="checkbox"
                            id="followastechpack"
                            style={{ height: "17px", width: "20px" }}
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
                            style={{ height: "17px", width: "20px" }}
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
                            style={{ height: "17px", width: "20px" }}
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
                            style={{ height: "17px", width: "20px" }}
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
          <div className="form-row pl-4 pr-4 pb-1 mb-0 mt-1">
            <div className="form-group col-md-3  mt-2 mb-0">
              <label
                htmlFor="upload-button-1"
                className=" d-flex flex-column justify-content-center align-items-center"
              >
                <>
                  <i className="fa fa-upload" aria-hidden="true"></i>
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
                      <div className="form-row p-0 m-0">
                        <div className="form-group col-md-11 p-0 m-0">
                          <div className="row">
                            <div className="form-group col-md-12 ">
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
                                <p>{imgurl.documentname.substring(0, 30)}</p>
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="form-group col-md-12 p-0 m-0">
                          <div className="row  m-0">
                            <div className="form-group col-md-3  m-0">
                              <label className="control-label">Comments:</label>
                            </div>

                            <div className="form-group col-md-9  m-0">
                              <textarea
                                readOnly
                                rows="4"
                                type="text"
                                style={inputStyleNarrow}
                                placeholder="Comments"
                                name="remarks"
                                value={
                                  imgurl.remarks == "undefined"
                                    ? ""
                                    : imgurl.remarks
                                }
                                onChange={(e) => {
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
            </div>

            <div className="form-group col-md-3  mt-2 mb-0">
              <div>
                <label
                  htmlFor="upload-button-2"
                  className=" d-flex flex-column justify-content-center align-items-center"
                >
                  <>
                    <i className="fa fa-upload" aria-hidden="true"></i>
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
                    imgurl.documenttypeid == 2 && (
                      <div className="form-row  p-0 m-0">
                        <div className="form-group col-md-11  p-0 m-0">
                          <div className="row">
                            <div className="form-group col-md-12">
                              {/* <a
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
                                <p style={{ overflow: "hidden" }}>
                                  {imgurl.documentname.substring(0, 30)}
                                </p>
                              </a> */}
                              <img
                                onClick={() =>
                                  handleDownload(
                                    imgurl.url,
                                    imgurl.documentname
                                  )
                                }
                                src={
                                  imgurl.id
                                    ? ImageBaseURL +
                                      "SampleImages/" +
                                      imgurl?.url
                                    : imgurl?.url
                                }
                                alt={imgurl.documentname.substring(0, 30)}
                                width="100"
                                height="20"
                                style={{
                                  border: "2px solid black",
                                  color: "#1890ff",
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="form-group col-md-12  p-0 m-0">
                          <div className="row  m-0">
                            <div className="form-group col-md-3 text-right  m-0">
                              <label className="control-label">Comments:</label>
                            </div>

                            <div className="form-group col-md-9  m-0">
                              <textarea
                                readOnly
                                rows="4"
                                type="text"
                                style={inputStyleNarrow}
                                placeholder="Comments"
                                name="remarks"
                                value={
                                  imgurl.remarks == "undefined"
                                    ? ""
                                    : imgurl.remarks
                                }
                                onChange={(e) => {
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

            <div className="form-group col-md-2  mt-2 mb-0">
              <label
                htmlFor="upload-button-3"
                className=" d-flex flex-column justify-content-center align-items-center"
              >
                <>
                  <i className="fa fa-upload" aria-hidden="true"></i>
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
                      <div className="form-row  p-0 m-0">
                        <div className="form-group col-md-11  p-0 m-0">
                          <div className="row">
                            <div
                              className="form-group col-md-12 "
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
                                <p style={{ overflow: "hidden" }}>
                                  {imgurl.documentname.substring(0, 30)}
                                </p>
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="form-group col-md-12  p-0 m-0">
                          <div className="row  m-0">
                            <div className="form-group col-md-3 text-right  m-0">
                              <label className="control-label">Comments:</label>
                            </div>

                            <div className="form-group col-md-9  m-0">
                              <textarea
                                readOnly
                                rows="4"
                                type="text"
                                style={inputStyleNarrow}
                                placeholder="Comments"
                                name="remarks"
                                value={
                                  imgurl.remarks == "undefined"
                                    ? ""
                                    : imgurl.remarks
                                }
                                onChange={(e) => {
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

            <div className="form-group col-md-2  mt-2 mb-0">
              <label
                htmlFor="upload-button-4"
                className=" d-flex flex-column justify-content-center align-items-center"
              >
                <>
                  <i className="fa fa-upload" aria-hidden="true"></i>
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
                      <div className="form-row  p-0 m-0">
                        <div className="form-group col-md-11  p-0 m-0">
                          <div className="row">
                            <div className="form-group col-md-12">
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
                                <p style={{ overflow: "hidden" }}>
                                  {imgurl.documentname.substring(0, 30)}
                                </p>
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="form-group col-md-12  p-0 m-0">
                          <div className="row  m-0">
                            <div className="form-group col-md-3 text-right  m-0">
                              <label className="control-label">Comments:</label>
                            </div>

                            <div className="form-group col-md-9  m-0">
                              <textarea
                                readOnly
                                rows="4"
                                type="text"
                                style={inputStyleNarrow}
                                placeholder="Comments"
                                name="remarks"
                                value={
                                  imgurl.remarks == "undefined"
                                    ? ""
                                    : imgurl.remarks
                                }
                                onChange={(e) => {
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
            <div className="form-group col-md-2  mt-2 mb-0">
              <label
                htmlFor="upload-button-4"
                className=" d-flex flex-column justify-content-center align-items-center"
              >
                <>
                  {/* <span className="fa-stack fa-2x mt-1 mb-2">
                    <i className="fas fa-circle fa-stack-2x" />
                    <i className="fas fa-store fa-stack-1x fa-inverse" />
                  </span> */}
                  <i className="fa fa-upload" aria-hidden="true"></i>
                  <h5 className="text-center">Reference Image</h5>
                </>
              </label>

              {pictures.length > 0
                ? pictures.map(
                    (imgurl, index) =>
                      imgurl.documenttypeid == 5 && (
                        <div className="form-row  p-0 m-0">
                          <div className="form-group col-md-11  p-0 m-0">
                            <div className="row">
                              <div
                                className="form-group col-md-12"
                                // style={{ border: "2px solid black" }}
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

                          <div className="form-group col-md-12  p-0 m-0">
                            <div className="row  m-0">
                              <div className="form-group col-md-3 text-right  m-0">
                                <label className="control-label">
                                  Comments:
                                </label>
                              </div>

                              <div className="form-group col-md-9  m-0">
                                <textarea
                                  readOnly
                                  rows="4"
                                  type="text"
                                  style={inputStyleNarrow}
                                  placeholder="Comments"
                                  name="remarks"
                                  value={
                                    imgurl.remarks == "undefined"
                                      ? ""
                                      : imgurl.remarks
                                  }
                                  onChange={(e) => {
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
                : ""}

              <br />
            </div>
          </div>
        </div>
      </div>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{
            paddingTop: "2px",
          }}
        >
          <div
            className="form-row mb-0"
            style={{
              backgroundColor: "#36AE7C",
              borderRadius: "4px",
              padding: "5px 0px 0px 0px",
            }}
          >
            <div className="form-group col-md-3 mb-0">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label text-white">
                    Pattern Master:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyleNarrow}
                    name="pattern-by"
                    value={patternBy ? patternBy : decoded.fullname}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3  mb-0">
              <div className="row">
                <div className="col-md-5 text-right">
                  <label className="control-label required  text-white">
                    Pattern Start Date:
                  </label>
                </div>
                <div className="col-md-7">
                  <input
                    disabled
                    type="datetime-local"
                    style={inputStyleNarrow}
                    name="requisitionDate"
                    value={patternStartDate}
                    // onChange={(e) => {
                    //   setPatternStartDate(e.target.value);
                    // }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3  mb-0">
              <div className="row">
                <div className="col-md-5 text-right">
                  <label className="control-label required  text-white">
                    Pattern End Date:
                  </label>
                </div>
                <div className="col-md-7">
                  <input
                    disabled
                    type="datetime-local"
                    style={inputStyleNarrow}
                    name="requisitionDate"
                    value={patternEndDate}
                    // onChange={(e) => {
                    //   setPatternEndDate(e.target.value);
                    // }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 mb-0">
              <div className="pull-right" style={{ paddingLeft: "40px" }}>
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-danger pt-1 pb-1"
                  onClick={pageReload}
                >
                  <i className="fa fa-repeat"> </i> Reload
                </button>

                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info  pt-1 pb-1"
                  onClick={backToList}
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </div>
            </div>
          </div>

          <br></br>
          <div className="form-group col-md-12 d-flex">
            <div className="col-md-1 d-flex flex-column justify-content-center">
              <label
                className=" d-flex flex-column justify-content-center align-items-center"
                htmlFor="pattern-doc-upload-button"
              >
                <>
                  <i className="fa fa-upload" aria-hidden="true"></i>
                  <h5 className="text-center">Upload File/Photo</h5>
                </>
              </label>
              <input
                multiple
                type="file"
                id="pattern-doc-upload-button"
                style={{ display: "none" }}
                onChange={handleChangeUpload}
              />
            </div>

            <div className="col">
              {uploadPictures.length > 0
                ? uploadPictures.map((imgurl, index) => (
                    <div className="form-row col-md-9 pt-1">
                      <div className="form-group col-md-1">
                        <button
                          style={{ borderRadius: "4px" }}
                          className="btn btn-danger p-3"
                          type="button"
                          onClick={() => deleteFile(index, imgurl)}
                        >
                          delete
                        </button>
                      </div>
                      <div className="form-group col-md-4">
                        {/* <a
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
                            imgurl?.id
                              ? ImageBaseURL + "SampleImages/" + imgurl?.url
                              : imgurl?.url
                          }
                          alt={
                            parseInt(imgurl.id) > 0
                              ? imgurl?.url
                              : imgurl?.data?.name
                          }
                          width="50"
                          height="50"
                          style={{ border: "2px solid black" }}
                        />
                      </a> */}
                        <img
                          onClick={() => handleDownload(imgurl.url, imgurl.url)}
                          src={
                            imgurl?.id
                              ? ImageBaseURL + "SampleImages/" + imgurl?.url
                              : imgurl?.url
                          }
                          alt={
                            parseInt(imgurl.id) > 0
                              ? imgurl?.url
                              : imgurl?.data?.name
                          }
                          width="100"
                          height="20"
                          style={{
                            border: "2px solid black",
                            color: "#1890ff",
                          }}
                        />
                      </div>
                      <div className="form-group col-md-4">
                        <textarea
                          rows="4"
                          type="text"
                          style={inputStyleNarrow}
                          placeholder="Comments"
                          name="remarks"
                          value={
                            imgurl?.remarks == "undefined"
                              ? ""
                              : imgurl?.remarks
                          }
                          onChange={(e) => {
                            imgurl.remarks = e.target.value;
                            setUploadPictures((uploadPictures) => [
                              ...uploadPictures,
                            ]);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  ))
                : ""}
            </div>
            <div className="form-group col-md-2">
              <div className="pull-right" style={{ paddingLeft: "40px" }}>
                <button
                  className="btn btn-success pt-1 pb-1"
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                  style={{ borderRadius: "4px" }}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i> Submit
                </button>
              </div>
            </div>
            <br />
          </div>
        </div>
      </div>
    </>
  );
}
export default SamplePatternDetails;
